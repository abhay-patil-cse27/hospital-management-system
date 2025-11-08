-- Setup triggers for hospital_mgmt database
\c hospital_mgmt

-- Set search path
SET search_path TO hospital, public;

-- 1. Check if appointment_id column exists in billing table
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'hospital' 
        AND table_name = 'billing' 
        AND column_name = 'appointment_id'
    ) THEN
        ALTER TABLE hospital.billing ADD COLUMN appointment_id INT;
        ALTER TABLE hospital.billing ADD CONSTRAINT fk_billing_appointment 
            FOREIGN KEY (appointment_id) REFERENCES hospital.appointments(appointment_id) ON DELETE SET NULL;
        CREATE INDEX idx_billing_appointment_id ON hospital.billing(appointment_id);
        RAISE NOTICE '✓ Added appointment_id column to billing table';
    ELSE
        RAISE NOTICE '✓ appointment_id column already exists';
    END IF;
END $$;

-- 2. Create billing trigger function
CREATE OR REPLACE FUNCTION hospital.create_billing_for_appointment()
RETURNS TRIGGER AS $$
DECLARE
    v_consultation_fee DECIMAL;
BEGIN
    -- Get doctor's consultation fee
    SELECT consultation_fee INTO v_consultation_fee
    FROM hospital.doctors
    WHERE doctor_id = NEW.doctor_id;
    
    -- Create billing record
    INSERT INTO hospital.billing (
        patient_id,
        appointment_id,
        consultation_charges,
        medicine_charges,
        room_charges,
        test_charges,
        other_charges,
        payment_status
    ) VALUES (
        NEW.patient_id,
        NEW.appointment_id,
        COALESCE(v_consultation_fee, 100.00),
        0.00,
        0.00,
        0.00,
        0.00,
        'Pending'
    );
    
    RAISE NOTICE '✓ Bill created for appointment %', NEW.appointment_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS trg_create_billing_on_appointment ON hospital.appointments;

CREATE TRIGGER trg_create_billing_on_appointment
AFTER INSERT ON hospital.appointments
FOR EACH ROW
EXECUTE FUNCTION hospital.create_billing_for_appointment();

-- 4. Test the trigger
DO $$
DECLARE
    v_patient_id INT;
    v_doctor_id INT;
    v_appointment_id INT;
    v_bill_count INT;
BEGIN
    RAISE NOTICE '=== Testing Billing Trigger ===';
    
    -- Get test IDs
    SELECT patient_id INTO v_patient_id FROM hospital.patients LIMIT 1;
    SELECT doctor_id INTO v_doctor_id FROM hospital.doctors LIMIT 1;
    
    -- Create test appointment
    INSERT INTO hospital.appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status)
    VALUES (v_patient_id, v_doctor_id, CURRENT_DATE + 10, '15:00:00', 'Trigger test', 'Scheduled')
    RETURNING appointment_id INTO v_appointment_id;
    
    RAISE NOTICE 'Created appointment ID: %', v_appointment_id;
    
    -- Check if bill was created
    SELECT COUNT(*) INTO v_bill_count FROM hospital.billing WHERE appointment_id = v_appointment_id;
    
    IF v_bill_count > 0 THEN
        RAISE NOTICE '✅ SUCCESS: Billing trigger is working!';
    ELSE
        RAISE NOTICE '❌ FAILED: No billing record created!';
    END IF;
END $$;

-- 5. Show trigger status
SELECT 
    trigger_name,
    event_object_table,
    action_timing,
    event_manipulation
FROM information_schema.triggers
WHERE trigger_schema = 'hospital'
AND trigger_name = 'trg_create_billing_on_appointment';

-- 6. Show last 3 appointments with their bills
SELECT 
    a.appointment_id,
    a.appointment_date,
    a.appointment_time,
    b.bill_id,
    b.total_amount,
    b.payment_status
FROM hospital.appointments a
LEFT JOIN hospital.billing b ON b.appointment_id = a.appointment_id
ORDER BY a.appointment_id DESC
LIMIT 3;

SELECT '✅ Trigger setup complete for hospital_mgmt database!' as status;
