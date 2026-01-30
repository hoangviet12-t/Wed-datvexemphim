@echo off
REM ========================================
REM MOVIE BOOKING SYSTEM - QUICK START
REM ========================================

echo.
echo 🎬 MOVIE BOOKING SYSTEM - QUICK START
echo ========================================
echo.

REM Check if both backend and frontend directories exist
if not exist "backend" (
    echo ❌ Error: 'backend' directory not found!
    exit /b 1
)

if not exist "frontend" (
    echo ❌ Error: 'frontend' directory not found!
    exit /b 1
)

echo ✅ Project structure found!
echo.

echo 📦 Installing backend dependencies...
cd backend
if not exist "node_modules" (
    call npm install
) else (
    echo ✅ Backend dependencies already installed
)

echo.
echo 🌱 Seeding database with sample data...
echo (This will clear existing data and add 5 movies, 10 showtimes, 3 bookings)
echo.

call npm run seed
if errorlevel 1 (
    echo.
    echo ❌ Seed failed! Make sure MongoDB is running:
    echo    - Windows: mongod
    echo    - Mac: brew services start mongodb-community
    echo    - Or use MongoDB Atlas (update MONGO_URI in .env)
    echo.
    pause
    exit /b 1
)

echo.
echo 📦 Installing frontend dependencies...
cd ..\frontend
if not exist "node_modules" (
    call npm install
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo ========================================
echo ✅ INSTALLATION COMPLETE!
echo ========================================
echo.
echo 🚀 To run the project, open TWO TERMINAL WINDOWS:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm run dev
echo   (Server will run on http://localhost:5000)
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo   (App will open on http://localhost:5173)
echo.
echo 🌐 Then open: http://localhost:5173
echo.
echo ========================================
echo.
echo 📖 For detailed instructions, read:
echo    - README.md
echo    - HƯỚNG_DẪN.md (Vietnamese guide)
echo    - CHANGES.md (List of fixes)
echo    - SUMMARY.md (Complete overview)
echo.
echo 🎉 Happy coding!
echo.
pause
