-- Test if billing is created when appointment is added
SET search_path TO public;

-- Get current counts
SELECT 'Before insert:' as status;
SELECT COUNT(*) as appointment_count FROM appointments;
SELECT COUNT(*) as billing_count FROM billing;

-- Insert a test appointment
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status)
VALUES (
    (SELECT patient_id FROM patients LIMIT 1),
    (SELECT doctor_id FROM doctors LIMIT 1),
    CURRENT_DATE + 3,
    '15:30:00',
    'Test appointment for billing trigger',
    'Scheduled'
)
RETURNING appointment_id;

-- Check counts after
SELECT 'After insert:' as status;
SELECT COUNT(*) as appointment_count FROM appointments;
SELECT COUNT(*) as billing_count FROM billing;

-- Show the last appointment and its billing
SELECT 
    a.appointment_id,
    a.appointment_date,
    a.appointment_time,
    b.bill_id,
    b.total_amount,
    b.payment_status
FROM appointments a
LEFT JOIN billing b ON b.appointment_id = a.appointment_id
ORDER BY a.appointment_id DESC
LIMIT 1;
