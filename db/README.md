# Database Setup Guide

This folder contains all SQL scripts to set up the Hospital Management System database.

## Execution Order

Run the SQL files in the following order:

### 1. **00_setup_database.sql** (Optional)
Creates the database and user (if needed).
```bash
psql -U postgres -f 00_setup_database.sql
```

### 2. **01_create_tables.sql**
Creates all database tables with proper constraints and relationships.
```bash
psql -U postgres -d hospital_db -f 01_create_tables.sql
```

### 3. **02_create_indexes.sql**
Creates indexes for better query performance.
```bash
psql -U postgres -d hospital_db -f 02_create_indexes.sql
```

### 4. **03_create_functions.sql**
Creates stored procedures and functions.
```bash
psql -U postgres -d hospital_db -f 03_create_functions.sql
```

### 5. **04_create_triggers.sql**
Creates database triggers for automation.
```bash
psql -U postgres -d hospital_db -f 04_create_triggers.sql
```

### 6. **05_create_views.sql**
Creates database views for common queries.
```bash
psql -U postgres -d hospital_db -f 05_create_views.sql
```

### 7. **06_insert_sample_data.sql**
Inserts sample data for testing.
```bash
psql -U postgres -d hospital_db -f 06_insert_sample_data.sql
```

## Quick Setup (All at Once)

Run all scripts in order:
```bash
cd db
psql -U postgres -d hospital_mgmt -f 00_create_schema.sql
psql -U postgres -d hospital_mgmt -f 01_create_tables.sql
psql -U postgres -d hospital_mgmt -f 02_create_indexes.sql
psql -U postgres -d hospital_mgmt -f 03_create_functions.sql
psql -U postgres -d hospital_mgmt -f 04_create_triggers.sql
psql -U postgres -d hospital_mgmt -f 05_create_views.sql
psql -U postgres -d hospital_mgmt -f 06_insert_sample_data.sql
```

## File Descriptions

| File | Description |
|------|-------------|
| `00_setup_database.sql` | Database and user creation |
| `01_create_tables.sql` | All table schemas |
| `02_create_indexes.sql` | Performance indexes |
| `03_create_functions.sql` | Stored procedures and functions |
| `04_create_triggers.sql` | Automated triggers |
| `05_create_views.sql` | Database views |
| `06_insert_sample_data.sql` | Sample test data |

## Database Schema Overview

### Core Tables
- **departments** - Hospital departments
- **doctors** - Doctor profiles
- **patients** - Patient records
- **appointments** - Appointment scheduling
- **medical_records** - Medical visit records
- **prescriptions** - Medicine prescriptions
- **rooms** - Hospital rooms
- **admissions** - Patient admissions
- **billing** - Billing information
- **staff** - Hospital staff
- **audit_log** - Audit trail

### Key Functions
- `book_appointment()` - Book appointments with validation
- `discharge_patient()` - Discharge patient and generate bill
- `get_available_slots()` - Get doctor's available time slots
- `search_patients()` - Search patients by name/phone/email
- `get_patient_history()` - Get patient medical history

### Views
- `todays_appointments` - Today's scheduled appointments
- `current_admissions` - Currently admitted patients
- `pending_bills` - Unpaid bills
- `doctor_statistics` - Doctor performance stats
- `patient_summary` - Patient summary with counts
- `available_rooms` - Available rooms by type

## Verification

After running all scripts, verify the setup:

```sql
-- Check tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' AND table_type = 'BASE TABLE';

-- Check functions
SELECT routine_name FROM information_schema.routines 
WHERE routine_schema = 'public' AND routine_type = 'FUNCTION';

-- Check views
SELECT table_name FROM information_schema.views 
WHERE table_schema = 'public';

-- Check sample data
SELECT 'Departments' as table_name, COUNT(*) as count FROM departments
UNION ALL SELECT 'Doctors', COUNT(*) FROM doctors
UNION ALL SELECT 'Patients', COUNT(*) FROM patients
UNION ALL SELECT 'Appointments', COUNT(*) FROM appointments;
```

## Troubleshooting

### Permission Denied
```sql
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_user;
```

### Function Already Exists
Use `CREATE OR REPLACE FUNCTION` or drop first:
```sql
DROP FUNCTION IF EXISTS function_name CASCADE;
```

### Reset Database
To start fresh:
```bash
psql -U postgres -d hospital_db -f 01_create_tables.sql
```
(This will drop and recreate all tables)

## Notes

- Always backup your database before running scripts
- Modify sample data as needed for your testing
- Update passwords and sensitive data in production
- Review and adjust constraints based on your requirements
