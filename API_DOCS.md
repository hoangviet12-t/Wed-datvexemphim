# 📡 API DOCUMENTATION - ERROR HANDLING & RESPONSES

## ✅ Success Responses

### Movies Endpoints

#### GET /api/movies
**Success Response (200)**
```json
[
  {
    "_id": "65ab1234567890abcdef1234",
    "title": "Avatar: Dòng Nước",
    "genre": "Khoa học viễn tưởng",
    "duration": 192,
    "price": 150000,
    "poster": "https://via.placeholder.com/300x450?text=Avatar",
    "description": "Câu chuyện tiếp tục...",
    "isShowing": true,
    "createdAt": "2024-01-25T10:00:00.000Z"
  },
  ...
]
```

#### GET /api/movies/:id
**Success Response (200)**
```json
{
  "_id": "65ab1234567890abcdef1234",
  "title": "Avatar: Dòng Nước",
  "genre": "Khoa học viễn tưởng",
  "duration": 192,
  "price": 150000,
  "poster": "https://via.placeholder.com/300x450?text=Avatar",
  "description": "Câu chuyện tiếp tục...",
  "isShowing": true,
  "createdAt": "2024-01-25T10:00:00.000Z"
}
```

**Error Response (404)**
```json
{
  "error": "Phim không tồn tại"
}
```

#### POST /api/movies
**Request Body**
```json
{
  "title": "Phim Mới",
  "genre": "Hành động",
  "duration": 120,
  "price": 150000,
  "poster": "https://...",
  "description": "Mô tả phim"
}
```

**Success Response (201)**
```json
{
  "_id": "65ab5678901234567890abcd",
  "title": "Phim Mới",
  "genre": "Hành động",
  "duration": 120,
  "price": 150000,
  "poster": "https://...",
  "description": "Mô tả phim",
  "isShowing": true,
  "createdAt": "2024-01-25T14:30:00.000Z"
}
```

**Error Response (400)**
```json
{
  "error": "Thiếu thông tin phim"
}
```

**Error Response (500)**
```json
{
  "error": "Internal server error message"
}
```

#### PUT /api/movies/:id
**Request Body**
```json
{
  "title": "Phim Cập Nhật",
  "price": 160000
}
```

**Success Response (200)**
```json
{
  "_id": "65ab1234567890abcdef1234",
  "title": "Phim Cập Nhật",
  "genre": "Khoa học viễn tưởng",
  "duration": 192,
  "price": 160000,
  "poster": "https://...",
  "description": "...",
  "isShowing": true,
  "createdAt": "2024-01-25T10:00:00.000Z"
}
```

#### DELETE /api/movies/:id
**Success Response (200)**
```json
{
  "message": "Xóa phim thành công"
}
```

---

### Showtimes Endpoints

#### GET /api/showtimes?movieId=:movieId
**Success Response (200)**
```json
[
  {
    "_id": "65ab1234567890abcdef9999",
    "movieId": "65ab1234567890abcdef1234",
    "room": "1",
    "date": "2024-01-25",
    "time": "14:00",
    "availableSeats": 50,
    "createdAt": "2024-01-25T10:00:00.000Z"
  },
  {
    "_id": "65ab1234567890abcdef9998",
    "movieId": "65ab1234567890abcdef1234",
    "room": "2",
    "date": "2024-01-25",
    "time": "17:00",
    "availableSeats": 45,
    "createdAt": "2024-01-25T10:00:00.000Z"
  }
]
```

**Error Response (400)** - Missing movieId
```json
{
  "error": "Cần movieId"
}
```

#### POST /api/showtimes
**Request Body**
```json
{
  "movieId": "65ab1234567890abcdef1234",
  "room": "5",
  "date": "2024-01-25",
  "time": "21:00",
  "availableSeats": 60
}
```

**Success Response (201)**
```json
{
  "_id": "65ab1234567890abcdef8888",
  "movieId": "65ab1234567890abcdef1234",
  "room": "5",
  "date": "2024-01-25",
  "time": "21:00",
  "availableSeats": 60,
  "createdAt": "2024-01-25T14:30:00.000Z"
}
```

**Error Response (400)**
```json
{
  "error": "Thiếu thông tin suất chiếu"
}
```

#### DELETE /api/showtimes/:id
**Success Response (200)**
```json
{
  "message": "Xóa suất chiếu thành công"
}
```

---

### Bookings Endpoints

#### POST /api/bookings
**Request Body**
```json
{
  "customerName": "Nguyễn Văn A",
  "phone": "0987654321",
  "movieTitle": "Avatar: Dòng Nước",
  "showtime": "2024-01-25 14:00 - 1",
  "seats": 2,
  "total": 300000
}
```

**Success Response (201)**
```json
{
  "_id": "65ab1234567890abcdef7777",
  "customerName": "Nguyễn Văn A",
  "phone": "0987654321",
  "movieTitle": "Avatar: Dòng Nước",
  "showtime": "2024-01-25 14:00 - 1",
  "seats": 2,
  "total": 300000,
  "status": "pending",
  "createdAt": "2024-01-25T14:30:00.000Z"
}
```

