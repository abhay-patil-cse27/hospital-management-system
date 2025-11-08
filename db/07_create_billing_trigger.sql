-- ============================================
-- BILLING TRIGGER FOR APPOINTMENTS
-- ============================================
-- Auto-create billing record when appointment is created
-- ============================================

SET search_path TO hospital, public;

-- Trigger: Auto-create billing for new appointments
CREATE OR REPLACE FUNCTION create_billing_for_appointment()
RETURNS TRIGGER AS $$
DECLARE
    v_consultation_fee DECIMAL;
BEGIN
    -- Get doctor's consultation fee
    SELECT consultation_fee INTO v_consultation_fee
    FROM doctors
    WHERE doctor_id = NEW.doctor_id;
    
    -- Create billing record
    INSERT INTO billing (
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
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists
DROP TRIGGER IF EXISTS trg_create_billing_on_appointment ON appointments;

-- Create trigger
CREATE TRIGGER trg_create_billing_on_appointment
AFTER INSERT ON appointments
FOR EACH ROW
EXECUTE FUNCTION create_billing_for_appointment();

-- Success message
SELECT 'Billing trigger created successfully!' as status;
