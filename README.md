# Hospital Management System

A full-stack web application for managing hospital operations built with React, Node.js, Express, and PostgreSQL. Features patient registration, staff management, appointment scheduling, and medical records with JWT authentication.

## 🚀 Features

- **Patient Management**: Complete patient registration and medical records
- **Staff Administration**: Manage doctors, nurses, and hospital staff
- **Appointment Scheduling**: Book and track patient appointments
- **Authentication**: Secure login system with JWT tokens
- **Responsive Design**: Modern UI built with TailwindCSS
- **REST API**: Comprehensive backend API with proper validation

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
hospital-management-system/
├── client/                 # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
├── db/                     # Database files
├── Docs/                   # Documentation
└── Hospital_API.postman_collection.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abhay-patil-cse27/hospital-management-system.git
   cd hospital-management-system
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Database Setup**
   - Create a PostgreSQL database
   - Update database configuration in `server/.env`

5. **Environment Variables**
   Create a `.env` file in the server directory:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hospital_db
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the frontend (in a new terminal)**
   ```bash
   cd client
   npm run dev
   ```

3. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## 📚 API Documentation

Import the `Hospital_API.postman_collection.json` file into Postman to explore all available API endpoints.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Abhay Patil**
- GitHub: [@abhay-patil-cse27](https://github.com/abhay-patil-cse27)

## 🙏 Acknowledgments

- Built with modern web technologies
- Designed for healthcare facilities
- Perfect for learning full-stack development