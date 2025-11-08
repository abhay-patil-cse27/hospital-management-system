-- ============================================
-- HOSPITAL MANAGEMENT SYSTEM - TRIGGERS
-- ============================================
-- Run this after creating functions
-- ============================================

-- Set search path to hospital schema
SET search_path TO hospital, public;

-- Trigger 1: Update Appointment Timestamp
CREATE OR REPLACE FUNCTION update_appointment_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_appointment_timestamp
BEFORE UPDATE ON appointments
FOR EACH ROW
EXECUTE FUNCTION update_appointment_timestamp();

-- Trigger 2: Update Room Availability
CREATE OR REPLACE FUNCTION update_room_availability()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE rooms SET is_available = FALSE
        WHERE room_id = NEW.room_id;
    ELSIF TG_OP = 'UPDATE' THEN
        IF NEW.status = 'Discharged' AND OLD.status != 'Discharged' THEN
            UPDATE rooms SET is_available = TRUE
            WHERE room_id = NEW.room_id;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_room_on_admission
AFTER INSERT OR UPDATE ON admissions
FOR EACH ROW
EXECUTE FUNCTION update_room_availability();

-- Trigger 3: Audit Log for Patients
CREATE OR REPLACE FUNCTION log_patient_changes()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO audit_log (table_name, operation, record_id, new_data)
        VALUES ('patients', 'INSERT', NEW.patient_id, row_to_json(NEW));
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO audit_log (table_name, operation, record_id, old_data, new_data)
        VALUES ('patients', 'UPDATE', NEW.patient_id, row_to_json(OLD), row_to_json(NEW));
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO audit_log (table_name, operation, record_id, old_data)
        VALUES ('patients', 'DELETE', OLD.patient_id, row_to_json(OLD));
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_audit_patients
AFTER INSERT OR UPDATE OR DELETE ON patients
FOR EACH ROW
EXECUTE FUNCTION log_patient_changes();

-- Trigger 4: Prevent Double Booking
CREATE OR REPLACE FUNCTION prevent_double_booking()
RETURNS TRIGGER AS $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM appointments
        WHERE doctor_id = NEW.doctor_id
        AND appointment_date = NEW.appointment_date
        AND appointment_time = NEW.appointment_time
        AND appointment_id != COALESCE(NEW.appointment_id, 0)
        AND status NOT IN ('Cancelled', 'No-Show')
    ) THEN
        RAISE EXCEPTION 'Doctor already has an appointment at this time';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_prevent_double_booking
BEFORE INSERT OR UPDATE ON appointments
FOR EACH ROW
EXECUTE FUNCTION prevent_double_booking();

-- Trigger 5: Validate Billing Amounts
CREATE OR REPLACE FUNCTION validate_billing_amounts()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.consultation_charges < 0 OR NEW.medicine_charges < 0 OR 
       NEW.room_charges < 0 OR NEW.test_charges < 0 OR NEW.other_charges < 0 THEN
        RAISE EXCEPTION 'Charges cannot be negative';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validate_billing
BEFORE INSERT OR UPDATE ON billing
FOR EACH ROW
EXECUTE FUNCTION validate_billing_amounts();

-- Success message
SELECT 'Triggers created successfully!' as status;
