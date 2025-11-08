# Hospital Management System - Complete Setup Guide

## 🎯 Overview

This is a complete Hospital Management System with:
- **Backend API**: Node.js + Express.js
- **Database**: PostgreSQL with stored procedures, triggers, and views
- **Authentication**: JWT-based security
- **42 API Endpoints**: Full CRUD operations for all entities

---

## 📋 Prerequisites

Before you begin, ensure you have:

- ✅ **Node.js** v18 or higher ([Download](https://nodejs.org/))
- ✅ **PostgreSQL** 12 or higher ([Download](https://www.postgresql.org/download/))
- ✅ **Git** (optional, for cloning)
- ✅ **Postman** or similar API testing tool (optional)

---

## 🚀 Step-by-Step Setup

### Step 1: Database Setup

#### Option A: Automated Setup (Recommended)

**Windows:**
```cmd
cd db
setup_all.bat
```

**Linux/Mac:**
```bash
cd db
chmod +x setup_all.sh
./setup_all.sh
```

#### Option B: Manual Setup

```bash
cd db

# Run each script in order
psql -U postgres -d hospital_db -f 01_create_tables.sql
psql -U postgres -d hospital_db -f 02_create_indexes.sql
psql -U postgres -d hospital_db -f 03_create_functions.sql
psql -U postgres -d hospital_db -f 04_create_triggers.sql
psql -U postgres -d hospital_db -f 05_create_views.sql
psql -U postgres -d hospital_db -f 06_insert_sample_data.sql
```

**Note**: If `hospital_db` doesn't exist, create it first:
```sql
CREATE DATABASE hospital_db;
```

---

### Step 2: Backend Configuration

1. **Navigate to server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**

Edit `server/.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE
DB_NAME=hospital_db

# JWT Configuration (Already set with secure random key)
JWT_SECRET=5eba4b2c503e021ae7e9a111c1868112f45be29a9670eb09cded5eae2f103e694d8aad410a43fb90817ae815602756ce2038ace3fffdf8ae1fcd4961dc539b3a
JWT_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

**⚠️ Important**: Update `DB_PASSWORD` with your actual PostgreSQL password!

---

### Step 3: Start the Server

```bash
npm run dev
```

You should see:
```
========================================
🏥 Hospital Management System API
========================================
✓ Server running on port 5000
✓ Database connected successfully
✓ Environment: development
✓ API Base URL: http://localhost:5000/api
========================================
```

---

## 🧪 Testing the API

### Method 1: Using Postman (Recommended)

1. Open Postman
2. Click **Import**
3. Select `Hospital_API.postman_collection.json`
4. Set the `baseUrl` variable to `http://localhost:5000/api`

### Method 2: Using cURL

**Register a user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"email\":\"admin@hospital.com\",\"password\":\"admin123\"}"
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@hospital.com\",\"password\":\"admin123\"}"
```

**Get departments (with token):**
```bash
curl -X GET http://localhost:5000/api/departments \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📊 Verify Setup

### Check Database

```sql
-- Connect to database
psql -U postgres -d hospital_db

-- Check tables
\dt

-- Check sample data
SELECT 'Departments' as table_name, COUNT(*) FROM departments
UNION ALL SELECT 'Doctors', COUNT(*) FROM doctors
UNION ALL SELECT 'Patients', COUNT(*) FROM patients;

-- Should show:
-- Departments: 6
-- Doctors: 7
-- Patients: 8
```

### Check API Health

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Hospital Management System API is running",
  "timestamp": "2025-11-07T..."
}
```

---

## 🎯 Quick Test Workflow

### 1. Register & Login
```bash
# Register
POST /api/auth/register
{
  "username": "testuser",
  "email": "test@hospital.com",
  "password": "test123"
}

# Login (save the token)
POST /api/auth/login
{
  "email": "test@hospital.com",
  "password": "test123"
}
```

### 2. Get Dashboard Stats
```bash
GET /api/dashboard/stats
Authorization: Bearer YOUR_TOKEN
```

### 3. List Patients
```bash
GET /api/patients?page=1&limit=10
Authorization: Bearer YOUR_TOKEN
```

### 4. Book an Appointment
```bash
POST /api/appointments/book
Authorization: Bearer YOUR_TOKEN
{
  "patient_id": 1,
  "doctor_id": 1,
  "appointment_date": "2025-11-10",
  "appointment_time": "10:00:00",
  "reason_for_visit": "Regular checkup"
}
```

### 5. Get Available Slots
```bash
GET /api/doctors/1/available-slots/2025-11-10
Authorization: Bearer YOUR_TOKEN
```

---

## 🔧 Troubleshooting

### Issue: Database Connection Failed

**Error**: `ECONNREFUSED` or `password authentication failed`

**Solution**:
1. Check PostgreSQL is running:
   ```bash
   # Windows
   pg_ctl status
   
   # Linux/Mac
   sudo systemctl status postgresql
   ```
2. Verify credentials in `.env`
3. Check PostgreSQL is listening on port 5432

---

### Issue: Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
1. Change port in `.env`:
   ```env
   PORT=5001
   ```
2. Or kill the process using port 5000:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Linux/Mac
   lsof -ti:5000 | xargs kill -9
   ```

---

### Issue: JWT Token Invalid

**Error**: `Invalid token` or `Not authorized`

**Solution**:
1. Login again to get a fresh token
2. Ensure token is included in Authorization header:
   ```
   Authorization: Bearer YOUR_TOKEN_HERE
   ```
3. Check token hasn't expired (7 days by default)

---

### Issue: SQL Scripts Fail

**Error**: Various SQL errors during setup

**Solution**:
1. Drop all tables and start fresh:
   ```sql
   DROP SCHEMA public CASCADE;
   CREATE SCHEMA public;
   ```
2. Run scripts in correct order (01 → 06)
3. Check PostgreSQL version (12+)

---

## 📁 Project Structure

```
hospital-management-system/
├── db/                    # Database SQL scripts
├── server/                # Backend application
├── README.md              # Main documentation
├── QUICKSTART.md          # Quick start guide
├── SETUP_GUIDE.md         # This file
└── PROJECT_STRUCTURE.md   # Complete structure
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete API documentation |
| `QUICKSTART.md` | Quick start instructions |
| `SETUP_GUIDE.md` | Detailed setup guide (this file) |
| `PROJECT_STRUCTURE.md` | Project architecture |
| `db/README.md` | Database setup guide |
| `db/DATABASE_SCHEMA.md` | Database schema documentation |

---

## 🎓 Next Steps

After successful setup:

1. ✅ **Explore the API**: Test all 42 endpoints
2. ✅ **Review Database**: Check tables, functions, triggers
3. ✅ **Test Workflows**: Book appointments, discharge patients
4. ✅ **Customize**: Modify as per your requirements
5. ✅ **Deploy**: Follow deployment checklist in PROJECT_STRUCTURE.md

---

## 🆘 Getting Help

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review `db/README.md` for database issues
3. Check console logs for error messages
4. Verify all prerequisites are installed
5. Ensure all steps were followed in order

---

## ✅ Setup Checklist

- [ ] PostgreSQL installed and running
- [ ] Node.js v18+ installed
- [ ] Database `hospital_db` created
- [ ] All SQL scripts executed successfully
- [ ] `npm install` completed without errors
- [ ] `.env` file configured with correct credentials
- [ ] Server starts without errors
- [ ] Health check endpoint responds
- [ ] Can register and login successfully
- [ ] Can access protected endpoints with token
- [ ] Postman collection imported (optional)

---

## 🎉 Success!

If all checks pass, your Hospital Management System is ready to use!

**API Base URL**: `http://localhost:5000/api`

**Sample Credentials**:
- Email: `admin@hospital.com`
- Password: `admin123`

Happy coding! 🚀
