import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [tab, setTab] = useState("bookings");
  
  // Users
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editUserForm, setEditUserForm] = useState({
    name: "",
    role: ""
  });

  // Revenue
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [annualRevenue, setAnnualRevenue] = useState([]);
  
  // Bookings
  const [bookings, setBookings] = useState([]);
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editBookingForm, setEditBookingForm] = useState({
    customerName: "",
    phone: "",
    seats: "",
    total: ""
  });

  // Movies
  const [movies, setMovies] = useState([]);
  const [editingMovieId, setEditingMovieId] = useState(null);
  const [showAddMovieForm, setShowAddMovieForm] = useState(false);
  const [newMovieForm, setNewMovieForm] = useState({
    title: "",
    genre: "",
    duration: "",
    price: "",
    poster: "",
    description: ""
  });
  const [newShowtimes, setNewShowtimes] = useState([]);
  const [newShowtimeInput, setNewShowtimeInput] = useState({
    room: "",
    date: "",
    time: "",
    availableSeats: ""
  });
  const [editMovieForm, setEditMovieForm] = useState({
    title: "",
    genre: "",
    duration: "",
    price: "",
    poster: "",
    description: ""
  });
  const [editingMovieShowtimes, setEditingMovieShowtimes] = useState([]);
  const [editShowtimeInput, setEditShowtimeInput] = useState({
    room: "",
    date: "",
    time: "",
    availableSeats: ""
  });

  // Load Bookings
  const loadBookings = () => {
    api.get("/bookings").then(res => setBookings(res.data));
  };

  // Load Movies
  const loadMovies = () => {
    api.get("/movies").then(res => setMovies(res.data));
  };

  // Load Users
  const loadUsers = () => {
    api.get("/users").then(res => setUsers(res.data.users || res.data)).catch(err => {
      console.error("Lỗi tải users:", err);
      setUsers([]);
    });
  };

  // Calculate Revenue
  const calculateRevenue = (bookingsData) => {
    const monthly = {};
    const annual = {};

    bookingsData.forEach(booking => {
      const date = new Date(booking.createdAt);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const monthKey = `${year}-${String(month).padStart(2, '0')}`;
      const yearKey = `${year}`;

      // Monthly revenue
      if (!monthly[monthKey]) {
        monthly[monthKey] = { month: monthKey, total: 0, count: 0 };
      }
      monthly[monthKey].total += booking.total || 0;
      monthly[monthKey].count += 1;

      // Annual revenue
      if (!annual[yearKey]) {
        annual[yearKey] = { year: yearKey, total: 0, count: 0 };
      }
      annual[yearKey].total += booking.total || 0;
      annual[yearKey].count += 1;
    });

    setMonthlyRevenue(Object.values(monthly).sort((a, b) => b.month.localeCompare(a.month)));
    setAnnualRevenue(Object.values(annual).sort((a, b) => b.year.localeCompare(a.year)));
  };

  useEffect(() => {
    loadBookings();
    loadMovies();
    loadUsers();
  }, []);

  useEffect(() => {
    if (bookings.length > 0) {
      calculateRevenue(bookings);
    }
  }, [bookings]);

  // Booking Functions
  const updateStatus = (id, status) => {
    api.patch(`/bookings/${id}/status`, { status }).then(loadBookings);
  };

  const startEditBooking = (booking) => {
    setEditingBookingId(booking._id);
    setEditBookingForm({
      customerName: booking.customerName,
      phone: booking.phone,
      seats: booking.seats,
      total: booking.total
    });
  };

  const saveEditBooking = async (id) => {
    try {
      await api.put(`/bookings/${id}`, editBookingForm);
      setEditingBookingId(null);
      loadBookings();
      alert("✅ Cập nhật booking thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.error);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return;
    try {
      await api.delete(`/bookings/${id}`);
      loadBookings();
      alert("✅ Xóa booking thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.error);
    }
  };

  // Movie Functions
  const startEditMovie = (movie) => {
    setEditingMovieId(movie._id);
    setEditMovieForm({
      title: movie.title,
      genre: movie.genre,
      duration: movie.duration,
      price: movie.price,
      poster: movie.poster || "",
      description: movie.description || ""
    });
    // Load showtimes cho phim này
    api.get(`/showtimes?movieId=${movie._id}`).then(res => {
      setEditingMovieShowtimes(res.data || []);
    }).catch(() => {
      setEditingMovieShowtimes([]);
    });
  };

  const saveEditMovie = async (id) => {
    try {
      await api.put(`/movies/${id}`, editMovieForm);
      setEditingMovieId(null);
      loadMovies();
      alert("✅ Cập nhật phim thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.error);
    }
  };

  const addShowtimeToEdit = async (movieId) => {
    if (!editShowtimeInput.room || !editShowtimeInput.date || !editShowtimeInput.time || !editShowtimeInput.availableSeats) {
      alert("❌ Vui lòng nhập đầy đủ thông tin suất chiếu");
      return;
    }
    try {
      const response = await api.post("/showtimes", {
        movieId: movieId,
        room: editShowtimeInput.room,
        date: editShowtimeInput.date,
        time: editShowtimeInput.time,
        availableSeats: Number(editShowtimeInput.availableSeats)
      });
      setEditingMovieShowtimes([...editingMovieShowtimes, response.data]);
      setEditShowtimeInput({ room: "", date: "", time: "", availableSeats: "" });
      alert("✅ Thêm suất chiếu thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.message);
    }
  };

  const deleteShowtimeFromEdit = async (showtimeId, index) => {
    if (!window.confirm("Xóa suất chiếu này?")) return;
    try {
      await api.delete(`/showtimes/${showtimeId}`);
      const newShowtimes = editingMovieShowtimes.filter((_, i) => i !== index);
      setEditingMovieShowtimes(newShowtimes);
      alert("✅ Xóa suất chiếu thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.message);
    }
  };

  const deleteMovie = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa phim này?")) return;
    try {
      await api.delete(`/movies/${id}`);
      loadMovies();
      alert("✅ Xóa phim thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.error);
    }
  };

  const addShowtimeToNew = () => {
    if (!newShowtimeInput.room || !newShowtimeInput.date || !newShowtimeInput.time || !newShowtimeInput.availableSeats) {
      alert("❌ Vui lòng nhập đầy đủ thông tin suất chiếu");
      return;
    }
    setNewShowtimes([...newShowtimes, {
      room: newShowtimeInput.room,
      date: newShowtimeInput.date,
      time: newShowtimeInput.time,
      availableSeats: Number(newShowtimeInput.availableSeats)
    }]);
    setNewShowtimeInput({ room: "", date: "", time: "", availableSeats: "" });
  };

  const deleteShowtimeFromNew = (index) => {
    setNewShowtimes(newShowtimes.filter((_, i) => i !== index));
  };

  const addNewMovie = async () => {
    if (!newMovieForm.title || !newMovieForm.genre || !newMovieForm.duration || !newMovieForm.price) {
      alert("❌ Vui lòng nhập đầy đủ thông tin");
      return;
    }
    try {
      const movieRes = await api.post("/movies", {
        title: newMovieForm.title,
        genre: newMovieForm.genre,
        duration: Number(newMovieForm.duration),
        price: Number(newMovieForm.price),
        poster: newMovieForm.poster,
        description: newMovieForm.description,
        isShowing: true
      });
      setNewMovieForm({
        title: "",
        genre: "",
        duration: "",
        price: "",
        poster: "",
        description: ""
      });
      
      // Thêm suất chiếu nếu có
      if (newShowtimes.length > 0) {
        for (let showtime of newShowtimes) {
          await api.post("/showtimes", {
            movieId: movieRes.data._id,
            room: showtime.room,
            date: showtime.date,
            time: showtime.time,
            availableSeats: showtime.availableSeats
          });
        }
      }
      
      setNewShowtimes([]);
      setNewShowtimeInput({ room: "", date: "", time: "", availableSeats: "" });
      setShowAddMovieForm(false);
      loadMovies();
      alert("✅ Thêm phim thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.error);
    }
  };

  // User Functions
  const startEditUser = (user) => {
    setEditingUserId(user._id || user.id);
    setEditUserForm({
      name: user.name,
      role: user.role
    });
  };

  const saveEditUser = async (id) => {
    if (!editUserForm.name.trim()) {
      alert("❌ Tên không được để trống");
      return;
    }
    try {
      await api.put(`/users/${id}`, editUserForm);
      setEditingUserId(null);
      loadUsers();
      alert("✅ Cập nhật user thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.message);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa user này?")) return;
    try {
      await api.delete(`/users/${id}`);
      loadUsers();
      alert("✅ Xóa user thành công");
    } catch (err) {
      alert("❌ Lỗi: " + err.response?.data?.message);
    }
  };

  const styles = {
    tab: {
      padding: "10px 20px",
      cursor: "pointer",
      border: "none",
      background: "#ddd",
      marginRight: 5,
      borderRadius: "4px 4px 0 0",
      fontSize: "16px"
    },
    activeTab: {
      padding: "10px 20px",
      cursor: "pointer",
      border: "none",
      background: "#007bff",
      color: "white",
      marginRight: 5,
      borderRadius: "4px 4px 0 0",
      fontSize: "16px"
    },
    input: {
      padding: "5px",
      width: "120px"
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🔐 Quản Lý Hệ Thống</h2>

      {/* Tabs */}
      <div style={{ marginBottom: 20 }}>
        <button
          onClick={() => setTab("bookings")}
          style={tab === "bookings" ? styles.activeTab : styles.tab}
        >
          🎟️ Quản Lý Booking
        </button>
        <button
          onClick={() => setTab("movies")}
          style={tab === "movies" ? styles.activeTab : styles.tab}
        >
          🎬 Quản Lý Phim
        </button>
        <button
          onClick={() => setTab("users")}
          style={tab === "users" ? styles.activeTab : styles.tab}
        >
          👥 Quản Lý Người Dùng
        </button>
        <button
          onClick={() => setTab("revenue")}
          style={tab === "revenue" ? styles.activeTab : styles.tab}
        >
          💰 Danh Thu
        </button>
      </div>

      {/* Bookings Tab */}
      {tab === "bookings" && (
        <div>
          <h3>📋 Danh Sách Booking</h3>
          <table border="1" cellPadding="5" style={{ width: "100%", marginBottom: 20 }}>
            <thead>
              <tr>
                <th>Khách</th>
                <th>Phim</th>
                <th>Suất chiếu</th>
                <th>Số vé</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Xử lý</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b._id}>
                  <td>
                    {editingBookingId === b._id ? (
                      <input
                        style={styles.input}
                        value={editBookingForm.customerName}
                        onChange={(e) => setEditBookingForm({ ...editBookingForm, customerName: e.target.value })}
                      />
                    ) : (
                      b.customerName
                    )}
                  </td>
                  <td>{b.movieTitle}</td>
                  <td>{b.showtime}</td>
                  <td>
                    {editingBookingId === b._id ? (
                      <input
                        style={styles.input}
                        type="number"
                        value={editBookingForm.seats}
                        onChange={(e) => setEditBookingForm({ ...editBookingForm, seats: Number(e.target.value) })}
                      />
                    ) : (
                      b.seats
                    )}
                  </td>
                  <td>
                    {editingBookingId === b._id ? (
                      <input
                        style={styles.input}
                        type="number"
                        value={editBookingForm.total}
                        onChange={(e) => setEditBookingForm({ ...editBookingForm, total: Number(e.target.value) })}
                      />
                    ) : (
                      b.total.toLocaleString()
                    )}
                  </td>
                  <td>{b.status}</td>
                  <td>
                    {editingBookingId === b._id ? (
                      <>
                        <button onClick={() => saveEditBooking(b._id)} style={{ background: "green", color: "white" }}>
                          💾 Lưu
                        </button>
                        <button onClick={() => setEditingBookingId(null)} style={{ background: "gray", color: "white", marginLeft: 5 }}>
                          ❌ Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEditBooking(b)} style={{ background: "blue", color: "white", marginRight: 5 }}>
                          ✏️ Sửa
                        </button>
                        {b.status === "pending" && (
                          <>
                            <button onClick={() => updateStatus(b._id, "confirmed")} style={{ background: "green", color: "white", marginRight: 5 }}>
                              ✔ Duyệt
                            </button>
                            <button onClick={() => updateStatus(b._id, "cancelled")} style={{ background: "orange", color: "white", marginRight: 5 }}>
                              ✖ Hủy
                            </button>
                          </>
                        )}
                        <button onClick={() => deleteBooking(b._id)} style={{ background: "red", color: "white" }}>
                          🗑️ Xóa
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && <p>Chưa có booking nào</p>}
        </div>
      )}

      {/* Movies Tab */}
      {tab === "movies" && (
        <div>
          <h3>🎬 Danh Sách Phim</h3>
          
          {/* Add Movie Button */}
          <button 
            onClick={() => setShowAddMovieForm(!showAddMovieForm)}
            style={{ 
              background: "#667eea", 
              color: "white", 
              padding: "10px 20px", 
              borderRadius: 4, 
              border: "none", 
              cursor: "pointer",
              marginBottom: 20,
              fontSize: 14,
              fontWeight: "bold"
            }}
          >
            {showAddMovieForm ? "❌ Hủy Thêm Phim" : "➕ Thêm Phim Mới"}
          </button>

          {/* Add Movie Form */}
          {showAddMovieForm && (
            <div style={{ 
              background: "#f0f4ff", 
              padding: 20, 
              borderRadius: 8, 
              marginBottom: 20, 
              border: "2px solid #667eea" 
            }}>
              <h4>➕ Thêm Phim Mới</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}>
                {/* Left: Form fields */}
                <div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Tên Phim:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      placeholder="Nhập tên phim"
                      value={newMovieForm.title}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, title: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Thể Loại:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      placeholder="VD: Hành động, Hài kịch, ..."
                      value={newMovieForm.genre}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, genre: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Thời Lượng (phút):</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      type="number"
                      placeholder="VD: 120"
                      value={newMovieForm.duration}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, duration: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Giá (VND):</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      type="number"
                      placeholder="VD: 150000"
                      value={newMovieForm.price}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, price: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Mô Tả:</label>
                    <textarea
                      style={{ width: "100%", padding: 8, marginTop: 5, minHeight: 80 }}
                      placeholder="Nhập mô tả về phim"
                      value={newMovieForm.description}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, description: e.target.value })}
                    />
                  </div>
                </div>

                {/* Right: Poster editor */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <label style={{ fontWeight: "bold" }}>Link Poster:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5, fontSize: 12 }}
                      placeholder="https://..."
                      value={newMovieForm.poster}
                      onChange={(e) => setNewMovieForm({ ...newMovieForm, poster: e.target.value })}
                    />
                  </div>

                  {/* Poster Preview */}
                  <div style={{ 
                    border: "2px dashed #667eea", 
                    borderRadius: 8, 
                    padding: 10, 
                    textAlign: "center",
                    minHeight: 200
                  }}>
                    {newMovieForm.poster ? (
                      <img 
                        src={newMovieForm.poster} 
                        alt="preview" 
                        style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 4 }}
                        onError={(e) => e.target.style.display = "none"}
                      />
                    ) : (
                      <p style={{ color: "#999", marginTop: 80 }}>📷 Chưa có poster</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Showtimes Section */}
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "2px solid #ddd" }}>
                <h5>🎞️ Suất Chiếu</h5>
                
                <div style={{ display: "grid", gridTemplateColumns: "auto auto auto auto auto", gap: 10, marginBottom: 15 }}>
                  <input
                    type="text"
                    placeholder="Phòng"
                    value={newShowtimeInput.room}
                    onChange={(e) => setNewShowtimeInput({ ...newShowtimeInput, room: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="date"
                    value={newShowtimeInput.date}
                    onChange={(e) => setNewShowtimeInput({ ...newShowtimeInput, date: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="time"
                    value={newShowtimeInput.time}
                    onChange={(e) => setNewShowtimeInput({ ...newShowtimeInput, time: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="number"
                    placeholder="Ghế trống"
                    value={newShowtimeInput.availableSeats}
                    onChange={(e) => setNewShowtimeInput({ ...newShowtimeInput, availableSeats: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <button 
                    onClick={addShowtimeToNew}
                    style={{ background: "#667eea", color: "white", padding: "8px 15px", borderRadius: 4, border: "none", cursor: "pointer" }}
                  >
                    ➕ Thêm
                  </button>
                </div>

                {newShowtimes.length > 0 && (
                  <table border="1" cellPadding="5" style={{ width: "100%", fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: "#f0f0f0" }}>
                        <th>Phòng</th>
                        <th>Ngày</th>
                        <th>Giờ</th>
                        <th>Ghế Trống</th>
                        <th>Xóa</th>
                      </tr>
                    </thead>
                    <tbody>
                      {newShowtimes.map((st, idx) => (
                        <tr key={idx}>
                          <td>{st.room}</td>
                          <td>{st.date}</td>
                          <td>{st.time}</td>
                          <td>{st.availableSeats}</td>
                          <td>
                            <button 
                              onClick={() => deleteShowtimeFromNew(idx)}
                              style={{ background: "red", color: "white", padding: "4px 10px", borderRadius: 4, border: "none", cursor: "pointer", fontSize: 12 }}
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Buttons */}
              <div style={{ marginTop: 15, display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button 
                  onClick={addNewMovie} 
                  style={{ background: "green", color: "white", padding: "10px 20px", borderRadius: 4, border: "none", cursor: "pointer" }}
                >
                  ✅ Thêm Phim
                </button>
                <button 
                  onClick={() => setShowAddMovieForm(false)} 
                  style={{ background: "gray", color: "white", padding: "10px 20px", borderRadius: 4, border: "none", cursor: "pointer" }}
                >
                  ❌ Hủy
                </button>
              </div>
            </div>
          )}
          
          {/* Edit Movie Modal */}
          {editingMovieId && (
            <div style={{ 
              background: "#f9f9f9", 
              padding: 20, 
              borderRadius: 8, 
              marginBottom: 20, 
              border: "2px solid #667eea" 
            }}>
              <h4>✏️ Sửa Phim</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }} className="edit-form-grid">
                {/* Left: Form fields */}
                <div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Tên Phim:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      value={editMovieForm.title}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, title: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Thể Loại:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      value={editMovieForm.genre}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, genre: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Thời Lượng (phút):</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      type="number"
                      value={editMovieForm.duration}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, duration: Number(e.target.value) })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Giá (VND):</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5 }}
                      type="number"
                      value={editMovieForm.price}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, price: Number(e.target.value) })}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontWeight: "bold" }}>Mô Tả:</label>
                    <textarea
                      style={{ width: "100%", padding: 8, marginTop: 5, minHeight: 80 }}
                      value={editMovieForm.description}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, description: e.target.value })}
                    />
                  </div>
                </div>

                {/* Right: Poster editor */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <label style={{ fontWeight: "bold" }}>Link Poster:</label>
                    <input
                      style={{ width: "100%", padding: 8, marginTop: 5, fontSize: 12 }}
                      placeholder="https://..."
                      value={editMovieForm.poster}
                      onChange={(e) => setEditMovieForm({ ...editMovieForm, poster: e.target.value })}
                    />
                  </div>

                  {/* Poster Preview */}
                  <div style={{ 
                    border: "2px dashed #667eea", 
                    borderRadius: 8, 
                    padding: 10, 
                    textAlign: "center",
                    minHeight: 200
                  }}>
                    {editMovieForm.poster ? (
                      <img 
                        src={editMovieForm.poster} 
                        alt="preview" 
                        style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 4 }}
                        onError={(e) => e.target.style.display = "none"}
                      />
                    ) : (
                      <p style={{ color: "#999", marginTop: 80 }}>📷 Chưa có poster</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Showtimes Section */}
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "2px solid #ddd" }}>
                <h5>🎞️ Suất Chiếu</h5>
                
                <div style={{ display: "grid", gridTemplateColumns: "auto auto auto auto auto", gap: 10, marginBottom: 15 }}>
                  <input
                    type="text"
                    placeholder="Phòng"
                    value={editShowtimeInput.room}
                    onChange={(e) => setEditShowtimeInput({ ...editShowtimeInput, room: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="date"
                    value={editShowtimeInput.date}
                    onChange={(e) => setEditShowtimeInput({ ...editShowtimeInput, date: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="time"
                    value={editShowtimeInput.time}
                    onChange={(e) => setEditShowtimeInput({ ...editShowtimeInput, time: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <input
                    type="number"
                    placeholder="Ghế trống"
                    value={editShowtimeInput.availableSeats}
                    onChange={(e) => setEditShowtimeInput({ ...editShowtimeInput, availableSeats: e.target.value })}
                    style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                  />
                  <button 
                    onClick={() => addShowtimeToEdit(editingMovieId)}
                    style={{ background: "#667eea", color: "white", padding: "8px 15px", borderRadius: 4, border: "none", cursor: "pointer" }}
                  >
                    ➕ Thêm
                  </button>
                </div>

                {editingMovieShowtimes.length > 0 && (
                  <table border="1" cellPadding="5" style={{ width: "100%", fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: "#f0f0f0" }}>
                        <th>Phòng</th>
                        <th>Ngày</th>
                        <th>Giờ</th>
                        <th>Ghế Trống</th>
                        <th>Xóa</th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingMovieShowtimes.map((st, idx) => (
                        <tr key={st._id || idx}>
                          <td>{st.room}</td>
                          <td>{st.date}</td>
                          <td>{st.time}</td>
                          <td>{st.availableSeats}</td>
                          <td>
                            <button 
                              onClick={() => deleteShowtimeFromEdit(st._id, idx)}
                              style={{ background: "red", color: "white", padding: "4px 10px", borderRadius: 4, border: "none", cursor: "pointer", fontSize: 12 }}
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Buttons */}
              <div style={{ marginTop: 15, display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button 
                  onClick={() => saveEditMovie(editingMovieId)} 
                  style={{ background: "green", color: "white", padding: "10px 20px", borderRadius: 4, border: "none", cursor: "pointer" }}
                >
                  💾 Lưu
                </button>
                <button 
                  onClick={() => setEditingMovieId(null)} 
                  style={{ background: "gray", color: "white", padding: "10px 20px", borderRadius: 4, border: "none", cursor: "pointer" }}
                >
                  ❌ Hủy
                </button>
              </div>
            </div>
          )}

          {/* Movies Table */}
          <table border="1" cellPadding="5" style={{ width: "100%", marginBottom: 20 }}>
            <thead>
              <tr>
                <th>Tên Phim</th>
                <th>Thể Loại</th>
                <th>Thời Lượng</th>
                <th>Giá</th>
                <th>Mô Tả</th>
                <th>Xử Lý</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(m => (
                <tr key={m._id}>
                  <td>{m.title}</td>
                  <td>{m.genre}</td>
                  <td>{m.duration} phút</td>
                  <td>{m.price.toLocaleString()} VND</td>
                  <td>{m.description?.substring(0, 30)}...</td>
                  <td>
                    <button 
                      onClick={() => startEditMovie(m)} 
                      style={{ background: "blue", color: "white", padding: "6px 12px", marginRight: 5, borderRadius: 4, border: "none", cursor: "pointer" }}
                    >
                      ✏️ Sửa
                    </button>
                    <button 
                      onClick={() => deleteMovie(m._id)} 
                      style={{ background: "red", color: "white", padding: "6px 12px", borderRadius: 4, border: "none", cursor: "pointer" }}
                    >
                      🗑️ Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {movies.length === 0 && <p>Chưa có phim nào</p>}
        </div>
      )}

      {/* Users Tab */}
      {tab === "users" && (
        <div>
          <h3>👥 Danh Sách Người Dùng</h3>
          <table border="1" cellPadding="5" style={{ width: "100%", marginBottom: 20 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Email</th>
                <th>Số ĐT</th>
                <th>Địa Chỉ</th>
                <th>Role</th>
                <th>Xử Lý</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id || user.id}>
                  <td style={{ fontSize: "12px", maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {user._id || user.id}
                  </td>
                  <td>
                    {editingUserId === (user._id || user.id) ? (
                      <input
                        type="text"
                        value={editUserForm.name}
                        onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })}
                        style={{ width: "100%" }}
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone || "-"}</td>
                  <td>{user.address || "-"}</td>
                  <td>
                    {editingUserId === (user._id || user.id) ? (
                      <select
                        value={editUserForm.role}
                        onChange={(e) => setEditUserForm({ ...editUserForm, role: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    ) : (
                      <span style={{
                        backgroundColor: user.role === "admin" ? "#ff9800" : "#4caf50",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "12px"
                      }}>
                        {user.role}
                      </span>
                    )}
                  </td>
                  <td>
                    {editingUserId === (user._id || user.id) ? (
                      <>
                        <button
                          onClick={() => saveEditUser(user._id || user.id)}
                          style={{
                            background: "green",
                            color: "white",
                            padding: "6px 12px",
                            marginRight: 5,
                            borderRadius: 4,
                            border: "none",
                            cursor: "pointer",
                            fontSize: "12px"
                          }}
                        >
                          ✅ Lưu
                        </button>
                        <button
                          onClick={() => setEditingUserId(null)}
                          style={{
                            background: "gray",
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: 4,
                            border: "none",
                            cursor: "pointer",
                            fontSize: "12px"
                          }}
                        >
                          ❌ Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditUser(user)}
                          style={{
                            background: "blue",
                            color: "white",
                            padding: "6px 12px",
                            marginRight: 5,
                            borderRadius: 4,
                            border: "none",
                            cursor: "pointer",
                            fontSize: "12px"
                          }}
                        >
                          ✏️ Sửa
                        </button>
                        <button
                          onClick={() => deleteUser(user._id || user.id)}
                          style={{
                            background: "red",
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: 4,
                            border: "none",
                            cursor: "pointer",
                            fontSize: "12px"
                          }}
                        >
                          🗑️ Xóa
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p>Chưa có người dùng nào</p>}
        </div>
      )}

      {/* Revenue Tab */}
      {tab === "revenue" && (
        <div>
          <h3>💰 Danh Thu</h3>

          {/* Monthly Revenue */}
          <div style={{ marginBottom: 30 }}>
            <h4 style={{ color: "#667eea", fontSize: "18px", marginBottom: "15px" }}>
              📅 Danh Thu Hàng Tháng
            </h4>
            <table border="1" cellPadding="8" style={{ width: "100%", marginBottom: 20 }}>
              <thead style={{ backgroundColor: "#f0f4ff" }}>
                <tr>
                  <th style={{ textAlign: "left" }}>Tháng/Năm</th>
                  <th style={{ textAlign: "right" }}>Số Đơn</th>
                  <th style={{ textAlign: "right" }}>Tổng Doanh Thu (VND)</th>
                </tr>
              </thead>
              <tbody>
                {monthlyRevenue.length > 0 ? (
                  monthlyRevenue.map((item, idx) => (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fafafa" : "white" }}>
                      <td style={{ fontWeight: "bold" }}>
                        Tháng {item.month.split('-')[1]}/{item.month.split('-')[0]}
                      </td>
                      <td style={{ textAlign: "right" }}>{item.count} đơn</td>
                      <td style={{ textAlign: "right", color: "#4caf50", fontWeight: "bold" }}>
                        {item.total.toLocaleString("vi-VN")} ₫
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center", color: "#999" }}>
                      Chưa có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {monthlyRevenue.length > 0 && (
              <div style={{
                backgroundColor: "#e8f5e9",
                padding: "15px",
                borderRadius: "8px",
                border: "2px solid #4caf50",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#2e7d32"
              }}>
                📊 Tổng Doanh Thu Tháng Này: {monthlyRevenue[0]?.total.toLocaleString("vi-VN")} ₫
              </div>
            )}
          </div>

          {/* Annual Revenue */}
          <div>
            <h4 style={{ color: "#ff9800", fontSize: "18px", marginBottom: "15px" }}>
              📈 Danh Thu Hàng Năm
            </h4>
            <table border="1" cellPadding="8" style={{ width: "100%", marginBottom: 20 }}>
              <thead style={{ backgroundColor: "#fff3e0" }}>
                <tr>
                  <th style={{ textAlign: "left" }}>Năm</th>
                  <th style={{ textAlign: "right" }}>Số Đơn</th>
                  <th style={{ textAlign: "right" }}>Tổng Doanh Thu (VND)</th>
                </tr>
              </thead>
              <tbody>
                {annualRevenue.length > 0 ? (
                  annualRevenue.map((item, idx) => (
                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fafafa" : "white" }}>
                      <td style={{ fontWeight: "bold" }}>Năm {item.year}</td>
                      <td style={{ textAlign: "right" }}>{item.count} đơn</td>
                      <td style={{ textAlign: "right", color: "#ff9800", fontWeight: "bold" }}>
                        {item.total.toLocaleString("vi-VN")} ₫
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: "center", color: "#999" }}>
                      Chưa có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {annualRevenue.length > 0 && (
              <div style={{
                backgroundColor: "#fff3e0",
                padding: "15px",
                borderRadius: "8px",
                border: "2px solid #ff9800",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#e65100"
              }}>
                📊 Tổng Doanh Thu Năm Nay: {annualRevenue[0]?.total.toLocaleString("vi-VN")} ₫
              </div>
            )}
          </div>

          {/* Overall Statistics */}
          {bookings.length > 0 && (
            <div style={{ marginTop: 30 }}>
              <h4 style={{ color: "#667eea", fontSize: "18px", marginBottom: "15px" }}>
                🎯 Thống Kê Chung
              </h4>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "15px"
              }}>
                <div style={{
                  backgroundColor: "#f0f4ff",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "2px solid #667eea",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
                    Tổng Số Đơn Đặt Vé
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}>
                    {bookings.length}
                  </div>
                </div>

                <div style={{
                  backgroundColor: "#e8f5e9",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "2px solid #4caf50",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
                    Tổng Doanh Thu
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "#4caf50" }}>
                    {bookings.reduce((sum, b) => sum + (b.total || 0), 0).toLocaleString("vi-VN")} ₫
                  </div>
                </div>

                <div style={{
                  backgroundColor: "#fff3e0",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "2px solid #ff9800",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
                    Doanh Thu Trung Bình/Đơn
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "#ff9800" }}>
                    {(bookings.reduce((sum, b) => sum + (b.total || 0), 0) / bookings.length).toLocaleString("vi-VN")} ₫
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Admin;
