import React, { useState } from "react";

const Header = ({ onNavigate }) => {
  // Thêm state để quản lý ẩn hiện Mega Menu
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // Dữ liệu cho Mega Menu
  const menuCategories = [
    {
      title: "Món Cơm",
      items: [
        "Set Cơm Thịt Heo Ăn Chay BAF",
        "Set Cơm Thịt Gà",
        "Set Cơm Thịt Bò",
        "Set Cơm Cá",
      ],
    },
    {
      title: "Bún/ Hủ Tiếu",
      items: ["Bún", "Hủ Tiếu"],
    },
    {
      title: "Canh",
      items: ["Canh Rong Biển", "Canh Rau Cải Xanh", "Canh Cải Chua"],
    },
    {
      title: "Combo",
      items: [
        "Combo Bún + Cà Phê Sữa",
        "Combo Bún + Cà Phê Đen",
        "Combo Hủ Tiếu + Cà Phê Đen",
        "Combo Hủ Tiếu + Cà Phê Sữa",
      ],
    },
    {
      title: "Nước",
      items: ["Nước Ép", "Nước khác"],
    },
    { title: "Bánh Mì", items: [] },
    { title: "Xôi", items: [] },
    { title: "Món thêm", items: ["Món ăn thêm"] },
  ];

  return (
    <header
      className="fixed top-0 left-0 w-full bg-white z-[100] shadow-sm py-3 border-b border-gray-100"
      onMouseLeave={() => setIsMegaMenuOpen(false)} // Tự đóng khi di chuột ra khỏi header
    >
      <div className="max-w-[1440px] mx-auto px-6 flex flex-row items-center justify-between">
        {/* LOGO - Click để về Trang chủ */}
        <div
          className="flex-shrink-0 flex items-center justify-center overflow-visible cursor-pointer"
          onClick={() => onNavigate("home")}
        >
          <img
            src="src/assets/logo.png"
            alt="Siba Logo"
            className="w-[180px] md:w-[100px] h-auto object-contain transform scale-125 origin-left"
          />
        </div>

        {/* MENU CHÍNH */}
        <nav className="hidden lg:flex flex-row items-center gap-8 text-[15px] font-bold text-[#4A1D1D]">
          <button
            onClick={() => onNavigate("home")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Trang chủ
          </button>

          {/* SỬA ĐỔI: Thêm event Hover cho Thực đơn */}
          <div
            className="flex flex-row items-center gap-1.5 cursor-pointer hover:text-red-600 uppercase py-2"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
          >
            Thực Đơn{" "}
            <i
              className={`fa-solid fa-chevron-down text-[10px] mt-1 transition-transform ${isMegaMenuOpen ? "rotate-180" : ""}`}
            ></i>
          </div>

          {/* BLOG/TIN TỨC */}
          <button
            onClick={() => onNavigate("news")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Tin tức
          </button>

          {/* GIỚI THIỆU */}
          <button
            onClick={() => onNavigate("about")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Giới thiệu
          </button>

          {/* HỆ THỐNG CỬA HÀNG */}
          <button
            onClick={() => onNavigate("stores")}
            className="hover:text-red-600 transition-colors uppercase text-left"
          >
            Hệ Thống Cửa Hàng
          </button>

          {/* LIÊN HỆ */}
          <button
            onClick={() => onNavigate("contact")}
            className="hover:text-red-600 transition-colors uppercase"
          >
            Liên hệ
          </button>
        </nav>

        {/* CỤM ACTIONS (Search, User, Cart) */}
        <div className="flex flex-row items-center gap-5">
          {/* Nút LIVE */}
          <div className="flex flex-row items-center gap-2 border border-red-500 rounded-lg px-3 py-1 cursor-pointer hover:bg-red-50 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="text-red-600 text-[12px] font-bold">LIVE</span>
          </div>

          {/* Icons bổ trợ */}
          <div className="flex flex-row items-center gap-5 text-gray-500 text-lg">
            <i className="fa-solid fa-magnifying-glass cursor-pointer hover:text-red-600 transition-colors"></i>
            <i
              className="fa-regular fa-user cursor-pointer hover:text-red-600 transition-colors"
              onClick={() => onNavigate("admin-login")}
            ></i>
          </div>

          {/* Giỏ hàng */}
          <div className="flex flex-row items-center gap-2 cursor-pointer group">
            <div className="relative">
              <i className="fa-solid fa-basket-shopping text-2xl text-gray-700 group-hover:text-red-600 transition-colors"></i>
              <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
                0
              </span>
            </div>
            <span className="text-[14px] font-bold text-gray-700 hidden sm:block group-hover:text-red-600 transition-colors">
              Giỏ hàng
            </span>
          </div>
        </div>
      </div>

      {/* --- PHẦN MEGA MENU ĐƯỢC THÊM MỚI --- */}
      {isMegaMenuOpen && (
        <div
          className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-[90] animate-fadeIn"
          onMouseEnter={() => setIsMegaMenuOpen(true)}
        >
          <div className="max-w-[1440px] mx-auto px-10 py-8">
            <div className="grid grid-cols-4 gap-x-8 gap-y-10">
              {menuCategories.map((cat, index) => (
                <div key={index} className="flex flex-col">
                  <h3 className="font-bold text-[#4A1D1D] text-[16px] mb-3 hover:text-red-600 cursor-pointer">
                    {cat.title}
                  </h3>
                  <ul className="space-y-2">
                    {cat.items.map((item, i) => (
                      <li
                        key={i}
                        className="text-gray-600 text-[14px] hover:text-red-600 cursor-pointer flex items-center before:content-['•'] before:mr-2 before:text-gray-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
