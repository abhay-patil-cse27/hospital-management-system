# Custom Schema Setup Guide

All database objects will be created in the `hospital` schema instead of the default `public` schema.

## Benefits of Using Custom Schema

✅ **Organization**: Keeps hospital system separate from other database objects  
✅ **Security**: Easier to manage permissions  
✅ **Clarity**: Clear namespace for all hospital-related objects  
✅ **Best Practice**: Professional database design

## Setup Instructions

### Option 1: Using pgAdmin 4 (Recommended for You)

1. **Open Query Tool** for `hospital_mgmt` database
2. **Run each file in order** by opening and executing:

   **Step 1: Create Schema**
   - Open `00_create_schema.sql`
   - Execute (F5)
   - You should see: "Schema 'hospital' created successfully!"

   **Step 2: Create Tables**
   - Open `01_create_tables.sql`
   - Execute (F5)
   - You should see: "Tables created successfully!"

   **Step 3: Create Indexes**
   - Open `02_create_indexes.sql`
   - Execute (F5)

   **Step 4: Create Functions**
   - Open `03_create_functions.sql`
   - Execute (F5)

   **Step 5: Create Triggers**
   - Open `04_create_triggers.sql`
   - Execute (F5)

   **Step 6: Create Views**
   - Open `05_create_views.sql`
   - Execute (F5)

   **Step 7: Insert Sample Data**
   - Open `06_insert_sample_data.sql`
   - Execute (F5)

3. **Verify Setup**:
   - In pgAdmin, expand `hospital_mgmt` database
   - You should see a new schema called `hospital`
   - Expand `hospital` → `Tables` to see all 11 tables
   - Expand `hospital` → `Functions` to see all functions
   - Expand `hospital` → `Views` to see all views

### Option 2: Using Command Line

```cmd
cd db
psql -U postgres -d hospital_mgmt -f 00_create_schema.sql
psql -U postgres -d hospital_mgmt -f 01_create_tables.sql
psql -U postgres -d hospital_mgmt -f 02_create_indexes.sql
psql -U postgres -d hospital_mgmt -f 03_create_functions.sql
psql -U postgres -d hospital_mgmt -f 04_create_triggers.sql
psql -U postgres -d hospital_mgmt -f 05_create_views.sql
psql -U postgres -d hospital_mgmt -f 06_insert_sample_data.sql
```

### Option 3: Automated Script

```cmd
cd db
setup_all.bat
```
When prompted:
- Username: `postgres`
- Database: `hospital_mgmt`

## Schema Structure

After setup, your database will look like this:

```
hospital_mgmt (database)
├── public (schema) - empty
└── hospital (schema) - all objects here
    ├── Tables (11)
    │   ├── departments
    │   ├── doctors
    │   ├── patients
    │   ├── appointments
    │   ├── medical_records
    │   ├── prescriptions
    │   ├── rooms
    │   ├── admissions
    │   ├── billing
    │   ├── staff
    │   └── audit_log
    ├── Functions (11)
    │   ├── book_appointment()
    │   ├── discharge_patient()
    │   ├── get_available_slots()
    │   └── ... (8 more)
    ├── Views (7)
    │   ├── todays_appointments
    │   ├── current_admissions
    │   ├── pending_bills
    │   └── ... (4 more)
    └── Triggers (5)
```

## Querying the Schema

When querying in pgAdmin or psql, you have two options:

### Option 1: Set Search Path (Recommended)
```sql
SET search_path TO hospital, public;

-- Now you can query without schema prefix
SELECT * FROM departments;
SELECT * FROM patients;
```

### Option 2: Use Schema Prefix
```sql
-- Query with schema prefix
SELECT * FROM hospital.departments;
SELECT * FROM hospital.patients;
```

## Node.js Configuration

The backend is already configured to use the `hospital` schema automatically via the connection pool in `server/config/db.js`:

```javascript
const pool = new Pool({
  // ... other config
  options: '-c search_path=hospital,public'
});
```

This means your Node.js application will automatically look in the `hospital` schema first.

## Verification Queries

After setup, run these in pgAdmin Query Tool to verify:

```sql
-- Check schema exists
SELECT schema_name FROM information_schema.schemata 
WHERE schema_name = 'hospital';

-- List all tables in hospital schema
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'hospital';

-- Count records in each table
SET search_path TO hospital, public;

SELECT 'departments' as table_name, COUNT(*) FROM departments
UNION ALL SELECT 'doctors', COUNT(*) FROM doctors
UNION ALL SELECT 'patients', COUNT(*) FROM patients
UNION ALL SELECT 'appointments', COUNT(*) FROM appointments;
```

Expected results:
- Departments: 6
- Doctors: 7
- Patients: 8
- Appointments: 8

## Troubleshooting

### Issue: "schema hospital does not exist"
**Solution**: Run `00_create_schema.sql` first

### Issue: "relation does not exist"
**Solution**: Set search path or use schema prefix:
```sql
SET search_path TO hospital, public;
```

### Issue: Can't see tables in pgAdmin
**Solution**: Refresh the database tree (right-click → Refresh)

## Next Steps

After successful schema setup:
1. ✅ Verify all tables exist in `hospital` schema
2. ✅ Update `server/.env` with database name: `DB_NAME=hospital_mgmt`
3. ✅ Start the backend: `cd server && npm run dev`
4. ✅ Test the API endpoints

Your database is now properly organized with a custom schema! 🎉
