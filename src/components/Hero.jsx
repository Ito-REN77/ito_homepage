export default function Hero() {
  return (
    <section className="relative bg-slate-900 h-[500px] flex items-center text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            あなたの経営に、<br /><span className="text-blue-400">確かな安心と成長を。</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            伊藤税理士事務所は、複雑な税務・会計をわかりやすくサポート。
            お客様に寄り添い、共に未来を築くパートナーを目指します。
          </p>
          <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded font-bold text-lg hover:bg-blue-500 transition">
            初回相談(30分)無料
          </a>
        </div>
      </div>
    </section>
  );
}