# Database Schema Documentation

## Entity Relationship Overview

```
┌─────────────────┐
│  DEPARTMENTS    │
└────────┬────────┘
         │
         │ (1:N)
         │
    ┌────┴─────┬──────────┬──────────┐
    │          │          │          │
┌───▼────┐ ┌──▼────┐ ┌───▼────┐ ┌──▼────┐
│DOCTORS │ │ STAFF │ │ ROOMS  │ │       │
└───┬────┘ └───────┘ └───┬────┘ │       │
    │                    │       │       │
    │ (1:N)         (1:N)│       │       │
    │                    │       │       │
┌───▼──────────┐    ┌────▼───────────┐  │
│ APPOINTMENTS │    │  ADMISSIONS    │  │
└───┬──────────┘    └────┬───────────┘  │
    │                    │               │
    │ (N:1)         (1:1)│               │
    │                    │               │
┌───▼────────┐      ┌────▼────────┐     │
│  PATIENTS  │◄─────┤   BILLING   │◄────┘
└───┬────────┘      └─────────────┘
    │
    │ (1:N)
    │
┌───▼──────────────┐
│ MEDICAL_RECORDS  │
└───┬──────────────┘
    │
    │ (1:N)
    │
┌───▼──────────────┐
│  PRESCRIPTIONS   │
└──────────────────┘
```

## Tables

### 1. departments
**Purpose**: Store hospital department information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| department_id | SERIAL | PRIMARY KEY | Unique identifier |
| department_name | VARCHAR(100) | NOT NULL, UNIQUE | Department name |
| location | VARCHAR(100) | | Physical location |
| contact_extension | VARCHAR(20) | | Phone extension |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 2. doctors
**Purpose**: Store doctor profiles and information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| doctor_id | SERIAL | PRIMARY KEY | Unique identifier |
| first_name | VARCHAR(50) | NOT NULL | First name |
| last_name | VARCHAR(50) | NOT NULL | Last name |
| specialization | VARCHAR(100) | | Medical specialization |
| phone | VARCHAR(15) | UNIQUE | Contact number |
| email | VARCHAR(100) | UNIQUE | Email address |
| department_id | INT | FK → departments | Department reference |
| consultation_fee | DECIMAL(10,2) | CHECK >= 0 | Consultation charges |
| years_of_experience | INT | CHECK >= 0 | Experience years |
| joining_date | DATE | DEFAULT TODAY | Joining date |
| is_available | BOOLEAN | DEFAULT TRUE | Availability status |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 3. patients
**Purpose**: Store patient records and personal information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| patient_id | SERIAL | PRIMARY KEY | Unique identifier |
| first_name | VARCHAR(50) | NOT NULL | First name |
| last_name | VARCHAR(50) | NOT NULL | Last name |
| date_of_birth | DATE | NOT NULL | Birth date |
| gender | CHAR(1) | CHECK (M/F/O) | Gender |
| blood_group | VARCHAR(5) | | Blood type |
| phone | VARCHAR(15) | | Contact number |
| email | VARCHAR(100) | | Email address |
| address | TEXT | | Residential address |
| emergency_contact_name | VARCHAR(100) | | Emergency contact |
| emergency_contact_phone | VARCHAR(15) | | Emergency phone |
| registration_date | DATE | DEFAULT TODAY | Registration date |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 4. appointments
**Purpose**: Manage patient appointments with doctors

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| appointment_id | SERIAL | PRIMARY KEY | Unique identifier |
| patient_id | INT | FK → patients, NOT NULL | Patient reference |
| doctor_id | INT | FK → doctors, NOT NULL | Doctor reference |
| appointment_date | DATE | NOT NULL | Appointment date |
| appointment_time | TIME | NOT NULL | Appointment time |
| status | VARCHAR(20) | CHECK, DEFAULT 'Scheduled' | Status |
| reason_for_visit | TEXT | | Visit reason |
| notes | TEXT | | Additional notes |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW | Update timestamp |

**Unique Constraint**: (doctor_id, appointment_date, appointment_time)

