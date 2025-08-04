@echo off
echo 🚀 Setting up Lifelink Health and Emergency Services Platform
echo ==============================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js from https://nodejs.org/
    echo    After installing Node.js, run this script again.
    pause
    exit /b 1
)

echo ✅ Node.js is installed

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ npm is installed

REM Check if MySQL is installed
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  MySQL is not installed or not in PATH.
    echo    Please install MySQL from https://dev.mysql.com/downloads/mysql/
    echo    Or use XAMPP/WAMP for Windows users.
    echo    After installing MySQL, make sure it's running and accessible.
    echo.
    set /p continue="Press Enter to continue anyway (you'll need to set up MySQL manually)..."
)

REM Create project structure
echo 📁 Creating project structure...
if not exist "backend\controllers" mkdir backend\controllers
if not exist "backend\models" mkdir backend\models
if not exist "backend\routes" mkdir backend\routes
if not exist "backend\middleware" mkdir backend\middleware
if not exist "backend\config" mkdir backend\config
if not exist "frontend\src\components" mkdir frontend\src\components
if not exist "frontend\src\pages" mkdir frontend\src\pages
if not exist "frontend\src\context" mkdir frontend\src\context
if not exist "frontend\src\services" mkdir frontend\src\services
if not exist "frontend\public" mkdir frontend\public

REM Create .env file for backend
echo 📝 Creating backend environment file...
(
echo # Server Configuration
echo PORT=5000
echo NODE_ENV=development
echo.
echo # Database Configuration
echo DB_HOST=localhost
echo DB_USER=root
echo DB_PASSWORD=Tus4ar@0506
echo DB_NAME=lifelink_db
echo DB_PORT=3306
echo.
echo # JWT Configuration
echo JWT_SECRET=lifelink_super_secret_jwt_key_2024_health_services
echo JWT_EXPIRES_IN=24h
) > backend\.env

echo ✅ Backend environment file created

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed successfully

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed successfully

cd ..

echo.
echo 🎉 Installation completed successfully!
echo.
echo 📋 Next Steps:
echo ==============
echo.
echo 1. 🗄️  Database Setup:
echo    - Make sure MySQL is running
echo    - Open MySQL command line or phpMyAdmin
echo    - Run the database setup script:
echo      mysql -u root -p ^< database_setup.sql
echo.
echo 2. 🚀 Start the Backend Server:
echo    cd backend
echo    npm run dev
echo.
echo 3. 🌐 Start the Frontend Development Server:
echo    cd frontend
echo    npm start
echo.
echo 4. 🔐 Default Admin Login:
echo    Email: admin@lifelink.com
echo    Password: admin123
echo.
echo 5. 📱 Access the Application:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:5000
echo.
echo 📚 For detailed documentation, see README.md
echo.
echo 🎯 Quick Start Commands:
echo ========================
echo # Terminal 1 - Backend
echo cd backend ^&^& npm run dev
echo.
echo # Terminal 2 - Frontend
echo cd frontend ^&^& npm start
echo.
echo 🔧 Troubleshooting:
echo ==================
echo - If you get database connection errors, make sure MySQL is running
echo - If you get port conflicts, check if ports 3000 and 5000 are available
echo - For Windows users, you might need to use 'npm run dev' instead of 'npm start' for backend
echo.
echo ✅ Setup complete! Happy coding! 🚀
pause 