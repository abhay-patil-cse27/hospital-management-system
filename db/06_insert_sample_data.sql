-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - SAMPLE DATA
-- ============================================
-- Run this after creating all tables, functions, triggers, and views
-- ============================================

-- Set search path to hospital schema
SET search_path TO hospital, public;

-- Insert Departments
INSERT INTO departments (department_name, location, contact_extension) VALUES
('Cardiology', 'Building A, Floor 3', 'ext-301'),
('Neurology', 'Building A, Floor 2', 'ext-201'),
('Pediatrics', 'Building B, Floor 1', 'ext-101'),
('Orthopedics', 'Building C, Floor 2', 'ext-202'),
('General Medicine', 'Building A, Floor 1', 'ext-101'),
('Emergency', 'Building D, Ground Floor', 'ext-000');

-- Insert Doctors
INSERT INTO doctors (first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience) VALUES
('John', 'Smith', 'Cardiologist', '555-0101', 'john.smith@hospital.com', 1, 150.00, 15),
('Sarah', 'Johnson', 'Neurologist', '555-0102', 'sarah.j@hospital.com', 2, 175.00, 12),
('Michael', 'Brown', 'Pediatrician', '555-0103', 'michael.b@hospital.com', 3, 100.00, 8),
('Emily', 'Davis', 'Orthopedic Surgeon', '555-0104', 'emily.d@hospital.com', 4, 200.00, 10),
('Robert', 'Wilson', 'General Physician', '555-0105', 'robert.w@hospital.com', 5, 80.00, 20),
('Jennifer', 'Martinez', 'Cardiologist', '555-0106', 'jennifer.m@hospital.com', 1, 160.00, 14),
('David', 'Garcia', 'Emergency Medicine', '555-0107', 'david.g@hospital.com', 6, 120.00, 7);

-- Insert Patients
INSERT INTO patients (first_name, last_name, date_of_birth, gender, blood_group, phone, email, address, emergency_contact_name, emergency_contact_phone) VALUES
('Alice', 'Williams', '1985-03-15', 'F', 'A+', '555-1001', 'alice.w@email.com', '123 Main St, City', 'Bob Williams', '555-1101'),
('Bob', 'Davis', '1990-07-22', 'M', 'O+', '555-1002', 'bob.d@email.com', '456 Oak Ave, City', 'Mary Davis', '555-1102'),
('Carol', 'Miller', '1978-11-30', 'F', 'B+', '555-1003', 'carol.m@email.com', '789 Pine Rd, City', 'Tom Miller', '555-1103'),
('David', 'Anderson', '1995-05-10', 'M', 'AB+', '555-1004', 'david.a@email.com', '321 Elm St, City', 'Lisa Anderson', '555-1104'),
('Emma', 'Taylor', '2010-09-18', 'F', 'O-', '555-1005', 'emma.t@email.com', '654 Maple Dr, City', 'James Taylor', '555-1105'),
('Frank', 'Thomas', '1982-12-05', 'M', 'A-', '555-1006', 'frank.t@email.com', '987 Cedar Ln, City', 'Nancy Thomas', '555-1106'),
('Grace', 'Moore', '1975-08-20', 'F', 'B-', '555-1007', 'grace.m@email.com', '147 Birch St, City', 'Paul Moore', '555-1107'),
('Henry', 'Jackson', '2005-04-12', 'M', 'AB-', '555-1008', 'henry.j@email.com', '258 Walnut Ave, City', 'Sarah Jackson', '555-1108');

-- Insert Rooms
INSERT INTO rooms (room_number, room_type, department_id, charges_per_day) VALUES
('101', 'General Ward', 5, 50.00),
('102', 'General Ward', 5, 50.00),
('103', 'General Ward', 5, 50.00),
('201', 'Private', 1, 150.00),
('202', 'Private', 2, 150.00),
('203', 'Semi-Private', 1, 100.00),
('301', 'ICU', 6, 300.00),
('302', 'ICU', 6, 300.00),
('401', 'Private', 3, 120.00),
('402', 'Private', 4, 120.00);

