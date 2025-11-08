-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - STORED FUNCTIONS
-- ============================================
-- Run this after creating tables and indexes
-- ============================================

-- Set search path to hospital schema
SET search_path TO hospital, public;

-- Function 1: Book Appointment
CREATE OR REPLACE FUNCTION book_appointment(
    p_patient_id INT,
    p_doctor_id INT,
    p_appointment_date DATE,
    p_appointment_time TIME,
    p_reason TEXT
) RETURNS INT AS $$
DECLARE
    v_appointment_id INT;
    v_doctor_available BOOLEAN;
BEGIN
    SELECT is_available INTO v_doctor_available
    FROM doctors WHERE doctor_id = p_doctor_id;
    
    IF NOT v_doctor_available THEN
        RAISE EXCEPTION 'Doctor is not available';
    END IF;
    
    IF EXISTS (
        SELECT 1 FROM appointments
        WHERE doctor_id = p_doctor_id
        AND appointment_date = p_appointment_date
        AND appointment_time = p_appointment_time
        AND status NOT IN ('Cancelled', 'No-Show')
    ) THEN
        RAISE EXCEPTION 'Time slot already booked';
    END IF;
    
    INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit)
    VALUES (p_patient_id, p_doctor_id, p_appointment_date, p_appointment_time, p_reason)
    RETURNING appointment_id INTO v_appointment_id;
    
    RETURN v_appointment_id;
END;
$$ LANGUAGE plpgsql;

-- Function 2: Calculate Room Charges
CREATE OR REPLACE FUNCTION calculate_room_charges(p_admission_id INT)
RETURNS DECIMAL AS $$
DECLARE
    v_charges DECIMAL;
    v_days INT;
    v_daily_rate DECIMAL;
BEGIN
    SELECT 
        COALESCE(EXTRACT(DAY FROM (discharge_date - admission_date)), EXTRACT(DAY FROM (CURRENT_DATE - admission_date))) as days,
        r.charges_per_day
    INTO v_days, v_daily_rate
    FROM admissions a
    JOIN rooms r ON a.room_id = r.room_id
    WHERE a.admission_id = p_admission_id;
    
    v_charges := v_days * COALESCE(v_daily_rate, 0);
    RETURN v_charges;
END;
$$ LANGUAGE plpgsql;

-- Function 3: Discharge Patient
CREATE OR REPLACE FUNCTION discharge_patient(
    p_admission_id INT,
    p_discharge_summary TEXT,
    p_medicine_charges DECIMAL DEFAULT 0,
    p_test_charges DECIMAL DEFAULT 0,
    p_other_charges DECIMAL DEFAULT 0
) RETURNS INT AS $$
DECLARE
    v_bill_id INT;
    v_patient_id INT;
    v_doctor_id INT;
    v_room_charges DECIMAL;
    v_consultation_fee DECIMAL;
BEGIN
    UPDATE admissions 
    SET discharge_date = CURRENT_DATE,
        status = 'Discharged',
        discharge_summary = p_discharge_summary
    WHERE admission_id = p_admission_id
    RETURNING patient_id, doctor_id INTO v_patient_id, v_doctor_id;
    
    v_room_charges := calculate_room_charges(p_admission_id);
    
    SELECT consultation_fee INTO v_consultation_fee
    FROM doctors WHERE doctor_id = v_doctor_id;
    
    INSERT INTO billing (
        patient_id, admission_id, consultation_charges, medicine_charges, 
        room_charges, test_charges, other_charges
    ) VALUES (
        v_patient_id, p_admission_id, v_consultation_fee,
        p_medicine_charges, v_room_charges, p_test_charges, p_other_charges
    ) RETURNING bill_id INTO v_bill_id;
    
    UPDATE rooms SET is_available = TRUE
    WHERE room_id = (SELECT room_id FROM admissions WHERE admission_id = p_admission_id);
    
    RETURN v_bill_id;
END;
$$ LANGUAGE plpgsql;

