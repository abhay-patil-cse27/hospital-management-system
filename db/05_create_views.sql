-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - VIEWS
-- ============================================
-- Run this after creating tables and triggers
-- ============================================

-- Set search path to hospital schema
SET search_path TO hospital, public;

-- View 1: Today's Appointments
CREATE OR REPLACE VIEW todays_appointments AS
SELECT 
    a.appointment_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
    d.specialization,
    a.appointment_time,
    a.status,
    a.reason_for_visit
FROM appointments a
JOIN patients p ON a.patient_id = p.patient_id
JOIN doctors d ON a.doctor_id = d.doctor_id
WHERE a.appointment_date = CURRENT_DATE
ORDER BY a.appointment_time;

-- View 2: Current Admissions
CREATE OR REPLACE VIEW current_admissions AS
SELECT 
    a.admission_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
    r.room_number,
    r.room_type,
    a.admission_date,
    a.reason,
    a.status
FROM admissions a
JOIN patients p ON a.patient_id = p.patient_id
JOIN doctors d ON a.doctor_id = d.doctor_id
JOIN rooms r ON a.room_id = r.room_id
WHERE a.status = 'Admitted'
ORDER BY a.admission_date DESC;

-- View 3: Pending Bills
CREATE OR REPLACE VIEW pending_bills AS
SELECT 
    b.bill_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    p.phone,
    b.total_amount,
    b.bill_date,
    b.payment_status
FROM billing b
JOIN patients p ON b.patient_id = p.patient_id
WHERE b.payment_status IN ('Pending', 'Partial')
ORDER BY b.bill_date DESC;

-- View 4: Doctor Statistics
CREATE OR REPLACE VIEW doctor_statistics AS
SELECT 
    d.doctor_id,
    CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
    d.specialization,
    dept.department_name,
    COUNT(DISTINCT a.appointment_id) as total_appointments,
    COUNT(DISTINCT CASE WHEN a.status = 'Completed' THEN a.appointment_id END) as completed_appointments,
    COUNT(DISTINCT mr.record_id) as medical_records_created
FROM doctors d
LEFT JOIN departments dept ON d.department_id = dept.department_id
LEFT JOIN appointments a ON d.doctor_id = a.doctor_id
LEFT JOIN medical_records mr ON d.doctor_id = mr.doctor_id
GROUP BY d.doctor_id, d.first_name, d.last_name, d.specialization, dept.department_name
ORDER BY total_appointments DESC;

-- View 5: Patient Summary
CREATE OR REPLACE VIEW patient_summary AS
SELECT 
    p.patient_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient_name,
    p.phone,
    p.email,
    p.blood_group,
    COUNT(DISTINCT a.appointment_id) as total_appointments,
    COUNT(DISTINCT mr.record_id) as total_visits,
    COUNT(DISTINCT ad.admission_id) as total_admissions,
    MAX(a.appointment_date) as last_appointment_date
FROM patients p
LEFT JOIN appointments a ON p.patient_id = a.patient_id
LEFT JOIN medical_records mr ON p.patient_id = mr.patient_id
LEFT JOIN admissions ad ON p.patient_id = ad.patient_id
GROUP BY p.patient_id, p.first_name, p.last_name, p.phone, p.email, p.blood_group
ORDER BY p.patient_id;

-- View 6: Available Rooms
CREATE OR REPLACE VIEW available_rooms AS
SELECT 
    r.room_id,
    r.room_number,
    r.room_type,
    dept.department_name,
    r.charges_per_day,
    r.is_available
FROM rooms r
LEFT JOIN departments dept ON r.department_id = dept.department_id
WHERE r.is_available = TRUE
ORDER BY r.room_type, r.room_number;

-- View 7: Revenue Summary
CREATE OR REPLACE VIEW revenue_summary AS
SELECT 
    DATE_TRUNC('month', bill_date) as month,
    COUNT(*) as total_bills,
    SUM(consultation_charges) as consultation_revenue,
    SUM(medicine_charges) as medicine_revenue,
    SUM(room_charges) as room_revenue,
    SUM(test_charges) as test_revenue,
    SUM(other_charges) as other_revenue,
    SUM(total_amount) as total_revenue,
    SUM(CASE WHEN payment_status = 'Paid' THEN total_amount ELSE 0 END) as paid_amount,
    SUM(CASE WHEN payment_status = 'Pending' THEN total_amount ELSE 0 END) as pending_amount
FROM billing
GROUP BY DATE_TRUNC('month', bill_date)
ORDER BY month DESC;

-- Success message
SELECT 'Views created successfully!' as status;
