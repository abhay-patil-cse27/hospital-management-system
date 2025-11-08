# Hospital Management System - Database Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Database Schema](#database-schema)
3. [Tables Structure](#tables-structure)
4. [Stored Functions](#stored-functions)
5. [Triggers](#triggers)
6. [Views](#views)
7. [Indexes](#indexes)
8. [Key Features](#key-features)

---

## 🏥 Overview

**Database Name:** `hospital_mgmt`  
**Schema:** `hospital`  
**Database Type:** PostgreSQL  
**Purpose:** Complete hospital management system with patient records, appointments, billing, admissions, and staff management

### Architecture Highlights
- Custom schema isolation (`hospital`)
- Automated billing generation
- Room availability management
- Audit logging for patient records
- Comprehensive stored procedures
- Real-time data views

---

## 🗄️ Database Schema

### Schema Setup
```sql
CREATE SCHEMA IF NOT EXISTS hospital;
SET search_path TO hospital, public;
```

The database uses a custom `hospital` schema to isolate all hospital-related tables from the public schema.

---

## 📊 Tables Structure

### 1. **Departments**
Stores hospital department information.

| Column | Type | Constraints |
|--------|------|-------------|
| department_id | SERIAL | PRIMARY KEY |
| department_name | VARCHAR(100) | NOT NULL, UNIQUE |
| location | VARCHAR(100) | |
| contact_extension | VARCHAR(20) | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Organize hospital into functional departments (Cardiology, Neurology, etc.)

---

### 2. **Doctors**
Stores doctor information and credentials.

| Column | Type | Constraints |
|--------|------|-------------|
| doctor_id | SERIAL | PRIMARY KEY |
| first_name | VARCHAR(50) | NOT NULL |
| last_name | VARCHAR(50) | NOT NULL |
| specialization | VARCHAR(100) | |
| phone | VARCHAR(15) | UNIQUE |
| email | VARCHAR(100) | UNIQUE |
| department_id | INT | FK → departments |
| consultation_fee | DECIMAL(10,2) | CHECK >= 0 |
| years_of_experience | INT | CHECK >= 0 |
| joining_date | DATE | DEFAULT CURRENT_DATE |
| is_available | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Key Features:**
- Tracks doctor availability
- Links to departments
- Stores consultation fees for billing

---

### 3. **Patients**
Stores patient demographic and contact information.

| Column | Type | Constraints |
|--------|------|-------------|
| patient_id | SERIAL | PRIMARY KEY |
| first_name | VARCHAR(50) | NOT NULL |
| last_name | VARCHAR(50) | NOT NULL |
| date_of_birth | DATE | NOT NULL |
| gender | CHAR(1) | CHECK IN ('M', 'F', 'O') |
| blood_group | VARCHAR(5) | |
| phone | VARCHAR(15) | |
| email | VARCHAR(100) | |
| address | TEXT | |
| emergency_contact_name | VARCHAR(100) | |
| emergency_contact_phone | VARCHAR(15) | |
| registration_date | DATE | DEFAULT CURRENT_DATE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Key Features:**
- Complete patient demographics
- Emergency contact information
- Blood group tracking

---

### 4. **Appointments**
Manages patient appointments with doctors.

| Column | Type | Constraints |
|--------|------|-------------|
| appointment_id | SERIAL | PRIMARY KEY |
| patient_id | INT | FK → patients, NOT NULL |
| doctor_id | INT | FK → doctors, NOT NULL |
| appointment_date | DATE | NOT NULL |
| appointment_time | TIME | NOT NULL |
| status | VARCHAR(20) | CHECK IN ('Scheduled', 'Completed', 'Cancelled', 'No-Show') |
| reason_for_visit | TEXT | |
| notes | TEXT | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Unique Constraint:** (doctor_id, appointment_date, appointment_time)

**Key Features:**
- Prevents double booking
- Auto-generates billing on creation
- Tracks appointment status

---

### 5. **Medical Records**
Stores patient visit history and diagnoses.

| Column | Type | Constraints |
|--------|------|-------------|
| record_id | SERIAL | PRIMARY KEY |
| patient_id | INT | FK → patients, NOT NULL |
| doctor_id | INT | FK → doctors, NOT NULL |
| visit_date | DATE | DEFAULT CURRENT_DATE |
| symptoms | TEXT | |
| diagnosis | TEXT | |
| treatment | TEXT | |
| follow_up_date | DATE | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Complete medical history tracking

---

### 6. **Prescriptions**
Stores medication prescriptions linked to medical records.

| Column | Type | Constraints |
|--------|------|-------------|
| prescription_id | SERIAL | PRIMARY KEY |
| record_id | INT | FK → medical_records, NOT NULL |
| medicine_name | VARCHAR(100) | NOT NULL |
| dosage | VARCHAR(50) | |
| frequency | VARCHAR(50) | |
| duration_days | INT | CHECK > 0 |
| instructions | TEXT | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

### 7. **Rooms**
Manages hospital room inventory.

| Column | Type | Constraints |
|--------|------|-------------|
| room_id | SERIAL | PRIMARY KEY |
| room_number | VARCHAR(20) | NOT NULL, UNIQUE |
| room_type | VARCHAR(50) | CHECK IN ('General Ward', 'Private', 'Semi-Private', 'ICU', 'Emergency') |
| department_id | INT | FK → departments |
| is_available | BOOLEAN | DEFAULT TRUE |
| charges_per_day | DECIMAL(10,2) | CHECK >= 0 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Key Features:**
- Real-time availability tracking
- Automatic updates via triggers

---

### 8. **Admissions**
Tracks patient hospital admissions.

| Column | Type | Constraints |
|--------|------|-------------|
| admission_id | SERIAL | PRIMARY KEY |
| patient_id | INT | FK → patients, NOT NULL |
| doctor_id | INT | FK → doctors, NOT NULL |
| room_id | INT | FK → rooms |
| admission_date | DATE | DEFAULT CURRENT_DATE |
| discharge_date | DATE | |
| reason | TEXT | |
| status | VARCHAR(20) | CHECK IN ('Admitted', 'Discharged', 'Transferred') |
| discharge_summary | TEXT | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Check Constraint:** discharge_date >= admission_date

**Key Features:**
- Auto-updates room availability
- Calculates room charges on discharge

---

### 9. **Billing** ⭐
Comprehensive billing system with auto-calculation.

| Column | Type | Constraints |
|--------|------|-------------|
| bill_id | SERIAL | PRIMARY KEY |
| patient_id | INT | FK → patients, NOT NULL |
| admission_id | INT | FK → admissions |
| appointment_id | INT | FK → appointments |
| consultation_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 |
| medicine_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 |
| room_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 |
| test_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 |
| other_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 |
| total_amount | DECIMAL(10,2) | **GENERATED ALWAYS AS (sum of all charges) STORED** |
| payment_status | VARCHAR(20) | CHECK IN ('Pending', 'Paid', 'Partial', 'Cancelled') |
| bill_date | DATE | DEFAULT CURRENT_DATE |
| payment_date | DATE | |
| payment_method | VARCHAR(50) | |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Key Features:**
- Auto-calculated total_amount (computed column)
- Auto-generated on appointment creation
- Links to both appointments and admissions

---

### 10. **Staff**
Hospital staff management.

| Column | Type | Constraints |
|--------|------|-------------|
| staff_id | SERIAL | PRIMARY KEY |
| first_name | VARCHAR(50) | NOT NULL |
| last_name | VARCHAR(50) | NOT NULL |
| role | VARCHAR(50) | NOT NULL |
| department_id | INT | FK → departments |
| phone | VARCHAR(15) | |
| email | VARCHAR(100) | UNIQUE |
| shift_timing | VARCHAR(50) | |
| joining_date | DATE | DEFAULT CURRENT_DATE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

### 11. **Audit Log**
Tracks all changes to patient records.

| Column | Type | Constraints |
|--------|------|-------------|
| log_id | SERIAL | PRIMARY KEY |
| table_name | VARCHAR(50) | NOT NULL |
| operation | VARCHAR(10) | NOT NULL |
| record_id | INT | |
| old_data | JSONB | |
| new_data | JSONB | |
| changed_by | VARCHAR(100) | |
| changed_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Complete audit trail for compliance and security

---

## ⚙️ Stored Functions

### 1. **book_appointment()**
Books a new appointment with validation.

```sql
book_appointment(
    p_patient_id INT,
    p_doctor_id INT,
    p_appointment_date DATE,
    p_appointment_time TIME,
    p_reason TEXT
) RETURNS INT
```

**Features:**
- Checks doctor availability
- Prevents double booking
- Returns appointment_id

---

### 2. **calculate_room_charges()**
Calculates room charges based on stay duration.

```sql
calculate_room_charges(p_admission_id INT) RETURNS DECIMAL
```

**Logic:** Days stayed × Daily room rate

---

### 3. **discharge_patient()**
Handles complete patient discharge process.

```sql
discharge_patient(
    p_admission_id INT,
    p_discharge_summary TEXT,
    p_medicine_charges DECIMAL DEFAULT 0,
    p_test_charges DECIMAL DEFAULT 0,
    p_other_charges DECIMAL DEFAULT 0
) RETURNS INT
```

**Automated Actions:**
1. Updates admission status to 'Discharged'
2. Calculates room charges
3. Creates comprehensive bill
4. Marks room as available
5. Returns bill_id

---

### 4. **get_patient_history()**
Retrieves complete patient medical history.

```sql
get_patient_history(p_patient_id INT)
RETURNS TABLE (
    visit_date DATE,
    doctor_name TEXT,
    diagnosis TEXT,
    treatment TEXT,
    medicines TEXT
)
```

---

### 5. **get_doctor_schedule()**
Gets doctor's schedule for a specific date.

```sql
get_doctor_schedule(p_doctor_id INT, p_date DATE)
RETURNS TABLE (
    appointment_time TIME,
    patient_name TEXT,
    reason TEXT,
    status VARCHAR
)
```

---

### 6. **get_available_slots()**
Returns available appointment slots for a doctor.

```sql
get_available_slots(p_doctor_id INT, p_date DATE)
RETURNS TABLE(time_slot TIME)
```

**Logic:** 
- Working hours: 9:00 AM - 5:00 PM
- Slot duration: 30 minutes
- Excludes booked slots

---

### 7. **calculate_age()**
Calculates patient age from birth date.

```sql
calculate_age(birth_date DATE) RETURNS INT
```

---

### 8. **search_patients()**
Searches patients by name, phone, or email.

```sql
search_patients(search_term VARCHAR)
RETURNS TABLE(
    patient_id INT,
    patient_name TEXT,
    phone VARCHAR,
    email VARCHAR,
    blood_group VARCHAR
)
```

---

### 9. **get_appointment_reminders()**
Gets upcoming appointments for reminders.

```sql
get_appointment_reminders(days_ahead INT DEFAULT 1)
RETURNS TABLE(
    appointment_id INT,
    patient_name TEXT,
    patient_phone VARCHAR,
    patient_email VARCHAR,
    doctor_name TEXT,
    appointment_date DATE,
    appointment_time TIME
)
```

---

### 10. **update_appointment_status()**
Updates appointment status with notes.

```sql
update_appointment_status(
    p_appointment_id INT,
    p_new_status VARCHAR,
    p_notes TEXT DEFAULT NULL
) RETURNS BOOLEAN
```

---

### 11. **get_department_statistics()**
Returns statistics for all departments.

```sql
get_department_statistics()
RETURNS TABLE(
    department_name VARCHAR,
    total_doctors INT,
    total_staff INT,
    total_rooms INT,
    available_rooms INT
)
```

---

## 🔔 Triggers

### 1. **trg_update_appointment_timestamp**
**Table:** appointments  
**Event:** BEFORE UPDATE  
**Purpose:** Auto-updates `updated_at` timestamp

```sql
CREATE TRIGGER trg_update_appointment_timestamp
BEFORE UPDATE ON appointments
FOR EACH ROW
EXECUTE FUNCTION update_appointment_timestamp();
```

---

### 2. **trg_update_room_on_admission** ⭐
**Table:** admissions  
**Event:** AFTER INSERT OR UPDATE  
**Purpose:** Automatically manages room availability

**Logic:**
- On INSERT: Marks room as unavailable
- On UPDATE (discharge): Marks room as available

```sql
CREATE TRIGGER trg_update_room_on_admission
AFTER INSERT OR UPDATE ON admissions
FOR EACH ROW
EXECUTE FUNCTION update_room_availability();
```

---

### 3. **trg_audit_patients**
**Table:** patients  
**Event:** AFTER INSERT OR UPDATE OR DELETE  
**Purpose:** Logs all patient record changes to audit_log

```sql
CREATE TRIGGER trg_audit_patients
AFTER INSERT OR UPDATE OR DELETE ON patients
FOR EACH ROW
EXECUTE FUNCTION log_patient_changes();
```

**Captures:**
- INSERT: New patient data
- UPDATE: Old and new data
- DELETE: Deleted patient data

---

### 4. **trg_prevent_double_booking** ⭐
**Table:** appointments  
**Event:** BEFORE INSERT OR UPDATE  
**Purpose:** Prevents scheduling conflicts

**Validation:**
- Checks if doctor already has appointment at same date/time
- Excludes cancelled and no-show appointments
- Raises exception if conflict found

```sql
CREATE TRIGGER trg_prevent_double_booking
BEFORE INSERT OR UPDATE ON appointments
FOR EACH ROW
EXECUTE FUNCTION prevent_double_booking();
```

---

### 5. **trg_validate_billing**
**Table:** billing  
**Event:** BEFORE INSERT OR UPDATE  
**Purpose:** Ensures all charges are non-negative

```sql
CREATE TRIGGER trg_validate_billing
BEFORE INSERT OR UPDATE ON billing
FOR EACH ROW
EXECUTE FUNCTION validate_billing_amounts();
```

---

### 6. **trg_create_billing_on_appointment** ⭐⭐⭐
**Table:** appointments  
**Event:** AFTER INSERT  
**Purpose:** **Automatically creates billing record when appointment is booked**

**This is the most important trigger for the system!**

```sql
CREATE TRIGGER trg_create_billing_on_appointment
AFTER INSERT ON appointments
FOR EACH ROW
EXECUTE FUNCTION create_billing_for_appointment();
```

**Automated Process:**
1. New appointment is created
2. Trigger fires automatically
3. Fetches doctor's consultation fee
4. Creates billing record with:
   - Patient ID
   - Appointment ID
   - Consultation charges (from doctor's fee)
   - All other charges set to 0
   - Payment status: 'Pending'

**Example Flow:**
```
User books appointment → Trigger fires → Bill auto-created → User can pay later
```

---

## 👁️ Views

### 1. **todays_appointments**
Shows all appointments scheduled for today.

```sql
SELECT * FROM todays_appointments;
```

**Columns:** appointment_id, patient_name, doctor_name, specialization, appointment_time, status, reason_for_visit

---

### 2. **current_admissions**
Lists all currently admitted patients.

```sql
SELECT * FROM current_admissions;
```

**Columns:** admission_id, patient_name, doctor_name, room_number, room_type, admission_date, reason, status

---

### 3. **pending_bills**
Shows all unpaid or partially paid bills.

```sql
SELECT * FROM pending_bills;
```

**Columns:** bill_id, patient_name, phone, total_amount, bill_date, payment_status

---

### 4. **doctor_statistics**
Comprehensive statistics for each doctor.

```sql
SELECT * FROM doctor_statistics;
```

**Metrics:**
- Total appointments
- Completed appointments
- Medical records created

---

### 5. **patient_summary**
Overview of each patient's interaction with hospital.

```sql
SELECT * FROM patient_summary;
```

**Metrics:**
- Total appointments
- Total visits
- Total admissions
- Last appointment date

---

### 6. **available_rooms**
Lists all currently available rooms.

```sql
SELECT * FROM available_rooms;
```

---

### 7. **revenue_summary**
Monthly revenue breakdown.

```sql
SELECT * FROM revenue_summary;
```

**Metrics:**
- Consultation revenue
- Medicine revenue
- Room revenue
- Test revenue
- Total revenue
- Paid vs Pending amounts

---

## 🔍 Indexes

Performance optimization indexes:

```sql
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_patients_name ON patients(first_name, last_name);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_medical_records_patient ON medical_records(patient_id);
CREATE INDEX idx_billing_patient ON billing(patient_id);
CREATE INDEX idx_billing_appointment_id ON billing(appointment_id);
CREATE INDEX idx_admissions_status ON admissions(status);
```

**Purpose:** Faster queries on frequently accessed columns

---

## ✨ Key Features

### 1. **Automated Billing System** 🌟
- Bills auto-generated when appointments are created
- Consultation fees pulled from doctor's profile
- Total amount auto-calculated using computed column
- Supports multiple charge types

### 2. **Room Management** 🏨
- Real-time availability tracking
- Automatic status updates on admission/discharge
- Daily charge calculation
- Room type categorization

### 3. **Appointment System** 📅
- Double-booking prevention
- Doctor availability checking
- Status tracking (Scheduled, Completed, Cancelled, No-Show)
- Automatic timestamp updates

### 4. **Audit Trail** 📝
- Complete logging of patient record changes
- JSONB storage for old/new data comparison
- Timestamp tracking
- Compliance-ready

### 5. **Comprehensive Reporting** 📊
- Pre-built views for common queries
- Revenue analytics
- Doctor performance metrics
- Patient history tracking

### 6. **Data Integrity** 🔒
- Foreign key constraints
- Check constraints on amounts and dates
- Unique constraints preventing duplicates
- Cascading deletes where appropriate

---

## 🚀 Setup Instructions

### Quick Setup
```bash
# Windows
cd db
setup_all.bat

# Linux/Mac
cd db
chmod +x setup_all.sh
./setup_all.sh
```

### Manual Setup Order
1. `00_create_schema.sql` - Create hospital schema
2. `01_create_tables.sql` - Create all tables
3. `02_create_indexes.sql` - Add performance indexes
4. `03_create_functions.sql` - Create stored functions
5. `04_create_triggers.sql` - Create triggers
6. `05_create_views.sql` - Create views
7. `06_insert_sample_data.sql` - Add sample data
8. `07_create_billing_trigger.sql` - Add billing automation
9. `setup_hospital_mgmt_triggers.sql` - Verify triggers

---

## 📈 Database Statistics

- **Total Tables:** 11
- **Total Functions:** 11
- **Total Triggers:** 6
- **Total Views:** 7
- **Total Indexes:** 9

---

## 🎯 Use Cases

### For Patients:
- Book appointments online
- View medical history
- Check billing status
- Update contact information

### For Doctors:
- View daily schedule
- Access patient records
- Write prescriptions
- Track consultations

### For Administrators:
- Manage admissions
- Process billing
- Generate reports
- Monitor room availability
- Track revenue

### For Staff:
- Register new patients
- Schedule appointments
- Update room status
- Process payments

---

## 🔐 Security Features

1. **Schema Isolation:** Custom `hospital` schema separates data
2. **Audit Logging:** All patient changes tracked
3. **Data Validation:** Check constraints prevent invalid data
4. **Referential Integrity:** Foreign keys maintain relationships
5. **Computed Columns:** Prevent manual total_amount manipulation

---

## 📞 Support

For questions about the database structure or implementation, refer to:
- `db/DATABASE_SCHEMA.md` - Detailed schema documentation
- `db/README.md` - Setup instructions
- `db/SCHEMA_SETUP.md` - Configuration guide

---

**Last Updated:** 2024  
**Database Version:** 1.0  
**PostgreSQL Version:** 12+

---

## 🎓 Presentation Highlights

### Key Points to Mention:

1. **Automated Billing** - Saves time, reduces errors
2. **Smart Triggers** - Room management, double-booking prevention
3. **Comprehensive Audit** - Full compliance tracking
4. **Performance Optimized** - Strategic indexes for fast queries
5. **Data Integrity** - Multiple layers of validation
6. **Real-time Views** - Instant reporting capabilities
7. **Scalable Design** - Can handle growing hospital needs

### Demo Flow:
1. Show schema structure
2. Create appointment → Auto-generates bill
3. Admit patient → Room becomes unavailable
4. Discharge patient → Room available + Bill created
5. Show audit log tracking changes
6. Display revenue summary view

---

**End of Documentation**