-- Function 4: Get Patient History
CREATE OR REPLACE FUNCTION get_patient_history(p_patient_id INT)
RETURNS TABLE (
    visit_date DATE,
    doctor_name TEXT,
    diagnosis TEXT,
    treatment TEXT,
    medicines TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        mr.visit_date,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
        mr.diagnosis,
        mr.treatment,
        STRING_AGG(p.medicine_name || ' (' || p.dosage || ')', ', ') as medicines
    FROM medical_records mr
    JOIN doctors d ON mr.doctor_id = d.doctor_id
    LEFT JOIN prescriptions p ON mr.record_id = p.record_id
    WHERE mr.patient_id = p_patient_id
    GROUP BY mr.visit_date, d.first_name, d.last_name, mr.diagnosis, mr.treatment
    ORDER BY mr.visit_date DESC;
END;
$$ LANGUAGE plpgsql;

-- Function 5: Get Doctor Schedule
CREATE OR REPLACE FUNCTION get_doctor_schedule(
    p_doctor_id INT,
    p_date DATE
) RETURNS TABLE (
    appointment_time TIME,
    patient_name TEXT,
    reason TEXT,
    status VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        a.appointment_time,
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        a.reason_for_visit,
        a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.patient_id
    WHERE a.doctor_id = p_doctor_id AND a.appointment_date = p_date
    ORDER BY a.appointment_time;
END;
$$ LANGUAGE plpgsql;

-- Function 6: Get Available Slots
CREATE OR REPLACE FUNCTION get_available_slots(
    p_doctor_id INT,
    p_date DATE
) RETURNS TABLE(time_slot TIME) AS $$
DECLARE
    start_time TIME := '09:00:00';
    end_time TIME := '17:00:00';
    slot_duration INTERVAL := '30 minutes';
    current_slot TIME;
BEGIN
    current_slot := start_time;
    
    WHILE current_slot < end_time LOOP
        IF NOT EXISTS (
            SELECT 1 FROM appointments
            WHERE doctor_id = p_doctor_id
            AND appointment_date = p_date
            AND appointment_time = current_slot
            AND status NOT IN ('Cancelled', 'No-Show')
        ) THEN
            time_slot := current_slot;
            RETURN NEXT;
        END IF;
        current_slot := current_slot + slot_duration;
    END LOOP;
    
    RETURN;
END;
$$ LANGUAGE plpgsql;

-- Function 7: Calculate Age
CREATE OR REPLACE FUNCTION calculate_age(birth_date DATE)
RETURNS INT AS $$
BEGIN
    RETURN EXTRACT(YEAR FROM AGE(CURRENT_DATE, birth_date));
END;
$$ LANGUAGE plpgsql;

-- Function 8: Search Patients
CREATE OR REPLACE FUNCTION search_patients(search_term VARCHAR)
RETURNS TABLE(
    patient_id INT,
    patient_name TEXT,
    phone VARCHAR,
    email VARCHAR,
    blood_group VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.patient_id,
        CONCAT(p.first_name, ' ', p.last_name)::TEXT as patient_name,
        p.phone,
        p.email,
        p.blood_group
    FROM patients p
    WHERE LOWER(p.first_name) LIKE LOWER('%' || search_term || '%')
       OR LOWER(p.last_name) LIKE LOWER('%' || search_term || '%')
       OR p.phone LIKE '%' || search_term || '%'
       OR LOWER(p.email) LIKE LOWER('%' || search_term || '%')
    ORDER BY p.first_name, p.last_name;
END;
$$ LANGUAGE plpgsql;

-- Function 9: Get Appointment Reminders
CREATE OR REPLACE FUNCTION get_appointment_reminders(days_ahead INT DEFAULT 1)
RETURNS TABLE(
    appointment_id INT,
    patient_name TEXT,
    patient_phone VARCHAR,
    patient_email VARCHAR,
    doctor_name TEXT,
    appointment_date DATE,
    appointment_time TIME
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        a.appointment_id,
        CONCAT(p.first_name, ' ', p.last_name)::TEXT as patient_name,
        p.phone as patient_phone,
        p.email as patient_email,
        CONCAT(d.first_name, ' ', d.last_name)::TEXT as doctor_name,
        a.appointment_date,
        a.appointment_time
    FROM appointments a
    JOIN patients p ON a.patient_id = p.patient_id
    JOIN doctors d ON a.doctor_id = d.doctor_id
    WHERE a.appointment_date = CURRENT_DATE + days_ahead
    AND a.status = 'Scheduled'
    ORDER BY a.appointment_time;
END;
$$ LANGUAGE plpgsql;

-- Function 10: Update Appointment Status
CREATE OR REPLACE FUNCTION update_appointment_status(
    p_appointment_id INT,
    p_new_status VARCHAR,
    p_notes TEXT DEFAULT NULL
) RETURNS BOOLEAN AS $$
BEGIN
    UPDATE appointments
    SET status = p_new_status,
        notes = COALESCE(p_notes, notes),
        updated_at = CURRENT_TIMESTAMP
    WHERE appointment_id = p_appointment_id;
    
    RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Function 11: Get Department Statistics
CREATE OR REPLACE FUNCTION get_department_statistics()
RETURNS TABLE(
    department_name VARCHAR,
    total_doctors INT,
    total_staff INT,
    total_rooms INT,
    available_rooms INT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        d.department_name,
        COUNT(DISTINCT doc.doctor_id)::INT as total_doctors,
        COUNT(DISTINCT s.staff_id)::INT as total_staff,
        COUNT(DISTINCT r.room_id)::INT as total_rooms,
        COUNT(DISTINCT CASE WHEN r.is_available THEN r.room_id END)::INT as available_rooms
    FROM departments d
    LEFT JOIN doctors doc ON d.department_id = doc.department_id
    LEFT JOIN staff s ON d.department_id = s.department_id
    LEFT JOIN rooms r ON d.department_id = r.department_id
    GROUP BY d.department_name
    ORDER BY d.department_name;
END;
$$ LANGUAGE plpgsql;

-- Success message
SELECT 'Functions created successfully!' as status;
