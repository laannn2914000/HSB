import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import NewsPage from "./components/NewsPage";
import AboutPage from "./components/AboutPage";
import StoreSystem from "./components/StoreSystem";
import ContactPage from "./components/ContactPage";
import AdminLogin from "./pages/AdminLogin";
import SouthMenu from "./components/SouthMenu";

function App() {
  // --- QUẢN LÝ ĐIỀU HƯỚNG ---
  const [currentPage, setCurrentPage] = useState("home");

  // --- QUẢN LÝ ADMIN ---
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // --- QUẢN LÝ BANNER CHÍNH (TRANG CHỦ) ---
  const [currentBanner, setCurrentBanner] = useState(0);
  const totalBanners = 3;

  // --- QUẢN LÝ THỰC ĐƠN VÙNG MIỀN (TRANG CHỦ) ---
  const [currentMenu, setCurrentMenu] = useState(0);
  const regionMenus = [
    { id: "south", img: "src/assets/banner_group_2_1.jpg", page: "south-menu" },
    { id: "north", img: "src/assets/banner_group_2_2.jpg", page: "north-menu" },
    {
      id: "central",
      img: "src/assets/banner_group_2_3.jpg",
      page: "central-menu",
    },
  ];

  const nextMenu = () => setCurrentMenu((prev) => (prev >= 1 ? 0 : prev + 1));
  const prevMenu = () => setCurrentMenu((prev) => (prev <= 0 ? 1 : prev - 1));

  // --- DATA TIN TỨC ---
  const newsList = [
    {
      id: 1,
      image: "src/assets/tintuc_1.jpeg",
      title:
        "Cơm Ngon Siba được VTV Index giới thiệu là mô hình cơm trưa văn phòng...",
      desc: "Trong chuyên mục “Sống Xanh: Nhịp sống công sở” được phát sóng trên VTV Index, Cơm Ngon Siba đã được...",
      date: "28/06/2025",
    },
    {
      id: 2,
      image: "src/assets/tintuc_2.jpg",
      title: "Cách làm thịt kho dừa thơm ngon, đậm đà chuẩn vị từ A-Z",
      desc: "Thịt kho dừa là món ăn truyền thống trong mâm cơm Việt, nổi bật với hương vị đậm đà từ thịt, ngọt béo của nước...",
      date: "19/06/2025",
    },
    {
      id: 3,
      image: "src/assets/tintuc_3.jpg",
      title: "Bí quyết làm cơm thịt rim tôm chuẩn vị - Hướng dẫn từ A-Z",
      desc: "Thịt rim tôm là món dinh dưỡng của nhiều gia đình Việt. Tôm tươi ngọt kết hợp với thịt ba chỉ béo ngậy, rim cùng...",
      date: "11/06/2025",
    },
    {
      id: 4,
      image: "src/assets/tintuc_4.jpg",
      title: "Cơm Ngon Siba – Quán cơm trưa ngon ở Bình Thạnh",
      desc: "Việc tìm một quán cơm trưa vừa ngon, giá hợp lý, lại phục vụ nhanh là nhu cầu quen thuộc của dân văn phòng, sinh...",
      date: "10/06/2025",
    },
  ];

  // Tự động chạy banner trang chủ
  useEffect(() => {
    if (currentPage === "home") {
      const timer = setInterval(() => {
        setCurrentBanner((prev) => (prev + 1) % totalBanners);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [currentPage]);

  // Hàm chuyển trang
  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Xử lý đăng nhập thành công
  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setCurrentPage("admin-dashboard");
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] font-sans antialiased text-gray-800">
      {currentPage !== "admin-login" && <Header onNavigate={handleNavigate} />}

      <main
        className={
          currentPage !== "admin-login" ? "pt-[90px] md:pt-[110px]" : ""
        }
      >
        {/* --- TRANG CHỦ --- */}
        {currentPage === "home" && (
          <>
            <section className="relative w-full overflow-hidden group">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentBanner * 100}%)` }}
              >
                {[1, 2, 3].map((num, index) => (
                  <div key={index} className="min-w-full">
                    <img
                      src={`src/assets/home_slider_${num}.jpg`}
                      className="w-full h-auto block"
                      alt="Banner"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() =>
                  setCurrentBanner((prev) =>
                    prev === 0 ? totalBanners - 1 : prev - 1,
                  )
                }
                className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              >
                <i className="fas fa-chevron-left text-gray-800" />
              </button>
              <button
                onClick={() =>
                  setCurrentBanner((prev) => (prev + 1) % totalBanners)
                }
                className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              >
                <i className="fas fa-chevron-right text-gray-800" />
              </button>
            </section>

            <section className="py-16 px-[5%] max-w-7xl mx-auto overflow-hidden">
              <div className="relative group">
                <div className="overflow-hidden rounded-[20px]">
                  <div
                    className="flex transition-transform duration-500 ease-in-out gap-5"
                    style={{
                      transform: `translateX(calc(-${currentMenu * 50}% - ${currentMenu * 10}px))`,
                    }}
                  >
                    {regionMenus.map((menu) => (
                      <div
                        key={menu.id}
                        className="min-w-[calc(50%-10px)] flex-shrink-0"
                      >
                        {/* THÊM onClick VÀO ĐÂY ĐỂ CHUYỂN TRANG */}
                        <div
                          onClick={() => handleNavigate(menu.page)}
                          className="cursor-pointer overflow-hidden rounded-[20px] shadow-sm hover:shadow-xl transition-all border-4 border-white active:scale-95"
                        >
                          <img
                            src={menu.img}
                            className="w-full h-auto block"
                            alt="Thực đơn Siba"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={prevMenu}
                  className="absolute left-[-22px] top-1/2 -translate-y-1/2 z-40 w-11 h-11 bg-white text-red-500 rounded-full shadow-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all border border-gray-50"
                >
                  <i className="fas fa-chevron-left" />
                </button>
                <button
                  onClick={nextMenu}
                  className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-40 w-11 h-11 bg-white text-red-500 rounded-full shadow-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all border border-gray-50"
                >
                  <i className="fas fa-chevron-right" />
                </button>
              </div>
            </section>

            <section className="py-16 px-[5%] max-w-7xl mx-auto">
              <h2 className="text-4xl font-black text-center text-gray-900 mb-12">
                Tin Tức
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {newsList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer border border-gray-100 flex flex-col"
                  >
                    <div className="overflow-hidden h-48">
                      <img
                        src={item.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        alt={item.title}
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-gray-900 line-clamp-2 mb-3 group-hover:text-red-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm line-clamp-3 mb-6 flex-1 italic">
                        {item.desc}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                        <span className="text-gray-400 text-xs">
                          <i className="far fa-calendar-alt mr-2" />
                          {item.date}
                        </span>
                        <button className="text-orange-500 text-xs font-bold border border-orange-500 px-3 py-1.5 rounded hover:bg-orange-500 hover:text-white transition-all">
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center mb-16">
                <button
                  onClick={() => handleNavigate("news")}
                  className="flex items-center gap-2 text-gray-900 font-bold hover:text-red-600 transition-colors"
                >
                  Xem tất cả <i className="fas fa-chevron-right text-xs" />
                </button>
              </div>
            </section>

            <section className="py-14 bg-white border-t border-gray-100 px-[5%]">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
                <div className="flex items-center gap-4 w-fit">
                  <div className="text-red-600 text-4xl flex-shrink-0">
                    <i className="fas fa-truck-fast"></i>
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 text-lg leading-tight">
                      Giao hàng siêu tốc
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Nội thành TP.HCM chỉ trong 45 phút
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-fit">
                  <div className="text-red-600 text-4xl flex-shrink-0">
                    <i className="far fa-thumbs-up"></i>
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 text-lg leading-tight">
                      Hỗ trợ tức thì
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Hỗ trợ khách hàng 24/7
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-fit">
                  <div className="text-red-600 text-4xl flex-shrink-0">
                    <i className="fas fa-ticket"></i>
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 text-lg leading-tight">
                      Deal hot bùng nổ
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Giảm giá sốc mỗi ngày
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-24 bg-[#fcfaf7] px-[5%] border-t border-gray-100">
              <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-16 tracking-tight">
                  Đồng Hành Cùng Thương Hiệu
                </h2>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="src/assets/brand_1.png"
                      alt="BAF Meat"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="src/assets/brand_2.png"
                      alt="Gạo AAn"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="w-40 md:w-56 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                    <img
                      src="src/assets/brand_3.png"
                      alt="Siba Food"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* --- CÁC TRANG CON --- */}
        {/* HIỂN THỊ THỰC ĐƠN MIỀN NAM */}
        {currentPage === "south-menu" && <SouthMenu />}
        {currentPage === "news" && <NewsPage onNavigate={handleNavigate} />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "stores" && <StoreSystem />}
        {currentPage === "contact" && <ContactPage />}

        {/* --- ĐIỀU HƯỚNG ADMIN --- */}
        {currentPage === "admin-login" && (
          <AdminLogin onLoginSuccess={handleAdminLoginSuccess} />
        )}

        {currentPage === "admin-dashboard" &&
          (isAdminLoggedIn ? (
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold text-[#4A1D1D]">
                Trang Quản Trị Siba Food
              </h1>
              <p className="mt-4 text-green-600 font-medium italic">
                Trạng thái: Đã đăng nhập
              </p>
              <button
                onClick={() => {
                  setIsAdminLoggedIn(false);
                  setCurrentPage("home");
                }}
                className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Đăng xuất Admin
              </button>
            </div>
          ) : (
            <div className="p-10 text-center">
              <p className="text-red-600 mb-4">
                Bạn chưa có quyền truy cập trang này!
              </p>
              <button
                onClick={() => setCurrentPage("admin-login")}
                className="underline"
              >
                Đi tới đăng nhập
              </button>
            </div>
          ))}
      </main>

      {/* --- FOOTER SECTION --- */}
      {currentPage !== "admin-login" && (
        <footer className="bg-[#fcfaf7] pt-16 pb-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-gray-800">
            <div className="space-y-4">
              <img
                src="src/assets/logo.png"
                alt="Cơm Ngon SIBA"
                className="w-56 md:w-30 h-auto mb-6 object-contain"
              />
              <h4 className="font-bold text-lg uppercase">
                Công ty TNHH Cơm ngon SiBa
              </h4>
              <p className="text-sm leading-relaxed text-gray-600">
                GPKD số 0318881582 cấp ngày 24 tháng 03 năm 2025 tại Sở Kế hoạch
                và Đầu tư Thành phố Hồ Chí Minh.
              </p>
              <div className="pt-4">
                <p className="font-bold mb-3">Mạng xã hội</p>
                <div className="flex gap-3">
                  {[
                    "facebook.png",
                    "tiktok.png",
                    "instagram.png",
                    "zalo.png",
                  ].map((img) => (
                    <a
                      key={img}
                      href="#"
                      className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 hover:scale-110 transition-transform"
                    >
                      <img
                        src={`src/assets/${img}`}
                        alt="social"
                        className="w-5 h-5 object-contain"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                Thông Tin
              </h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li
                  onClick={() => handleNavigate("home")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Trang Chủ
                </li>
                <li
                  onClick={() => handleNavigate("stores")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Hệ Thống Cửa Hàng
                </li>
                <li
                  onClick={() => handleNavigate("contact")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Liên Hệ
                </li>
                <li
                  onClick={() => handleNavigate("about")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Giới Thiệu
                </li>
                <li
                  onClick={() => handleNavigate("news")}
                  className="hover:text-red-600 cursor-pointer"
                >
                  • Tin Tức
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                  Liên Hệ
                </h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex gap-2">
                    <span className="text-red-600">•</span> Số 1A14 đường Đông
                    Tây 1, TP. HCM
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-600">•</span>{" "}
                    comngonsiba@gmail.com
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-4">Tổng đài hỗ trợ</h4>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="text-red-600">•</span> <span>1800 6263</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 relative after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-0.5 after:bg-red-600">
                Dịch vụ
              </h4>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="hover:text-red-600 cursor-pointer">
                  • Chính Sách Bảo Mật
                </li>
                <li className="hover:text-red-600 cursor-pointer">
                  • Chính Sách Đổi Trả
                </li>
              </ul>
              <h4 className="font-bold text-sm uppercase mb-4 text-gray-500">
                PHƯƠNG THỨC THANH TOÁN
              </h4>
              <img
                src="src/assets/footer-trustbadge.png"
                alt="pay"
                className="max-w-[200px] h-auto"
              />
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-center items-center gap-4">
            <p>
              © Bản quyền thuộc về{" "}
              <span className="font-bold text-gray-800">Cơm Ngon Siba</span> |
              Cung cấp bởi <span className="font-bold text-gray-800">HSB</span>
            </p>
            <img
              src="src/assets/logo-bct.png"
              alt="BCT"
              className="h-10 object-contain"
            />
          </div>
        </footer>
      )}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all"
        >
          <i className="fas fa-arrow-up" />
        </button>
      </div>
    </div>
  );
}

export default App;
