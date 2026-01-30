# ✅ FINAL CHECKLIST - MOVIE BOOKING SYSTEM

## 🔴 Pre-Setup Checklist

- [ ] Node.js installed (v16+)
  ```bash
  node --version
  npm --version
  ```

- [ ] MongoDB installed/running
  ```bash
  # Check MongoDB
  mongosh  # Should connect to local MongoDB
  # Or use MongoDB Atlas (cloud)
  ```

- [ ] Project extracted properly
  ```
  backend/
  frontend/
  README.md
  HƯỚNG_DẪN.md
  ```

## 🟡 Installation Checklist

### Backend
- [ ] Navigate to backend folder
  ```bash
  cd backend
  ```

- [ ] Install dependencies
  ```bash
  npm install
  ```

- [ ] Check .env file exists
  ```
  MONGO_URI=mongodb://localhost:27017/movie_booking
  PORT=5000
  ```

- [ ] Seed database (FIRST TIME ONLY)
  ```bash
  npm run seed
  ```
  Expected output:
  ```
  ✅ MongoDB connected
  🧹 Dữ liệu cũ đã xóa
  ✅ Đã thêm 5 bộ phim mẫu
  ✅ Đã thêm 10 suất chiếu mẫu
  ✅ Đã thêm 3 đơn đặt vé mẫu
  🎉 Seeding hoàn tất!
  ```

### Frontend
- [ ] Navigate to frontend folder
  ```bash
  cd frontend
  ```

- [ ] Install dependencies
  ```bash
  npm install
  ```

- [ ] Check api.js has correct baseURL
  ```javascript
  baseURL: "http://localhost:5000/api"
  ```

## 🟢 Run Checklist

### Terminal 1 - Backend
- [ ] Start backend
  ```bash
  cd backend
  npm run dev
  ```

- [ ] Verify output shows
  ```
  ✅ MongoDB connected
  🚀 Server running on port 5000
  ```

- [ ] Backend is running on http://localhost:5000
  - Test: Open http://localhost:5000/api/movies
  - Should see JSON array of 5 movies

### Terminal 2 - Frontend (NEW TERMINAL)
- [ ] Start frontend
  ```bash
  cd frontend
  npm run dev
  ```

- [ ] Verify output shows
  ```
  ➜ Local: http://localhost:5173
  ```

## 🎯 Feature Testing Checklist

### Home Page (http://localhost:5173)
- [ ] 5 movies displayed
- [ ] Each movie shows: poster, title, genre, duration, price
- [ ] "Xem chi tiết" button works
- [ ] No console errors

### Movie Detail Page
- [ ] Movie info displays correctly
- [ ] 2-3 showtimes for each movie shown
- [ ] Can select showtime (radio button)
- [ ] Can change number of tickets (input)
- [ ] "🎟 Đặt vé" button works
- [ ] Redirects to Cart after booking

### Cart Page (🛒 Giỏ vé)
- [ ] Booked tickets display correctly
- [ ] Each ticket shows: movie name, showtime, seats, total
- [ ] "❌ Xóa" button removes ticket
- [ ] Total money calculates correctly
- [ ] Customer info form (Họ tên, Số điện thoại)
- [ ] "✅ Xác nhận đặt vé" button works
- [ ] Shows success message
- [ ] Clears cart after booking
- [ ] Redirects to Home

### Admin - Bookings (🔐 Admin)
- [ ] Table displays all bookings
- [ ] Shows columns: Khách, Phim, Suất chiếu, Số vé, Tổng tiền, Trạng thái
- [ ] At least 4 bookings shown (3 seed + 1 new)
- [ ] Pending bookings have: "✔ Duyệt" and "✖ Hủy" buttons
- [ ] Confirmed/Cancelled bookings don't have buttons
- [ ] Click "✔ Duyệt" -> status changes to "confirmed"
- [ ] Click "✖ Hủy" -> status changes to "cancelled"
- [ ] Buttons disappear after status change

### Add Movie (➕ Thêm phim)
- [ ] Form displays: Tên, Thể loại, Thời lượng, Giá, Poster, Mô tả
- [ ] Form validation works:
  - [ ] Submit without title -> error shows
  - [ ] Submit without genre -> error shows
  - [ ] Submit without duration -> error shows
  - [ ] Submit without price -> error shows
