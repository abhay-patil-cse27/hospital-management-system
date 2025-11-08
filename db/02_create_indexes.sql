-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - INDEXES
-- ============================================
-- Run this after creating tables
-- ============================================

-- Set search path to hospital schema
SET search_path TO hospital, public;

-- Indexes for better query performance
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_patients_name ON patients(first_name, last_name);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_medical_records_patient ON medical_records(patient_id);
CREATE INDEX idx_billing_patient ON billing(patient_id);
CREATE INDEX idx_admissions_status ON admissions(status);

-- Success message
SELECT 'Indexes created successfully!' as status;
