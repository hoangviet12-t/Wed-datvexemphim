/**
 * BOOKING HISTORY IN CART - FLOW DIAGRAM
 * 
 * ┌─────────────────────────────────────────────────────────────┐
 * │                    USER JOURNEY FLOW                         │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * 
 * STEP 1: USER LOADS CART PAGE (LOGGED IN)
 * ═══════════════════════════════════════════
 * 
 *   User navigates to /cart
 *        ↓
 *   Cart component mounts
 *        ↓
 *   useEffect triggers
 *        ↓
 *   Check: Is user logged in? (user._id exists?)
 *        ↓ YES
 *   Call fetchBookingHistory()
 *        ↓
 *   API: GET /api/bookings/user/{userId}
 *        ↓
 *   Display "📜 Lịch Sử Đặt Vé" section
 *        ↓
 *   Show loading: "⏳ Đang tải..."
 *        ↓
 *   Render bookings list
 * 
 * 
 * STEP 2: USER ADDS MOVIES TO CART
 * ═════════════════════════════════
 * 
 *   User selects movies from Home page
 *        ↓
 *   Add to localStorage cart
 *        ↓
 *   Cart page shows selected items
 * 
 * 
 * STEP 3: USER CONFIRMS BOOKING
 * ══════════════════════════════
 * 
 *   User fills in:
 *   - Customer name
 *   - Phone number
 *        ↓
 *   Click "✅ Xác Nhận Đặt Vé"
 *        ↓
 *   submitBooking() called
 *        ↓
 *   Validation checks:
 *   - customerName? ✓
 *   - phone? ✓
 *   - valid phone length? ✓
 *   - cart not empty? ✓
 *        ↓
 *   For each item in cart:
 *   POST /api/bookings
 *        ↓
 *   Success!
 *        ↓
 *   alert("🎉 Đặt vé thành công")
 *        ↓
 *   Clear localStorage cart
 *        ↓
 *   Reset form fields
 *   ↓
 *   ⭐ REFRESH BOOKING HISTORY ⭐
 *        ↓
 *   Call fetchBookingHistory() again
 *        ↓
 *   API: GET /api/bookings/user/{userId}
 *        ↓
 *   Render UPDATED bookings list
 *        ↓
 *   NEW BOOKING appears at TOP of list!
 * 
 * 
 * STEP 4: USER SEES NEW BOOKING IN HISTORY
 * ═════════════════════════════════════════
 * 
 *   Booking card displays:
 *   ┌────────────────────────────────────┐
 *   │ 🎬 Movie Title                     │ pending 🟠
 *   ├────────────────────────────────────┤
 *   │ ⏰ Showtime: 19:30                 │
 *   │ 🎟 Tickets: 2                      │
 *   │ 💰 Total: 400,000 VND              │
 *   │ 📅 Date: 28/01/2026 14:35          │
 *   └────────────────────────────────────┘
 * 
 * 
 * ┌─────────────────────────────────────────────────────────────┐
 * │                   DATA FLOW DIAGRAM                          │
 * └─────────────────────────────────────────────────────────────┘
 * 
 *                    ┌──────────────┐
 *                    │ Cart Page    │
 *                    │ Component    │
 *                    └──────┬───────┘
 *                           │
 *                    ┌──────▼───────────────┐
 *                    │ useEffect Hook       │
 *                    │ (Check user + load)  │
 *                    └──────┬───────────────┘
 *                           │
 *            ┌──────────────┼──────────────┐
 *            │              │              │
 *        (Not Logged)  (Logged In)  (Logged In)
 *            │              │              │
 *       Don't Load    fetchBookingHistory()│
 *            │              │              │
 *            │         API GET Request     │
 *            │              │              │
 *            │         ┌─────▼──────┐     │
 *            │         │ Backend    │     │
 *            │         │ GET /      │     │
 *            │         │ bookings/  │     │
 *            │         │ user/:id   │     │
 *            │         └─────┬──────┘     │
 *            │               │            │
 *            │         ┌─────▼──────────┐ │
 *            │         │ Booking Schema │ │
 *            │         │ { userId,      │ │
 *            │         │   movieTitle,  │ │
 *            │         │   showtime,    │ │
 *            │         │   seats,       │ │
 *            │         │   total,       │ │
 *            │         │   status,      │ │
 *            │         │   createdAt }  │ │
 *            │         └─────┬──────────┘ │
 *            │               │            │
 *            │         API Response       │
 *            │         (array of bookings)│
 *            │               │            │
 *            │         ┌─────▼─────────────────┐
 *            │         │ setBookings(res.data) │
 *            │         └─────┬─────────────────┘
 *            │               │
 *        ┌───┴───┬───────────┴────────┬──────────┐
 *        │       │                    │          │
 *    No User  Loading  Bookings Count  Success  Error
 *        │       │          │           │         │
 *       ---   ⏳ Msg    0 items?   Render List   Log
 *        │       │          │           │        Error
 *        │       │          │           │         │
 *        └───────┴──────┬───┴───────────┴─────────┘
 *                       │
 *            ┌──────────▼──────────┐
 *            │ "📜 Lịch Sử Đặt Vé" │
 *            │ Section Rendered    │
 *            └─────────────────────┘
 * 
 * 
 * ┌─────────────────────────────────────────────────────────────┐
 * │                  STATUS COLOR MAPPING                       │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * pending   ── 🟠 #ff9800 (Orange)     ← Initial status
 * confirmed ── 🟢 #4caf50 (Green)      ← Admin confirmed
 * completed ── 🔵 #2196f3 (Blue)       ← Show finished
 * cancelled ── 🔴 #f44336 (Red)        ← Booking cancelled
 * 
 * 
 * ┌─────────────────────────────────────────────────────────────┐
 * │              PERFORMANCE CONSIDERATIONS                     │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * ✓ Only fetch if user is logged in
 * ✓ Fetch happens in useEffect (not on every render)
 * ✓ Loading state prevents UI jank
 * ✓ API request cached in bookings state
 * ✓ Re-fetch only on:
 *   1. Component mount
 *   2. User changes (login/logout)
 *   3. After successful booking
 * ✓ No infinite loops or duplicate requests
 */
