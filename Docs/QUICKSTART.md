# Quick Start Guide

## Prerequisites
- Node.js v18+ installed
- PostgreSQL installed and running
- Database `hospital_db` created (run SQL scripts in `db/` folder)

## Installation Steps

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Database
Edit `server/.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_actual_password
DB_NAME=hospital_db
```

### 3. Start the Server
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

## Testing the API

### Step 1: Register a User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@hospital.com",
  "password": "admin123"
}
```

### Step 2: Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@hospital.com",
  "password": "admin123"
}
```

Copy the `token` from the response.

### Step 3: Test Protected Routes
```bash
GET http://localhost:5000/api/departments
Authorization: Bearer YOUR_TOKEN_HERE
```

### Step 4: Get Dashboard Stats
```bash
GET http://localhost:5000/api/dashboard/stats
Authorization: Bearer YOUR_TOKEN_HERE
```

## Import Postman Collection

Import `Hospital_API.postman_collection.json` into Postman:
1. Open Postman
2. Click Import
3. Select the JSON file
4. Set the `token` variable after login

## Common Issues

### Database Connection Error
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure `hospital_db` exists

### Port Already in Use
Change PORT in `.env`:
```env
PORT=5001
```

### JWT Token Invalid
- Token expires after 7 days
- Login again to get a new token

## Next Steps

1. Test all CRUD operations
2. Try booking appointments
3. Test patient discharge flow
4. Check billing generation
5. Explore dashboard statistics

## Available Sample Data

The database already has:
- 6 Departments
- 7 Doctors
- 8 Patients
- 8 Appointments
- 10 Rooms
- 2 Current Admissions
- Sample medical records and prescriptions

## Support

Check `README.md` for complete API documentation.