### 5. medical_records
**Purpose**: Store medical visit records and diagnoses

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| record_id | SERIAL | PRIMARY KEY | Unique identifier |
| patient_id | INT | FK → patients, NOT NULL | Patient reference |
| doctor_id | INT | FK → doctors, NOT NULL | Doctor reference |
| visit_date | DATE | NOT NULL, DEFAULT TODAY | Visit date |
| symptoms | TEXT | | Patient symptoms |
| diagnosis | TEXT | | Medical diagnosis |
| treatment | TEXT | | Treatment plan |
| follow_up_date | DATE | | Follow-up date |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 6. prescriptions
**Purpose**: Store medicine prescriptions

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| prescription_id | SERIAL | PRIMARY KEY | Unique identifier |
| record_id | INT | FK → medical_records, NOT NULL | Record reference |
| medicine_name | VARCHAR(100) | NOT NULL | Medicine name |
| dosage | VARCHAR(50) | | Dosage amount |
| frequency | VARCHAR(50) | | Frequency |
| duration_days | INT | CHECK > 0 | Duration in days |
| instructions | TEXT | | Special instructions |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 7. rooms
**Purpose**: Manage hospital room inventory

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| room_id | SERIAL | PRIMARY KEY | Unique identifier |
| room_number | VARCHAR(20) | NOT NULL, UNIQUE | Room number |
| room_type | VARCHAR(50) | CHECK (types) | Room type |
| department_id | INT | FK → departments | Department reference |
| is_available | BOOLEAN | DEFAULT TRUE | Availability |
| charges_per_day | DECIMAL(10,2) | CHECK >= 0 | Daily charges |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

**Room Types**: General Ward, Private, Semi-Private, ICU, Emergency

### 8. admissions
**Purpose**: Track patient admissions and discharges

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| admission_id | SERIAL | PRIMARY KEY | Unique identifier |
| patient_id | INT | FK → patients, NOT NULL | Patient reference |
| doctor_id | INT | FK → doctors, NOT NULL | Doctor reference |
| room_id | INT | FK → rooms | Room reference |
| admission_date | DATE | NOT NULL, DEFAULT TODAY | Admission date |
| discharge_date | DATE | | Discharge date |
| reason | TEXT | | Admission reason |
| status | VARCHAR(20) | CHECK, DEFAULT 'Admitted' | Status |
| discharge_summary | TEXT | | Discharge summary |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

**Status Values**: Admitted, Discharged, Transferred

### 9. billing
**Purpose**: Manage patient billing and payments

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| bill_id | SERIAL | PRIMARY KEY | Unique identifier |
| patient_id | INT | FK → patients, NOT NULL | Patient reference |
| admission_id | INT | FK → admissions | Admission reference |
| consultation_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 | Consultation fees |
| medicine_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 | Medicine costs |
| room_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 | Room charges |
| test_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 | Test charges |
| other_charges | DECIMAL(10,2) | DEFAULT 0, CHECK >= 0 | Other charges |
| total_amount | DECIMAL(10,2) | GENERATED (sum) | Total amount |
| payment_status | VARCHAR(20) | CHECK, DEFAULT 'Pending' | Payment status |
| bill_date | DATE | DEFAULT TODAY | Bill date |
| payment_date | DATE | | Payment date |
| payment_method | VARCHAR(50) | | Payment method |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

**Payment Status**: Pending, Paid, Partial, Cancelled

### 10. staff
**Purpose**: Store hospital staff information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| staff_id | SERIAL | PRIMARY KEY | Unique identifier |
| first_name | VARCHAR(50) | NOT NULL | First name |
| last_name | VARCHAR(50) | NOT NULL | Last name |
| role | VARCHAR(50) | NOT NULL | Job role |
| department_id | INT | FK → departments | Department reference |
| phone | VARCHAR(15) | | Contact number |
| email | VARCHAR(100) | UNIQUE | Email address |
| shift_timing | VARCHAR(50) | | Shift schedule |
| joining_date | DATE | DEFAULT TODAY | Joining date |
| created_at | TIMESTAMP | DEFAULT NOW | Creation timestamp |

### 11. audit_log
**Purpose**: Track all changes to patient records

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| log_id | SERIAL | PRIMARY KEY | Unique identifier |
| table_name | VARCHAR(50) | NOT NULL | Table name |
| operation | VARCHAR(10) | NOT NULL | Operation type |
| record_id | INT | | Record ID |
| old_data | JSONB | | Old data (JSON) |
| new_data | JSONB | | New data (JSON) |
| changed_by | VARCHAR(100) | | User who changed |
| changed_at | TIMESTAMP | DEFAULT NOW | Change timestamp |

## Indexes

- `idx_appointments_date` - ON appointments(appointment_date)
- `idx_appointments_doctor` - ON appointments(doctor_id)
- `idx_appointments_patient` - ON appointments(patient_id)
- `idx_patients_name` - ON patients(first_name, last_name)
- `idx_doctors_specialization` - ON doctors(specialization)
- `idx_medical_records_patient` - ON medical_records(patient_id)
- `idx_billing_patient` - ON billing(patient_id)
- `idx_admissions_status` - ON admissions(status)

## Relationships

1. **departments → doctors** (1:N)
2. **departments → staff** (1:N)
3. **departments → rooms** (1:N)
4. **doctors → appointments** (1:N)
5. **patients → appointments** (1:N)
6. **patients → medical_records** (1:N)
7. **patients → admissions** (1:N)
8. **patients → billing** (1:N)
9. **medical_records → prescriptions** (1:N)
10. **rooms → admissions** (1:N)
11. **admissions → billing** (1:1)