-- Insert Appointments (using stored procedure)
SELECT book_appointment(1, 1, CURRENT_DATE + 1, '10:00:00', 'Chest pain and irregular heartbeat');
SELECT book_appointment(2, 2, CURRENT_DATE + 2, '14:30:00', 'Severe headaches');
SELECT book_appointment(3, 3, CURRENT_DATE + 1, '11:00:00', 'Regular checkup for child');
SELECT book_appointment(4, 4, CURRENT_DATE + 3, '09:00:00', 'Knee pain after sports injury');
SELECT book_appointment(5, 5, CURRENT_DATE + 1, '15:00:00', 'Fever and cold');
SELECT book_appointment(6, 1, CURRENT_DATE + 4, '11:00:00', 'Follow-up for heart condition');
SELECT book_appointment(7, 2, CURRENT_DATE + 5, '10:30:00', 'Memory issues');
SELECT book_appointment(8, 3, CURRENT_DATE + 2, '16:00:00', 'Vaccination');

-- Insert Medical Records
INSERT INTO medical_records (patient_id, doctor_id, visit_date, symptoms, diagnosis, treatment, follow_up_date) VALUES
(1, 1, CURRENT_DATE - 30, 'Chest pain, shortness of breath', 'Angina', 'Prescribed medication, rest recommended', CURRENT_DATE + 30),
(2, 2, CURRENT_DATE - 15, 'Severe headache, dizziness', 'Migraine', 'Pain medication, stress management', CURRENT_DATE + 15),
(3, 3, CURRENT_DATE - 7, 'Cough, mild fever', 'Common cold', 'Rest, fluids, OTC medication', NULL),
(4, 4, CURRENT_DATE - 20, 'Knee pain, swelling', 'Ligament strain', 'Physical therapy, pain management', CURRENT_DATE + 10),
(5, 5, CURRENT_DATE - 5, 'Fever, body ache', 'Viral fever', 'Antibiotics, rest', CURRENT_DATE + 7);

-- Insert Prescriptions
INSERT INTO prescriptions (record_id, medicine_name, dosage, frequency, duration_days, instructions) VALUES
(1, 'Aspirin', '75mg', 'Once daily', 30, 'Take after breakfast'),
(1, 'Atorvastatin', '20mg', 'Once daily', 30, 'Take at bedtime'),
(2, 'Sumatriptan', '50mg', 'As needed', 10, 'Take at onset of headache'),
(3, 'Paracetamol', '500mg', 'Three times daily', 5, 'Take after meals'),
(4, 'Ibuprofen', '400mg', 'Twice daily', 7, 'Take with food'),
(5, 'Azithromycin', '500mg', 'Once daily', 3, 'Complete the course');

-- Insert Admissions
INSERT INTO admissions (patient_id, doctor_id, room_id, admission_date, reason, status) VALUES
(1, 1, 4, CURRENT_DATE - 2, 'Severe chest pain, monitoring required', 'Admitted'),
(6, 7, 7, CURRENT_DATE - 1, 'Accident victim, critical condition', 'Admitted');

-- Insert Staff
INSERT INTO staff (first_name, last_name, role, department_id, phone, email, shift_timing) VALUES
('Linda', 'Brown', 'Head Nurse', 1, '555-2001', 'linda.b@hospital.com', '8AM-4PM'),
('Mark', 'Wilson', 'Nurse', 2, '555-2002', 'mark.w@hospital.com', '4PM-12AM'),
('Susan', 'Lee', 'Lab Technician', 5, '555-2003', 'susan.l@hospital.com', '8AM-4PM'),
('Peter', 'Clark', 'Pharmacist', 5, '555-2004', 'peter.c@hospital.com', '9AM-5PM'),
('Rachel', 'White', 'Receptionist', 5, '555-2005', 'rachel.w@hospital.com', '7AM-3PM');

-- Insert Sample Billing
INSERT INTO billing (patient_id, admission_id, consultation_charges, medicine_charges, room_charges, test_charges, other_charges, payment_status, payment_date) VALUES
(3, NULL, 100.00, 50.00, 0, 75.00, 0, 'Paid', CURRENT_DATE - 5),
(5, NULL, 80.00, 30.00, 0, 0, 0, 'Paid', CURRENT_DATE - 3);

-- Success message
SELECT 'Sample data inserted successfully!' as status;
