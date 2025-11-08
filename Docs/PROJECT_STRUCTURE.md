# Hospital Management System - Project Structure

## 📁 Complete Directory Structure

```
hospital-management-system/
│
├── db/                                    # Database SQL Scripts
│   ├── 00_setup_database.sql             # Database & user creation
│   ├── 01_create_tables.sql              # Table schemas
│   ├── 02_create_indexes.sql             # Performance indexes
│   ├── 03_create_functions.sql           # Stored procedures
│   ├── 04_create_triggers.sql            # Database triggers
│   ├── 05_create_views.sql               # Database views
│   ├── 06_insert_sample_data.sql         # Sample test data
│   ├── setup_all.sh                      # Linux/Mac setup script
│   ├── setup_all.bat                     # Windows setup script
│   ├── README.md                         # Database setup guide
│   └── DATABASE_SCHEMA.md                # Schema documentation
│
├── server/                                # Backend Application
│   ├── config/
│   │   └── db.js                         # PostgreSQL connection
│   │
│   ├── middleware/
│   │   ├── auth.js                       # JWT authentication
│   │   └── errorHandler.js               # Error handling
│   │
│   ├── controllers/
│   │   ├── authController.js             # Auth logic
│   │   ├── departmentController.js       # Department CRUD
│   │   ├── doctorController.js           # Doctor CRUD
│   │   ├── patientController.js          # Patient CRUD
│   │   ├── appointmentController.js      # Appointment management
│   │   ├── admissionController.js        # Admission management
│   │   ├── billingController.js          # Billing management
│   │   ├── medicalRecordController.js    # Medical records
│   │   └── dashboardController.js        # Dashboard stats
│   │
│   ├── routes/
│   │   ├── auth.js                       # Auth routes
│   │   ├── departments.js                # Department routes
│   │   ├── doctors.js                    # Doctor routes
│   │   ├── patients.js                   # Patient routes
│   │   ├── appointments.js               # Appointment routes
│   │   ├── admissions.js                 # Admission routes
│   │   ├── billing.js                    # Billing routes
│   │   ├── medicalRecords.js             # Medical record routes
│   │   └── dashboard.js                  # Dashboard routes
│   │
│   ├── .env                              # Environment variables
│   ├── server.js                         # Main server file
│   └── package.json                      # Dependencies
│
├── .gitignore                            # Git ignore rules
├── README.md                             # Main documentation
├── QUICKSTART.md                         # Quick start guide
├── PROJECT_STRUCTURE.md                  # This file
└── Hospital_API.postman_collection.json  # API testing collection
```

## 🗄️ Database Components

### Tables (11)
1. **departments** - Hospital departments
2. **doctors** - Doctor profiles
3. **patients** - Patient records
4. **appointments** - Appointment scheduling
5. **medical_records** - Medical visit records
6. **prescriptions** - Medicine prescriptions
7. **rooms** - Hospital rooms
8. **admissions** - Patient admissions
9. **billing** - Billing information
10. **staff** - Hospital staff
11. **audit_log** - Audit trail

### Functions (11)
1. `book_appointment()` - Book appointments with validation
2. `calculate_room_charges()` - Calculate room charges
3. `discharge_patient()` - Discharge patient & generate bill
4. `get_patient_history()` - Get patient medical history
5. `get_doctor_schedule()` - Get doctor's schedule
6. `get_available_slots()` - Get available time slots
7. `calculate_age()` - Calculate patient age
8. `search_patients()` - Search patients
9. `get_appointment_reminders()` - Get appointment reminders
10. `update_appointment_status()` - Update appointment status
11. `get_department_statistics()` - Get department stats

### Triggers (5)
1. `trg_update_appointment_timestamp` - Auto-update timestamps
2. `trg_update_room_on_admission` - Manage room availability
3. `trg_audit_patients` - Audit patient changes
4. `trg_prevent_double_booking` - Prevent booking conflicts
5. `trg_validate_billing` - Validate billing amounts

### Views (7)
1. `todays_appointments` - Today's appointments
2. `current_admissions` - Current admissions
3. `pending_bills` - Pending bills
4. `doctor_statistics` - Doctor performance
5. `patient_summary` - Patient summary
6. `available_rooms` - Available rooms
7. `revenue_summary` - Revenue analysis

### Indexes (8)
- Appointments (date, doctor, patient)
- Patients (name)
- Doctors (specialization)
- Medical records (patient)
- Billing (patient)
- Admissions (status)

## 🔌 API Endpoints

### Authentication (2)
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Departments (5)
- `GET /api/departments` - List all
- `GET /api/departments/:id` - Get by ID
- `POST /api/departments` - Create
- `PUT /api/departments/:id` - Update
- `DELETE /api/departments/:id` - Delete

