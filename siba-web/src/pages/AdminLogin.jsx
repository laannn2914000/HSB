import React, { useState } from "react";

const AdminLogin = ({ onLoginSuccess }) => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
    setError(""); // Xóa lỗi khi người dùng bắt đầu nhập lại
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password } = credentials;

    // Logic kiểm tra tài khoản
    if (username === "admin" && password === "admin") {
      onLoginSuccess(); // Gọi hàm xử lý khi đăng nhập đúng
    } else if (username !== "admin" && password !== "admin") {
      setError("Sai cả tài khoản và mật khẩu!");
    } else if (username !== "admin") {
      setError("Sai tên tài khoản!");
    } else {
      setError("Sai mật khẩu!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-[#4A1D1D] mb-6 uppercase">
          Quản trị viên
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tài khoản</label>
            <input
              type="text"
              name="username"
              value={credentials.username}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Nhập username"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Nhập password"
              required
            />
          </div>

          {/* Hiển thị lỗi nếu có */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-3">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#4A1D1D] text-white py-2 rounded-md hover:bg-red-700 transition-colors font-bold uppercase"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;