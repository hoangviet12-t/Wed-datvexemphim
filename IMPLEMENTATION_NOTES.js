/**
 * FEATURE: Display Booking History in Cart Page
 * 
 * CHANGES SUMMARY:
 * ================
 * 
 * File: frontend/src/pages/Cart.jsx
 * 
 * NEW FEATURES:
 * 1. Auto-fetch booking history when user is logged in
 * 2. Display booking history section at the bottom of the cart page
 * 3. Show real-time booking status with color coding
 * 4. Auto-refresh booking history after successful booking
 * 5. Responsive grid layout for booking details
 * 
 * WORKFLOW:
 * =========
 * 
 * User Logged In & Views Cart Page:
 *   ├─ fetchBookingHistory() is called
 *   ├─ API request: GET /api/bookings/user/{userId}
 *   └─ Display "📜 Lịch Sử Đặt Vé" section
 *
 * User Books Tickets:
 *   ├─ Click "✅ Xác Nhận Đặt Vé"
 *   ├─ submitBooking() sends POST /api/bookings
 *   ├─ Success: fetchBookingHistory() is called again
 *   ├─ Cart is cleared
 *   └─ New booking appears immediately in history section
 * 
 * Booking History Display:
 *   ├─ Shows all user's bookings sorted by latest first
 *   ├─ Each booking displays:
 *   │  ├─ 🎬 Movie Title
 *   │  ├─ ⏰ Showtime
 *   │  ├─ 🎟 Number of Tickets
 *   │  ├─ 💰 Total Price
 *   │  ├─ 📅 Booking Date/Time
 *   │  └─ Status Badge (color-coded)
 *   └─ No bookings message if list is empty
 * 
 * STATUS COLORS:
 * ==============
 * pending   = 🟠 #ff9800 (Orange)
 * confirmed = 🟢 #4caf50 (Green)
 * completed = 🔵 #2196f3 (Blue)
 * cancelled = 🔴 #f44336 (Red)
 * 
 * ACCESSIBILITY:
 * ==============
 * ✓ Only visible to logged-in users
 * ✓ Loading state shown while fetching
 * ✓ Empty state message when no bookings
 * ✓ Responsive design
 * ✓ Clear visual hierarchy
 * ✓ Emoji indicators for quick scanning
 * 
 * BACKEND REQUIREMENTS:
 * ====================
 * ✓ GET /api/bookings/user/:userId must work
 * ✓ Booking model must have all required fields
 * ✓ User ID must be stored with bookings
 */
