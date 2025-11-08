-- ============================================
-- TEST ALL TRIGGERS AND PROCEDURES
-- ============================================

SET search_path TO hospital, public;

-- Test 1: Check if billing trigger exists
SELECT 
    trigger_name, 
    event_manipulation, 
    event_object_table
FROM information_schema.triggers
WHERE trigger_schema = 'hospital'
ORDER BY event_object_table, trigger_name;

-- Test 2: Check all functions
SELECT 
    routine_name,
    routine_type
FROM information_schema.routines
WHERE routine_schema = 'hospital'
ORDER BY routine_name;

-- Test 3: Test appointment booking with billing auto-creation
-- First, get a patient and doctor ID
SELECT 'Testing appointment booking...' as test;

DO $$
DECLARE
    v_patient_id INT;
    v_doctor_id INT;
    v_appointment_id INT;
    v_bill_count INT;
BEGIN
    -- Get first patient
    SELECT patient_id INTO v_patient_id FROM patients LIMIT 1;
    
    -- Get first doctor
    SELECT doctor_id INTO v_doctor_id FROM doctors LIMIT 1;
    
    -- Book appointment
    SELECT book_appointment(
        v_patient_id,
        v_doctor_id,
        CURRENT_DATE + 1,
        '10:00:00',
        'Test appointment for trigger'
    ) INTO v_appointment_id;
    
    RAISE NOTICE 'Created appointment ID: %', v_appointment_id;
    
    -- Check if billing was auto-created
    SELECT COUNT(*) INTO v_bill_count
    FROM billing
    WHERE appointment_id = v_appointment_id;
    
    IF v_bill_count > 0 THEN
        RAISE NOTICE '✓ SUCCESS: Billing auto-created for appointment!';
    ELSE
        RAISE NOTICE '✗ FAILED: No billing record created!';
    END IF;
    
    -- Show the billing record
    RAISE NOTICE 'Billing details:';
    PERFORM * FROM billing WHERE appointment_id = v_appointment_id;
END $$;

-- Test 4: Show recent billing records
SELECT 
    b.bill_id,
    b.appointment_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    b.total_amount,
    b.payment_status,
    b.bill_date
FROM billing b
JOIN patients p ON b.patient_id = p.patient_id
ORDER BY b.bill_id DESC
LIMIT 5;

SELECT '✓ All tests completed!' as status;
