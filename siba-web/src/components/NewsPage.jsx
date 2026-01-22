import React from "react";

const NewsPage = () => {
  const allNews = [
    { id: 1, img: "src/assets/tintuc_1.jpeg", title: "Cơm Ngon Siba được VTV Index giới thiệu...", date: "28/06/2025", desc: "Trong chuyên mục “Sống Xanh: Nhịp sống công sở”..." },
    { id: 2, img: "src/assets/tintuc_2.jpg", title: "Cách làm thịt kho dừa thơm ngon...", date: "19/06/2025", desc: "Thịt kho dừa là món ăn truyền thống trong mâm cơm Việt..." },
    { id: 3, img: "src/assets/tintuc_3.jpg", title: "Bí quyết làm cơm thịt rim tôm chuẩn vị...", date: "11/06/2025", desc: "Thịt rim tôm là món dinh dưỡng của nhiều gia đình Việt..." },
    { id: 4, img: "src/assets/tintuc_4.jpg", title: "Cơm Ngon Siba – Quán cơm trưa ngon ở Bình Thạnh", date: "10/06/2025", desc: "Việc tìm một quán cơm trưa vừa ngon, giá hợp lý..." },
    { id: 5, img: "src/assets/tintuc_5.jpg", title: "Cơm Ngon Siba Hoàng Hoa Thám - Trải nghiệm mới", date: "09/06/2025", desc: "Giữa lòng quận Bình Thạnh sầm uất, Cơm Ngon Siba..." },
    { id: 6, img: "src/assets/tintuc_6.jpeg", title: "Cơm Thịt Kho Trứng - Hương Vị Cơm Nhà", date: "01/06/2025", desc: "Không cần cao lương mỹ vị, đôi khi chỉ một bữa cơm..." },
  ];

  return (
    <div className="bg-[#fcfaf7] min-h-screen pt-28 pb-16 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <span>Trang chủ</span> <span className="mx-2">/</span> <span className="text-gray-900 font-bold">Tin tức</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cột trái: Danh sách tin */}
          <div className="lg:w-3/4">
            <h1 className="text-4xl font-black text-gray-900 mb-8 uppercase tracking-tight">Tin tức</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allNews.map((news) => (
                <div key={news.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                  <img src={news.img} className="w-full h-48 object-cover" alt={news.title} />
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 hover:text-red-600 transition-colors cursor-pointer">{news.title}</h3>
                    <p className="text-gray-500 text-sm line-clamp-3 mb-4 flex-1 italic">{news.desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <span className="text-gray-400 text-xs"><i className="far fa-calendar-alt mr-2" />{news.date}</span>
                      <button className="text-orange-500 text-xs font-bold border border-orange-500 px-3 py-1.5 rounded hover:bg-orange-500 hover:text-white">Xem chi tiết</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cột phải: Sidebar tin nổi bật */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-32">
              <h2 className="font-bold text-gray-900 mb-4 border-b-2 border-gray-100 pb-2 uppercase text-sm tracking-wider">Tin tức nổi bật</h2>
              <p className="text-gray-400 text-sm italic">Đang cập nhật bài viết...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;