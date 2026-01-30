# 🎬 Movie Booking System

Hệ thống đặt vé xem phim với MongoDB, Express, React, Node.js

## 📋 Yêu cầu

- Node.js (v16+)
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

## 🚀 Cài đặt và Chạy

### 1. Backend Setup

```bash
cd backend

# Cài đặt dependencies
npm install

# Kiểm tra file .env (đã có sẵn)
# MONGO_URI=mongodb://localhost:27017/movie_booking
# PORT=5000

# Seed dữ liệu mẫu vào MongoDB
npm run seed

# Chạy server (với nodemon)
npm run dev
# hoặc npm start (node thường)
```

Server sẽ chạy trên `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Cài đặt dependencies
npm install

# Chạy dev server
npm run dev
```

Frontend sẽ chạy trên `http://localhost:5173`

## 📝 Chức năng

### Khách hàng
- ✅ Xem danh sách phim đang chiếu
- ✅ Xem chi tiết phim và các suất chiếu
- ✅ Chọn suất chiếu và số vé
- ✅ Thêm vào giỏ vé
- ✅ Thanh toán/Đặt vé (lưu vào cart)

### Admin
- ✅ Xem tất cả đơn đặt vé
- ✅ Duyệt/Hủy đơn đặt vé
- ✅ Thêm phim mới trực tiếp từ giao diện web

## 🗄️ Dữ liệu mẫu

Sau khi chạy `npm run seed`, hệ thống sẽ có:
- ✅ 5 bộ phim mẫu
- ✅ 10 suất chiếu mẫu
- ✅ 3 đơn đặt vé mẫu

## 📁 Cấu trúc Thư mục

```
backend/
├── models/           # Mongoose schemas
├── controllers/      # API logic
├── routes/          # API routes
├── server.js        # Entry point
├── seed.js          # Seed data
└── .env             # Environment variables

frontend/
├── src/
│   ├── components/  # React components
│   ├── pages/       # Page components
│   ├── services/    # API service
│   └── App.jsx      # Main app
└── vite.config.js   # Vite config
```

## 🔧 API Endpoints

### Movies
- GET `/api/movies` - Lấy tất cả phim
- GET `/api/movies/:id` - Lấy chi tiết phim
- POST `/api/movies` - Thêm phim mới (Admin)
- PUT `/api/movies/:id` - Cập nhật phim
- DELETE `/api/movies/:id` - Xóa phim

### Showtimes
- GET `/api/showtimes?movieId=` - Lấy suất chiếu theo phim
- POST `/api/showtimes` - Thêm suất chiếu
- DELETE `/api/showtimes/:id` - Xóa suất chiếu

### Bookings
- POST `/api/bookings` - Tạo đặt vé
- GET `/api/bookings` - Lấy tất cả đặt vé (Admin)
- PATCH `/api/bookings/:id/status` - Cập nhật trạng thái

## 🐛 Troubleshooting

### MongoDB không kết nối
- Kiểm tra MongoDB service đang chạy
- Kiểm tra MONGO_URI trong .env

### Frontend không kết nối Backend
- Kiểm tra backend đang chạy trên port 5000
- Kiểm tra file `frontend/src/services/api.js` có baseURL đúng

### Port bị chiếm
- Backend: Đổi PORT trong .env
- Frontend: Chỉnh Vite config hoặc dùng `npm run dev -- --port 3000`

## 📚 Công nghệ

- **Backend**: Express.js, Mongoose, Node.js
- **Frontend**: React, React Router, Axios, Vite
- **Database**: MongoDB
- **Tools**: Nodemon, Cors

## 👨‍💻 Phát triển

Tất cả các file lỗi đã được sửa:
- ✅ Error handling trong controllers
- ✅ Validation dữ liệu
- ✅ API responses chuẩn
- ✅ Frontend form validation
- ✅ Seeding data hoàn chỉnh
