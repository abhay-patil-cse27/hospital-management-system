# Hospital Management System - Frontend

Modern React frontend for the Hospital Management System.

## Features

✅ **Authentication** - Login & Register with JWT  
✅ **Dashboard** - Real-time statistics and recent appointments  
✅ **Departments** - Full CRUD operations  
✅ **Doctors** - Manage doctor profiles with specializations  
✅ **Patients** - Patient management with search functionality  
✅ **Appointments** - Book and manage appointments  
✅ **Admissions** - View patient admissions  
✅ **Billing** - Track billing and payments  

## Tech Stack

- **React** 18+ with Vite
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## Default Credentials

After registering, you can login with your credentials.

Or use the test account (if you created one):
- Email: `admin@hospital.com`
- Password: `admin123`

## API Configuration

The frontend connects to the backend API at `http://localhost:5000/api`

To change this, edit `client/src/config/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with sidebar
│   ├── config/
│   │   └── api.js              # Axios configuration
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── Dashboard.jsx       # Dashboard with stats
│   │   ├── Departments.jsx     # Departments management
│   │   ├── Doctors.jsx         # Doctors management
│   │   ├── Patients.jsx        # Patients management
│   │   ├── Appointments.jsx    # Appointments management
│   │   ├── Admissions.jsx      # Admissions view
│   │   └── Billing.jsx         # Billing view
│   ├── services/
│   │   └── api.service.js      # API service functions
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── package.json
└── vite.config.js
```

## Features by Page

### Dashboard
- Total patients, doctors, appointments
- Current admissions and available rooms
- Pending bills total
- Recent appointments table

### Departments
- View all departments in card layout
- Add new department
- Edit existing department
- Delete department

### Doctors
- View all doctors in card layout
- Add new doctor with department assignment
- Edit doctor information
- Delete doctor
- Shows availability status

### Patients
- View all patients in table
- Search patients by name, phone, email
- Add new patient with full details
- Edit patient information
- Delete patient
- Pagination support

### Appointments
- View all appointments
- Book new appointment
- Select patient and doctor
- Choose date and time
- Cancel scheduled appointments
- Status indicators (Scheduled, Completed, Cancelled)

### Admissions
- View all patient admissions
- Shows patient, doctor, room details
- Admission and discharge dates
- Status tracking

### Billing
- View all bills
- Patient information
- Total amount breakdown
- Payment status (Paid, Pending, Partial)
- Bill date tracking

## UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Clean, professional interface
- **Loading States** - Spinners for async operations
- **Error Handling** - User-friendly error messages
- **Form Validation** - Client-side validation
- **Modal Dialogs** - For create/edit operations
- **Status Badges** - Color-coded status indicators
- **Icons** - Lucide React icons throughout
- **Sidebar Navigation** - Easy access to all sections
- **User Profile** - Shows logged-in user info

## Development

### Hot Reload
Vite provides instant hot module replacement (HMR) during development.

### Code Structure
- Components are functional with React Hooks
- Context API for global state (authentication)
- Axios interceptors for automatic token injection
- Service layer for API calls

## Troubleshooting

### CORS Issues
Make sure the backend server is running and CORS is configured to allow `http://localhost:5173`

### API Connection Failed
1. Check backend is running on `http://localhost:5000`
2. Verify database is set up correctly
3. Check browser console for errors

### Authentication Issues
1. Clear localStorage: `localStorage.clear()`
2. Register a new account
3. Check JWT token in localStorage

## Production Deployment

1. Build the app:
```bash
npm run build
```

2. The `dist/` folder contains the production build

3. Serve with any static file server:
```bash
npm install -g serve
serve -s dist
```

Or deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

## Environment Variables

Create `.env` file for production:
```env
VITE_API_URL=https://your-api-domain.com/api
```

Then update `api.js` to use:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

## License

ISC
