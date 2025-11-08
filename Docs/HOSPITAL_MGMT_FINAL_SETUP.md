# Hospital Management System - Final Setup (hospital_mgmt)

## ✅ Current Configuration

**Database:** `hospital_mgmt`
**Schema:** `hospital`
**Backend:** Connected to `hospital_mgmt`
**Frontend:** http://localhost:5173
**Backend API:** http://localhost:5000/api

---

## 🎯 Active Triggers in hospital_mgmt

### 1. Billing Trigger ✅
**Status:** ACTIVE and WORKING
**Function:** `hospital.create_billing_for_appointment()`
**Trigger:** `trg_create_billing_on_appointment`
**Action:** Auto-creates bill when appointment is booked

**Test:**
```sql
-- Book appointment via web app, then check:
SELECT 
    a.appointment_id,
    a.appointment_date,
    b.bill_id,
    b.total_amount
FROM hospital.appointments a
LEFT JOIN hospital.billing b ON b.appointment_id = a.appointment_id
ORDER BY a.appointment_id DESC
LIMIT 5;
```

**Expected:** Every new appointment should have a bill_id

---

## 📊 Database Tables in hospital_mgmt

All tables are in the `hospital` schema:

```sql
-- List all tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'hospital'
ORDER BY table_name;
```

**Tables:**
1. admissions
2. appointments
3. audit_log
4. billing
5. departments
6. doctors
7. medical_records
8. patients
9. prescriptions
10. staff
11. users

---

## 🔧 Quick Verification Commands

### Check Trigger Status
```sql
\c hospital_mgmt

SELECT 
    trigger_name,
    event_object_table,
    action_timing
FROM information_schema.triggers
WHERE trigger_schema = 'hospital'
ORDER BY event_object_table;
```

### Check Recent Data
```sql
-- Recent appointments with bills
SELECT 
    a.appointment_id,
    CONCAT(p.first_name, ' ', p.last_name) as patient,
    a.appointment_date,
    a.appointment_time,
    b.bill_id,
    b.total_amount,
    b.payment_status
FROM hospital.appointments a
JOIN hospital.patients p ON a.patient_id = p.patient_id
LEFT JOIN hospital.billing b ON b.appointment_id = a.appointment_id
ORDER BY a.appointment_id DESC
LIMIT 10;
```

### Check Data Counts
```sql
SELECT 
    'Patients' as table_name, COUNT(*) as count FROM hospital.patients
UNION ALL
SELECT 'Doctors', COUNT(*) FROM hospital.doctors
UNION ALL
SELECT 'Appointments', COUNT(*) FROM hospital.appointments
UNION ALL
SELECT 'Billing', COUNT(*) FROM hospital.billing
UNION ALL
SELECT 'Admissions', COUNT(*) FROM hospital.admissions;
```

---

## 🧪 Complete Functionality Test

### Test 1: Appointment → Billing Trigger
1. Web App → Appointments → "Book Appointment"
2. Fill form and submit
3. Go to Billing → Click "Refresh"
4. **Expected:** New bill appears

**Verify in pgAdmin:**
```sql
SELECT * FROM hospital.billing 
WHERE appointment_id = (
    SELECT MAX(appointment_id) FROM hospital.appointments
);
```

### Test 2: Add Patient
1. Web App → Patients → "Add Patient"
2. Fill form and submit
3. **Expected:** Success message

**Verify in pgAdmin:**
```sql
SELECT * FROM hospital.patients 
ORDER BY patient_id DESC 
LIMIT 1;
```

### Test 3: Mark Bill as Paid
1. Web App → Billing → Click "Mark Paid" on pending bill
2. **Expected:** Status changes to "Paid"

**Verify in pgAdmin:**
```sql
SELECT bill_id, payment_status, payment_date 
FROM hospital.billing 
WHERE payment_status = 'Paid'
ORDER BY bill_id DESC 
LIMIT 1;
```

---

## 🔍 Troubleshooting

### Issue: Changes not reflecting in pgAdmin
**Solution:** Make sure you're connected to `hospital_mgmt` database in pgAdmin
- Check bottom of pgAdmin: Should show `hospital_mgmt > Schemas > hospital`

### Issue: Trigger not firing
**Check:**
```sql
\c hospital_mgmt

-- Check if trigger exists
SELECT trigger_name 
FROM information_schema.triggers 
WHERE trigger_schema = 'hospital' 
AND trigger_name = 'trg_create_billing_on_appointment';
```

**Re-run setup if needed:**
```bash
psql -U postgres -f db/setup_hospital_mgmt_triggers.sql
```

### Issue: Backend not connecting
**Check `.env` file:**
```
DB_NAME=hospital_mgmt  ← Must be this
```

**Restart backend:**
```bash
cd server
npm start
```

---

## 📝 Current Data Summary

Based on your pgAdmin screenshot:
- **Patients:** 9 (IDs 1-9)
- **Billing:** 2 records (Carol Miller, Emma Taylor - both Paid)
- **Schema:** hospital
- **Database:** hospital_mgmt

---

## ✅ Final Checklist

- [x] Backend connected to `hospital_mgmt`
- [x] Billing trigger installed and tested
- [x] `appointment_id` column added to billing table
- [x] Trigger creates bills automatically
- [x] Web app CRUD operations working
- [x] Data synced between web app and pgAdmin

---

## 🚀 You're All Set!

**Everything is now configured for `hospital_mgmt` database.**

**To verify everything works:**
1. Book an appointment in web app
2. Go to Billing page → Click Refresh
3. Check pgAdmin → You should see the new bill

**The trigger is working and all changes will now reflect in the `hospital_mgmt` database that you're viewing in pgAdmin!**
