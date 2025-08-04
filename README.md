# Lifelink - Health and Emergency Services Platform

A full-stack web application for health and emergency services management, built with React.js, Node.js, Express.js, and MySQL.

## 🎯 Features

### 👤 Authentication & Session Management
- User registration and login with email/password
- JWT-based session management
- Role-based access control (User, Admin)
- Secure password hashing with bcrypt

### 🏠 User Dashboard
- View and edit user profile
- Search doctors and hospitals by location and specialization
- Book, cancel, and view appointments
- Request emergency services
- View medicine information and pharmacy availability
- Live chat with doctors or admin
- Submit ratings and reviews
- Light/Dark mode toggle

### 🛠️ Admin Panel
- View and manage users and doctors
- Approve or reject doctor registration
- View all appointments and emergency service requests
- Respond to messages
- Access system-wide logs and statistics

## 🧱 Tech Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **Helmet** - Security middleware
- **Morgan** - Logging
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
lifelink/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── appointmentController.js
│   │   ├── emergencyController.js
│   │   ├── medicineController.js
│   │   ├── chatController.js
│   │   ├── adminController.js
│   │   └── reviewController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── appointments.js
│   │   ├── emergency.js
│   │   ├── medicines.js
│   │   ├── chat.js
│   │   ├── admin.js
│   │   └── reviews.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── database_setup.sql
├── env.example
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd lifelink
```

### 2. Database Setup
1. Start your MySQL server
2. Create a new database and run the setup script:
```bash
mysql -u root -p < database_setup.sql
```

### 3. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=lifelink_db
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h
BCRYPT_ROUNDS=12
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info
```

Start the backend server:
```bash
npm run dev
```

### 4. Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm start
```

### 5. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/health

## 🔐 Default Admin Account
- Email: admin@lifelink.com
- Password: admin123

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Appointments
- `GET /api/appointments/my-appointments` - Get user appointments
- `POST /api/appointments/book` - Book appointment
- `PUT /api/appointments/cancel/:id` - Cancel appointment
- `GET /api/appointments/doctors` - Get available doctors
- `GET /api/appointments/hospitals` - Get available hospitals

### Emergency Services
- `POST /api/emergency/request` - Request emergency service
- `GET /api/emergency/my-requests` - Get user emergency requests
- `GET /api/emergency/request/:id` - Get specific request
- `GET /api/emergency/all-requests` - Get all requests (admin)
- `PUT /api/emergency/request/:id/status` - Update request status (admin)

### Medicines & Pharmacies
- `GET /api/medicines` - Get all medicines
- `GET /api/medicines/search` - Search medicines
- `GET /api/medicines/:id` - Get medicine details
- `GET /api/medicines/:id/availability` - Get medicine availability
- `GET /api/medicines/pharmacies` - Get all pharmacies
- `GET /api/medicines/pharmacies/search` - Search pharmacies
- `GET /api/medicines/pharmacies/24-hour` - Get 24-hour pharmacies

### Chat
- `POST /api/chat/send` - Send message
- `GET /api/chat/conversations` - Get user conversations
- `GET /api/chat/conversation/:id` - Get specific conversation
- `PUT /api/chat/read/:id` - Mark messages as read
- `GET /api/chat/unread-count` - Get unread count

### Reviews
- `POST /api/reviews/submit` - Submit review
- `GET /api/reviews/doctors/:id` - Get doctor reviews
- `GET /api/reviews/hospitals/:id` - Get hospital reviews
- `GET /api/reviews/my-reviews` - Get user reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Admin (Admin only)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/approval` - Update user approval
- `DELETE /api/admin/users/:id` - Delete user
- `PUT /api/admin/doctors/:id/approval` - Update doctor approval
- `GET /api/admin/appointments` - Get all appointments
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/logs` - Get system logs

## 🔒 Security Features

- **Password Hashing**: bcrypt with configurable rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Express-validator for request validation
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Controlled cross-origin requests
- **Helmet**: Security headers middleware
- **Role-based Access Control**: Admin and user role separation

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Toggle between light and dark themes
- **Modern UI**: Clean and intuitive interface
- **Toast Notifications**: User feedback for actions
- **Loading States**: Smooth user experience
- **Form Validation**: Client and server-side validation

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
1. Set environment variables for production
2. Use PM2 or similar process manager
3. Configure reverse proxy (Nginx)
4. Set up SSL certificate

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Configure environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@lifelink.com or create an issue in the repository.

---

**Note**: This is a university coursework project. For production use, additional security measures and testing should be implemented. 