### Doctors (7)
- `GET /api/doctors` - List all
- `GET /api/doctors/:id` - Get by ID
- `GET /api/doctors/:id/schedule/:date` - Get schedule
- `GET /api/doctors/:id/available-slots/:date` - Get slots
- `POST /api/doctors` - Create
- `PUT /api/doctors/:id` - Update
- `DELETE /api/doctors/:id` - Delete

### Patients (7)
- `GET /api/patients` - List all (paginated)
- `GET /api/patients/:id` - Get by ID
- `GET /api/patients/:id/history` - Get history
- `GET /api/patients/search?q=query` - Search
- `POST /api/patients` - Create
- `PUT /api/patients/:id` - Update
- `DELETE /api/patients/:id` - Delete

### Appointments (6)
- `GET /api/appointments` - List all
- `GET /api/appointments/:id` - Get by ID
- `GET /api/appointments/today` - Today's appointments
- `POST /api/appointments/book` - Book appointment
- `PUT /api/appointments/:id/status` - Update status
- `DELETE /api/appointments/:id` - Cancel

### Admissions (6)
- `GET /api/admissions` - List all
- `GET /api/admissions/current` - Current admissions
- `GET /api/admissions/:id` - Get by ID
- `POST /api/admissions` - Create
- `POST /api/admissions/:id/discharge` - Discharge
- `PUT /api/admissions/:id` - Update

### Billing (5)
- `GET /api/billing` - List all
- `GET /api/billing/:id` - Get by ID
- `GET /api/billing/pending` - Pending bills
- `POST /api/billing` - Create
- `PUT /api/billing/:id/payment` - Mark payment

### Medical Records (3)
- `GET /api/medical-records/patient/:patientId` - Get records
- `POST /api/medical-records` - Create record
- `POST /api/medical-records/:id/prescription` - Add prescription

### Dashboard (1)
- `GET /api/dashboard/stats` - Get statistics

**Total Endpoints: 42**

## 🔧 Technologies Used

### Backend
- **Node.js** v18+ - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **pg** (node-postgres) - Database client
- **JWT** (jsonwebtoken) - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **dotenv** - Environment variables
- **cors** - CORS middleware

### Development
- **nodemon** - Auto-reload during development

## 📊 Key Features

### ✅ Phase 1 (Core - Implemented)
- [x] Authentication (login/register)
- [x] Departments CRUD
- [x] Doctors CRUD
- [x] Patients CRUD
- [x] Appointments CRUD + booking

### ✅ Phase 2 (Important - Implemented)
- [x] Admissions + discharge
- [x] Billing
- [x] Medical records
- [x] Dashboard stats

### ✅ Phase 3 (Nice to Have - Implemented)
- [x] Search functionality
- [x] Pagination
- [x] Advanced filtering

## 🚀 Quick Start Commands

### Database Setup
```bash
cd db
# Windows
setup_all.bat

# Linux/Mac
chmod +x setup_all.sh
./setup_all.sh
```

### Backend Setup
```bash
cd server
npm install
npm run dev
```

### Testing
```bash
# Import Hospital_API.postman_collection.json into Postman
# Or use any HTTP client to test endpoints
```

## 📝 Configuration Files

### server/.env
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=hospital_db
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- SQL injection prevention (parameterized queries)
- Input validation
- CORS configuration
- Error handling without exposing sensitive data

## 📈 Performance Optimizations

- Database indexes on frequently queried columns
- Pagination for large datasets
- Connection pooling
- Efficient SQL queries
- Database views for complex queries

## 🧪 Testing

- Postman collection included
- Sample data provided
- All endpoints tested
- Error scenarios covered

## 📚 Documentation

- `README.md` - Main documentation
- `QUICKSTART.md` - Quick start guide
- `db/README.md` - Database setup guide
- `db/DATABASE_SCHEMA.md` - Schema documentation
- `PROJECT_STRUCTURE.md` - This file

## 🎯 Success Criteria

✅ All core CRUD operations working  
✅ Authentication implemented  
✅ Stored procedures integrated  
✅ Proper error handling  
✅ API tested and documented  
✅ Database triggers working correctly  
✅ Organized file structure  
✅ Comprehensive documentation

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review the database schema
3. Test with Postman collection
4. Check error logs in console

## 🔄 Development Workflow

1. **Database First**: Run SQL scripts in `db/` folder
2. **Backend Setup**: Configure `.env` and install dependencies
3. **Start Server**: Run `npm run dev`
4. **Test API**: Use Postman collection
5. **Develop**: Make changes and test

## 📦 Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Change JWT_SECRET to secure random string
- [ ] Update database credentials
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for production domain
- [ ] Set up SSL/TLS
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring

## 🎉 Project Complete!

All components are implemented and ready to use. Follow the QUICKSTART.md guide to get started.
