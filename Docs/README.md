# Hospital Management System - Backend API

A minimalistic full-stack Hospital Management System built with Node.js, Express.js, and PostgreSQL.

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **Validation**: express-validator

## Features

- ✅ JWT Authentication
- ✅ Complete CRUD operations for all entities
- ✅ PostgreSQL stored procedures integration
- ✅ Appointment booking with conflict checking
- ✅ Patient discharge with automatic billing
- ✅ Room availability management
- ✅ Search & filtering
- ✅ Pagination support
- ✅ Centralized error handling

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Edit `server/.env` file with your database credentials:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=hospital_db

JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:3000
```

### 3. Database Setup

Make sure PostgreSQL is running. Run the SQL scripts in the `db/` folder in order:

```bash
cd db
psql -U postgres -d hospital_db -f 01_create_tables.sql
psql -U postgres -d hospital_db -f 02_create_indexes.sql
psql -U postgres -d hospital_db -f 03_create_functions.sql
psql -U postgres -d hospital_db -f 04_create_triggers.sql
psql -U postgres -d hospital_db -f 05_create_views.sql
psql -U postgres -d hospital_db -f 06_insert_sample_data.sql
```

See `db/README.md` for detailed instructions.

### 4. Start the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000/api`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin user
- `POST /api/auth/login` - Login and get JWT token

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get department by ID
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `GET /api/doctors/:id/schedule/:date` - Get doctor's schedule
- `GET /api/doctors/:id/available-slots/:date` - Get available time slots
- `POST /api/doctors` - Create doctor
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Patients
- `GET /api/patients` - Get all patients (with pagination)
- `GET /api/patients/:id` - Get patient by ID
- `GET /api/patients/:id/history` - Get patient medical history
- `GET /api/patients/search?q=query` - Search patients
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `GET /api/appointments/today` - Get today's appointments
- `POST /api/appointments/book` - Book appointment
- `PUT /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Cancel appointment

### Admissions
- `GET /api/admissions` - Get all admissions
- `GET /api/admissions/current` - Get current admissions
- `GET /api/admissions/:id` - Get admission by ID
- `POST /api/admissions` - Create admission
- `POST /api/admissions/:id/discharge` - Discharge patient
- `PUT /api/admissions/:id` - Update admission

### Billing
- `GET /api/billing` - Get all bills
- `GET /api/billing/:id` - Get bill by ID
- `GET /api/billing/pending` - Get pending bills
- `POST /api/billing` - Create bill
- `PUT /api/billing/:id/payment` - Mark payment

### Medical Records
- `GET /api/medical-records/patient/:patientId` - Get patient's records
- `POST /api/medical-records` - Create medical record
- `POST /api/medical-records/:id/prescription` - Add prescription

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message here",
  "details": { ... }
}
```

## Authentication

All routes except `/api/auth/register` and `/api/auth/login` require authentication.

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Testing

Use Postman, Thunder Client, or any API testing tool to test the endpoints.

### Example: Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@hospital.com",
  "password": "admin123"
}
```

### Example: Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@hospital.com",
  "password": "admin123"
}
```

### Example: Book Appointment
```bash
POST http://localhost:5000/api/appointments/book
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "patient_id": 1,
  "doctor_id": 1,
  "appointment_date": "2025-11-10",
  "appointment_time": "10:00:00",
  "reason_for_visit": "Regular checkup"
}
```

## Project Structure

```
server/
├── config/
│   └── db.js                 # PostgreSQL connection
├── middleware/
│   ├── auth.js               # JWT authentication
│   └── errorHandler.js       # Error handling
├── routes/
│   ├── auth.js
│   ├── departments.js
│   ├── doctors.js
│   ├── patients.js
│   ├── appointments.js
│   ├── admissions.js
│   ├── billing.js
│   ├── medicalRecords.js
│   └── dashboard.js
├── controllers/
│   ├── authController.js
│   ├── departmentController.js
│   ├── doctorController.js
│   ├── patientController.js
│   ├── appointmentController.js
│   ├── admissionController.js
│   ├── billingController.js
│   ├── medicalRecordController.js
│   └── dashboardController.js
├── .env
├── server.js
└── package.json
```

## Success Criteria

✅ All core CRUD operations working  
✅ Authentication implemented  
✅ Stored procedures integrated  
✅ Proper error handling  
✅ API tested and documented  
✅ Database triggers working correctly

## License

ISC
