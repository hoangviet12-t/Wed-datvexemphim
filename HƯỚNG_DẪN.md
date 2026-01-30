# 📖 HƯỚNG DẪN CHẠY DỰ ÁN MOVIE BOOKING

## 🎯 Tóm Tắt Những Gì Đã Sửa

### Backend (Node.js + Express + MongoDB)
1. ✅ **Thêm Error Handling** - Tất cả API endpoints có try-catch và validation
2. ✅ **Cấu hình MongoDB** - File `.env` với MONGO_URI
3. ✅ **Seed Dữ Liệu** - Tạo `seed.js` với 5 phim + 10 suất chiếu + 3 booking mẫu
4. ✅ **Sửa Models** - Thêm `collection` name cho Showtime và Booking (giống Movie)
5. ✅ **API Response** - Chuẩn hóa status code và error messages

### Frontend (React + Vite + Axios)
1. ✅ **Sửa AddMovie.jsx** - Dùng api service thay vì axios trực tiếp
2. ✅ **Thêm Validation** - Form có kiểm tra bắt buộc (title, genre, duration, price)
3. ✅ **Tối ưu UX** - Loading state, error messages, reset form, redirect sau khi thêm
4. ✅ **Type Conversion** - Convert duration, price thành Number

---

## 🚀 BƯỚC 1: CÀI ĐẶT BACKEND

```bash
# 1. Vào thư mục backend
cd backend

# 2. Cài đặt dependencies (nếu chưa có)
npm install

# 3. Kiểm tra file .env (đã có sẵn)
cat .env
# Kết quả sẽ hiển thị:
# MONGO_URI=mongodb://localhost:27017/movie_booking
# PORT=5000

# 4. BẮT BUỘC: Seed dữ liệu vào MongoDB (chạy 1 lần)
npm run seed
# Sẽ hiển thị:
# ✅ MongoDB connected
# 🧹 Dữ liệu cũ đã xóa
# ✅ Đã thêm 5 bộ phim mẫu
# ✅ Đã thêm 10 suất chiếu mẫu
# ✅ Đã thêm 3 đơn đặt vé mẫu
# 🎉 Seeding hoàn tất!

# 5. Chạy backend server
npm run dev
# Sẽ hiển thị:
# ✅ MongoDB connected
# 🚀 Server running on port 5000
```

### ⚠️ Quan Trọng
- MongoDB phải đang chạy trên máy (`mongod`)
- Hoặc dùng MongoDB Atlas (cloud): Cập nhật MONGO_URI trong `.env`

---

## 🚀 BƯỚC 2: CÀI ĐẶT FRONTEND

### Mở Terminal KHÁC (backend vẫn chạy)

```bash
# 1. Vào thư mục frontend
cd frontend

# 2. Cài đặt dependencies (nếu chưa có)
npm install

# 3. Chạy dev server
npm run dev
# Sẽ hiển thị:
# ➜  Local:   http://localhost:5173/
```

---

## 🌐 TRUY CẬP WEBSITE

Mở trình duyệt:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

---

## 📋 CHỨC NĂNG KIỂM TRA

### 🏠 Trang Chủ (Home)
1. Vào http://localhost:5173
2. ✅ Thấy 5 bộ phim mẫu (Avatar, Oppenheimer, Barbie, v.v.)
3. ✅ Mỗi phim có: poster (placeholder), tên, thể loại, thời lượng, giá
4. ✅ Nút "Xem chi tiết" -> chuyển đến chi tiết phim

### 🎬 Chi Tiết Phim (Movie Detail)
1. Nhấp vào bộ phim
2. ✅ Thấy thông tin chi tiết: mô tả, thời lượng, giá
3. ✅ Suất chiếu: 2-3 suất cho mỗi phim (ngày 25/01, các giờ khác nhau)
4. ✅ Chọn suất chiếu và số vé (1-10)
5. ✅ Nút "🎟 Đặt vé" -> thêm vào giỏ và redirect đến Cart

### 🛒 Giỏ Vé (Cart)
1. Nhấp "🛒 Giỏ vé" trên Navbar
2. ✅ Xem danh sách vé đã thêm (tên phim, suất chiếu, số vé, tổng tiền)
3. ✅ Nút "❌ Xóa" để xóa vé ra khỏi giỏ
4. ✅ Nhập thông tin khách hàng (Họ tên, Số điện thoại)
5. ✅ Nút "✅ Xác nhận đặt vé" 
   - Lưu booking vào MongoDB
   - Hiển thị "🎉 Đặt vé thành công (pending)"
   - Xóa giỏ, quay lại Home

### 🔐 Admin - Quản Lý Booking
1. Nhấp "🔐 Admin" trên Navbar
2. ✅ Xem bảng tất cả đơn đặt vé (3 mẫu + đơn vừa tạo)
3. ✅ Nút "✔ Duyệt" -> Thay đổi status thành "confirmed"
4. ✅ Nút "✖ Hủy" -> Thay đổi status thành "cancelled"
5. ✅ Sau khi xác nhận/hủy, nút biến mất (chỉ có cho "pending")

