const mongoose = require("mongoose");
require("dotenv").config();
const bcrypt = require("bcryptjs");

const Movie = require("./models/Movie");
const Showtime = require("./models/Showtime");
const Booking = require("./models/Booking");
const User = require("./models/User");

async function seedDatabase() {
  try {
    // Connect MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear data
    await Movie.deleteMany({});
    await Showtime.deleteMany({});
    await Booking.deleteMany({});
    await User.deleteMany({});
    console.log("🧹 Dữ liệu cũ đã xóa");

    // Thêm phim mẫu
    const movies = await Movie.insertMany([
      {
        title: "Avatar: Dòng Nước",
        genre: "Khoa học viễn tưởng",
        duration: 192,
        price: 150000,
        poster: "https://via.placeholder.com/300x450?text=Avatar+2",
        description: "Câu chuyện tiếp tục về thế giới Pandora và những người con của Sully.",
        isShowing: true,
      },
      {
        title: "Oppenheimer",
        genre: "Tiểu sử",
        duration: 180,
        price: 130000,
        poster: "https://via.placeholder.com/300x450?text=Oppenheimer",
        description: "Cuộc đời của nhà vật lý hạt nhân Robert Oppenheimer.",
        isShowing: true,
      },
      {
        title: "Barbie",
        genre: "Hài kịch",
        duration: 114,
        price: 120000,
        poster: "https://via.placeholder.com/300x450?text=Barbie",
        description: "Barbie và Ken khám phá thế giới thực.",
        isShowing: true,
      },
      {
        title: "Dune: Part Two",
        genre: "Khoa học viễn tưởng",
        duration: 166,
        price: 140000,
        poster: "https://via.placeholder.com/300x450?text=Dune+2",
        description: "Tiếp tục cuộc phiêu lưu trên hành tinh Arrakis.",
        isShowing: true,
      },
      {
        title: "Thiên Thần Tư Miêu",
        genre: "Hành động",
        duration: 128,
        price: 110000,
        poster: "https://via.placeholder.com/300x450?text=Action+Movie",
        description: "Bộ phim hành động kịch tính với những cảnh chiến đấu ngoạn mục.",
        isShowing: true,
      },
    ]);

    console.log(`✅ Đã thêm ${movies.length} bộ phim mẫu`);

    // Thêm suất chiếu mẫu
    const showtimes = await Showtime.insertMany([
      // Avatar
      { movieId: movies[0]._id, room: "1", date: "2024-01-25", time: "14:00", availableSeats: 50 },
      { movieId: movies[0]._id, room: "2", date: "2024-01-25", time: "17:00", availableSeats: 45 },
      { movieId: movies[0]._id, room: "3", date: "2024-01-25", time: "20:00", availableSeats: 30 },

      // Oppenheimer
      { movieId: movies[1]._id, room: "1", date: "2024-01-25", time: "15:00", availableSeats: 50 },
      { movieId: movies[1]._id, room: "2", date: "2024-01-25", time: "18:00", availableSeats: 40 },

      // Barbie
      { movieId: movies[2]._id, room: "4", date: "2024-01-25", time: "13:00", availableSeats: 60 },
      { movieId: movies[2]._id, room: "4", date: "2024-01-25", time: "19:00", availableSeats: 55 },

      // Dune
      { movieId: movies[3]._id, room: "5", date: "2024-01-25", time: "16:00", availableSeats: 48 },

      // Action Movie
      { movieId: movies[4]._id, room: "3", date: "2024-01-25", time: "12:00", availableSeats: 50 },
      { movieId: movies[4]._id, room: "3", date: "2024-01-25", time: "21:00", availableSeats: 35 },
    ]);

    console.log(`✅ Đã thêm ${showtimes.length} suất chiếu mẫu`);

    // Thêm booking mẫu
    const bookings = await Booking.insertMany([
      {
        customerName: "Nguyễn Văn A",
        phone: "0987654321",
        movieTitle: "Avatar: Dòng Nước",
        showtime: "2024-01-25 14:00 - 1",
        seats: 2,
        total: 300000,
        status: "pending",
      },
      {
        customerName: "Trần Thị B",
        phone: "0912345678",
        movieTitle: "Oppenheimer",
        showtime: "2024-01-25 15:00 - 1",
        seats: 3,
        total: 390000,
        status: "confirmed",
      },
      {
        customerName: "Lê Văn C",
        phone: "0923456789",
        movieTitle: "Barbie",
        showtime: "2024-01-25 13:00 - 4",
        seats: 4,
        total: 480000,
        status: "pending",
      },
    ]);

    console.log(`✅ Đã thêm ${bookings.length} đơn đặt vé mẫu`);

    // Hash password trước khi insert
    const salt = await bcrypt.genSalt(10);
    const hashedPassword123456 = await bcrypt.hash("123456", salt);
    const hashedPasswordUser = await bcrypt.hash("user123456", salt);

    // Thêm user mẫu (Admin + User)
    const users = await User.insertMany([
      {
        name: "Admin System",
        email: "admin@gmail.com",
        password: hashedPassword123456,
        role: "admin",
      },
      {
        name: "Admin Việt",
        email: "viet@gmail.com",
        password: hashedPassword123456,
        role: "admin",
      },
      {
        name: "Nguyễn Văn A",
        email: "user123@gmail.com",
        password: hashedPasswordUser,
        role: "user",
      },
    ]);

    console.log(`✅ Đã thêm ${users.length} user mẫu`);
    console.log("");
    console.log("📋 Thông tin tài khoản admin:");
    console.log("   Email: admin@gmail.com");
    console.log("   Password: 123456");
    console.log("");
    console.log("📋 Thông tin tài khoản user:");
    console.log("   Email: user123@gmail.com");
    console.log("   Password: user123456");
    console.log("");

    console.log("🎉 Seeding hoàn tất!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Lỗi:", err);
    process.exit(1);
  }
}

seedDatabase();
