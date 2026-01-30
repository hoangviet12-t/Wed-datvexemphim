const User = require("../models/User");

// ✅ ĐĂNG KÝ
exports.register = async (req, res) => {
  try {
    console.log("Register endpoint hit");
    const { name, email, password, confirmPassword, phone, address, birthDate, gender } = req.body;
    console.log("Received data:", { name, email, password: "***", confirmPassword: "***", phone, address, birthDate, gender });

    // Validate dữ liệu
    if (!name?.trim() || !email?.trim() || !password || !confirmPassword) {
      return res.status(400).json({ 
        message: "Vui lòng nhập đầy đủ thông tin" 
      });
    }

    // Kiểm tra số điện thoại (nếu có)
    if (phone && !/^(\+?\d{7,15})$/.test(phone)) {
      return res.status(400).json({ message: "Số điện thoại không hợp lệ" });
    }

    // Kiểm tra birthDate (nếu có)
    if (birthDate) {
      const bd = new Date(birthDate);
      if (isNaN(bd.getTime())) {
        return res.status(400).json({ message: "Ngày sinh không hợp lệ" });
      }
      const today = new Date();
      if (bd > today) {
        return res.status(400).json({ message: "Ngày sinh không thể ở tương lai" });
      }
      const age = today.getFullYear() - bd.getFullYear() - (today < new Date(today.getFullYear(), bd.getMonth(), bd.getDate()) ? 1 : 0);
      if (age < 13) {
        return res.status(400).json({ message: "Người dùng phải từ 13 tuổi trở lên" });
      }
    }

    // Kiểm tra password
    if (password.length < 6) {
      return res.status(400).json({ 
        message: "Mật khẩu ít nhất 6 ký tự" 
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ 
        message: "Mật khẩu không trùng khớp" 
      });
    }

    // Kiểm tra email đã tồn tại
    console.log("Checking if email exists...");
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ 
        message: "Email này đã được đăng ký" 
      });
    }

    // Tạo user mới
    console.log("Creating new user...");
    const user = new User({ 
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      role: "user"
    });
    
    console.log("Saving user...");
    await user.save();
    console.log("User saved successfully");

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.status(201).json({
      success: true,
      message: "Đăng ký thành công",
      user: userResponse,
    });

  } catch (err) {
    console.error("Register Error:", err);
    console.error("Error message:", err.message);
    console.error("Error Stack:", err.stack);
    res.status(500).json({ 
      message: "Lỗi server: " + err.message 
    });
  }
};

// ✅ ĐĂNG NHẬP
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    if (!email?.trim() || !password) {
      return res.status(400).json({ 
        message: "Vui lòng nhập email và mật khẩu" 
      });
    }

    // Tìm user (include password)
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    if (!user) {
      return res.status(401).json({ 
        message: "Tài khoản không tồn tại" 
      });
    }

    // Kiểm tra password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: "Mật khẩu không đúng" 
      });
    }

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công",
      user: userResponse,
    });

  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ 
      message: "Lỗi server" 
    });
  }
};

// ✅ LẤY TẤT CẢ USERS
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (err) {
    res.status(500).json({ error: "❌ Lỗi: " + err.message });
  }
};

// ✅ LẤY USER THEO ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: "Lỗi: " + err.message });
  }
};

// ✅ CẬP NHẬT PROFILE NGƯỜI DÙNG
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, phone, address, avatar, birthDate, gender } = req.body;

    // Kiểm tra các field bắt buộc
    if (!name?.trim()) {
      return res.status(400).json({ message: "Tên không được để trống" });
    }

    // Validate phone (if provided)
    if (phone && !/^(\+?\d{7,15})$/.test(phone)) {
      return res.status(400).json({ message: "Số điện thoại không hợp lệ" });
    }

    // Validate birthDate (if provided)
    if (birthDate) {
      const bd = new Date(birthDate);
      if (isNaN(bd.getTime())) {
        return res.status(400).json({ message: "Ngày sinh không hợp lệ" });
      }
      const today = new Date();
      if (bd > today) {
        return res.status(400).json({ message: "Ngày sinh không thể ở tương lai" });
      }
      const age = today.getFullYear() - bd.getFullYear() - (today < new Date(today.getFullYear(), bd.getMonth(), bd.getDate()) ? 1 : 0);
      if (age < 13) {
        return res.status(400).json({ message: "Người dùng phải từ 13 tuổi trở lên" });
      }
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { 
        name: name.trim(),
        phone: phone?.trim() || "",
        address: address?.trim() || "",
        avatar: avatar || "👤",
        birthDate: birthDate ? new Date(birthDate) : undefined,
        gender: gender || "other",
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    res.status(200).json({
      success: true,
      message: "Cập nhật profile thành công",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi: " + err.message });
  }
};

// ✅ ĐỔI MẬT KHẨU
exports.changePassword = async (req, res) => {
  try {
    const userId = req.params.id;
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // Validate
    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Mật khẩu mới ít nhất 6 ký tự" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Mật khẩu không trùng khớp" });
    }

    // Tìm user với password
    const user = await User.findById(userId).select("+password");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    // Kiểm tra mật khẩu cũ
    const isPasswordValid = await user.matchPassword(oldPassword);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Mật khẩu hiện tại không đúng" });
    }

    // Cập nhật mật khẩu mới
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Đổi mật khẩu thành công",
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi: " + err.message });
  }
};

// ✅ CẬP NHẬT USER
exports.updateUser = async (req, res) => {
  try {
    const { name, role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({
      success: true,
      message: "Cập nhật thành công",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi: " + err.message });
  }
};

// ✅ XÓA USER
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({
      success: true,
      message: "Xóa thành công"
    });
  } catch (err) {
    res.status(500).json({ message: "Lỗi: " + err.message });
  }
};

// ✅ TEST ENDPOINT
exports.testUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({
      success: true,
      count: users.length,
      users: users.map(u => ({
        id: u._id,
        name: u.name,
        email: u.email,
        role: u.role
      }))
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
