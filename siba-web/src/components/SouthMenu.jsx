import React, { useState } from "react";

const southProducts = [
  { id: 1, name: "cơm cá diêu hồng chiên MN", price: 65000, category: "Com", image: "src/assets/mien_nam_1.jpeg" },
  { id: 2, name: "cơm cá basa kho tộ MN", price: 59000, category: "Com", image: "src/assets/mien_nam_2.jpeg" },
  { id: 3, name: "bún chả hà nội (thêm nem rán) MN", price: 70000, category: "Bun", image: "src/assets/mien_nam_3.jpg" },
  { id: 4, name: "cơm thịt kho đông pha", price: 60000, category: "Com", image: "src/assets/mien_nam_4.jpg" },
  { id: 5, name: "xôi thịt xá xíu", price: 39000, category: "Xoi", image: "src/assets/mien_nam_5.jpg" },
  { id: 6, name: "xôi thịt kho trứng", price: 45000, category: "Xoi", image: "src/assets/mien_nam_6.jpg" },
];

const TOPPINGS = [
  { id: "egg", label: "Thêm trứng kho", price: 10000 },
  { id: "sauce", label: "Thêm nước sốt", price: 5000 },
  { id: "nem", label: "Thêm nem rán", price: 15000 },
];

const SouthMenu = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const formatVND = (price) => price.toLocaleString("vi-VN") + "₫";

  const openOrderModal = (product) => {
    setSelectedItem(product);
    setTotalPrice(product.price);
    setSelectedToppings([]);
    setIsModalOpen(true);
  };

  const handleToppingChange = (topping) => {
    const isSelected = selectedToppings.find(t => t.id === topping.id);
    let newToppings = isSelected 
      ? selectedToppings.filter(t => t.id !== topping.id) 
      : [...selectedToppings, topping];
    
    setSelectedToppings(newToppings);
    const toppingTotal = newToppings.reduce((sum, t) => sum + t.price, 0);
    setTotalPrice(selectedItem.price + toppingTotal);
  };

  return (
    <div className="bg-[#fcfaf7] min-h-screen pb-10">
      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-[5%] py-10">
        <h1 className="text-2xl font-black mb-8">Thực đơn miền Nam</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {southProducts.map((item) => (
            <div key={item.id} className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-50">
              <img src={item.image} className="w-full aspect-square object-cover rounded-[15px] mb-3" alt="" />
              <div className="text-center">
                <h3 className="text-sm font-normal text-gray-800 capitalize mb-1">{item.name}</h3>
                <p className="text-[#e61d23] font-bold text-base mb-3">{formatVND(item.price)}</p>
                <button 
                  onClick={() => openOrderModal(item)}
                  className="w-full border border-[#ff6b00] text-[#ff6b00] py-2 rounded-lg text-sm font-semibold hover:bg-[#ff6b00] hover:text-white transition-all"
                >
                  Đặt ngay
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL THU NHỎ --- */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="bg-white w-full max-w-sm rounded-[24px] overflow-hidden relative z-10 shadow-2xl animate-in zoom-in duration-150">
            {/* Ảnh thu nhỏ chiều cao */}
            <div className="relative h-36">
              <img src={selectedItem.image} className="w-full h-full object-cover" alt="" />
              <button onClick={() => setIsModalOpen(false)} className="absolute top-2 right-2 w-7 h-7 bg-black/30 text-white rounded-full flex items-center justify-center hover:bg-black/50">
                <i className="fas fa-times text-xs"></i>
              </button>
            </div>

            <div className="p-4">
              <h2 className="text-base font-bold text-gray-800 capitalize">{selectedItem.name}</h2>
              <p className="text-[#e61d23] font-bold text-sm mb-4">{formatVND(selectedItem.price)}</p>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                {/* Mức độ cay */}
                <div>
                  <p className="font-bold text-[13px] mb-2 text-gray-700">Mức độ cay</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['Không cay', 'Cay vừa', 'Cay nhiều'].map((lv) => (
                      <label key={lv} className="cursor-pointer">
                        <input type="radio" name="spicy" className="hidden peer" defaultChecked={lv === 'Không cay'} />
                        <div className="text-[11px] text-center py-1.5 border border-gray-100 rounded-md peer-checked:bg-orange-50 peer-checked:border-[#ff6b00] peer-checked:text-[#ff6b00]">
                          {lv}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Topping */}
                <div>
                  <p className="font-bold text-[13px] mb-2 text-gray-700">Thêm món ngon</p>
                  <div className="space-y-1.5">
                    {TOPPINGS.map((t) => (
                      <label key={t.id} className="flex items-center justify-between p-2 border border-gray-50 rounded-lg cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            className="w-3.5 h-3.5 accent-[#ff6b00]"
                            onChange={() => handleToppingChange(t)}
                          />
                          <span className="text-xs text-gray-600">{t.label}</span>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400">+{formatVND(t.price)}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Ghi chú */}
                <div>
                  <p className="font-bold text-[13px] mb-1.5 text-gray-700">Ghi chú</p>
                  <textarea 
                    placeholder="Không hành, không cay..." 
                    className="w-full bg-gray-50 border border-gray-100 rounded-lg p-2 text-xs focus:outline-none h-12 resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Button thu nhỏ */}
              <button className="w-full bg-[#ff6b00] text-white mt-4 py-2.5 rounded-lg font-bold flex items-center justify-between px-4 hover:bg-[#e65a00] transition-all text-sm">
                <span>Thêm vào giỏ</span>
                <span>{formatVND(totalPrice)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SouthMenu;