**Error Response (400)**
```json
{
  "error": "Thiếu thông tin đặt vé"
}
```

#### GET /api/bookings
**Success Response (200)**
```json
[
  {
    "_id": "65ab1234567890abcdef7777",
    "customerName": "Nguyễn Văn A",
    "phone": "0987654321",
    "movieTitle": "Avatar: Dòng Nước",
    "showtime": "2024-01-25 14:00 - 1",
    "seats": 2,
    "total": 300000,
    "status": "pending",
    "createdAt": "2024-01-25T14:30:00.000Z"
  },
  {
    "_id": "65ab1234567890abcdef6666",
    "customerName": "Trần Thị B",
    "phone": "0912345678",
    "movieTitle": "Oppenheimer",
    "showtime": "2024-01-25 15:00 - 1",
    "seats": 3,
    "total": 390000,
    "status": "confirmed",
    "createdAt": "2024-01-25T13:00:00.000Z"
  }
]
```

#### PATCH /api/bookings/:id/status
**Request Body**
```json
{
  "status": "confirmed"
}
// hoặc "cancelled"
```

**Success Response (200)**
```json
{
  "_id": "65ab1234567890abcdef7777",
  "customerName": "Nguyễn Văn A",
  "phone": "0987654321",
  "movieTitle": "Avatar: Dòng Nước",
  "showtime": "2024-01-25 14:00 - 1",
  "seats": 2,
  "total": 300000,
  "status": "confirmed",
  "createdAt": "2024-01-25T14:30:00.000Z"
}
```

**Error Response (400)**
```json
{
  "error": "Cần status"
}
```

**Error Response (404)**
```json
{
  "error": "Đặt vé không tồn tại"
}
```

---

## 🔴 Error Status Codes

| Status | Meaning | Example |
|--------|---------|---------|
| **200** | OK | Successful GET, PUT, PATCH |
| **201** | Created | Successful POST |
| **400** | Bad Request | Missing required fields |
| **404** | Not Found | Resource doesn't exist |
| **500** | Server Error | Database or server issue |

---

## 🔒 Validation Rules

### Movies
- **title**: String, required, min 1 char
- **genre**: String, required, min 1 char
- **duration**: Number, required, > 0
- **price**: Number, required, > 0
- **poster**: String, optional
- **description**: String, optional
- **isShowing**: Boolean, default=true

### Showtimes
- **movieId**: ObjectId (valid movie), required
- **room**: String, required
- **date**: String (YYYY-MM-DD), required
- **time**: String (HH:MM), required
- **availableSeats**: Number, required, > 0

### Bookings
- **customerName**: String, required, min 1 char
- **phone**: String, required, min 10 digits
- **movieTitle**: String, required
- **showtime**: String, required
- **seats**: Number, required, > 0
- **total**: Number, required, > 0
- **status**: String (pending|confirmed|cancelled), default=pending

---

## 📡 Testing with Postman/Insomnia

### Test Movie Creation
```
Method: POST
URL: http://localhost:5000/api/movies
Headers: Content-Type: application/json
Body:
{
  "title": "Test Movie",
  "genre": "Action",
  "duration": 120,
  "price": 150000,
  "poster": "https://example.com/poster.jpg",
  "description": "Test description"
}
```

### Test Get Showtimes
```
Method: GET
URL: http://localhost:5000/api/showtimes?movieId=65ab1234567890abcdef1234
```

### Test Create Booking
```
Method: POST
URL: http://localhost:5000/api/bookings
Headers: Content-Type: application/json
Body:
{
  "customerName": "John Doe",
  "phone": "0987654321",
  "movieTitle": "Avatar: Dòng Nước",
  "showtime": "2024-01-25 14:00 - 1",
  "seats": 2,
  "total": 300000
}
```

### Test Update Booking Status
```
Method: PATCH
URL: http://localhost:5000/api/bookings/65ab1234567890abcdef7777/status
Headers: Content-Type: application/json
Body:
{
  "status": "confirmed"
}
```

---

## 🔍 Common Error Scenarios

### Scenario 1: Create Movie with Missing Fields
```
Request: POST /api/movies
Body: { "title": "Phim" }

Response: 400
{
  "error": "Thiếu thông tin phim"
}
```

### Scenario 2: Get Movie that Doesn't Exist
```
Request: GET /api/movies/invalid_id

Response: 404
{
  "error": "Phim không tồn tại"
}
```

### Scenario 3: Get Showtimes without movieId
```
Request: GET /api/showtimes

Response: 400
{
  "error": "Cần movieId"
}
```

### Scenario 4: MongoDB Connection Error
```
Response: 500
{
  "error": "MongoServerError: ..."
}
```

---

## 💡 Tips

1. **Always include Content-Type header** for POST/PUT/PATCH:
   ```
   Content-Type: application/json
   ```

2. **Check MongoDB connection** if getting 500 errors

3. **Validate _id format** when testing specific resources

4. **Status codes matter** for client error handling:
   - 400 = Client error (fix request)
   - 500 = Server error (check backend logs)

5. **Timestamps** are in ISO 8601 format (UTC)

---

**Last Updated:** Jan 21, 2026
**API Version:** 1.0
**Status:** ✅ Documented