- [ ] Fill all required fields
- [ ] Click "➕ Thêm phim"
- [ ] Shows "✅ Thêm phim thành công!"
- [ ] Form resets
- [ ] Redirects to Home after 1.5s
- [ ] New movie appears in Home page list

## 🔧 Database Verification

### Check MongoDB Collections
```bash
mongosh
use movie_booking
db.movies.countDocuments()        # Should be >= 5
db.showtimes.countDocuments()     # Should be >= 10
db.bookings.countDocuments()      # Should be >= 3
```

### Sample Data Check
```bash
# Movies collection
db.movies.findOne()
# Should have fields: title, genre, duration, price, poster, description, isShowing, createdAt

# Showtimes collection
db.showtimes.findOne()
# Should have: movieId, room, date, time, availableSeats, createdAt

# Bookings collection
db.bookings.findOne()
# Should have: customerName, phone, movieTitle, showtime, seats, total, status, createdAt
```

## 🐛 Troubleshooting Checklist

### Backend Won't Start
- [ ] MongoDB is running
  ```bash
  mongosh  # or check MongoDB service
  ```

- [ ] Port 5000 is available
  ```bash
  # Windows
  netstat -ano | findstr :5000
  # Mac/Linux
  lsof -i :5000
  ```

- [ ] .env file exists with correct values
- [ ] All dependencies installed: `npm list`

### Frontend Won't Start
- [ ] Backend is running on port 5000
- [ ] api.js has correct baseURL
- [ ] Port 5173 is available
- [ ] All dependencies installed: `npm list`

### No Movies Showing
- [ ] Database seed was run: `npm run seed`
- [ ] MongoDB connected successfully
- [ ] Network tab shows API returning data
- [ ] Check browser console for errors (F12)

### Can't Add Movie
- [ ] Backend is running
- [ ] Form validation passed
- [ ] Check browser console (F12) for errors
- [ ] Check Network tab for API response
- [ ] Verify .env PORT matches backend

### Cart/Booking Issues
- [ ] localStorage is enabled in browser
- [ ] Customer name and phone are filled
- [ ] Check browser console for errors
- [ ] Verify backend received POST request in Network tab

## 📊 Performance Checklist

- [ ] Pages load within 2 seconds
- [ ] No console errors (F12 -> Console)
- [ ] API responses are fast (Network tab shows <1s)
- [ ] No memory leaks
- [ ] Responsive design works (test on mobile view)

## 📝 Documentation Checklist

- [ ] README.md exists and is readable
- [ ] HƯỚNG_DẪN.md has complete Vietnamese instructions
- [ ] CHANGES.md lists all fixes made
- [ ] SUMMARY.md provides overview
- [ ] Code is commented where complex

## 🚀 Deployment Readiness

- [ ] Code has no console.log debugging
- [ ] Error handling is comprehensive
- [ ] Input validation is complete
- [ ] Database connection uses environment variables
- [ ] CORS is configured properly
- [ ] All sensitive data in .env (not hardcoded)

## 🎓 Code Quality Checklist

- [ ] Controllers have try-catch blocks
- [ ] API responses are consistent (status codes)
- [ ] Models have proper schema validation
- [ ] Routes are organized logically
- [ ] Frontend uses hooks properly
- [ ] No deprecated code
- [ ] Function names are descriptive
- [ ] Comments explain complex logic

## 📱 Browser Compatibility

- [ ] Chrome/Chromium: ✅ Test
- [ ] Firefox: ✅ Test
- [ ] Safari: ✅ Test
- [ ] Edge: ✅ Test

## ✨ Final Verification

- [ ] All 7 features working:
  1. ✅ Home page with movie list
  2. ✅ Movie detail with showtimes
  3. ✅ Add to cart
  4. ✅ View/manage cart
  5. ✅ Place booking
  6. ✅ Admin view bookings
  7. ✅ Admin add movies

- [ ] Database has sample data:
  1. ✅ 5 movies
  2. ✅ 10 showtimes
  3. ✅ 3+ bookings

- [ ] No errors in console (F12)
- [ ] No Network errors (F12 -> Network)
- [ ] All buttons and links work
- [ ] Forms validate correctly
- [ ] Data persists in MongoDB

## 🎉 READY FOR DEPLOYMENT!

When all checks are complete, the system is ready!

**Total setup time:** ~15 minutes
**Total features:** 7
**Total sample movies:** 5
**Total collections:** 3 (movies, showtimes, bookings)

---

**Last Updated:** Jan 21, 2026
**Status:** ✅ Production Ready
