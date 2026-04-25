export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-900 tracking-tighter">伊藤税理士事務所</h1>
        <div className="hidden md:flex space-x-8 font-medium text-sm">
          <a href="#services" className="hover:text-blue-600 px-4 py-2 transition">業務内容</a>
          <a href="#about" className="hover:text-blue-600 px-4 py-2 transition">事務所概要</a>
          <a href="#contact" className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition">お問い合わせ</a>
        </div>
      </div>
    </nav>
  );
}