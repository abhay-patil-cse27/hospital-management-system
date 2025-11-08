-- Test the exact flow the web app uses
SET search_path TO public;

-- Show current state
SELECT 'Current state:' as status;
SELECT COUNT(*) as total_appointments FROM appointments;
SELECT COUNT(*) as total_bills FROM billing;

-- Test booking appointment using the stored procedure (like web app does)
SELECT 'Booking appointment via stored procedure...' as status;

DO $$
DECLARE
    v_appointment_id INT;
    v_patient_id INT;
    v_doctor_id INT;
BEGIN
    -- Get IDs
    SELECT patient_id INTO v_patient_id FROM patients LIMIT 1;
    SELECT doctor_id INTO v_doctor_id FROM doctors LIMIT 1;
    
    -- Call the book_appointment function (same as web app)
    SELECT book_appointment(
        v_patient_id,
        v_doctor_id,
        CURRENT_DATE + 4,
        '16:00:00',
        'Testing web app flow'
    ) INTO v_appointment_id;
    
    RAISE NOTICE 'Created appointment ID: %', v_appointment_id;
    
    -- Check if billing was created
    IF EXISTS (SELECT 1 FROM billing WHERE appointment_id = v_appointment_id) THEN
        RAISE NOTICE '✓ SUCCESS: Billing created via trigger!';
    ELSE
        RAISE NOTICE '✗ FAILED: No billing created!';
    END IF;
END $$;

-- Show final state
SELECT 'Final state:' as status;
SELECT COUNT(*) as total_appointments FROM appointments;
SELECT COUNT(*) as total_bills FROM billing;

-- Show the last appointment with its billing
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
LIMIT 1;
