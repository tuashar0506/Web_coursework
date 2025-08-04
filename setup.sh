#!/bin/bash

echo "🚀 Setting up Lifelink Health and Emergency Services Platform"
echo "=============================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    echo "   After installing Node.js, run this script again."
    exit 1
fi

echo "✅ Node.js is installed (version: $(node --version))"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm is installed (version: $(npm --version))"

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL is not installed or not in PATH."
    echo "   Please install MySQL from https://dev.mysql.com/downloads/mysql/"
    echo "   Or use XAMPP/WAMP for Windows users."
    echo "   After installing MySQL, make sure it's running and accessible."
    echo ""
    read -p "Press Enter to continue anyway (you'll need to set up MySQL manually)..."
fi

# Create project structure
echo "📁 Creating project structure..."
mkdir -p backend/controllers backend/models backend/routes backend/middleware backend/config
mkdir -p frontend/src/components frontend/src/pages frontend/src/context frontend/src/services
mkdir -p frontend/public

# Create .env file for backend
echo "📝 Creating backend environment file..."
cat > backend/.env << EOF
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Tus4ar@0506
DB_NAME=lifelink_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=lifelink_super_secret_jwt_key_2024_health_services
JWT_EXPIRES_IN=24h
EOF

echo "✅ Backend environment file created"

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed successfully"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "🎉 Installation completed successfully!"
echo ""
echo "📋 Next Steps:"
echo "=============="
echo ""
echo "1. 🗄️  Database Setup:"
echo "   - Make sure MySQL is running"
echo "   - Open MySQL command line or phpMyAdmin"
echo "   - Run the database setup script:"
echo "     mysql -u root -p < database_setup.sql"
echo ""
echo "2. 🚀 Start the Backend Server:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3. 🌐 Start the Frontend Development Server:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "4. 🔐 Default Admin Login:"
echo "   Email: admin@lifelink.com"
echo "   Password: admin123"
echo ""
echo "5. 📱 Access the Application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:5000"
echo ""
echo "📚 For detailed documentation, see README.md"
echo ""
echo "🎯 Quick Start Commands:"
echo "========================"
echo "# Terminal 1 - Backend"
echo "cd backend && npm run dev"
echo ""
echo "# Terminal 2 - Frontend"
echo "cd frontend && npm start"
echo ""
echo "🔧 Troubleshooting:"
echo "=================="
echo "- If you get database connection errors, make sure MySQL is running"
echo "- If you get port conflicts, check if ports 3000 and 5000 are available"
echo "- For Windows users, you might need to use 'npm run dev' instead of 'npm start' for backend"
echo ""
echo "✅ Setup complete! Happy coding! 🚀" 