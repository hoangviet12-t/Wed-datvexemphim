# Tính Năng: Hiển Thị Lịch Sử Đặt Vé Trong Giỏ Vé

## Mô Tả
Sau khi khách hàng đặt vé thành công, lịch sử đặt vé của họ sẽ hiện lên trong trang Giỏ Vé (Cart).

## Các Thay Đổi Thực Hiện

### 1. **Frontend - Cart.jsx** (`frontend/src/pages/Cart.jsx`)

#### Thêm State mới:
```javascript
const [bookings, setBookings] = useState([]);
const [loadingBookings, setLoadingBookings] = useState(false);
```

#### Thêm Hàm Lấy Lịch Sử Đặt Vé:
```javascript
const fetchBookingHistory = async () => {
  try {
    setLoadingBookings(true);
    const res = await api.get(`/bookings/user/${user._id}`);
    setBookings(res.data);
  } catch (err) {
    console.error("Error fetching booking history:", err);
  } finally {
    setLoadingBookings(false);
  }
};
```

#### Cập Nhật useEffect:
- Gọi `fetchBookingHistory()` khi component mount hoặc user thay đổi
- Chỉ tạo request nếu user đã đăng nhập (`user._id` tồn tại)

#### Cập Nhật submitBooking:
- Sau khi đặt vé thành công, gọi `fetchBookingHistory()` để làm mới danh sách
- Hiển thị danh sách đặt vé mới nhất cho khách hàng

#### Thêm Helper Functions:
- `formatDate(date)`: Định dạng ngày tháng theo kiểu Việt Nam
- `getStatusColor(status)`: Trả về màu sắc tương ứng với trạng thái đặt vé

#### Thêm Giao Diện Lịch Sử Đặt Vé:
- Chỉ hiển thị khi user đã đăng nhập (`user && user._id`)
- Hiển thị loading state khi đang tải
- Hiển thị thông báo "Chưa có lịch sử đặt vé" nếu danh sách trống
- Hiển thị danh sách đặt vé với:
  - 🎬 Tên phim
  - ⏰ Suất chiếu
  - 🎟 Số vé
  - 💰 Tổng tiền
  - 📅 Thời gian đặt
  - Trạng thái (pending, confirmed, completed, cancelled)

## Cách Hoạt Động

1. **Khách hàng đăng nhập** → Lịch sử đặt vé được tải trong Cart
2. **Khách hàng thêm vé vào giỏ** → Giỏ vé sẽ hiển thị
3. **Khách hàng xác nhận đặt vé** → 
   - Vé được lưu vào database
   - Giỏ vé được xóa
   - Danh sách lịch sử được làm mới tự động
   - Khách hàng có thể thấy vé vừa đặt trong phần "Lịch Sử Đặt Vé"

## Yêu Cầu
- Khách hàng **PHẢI** đăng nhập để xem lịch sử đặt vé
- Backend endpoint `/api/bookings/user/:userId` phải hoạt động đúng

## CSS Styling
- Sử dụng inline styles cho styling linh hoạt
- Màu sắc theo trạng thái:
  - **pending**: 🟠 Cam (#ff9800)
  - **confirmed**: 🟢 Xanh (#4caf50)
  - **completed**: 🔵 Xanh dương (#2196f3)
  - **cancelled**: 🔴 Đỏ (#f44336)

## Responsive Design
- Sử dụng Flexbox cho layout
- Grid layout 2 cột cho thông tin chi tiết
- Tự động thích ứng với các kích thước màn hình khác nhau