### ➕ Thêm Phim (Add Movie)
1. Nhấp "➕ Thêm phim" trên Navbar (màu xanh)
2. ✅ Form có các trường:
   - Tên phim (bắt buộc)
   - Thể loại (bắt buộc)
   - Thời lượng phút (bắt buộc, số)
   - Giá vé (bắt buộc, số)
   - Link poster (optional)
   - Mô tả (optional)
3. ✅ Nút "➕ Thêm phim"
   - Kiểm tra dữ liệu bắt buộc
   - Nếu thiếu: hiển thị lỗi đỏ
   - Nếu OK: gửi API, hiển thị "✅ Thêm phim thành công!", reset form, redirect Home
4. ✅ Phim mới xuất hiện trên trang Home

---

## 🗄️ KIỂM TRA DATABASE (MongoDB)

### Cách 1: MongoDB Compass (GUI)
```
1. Mở MongoDB Compass
2. Connect: mongodb://localhost:27017
3. Database: movie_booking
4. Collections: movies, showtimes, bookings
5. Xem dữ liệu: Click vào collection
```

### Cách 2: MongoDB Shell
```bash
mongosh

# Khi vào shell:
use movie_booking
db.movies.find()          # Xem phim
db.showtimes.find()       # Xem suất chiếu
db.bookings.find()        # Xem booking
db.movies.countDocuments() # Đếm
```

---

## 🐛 TROUBLESHOOTING

### ❌ Backend lỗi "MongoDB connected" không hiển thị

**Nguyên nhân**: MongoDB không chạy hoặc URI sai

**Cách sửa**:
```bash
# 1. Kiểm tra MongoDB chạy chưa
mongosh

# 2. Nếu không được, start MongoDB:
# Windows: mongod
# Mac: brew services start mongodb-community

# 3. Hoặc dùng MongoDB Atlas (cloud):
# - Tạo cluster trên https://www.mongodb.com/cloud/atlas
# - Lấy connection string
# - Cập nhật .env:
#   MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/movie_booking?retryWrites=true&w=majority
```

### ❌ Frontend không kết nối Backend (lỗi CORS hoặc 404)

**Nguyên nhân**: Backend chưa chạy hoặc port sai

**Cách sửa**:
```bash
# 1. Kiểm tra backend chạy trên port 5000
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# 2. Nếu port bị chiếm, đổi PORT trong backend/.env
# 3. Hoặc kill process cũ rồi restart
```

### ❌ Seed không chạy hoặc gặp lỗi

**Cách sửa**:
```bash
# 1. Đảm bảo MongoDB chạy
# 2. Chạy lại seed:
cd backend
npm run seed

# 3. Nếu vẫn lỗi, xóa database rồi seed:
# mongosh
# use movie_booking
# db.dropDatabase()
# (exit shell)
# npm run seed
```

### ❌ Form AddMovie không gửi được

**Cách sửa**:
```bash
# 1. Kiểm tra browser console (F12)
# 2. Kiểm tra network tab xem API response
# 3. Đảm bảo backend đang chạy
# 4. Kiểm tra dữ liệu form có đầy đủ không
```

---

## 📊 API ENDPOINTS (để test với Postman/Insomnia)

### Movies
```
GET    http://localhost:5000/api/movies
GET    http://localhost:5000/api/movies/:id
POST   http://localhost:5000/api/movies
PUT    http://localhost:5000/api/movies/:id
DELETE http://localhost:5000/api/movies/:id
```

### Showtimes
```
GET    http://localhost:5000/api/showtimes?movieId=:movieId
POST   http://localhost:5000/api/showtimes
DELETE http://localhost:5000/api/showtimes/:id
```

### Bookings
```
POST   http://localhost:5000/api/bookings
GET    http://localhost:5000/api/bookings
PATCH  http://localhost:5000/api/bookings/:id/status
```

### Ví dụ POST Movie (JSON Body):
```json
{
  "title": "Phim Mới",
  "genre": "Hành động",
  "duration": 120,
  "price": 150000,
  "poster": "https://via.placeholder.com/300x450",
  "description": "Mô tả phim"
}
```

---

## ✅ CHECKLIST CUỐI CÙNG

- [ ] Backend: `npm run dev` chạy thành công, port 5000
- [ ] Frontend: `npm run dev` chạy thành công, port 5173
- [ ] MongoDB: Connected, đã seed dữ liệu
- [ ] Home: Hiển thị 5 phim mẫu
- [ ] Movie Detail: Hiển thị chi tiết phim và suất chiếu
- [ ] Cart: Có thể thêm vé, xóa vé, đặt vé
- [ ] Admin: Xem booking, duyệt/hủy booking
- [ ] Add Movie: Có thể thêm phim mới, phim xuất hiện trên Home

---

## 📞 SUPPORT

Nếu có lỗi, kiểm tra:
1. Dòng lệnh (terminal) có thông báo gì không
2. Browser Console (F12 -> Console tab)
3. Network tab (F12 -> Network tab) để xem API response
4. MongoDB logs
5. File `.env` có đúng không

🎉 **Xong! Dự án sẵn sàng chạy!**
