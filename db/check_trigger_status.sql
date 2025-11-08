-- Check if trigger exists and is working
SET search_path TO hospital, public;

-- 1. Check if trigger exists
SELECT 
    trigger_name, 
    event_manipulation, 
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'hospital'
  AND event_object_table = 'appointments';

-- 2. Check if function exists
SELECT 
    routine_name,
    routine_type,
    routine_definition
FROM information_schema.routines
WHERE routine_schema = 'hospital'
  AND routine_name = 'create_billing_for_appointment';

-- 3. Check billing table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'hospital' 
  AND table_name = 'billing'
ORDER BY ordinal_position;

-- 4. Test manually creating an appointment
DO $$
DECLARE
    v_patient_id INT;
    v_doctor_id INT;
    v_appointment_id INT;
BEGIN
    -- Get IDs
    SELECT patient_id INTO v_patient_id FROM patients LIMIT 1;
    SELECT doctor_id INTO v_doctor_id FROM doctors LIMIT 1;
    
    -- Insert appointment directly (bypass function to test trigger)
    INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status)
    VALUES (v_patient_id, v_doctor_id, CURRENT_DATE + 2, '14:00:00', 'Trigger test', 'Scheduled')
    RETURNING appointment_id INTO v_appointment_id;
    
    RAISE NOTICE 'Created appointment ID: %', v_appointment_id;
    
    -- Check if billing was created
    IF EXISTS (SELECT 1 FROM billing WHERE appointment_id = v_appointment_id) THEN
        RAISE NOTICE '✓ SUCCESS: Billing auto-created!';
    ELSE
        RAISE NOTICE '✗ FAILED: No billing created!';
    END IF;
END $$;

-- 5. Show last 3 appointments and their billing
SELECT 
    a.appointment_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient,
    a.appointment_date,
    a.appointment_time,
    b.bill_id,
    b.total_amount,
    b.payment_status
FROM appointments a
JOIN patients p ON a.patient_id = p.patient_id
LEFT JOIN billing b ON b.appointment_id = a.appointment_id
ORDER BY a.appointment_id DESC
LIMIT 3;
