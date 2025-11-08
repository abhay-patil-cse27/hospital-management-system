# Trigger Verification Guide

## How to Verify Triggers are Working

### 1. Billing Trigger (Appointment → Bill)

**Test Steps:**
1. Go to Appointments page
2. Click "Book Appointment"
3. Fill form and submit
4. Go to Billing page
5. Click Refresh button
6. **Expected:** New bill appears with consultation fee

**Verify in pgAdmin:**
```sql
-- Check last appointment and its bill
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
LIMIT 5;
```

**Expected Result:** Every appointment should have a corresponding bill_id

---

### 2. Room Availability Trigger (Admission → Room Status)

**Test Steps:**
1. Go to Admissions page
2. Click "Add Admission"
3. Select patient, doctor, room ID (e.g., 1)
4. Submit

**Verify in pgAdmin:**
```sql
-- Check room status
SELECT room_id, room_number, room_type, is_available 
FROM rooms 
WHERE room_id = 1;
```

**Expected Result:** `is_available` should be `FALSE` after admission

---

### 3. Discharge Trigger (Discharge → Room Available)

**Test Steps:**
1. Go to Admissions page
2. Click "Discharge" on an admitted patient
3. Confirm

**Verify in pgAdmin:**
```sql
-- Check admission status and room
SELECT 
    a.admission_id,
    a.status,
    a.discharge_date,
    r.room_id,
    r.is_available
FROM admissions a
JOIN rooms r ON a.room_id = r.room_id
WHERE a.admission_id = [YOUR_ADMISSION_ID];
```

**Expected Result:** 
- Admission status = 'Discharged'
- Room is_available = TRUE

---

### 4. Prevent Double Booking Trigger

**Test Steps:**
1. Book an appointment (e.g., Dr. Smith, Nov 15, 10:00 AM)
2. Try to book SAME doctor, SAME date, SAME time
3. **Expected:** Error message "Time slot already booked"

---

## Quick Test All Triggers

Run this in pgAdmin:

```sql
-- Test all triggers at once
DO $$
DECLARE
    v_patient_id INT;
    v_doctor_id INT;
    v_appointment_id INT;
    v_bill_count INT;
BEGIN
    -- Get IDs
    SELECT patient_id INTO v_patient_id FROM patients LIMIT 1;
    SELECT doctor_id INTO v_doctor_id FROM doctors LIMIT 1;
    
    -- Test 1: Appointment → Billing trigger
    INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit, status)
    VALUES (v_patient_id, v_doctor_id, CURRENT_DATE + 5, '11:00:00', 'Trigger test', 'Scheduled')
    RETURNING appointment_id INTO v_appointment_id;
    
    SELECT COUNT(*) INTO v_bill_count FROM billing WHERE appointment_id = v_appointment_id;
    
    IF v_bill_count > 0 THEN
        RAISE NOTICE '✓ Billing trigger working!';
    ELSE
        RAISE NOTICE '✗ Billing trigger FAILED!';
    END IF;
END $$;
```

---

## Current Active Triggers

```sql
-- List all triggers
SELECT 
    trigger_name,
    event_object_table,
    action_timing,
    event_manipulation
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table;
```

**Expected Triggers:**
1. `trg_create_billing_on_appointment` - Creates bill when appointment is made
2. `trg_update_room_on_admission` - Updates room status on admission/discharge
3. `trg_prevent_double_booking` - Prevents duplicate appointments
4. `trg_update_appointment_timestamp` - Updates timestamp on changes
5. `trg_audit_patients` - Logs patient changes
