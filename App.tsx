
import React, { useState } from 'react';
import { RandomGenerator } from './components/RandomGenerator';
import { Layout, BookOpen, ChevronDown, ChevronUp, MousePointer2, Keyboard, Palette, Copy, CheckCircle, MessageCircle, Youtube, Facebook, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [showGuide, setShowGuide] = useState(false);

  const contactButtons = [
    {
      label: 'Liên hệ Zalo',
      icon: <MessageCircle className="w-5 h-5" />,
      link: 'http://zalo.me/84908517762',
      color: 'bg-blue-600 hover:bg-blue-700 shadow-blue-100',
    },
    {
      label: 'Kênh Youtube',
      icon: <Youtube className="w-5 h-5" />,
      link: 'https://www.youtube.com/@NguyenThanhThuanOfficial',
      color: 'bg-red-600 hover:bg-red-700 shadow-red-100',
    },
    {
      label: 'Trang Facebook',
      icon: <Facebook className="w-5 h-5" />,
      link: 'https://www.facebook.com/mrnguyenthanhthuan/',
      color: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-3xl w-full space-y-8">
        <header className="text-center space-y-3">
          <div className="mx-auto h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-100 transform -rotate-3 hover:rotate-0 transition-all duration-300">
            <Layout className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
              TRÌNH TẠO SỐ NGẪU NHIÊN
            </h1>
            <p className="text-slate-500 mt-2 font-medium">
              Chuyên biệt cho luyện tập Siêu trí nhớ & Xử lý dữ liệu
            </p>
          </div>
        </header>

        <main className="space-y-6">
          <RandomGenerator />

          {/* Phần Hướng dẫn sử dụng */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <button 
              onClick={() => setShowGuide(!showGuide)}
              className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-2 rounded-lg">
                  <BookOpen className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Hướng dẫn sử dụng</h2>
              </div>
              {showGuide ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
            </button>

            {showGuide && (
              <div className="p-6 pt-0 space-y-6 border-t border-slate-50 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">1</div>
                    <div>
                      <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <Keyboard className="w-4 h-4" /> Nhập số lượng
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">Gõ số lượng <strong>cặp số</strong> bạn muốn tạo. 1 cặp tương ứng với 2 chữ số (00-99). Ví dụ: Nhập 5 sẽ tạo ra 10 chữ số.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">2</div>
                    <div>
                      <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <MousePointer2 className="w-4 h-4" /> Tạo dãy số
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">Nhấn nút <strong>TẠO CẶP SỐ</strong> hoặc nhấn phím <strong>Enter</strong> trên bàn phím để hệ thống xuất dữ liệu ngay lập tức.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">3</div>
                    <div>
                      <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <Palette className="w-4 h-4" /> Tùy chỉnh màu
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">Chọn các vòng tròn màu sắc bên dưới ô nhập liệu để đổi tông màu hiển thị, giúp giảm mỏi mắt khi luyện tập ghi nhớ lâu.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">4</div>
                    <div>
                      <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <Copy className="w-4 h-4" /> Sao chép nhanh
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">Sử dụng nút <strong>SAO CHÉP</strong> để lấy dữ liệu. Dữ liệu khi dán sẽ giữ nguyên định dạng chia cặp để bạn dễ dàng quản lý.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 p-4 rounded-2xl flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-indigo-700 font-medium leading-relaxed">
                    <strong>Lưu ý về hiển thị:</strong> App được thiết kế cố định <strong>5 cặp trên mỗi dòng</strong>. Đây là cấu trúc tối ưu nhất cho nhịp quan sát của mắt (Saccadic movement) trong các bài tập ghi nhớ số ngắn hạn và dài hạn.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Các nút liên hệ */}
          <section className="pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactButtons.map((btn, idx) => (
                <a
                  key={idx}
                  href={btn.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 py-4 px-6 rounded-2xl text-white font-bold transition-all transform hover:-translate-y-1 shadow-lg active:scale-95 ${btn.color}`}
                >
                  {btn.icon}
                  <span className="uppercase tracking-wide text-sm">{btn.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              ))}
            </div>
          </section>
        </main>

        <footer className="text-center space-y-4 pt-8 border-t border-slate-200">
          <div className="flex justify-center gap-6">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Speed</span>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Memory</span>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Focus</span>
          </div>
          <p className="text-xs text-slate-400 font-medium tracking-wide italic">
            © {new Date().getFullYear()} Giáo Thuận AI - Công cụ hỗ trợ học tập thông minh.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
