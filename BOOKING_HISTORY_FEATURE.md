# 📋 Lịch Sử Đặt Vé - Booking History Feature

## ✅ Tính Năng Mới

Đã thêm tính năng **Lịch sử đặt vé** cho phép người dùng xem lại tất cả các đơn đặt vé của họ.

## 📝 Các Thay Đổi Được Thực Hiện

### Backend Changes

#### 1. **Cập Nhật Model Booking** (`backend/models/Booking.js`)
- Thêm field `userId` để liên kết đơn đặt vé với người dùng
- `userId` là optional (cho phép khách vãng lai)
- Tham chiếu đến `User` model

```javascript
userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: false,
}
```

#### 2. **Cập Nhật Controller Booking** (`backend/controllers/bookingController.js`)
- Sửa `createBooking()` để chấp nhận `userId` từ request
- Thêm phương thức mới `getMyBookings(userId)` để lấy lịch sử đặt vé của user

```javascript
// GET user's booking history
exports.getMyBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ error: "Cần userId" });
    }
    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
```

#### 3. **Cập Nhật Routes Booking** (`backend/routes/bookingRoutes.js`)
- Thêm route mới: `GET /bookings/user/:userId`
- Route này gọi phương thức `getMyBookings()` để lấy lịch sử đặt vé

```javascript
router.get("/user/:userId", controller.getMyBookings);
```

### Frontend Changes

#### 4. **Tạo Trang Mới: BookingHistory** (`frontend/src/pages/BookingHistory.jsx`)
- Trang để hiển thị lịch sử đặt vé của người dùng
- Yêu cầu đăng nhập (redirect sang Login nếu chưa đăng nhập)
- Hiển thị:
  - Tên phim
  - Tên khách hàng
  - Suất chiếu
  - Số vé
  - Số điện thoại
  - Giá tiền
  - Trạng thái với badge (Chờ xác nhận, Đã xác nhận, Đã hoàn thành, Đã hủy)
  - Thời gian đặt

#### 5. **Cập Nhật Cart.jsx** (`frontend/src/pages/Cart.jsx`)
- Import `useAuth` để lấy thông tin user
- Tự động điền tên khách hàng nếu đã đăng nhập
- Gửi `userId` khi tạo booking nếu user đã đăng nhập

```javascript
// Tạo booking với userId
await api.post("/bookings", {
  userId: user ? user._id : null,
  customerName,
  phone,
  movieTitle: item.movieTitle,
  showtime: item.showtime,
  seats: item.seats,
  total: item.total,
});
```

#### 6. **Cập Nhật Navbar** (`frontend/src/components/Navbar.jsx`)
- Thêm liên kết "📋 Lịch sử đặt vé" cho user đã đăng nhập
- Link chỉ hiển thị khi user đã đăng nhập

```javascript
{user ? (
  <>
    <Link to="/booking-history" onClick={closeMobileMenu}>
      📋 Lịch sử đặt vé
    </Link>
    // ... other user menu items
  </>
) : (
  // ... login/register links
)}
```

#### 7. **Cập Nhật App.jsx** (`frontend/src/App.jsx`)
- Import `BookingHistory` component
- Thêm route: `<Route path="/booking-history" element={<BookingHistory />} />`

## 🎯 Cách Sử Dụng

### Cho Người Dùng:

1. **Đặt vé sau khi đăng nhập:**
   - Đăng nhập vào tài khoản
   - Chọn phim và suất chiếu
   - Thêm vào giỏ vé
   - Xác nhận đặt vé (userId sẽ được lưu tự động)

2. **Xem lịch sử đặt vé:**
   - Click vào "📋 Lịch sử đặt vé" ở navbar
   - Xem danh sách tất cả đơn đặt vé của mình

3. **Đặt vé mà không cần đăng nhập:**
   - Vẫn có thể đặt vé bình thường
   - Nhưng sẽ không có trong lịch sử (userId = null)

## 🔧 API Endpoints

### Booking API

```
POST /api/bookings
- Tạo booking mới
- Body: { userId?, customerName, phone, movieTitle, showtime, seats, total }

GET /api/bookings
- Lấy tất cả booking (admin)

GET /api/bookings/user/:userId
- Lấy lịch sử đặt vé của user
- Trả về array of bookings sắp xếp theo thời gian (mới nhất trước)

PATCH /api/bookings/:id/status
- Cập nhật trạng thái booking

PUT /api/bookings/:id
- Cập nhật chi tiết booking

DELETE /api/bookings/:id
- Xóa booking
```

## 📊 Database Schema

### Booking Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),  // NEW - nullable
  customerName: String,
  phone: String,
  movieTitle: String,
  showtime: String,
  seats: Number,
  total: Number,
  status: String (enum: ["pending", "confirmed", "completed", "cancelled"]),
  createdAt: Date,
  updatedAt: Date (auto)
}
```

## ✨ Tính Năng Bổ Sung

- ✅ Lịch sử đặt vé được sắp xếp theo thời gian (mới nhất trước)
- ✅ Hiển thị trạng thái với badge màu
- ✅ Tự động điền tên khách hàng nếu user đã đăng nhập
- ✅ Bảo vệ: chỉ user đã đăng nhập mới có thể xem lịch sử
- ✅ Hỗ trợ cả khách vãng lai (userId = null)

## 🚀 Cách Test

1. **Backend:** Khởi động server backend
2. **Frontend:** Khởi động dev server
3. **Test:**
   - Đăng ký tài khoản mới
   - Đăng nhập
   - Chọn phim, chọn suất chiếu, thêm vào giỏ
   - Xác nhận đặt vé
   - Click "📋 Lịch sử đặt vé" để xem lịch sử
   - Kiểm tra admin panel để xem userId được lưu

---

**Ngày tạo:** 23/01/2026
**Status:** ✅ Hoàn thành
