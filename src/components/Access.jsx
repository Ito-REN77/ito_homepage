export default function Access() {
  // 座標を意図的に右上（北東）へオフセットさせました
  // !3d35.7770（北へ） !2d139.8285（東へ）
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d809.113274291585!2d139.8286!3d35.7786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601891ce54f3914b%3A0x60e6e7683d7ca9e2!2z44CSMTIxLTAwNTUg5p2x5Lqs6YO96Laz56uL5Yy65Yqg5bmz77yT5LiB55uu77yU4oiS77yRIOODmeODq-OCr-OCuei2s-eri-WKoOW5s-W6lw!5e0!3m2!1sja!2sjp!4v1714000000000!5m2!1sja!2sjp";
  return (
    <section id="access" className="py-24 bg-white font-sans text-slate-800">
      <div className="container mx-auto px-6 max-w-4xl"> {/* 幅を絞って縦の可読性を向上 */}
        <h2 className="text-3xl font-bold mb-12 text-center">アクセス</h2>
        
        {/* 全デバイスで縦並び（flex-col固定） */}
        <div className="flex flex-col gap-3">
          
          {/* 上段：住所・リンクエリア */}
          <div className="w-full">
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-blue-900">伊藤税理士事務所</h3>
              <p className="leading-relaxed">
                〒121-0055<br />
                東京都足立区加平3丁目4-1<br />
                ベルクス足立加平店3F
              </p>
              <hr className="my-4 border-slate-200" />
              <p className="text-sm">
                <span className="font-bold block mb-1">最寄り駅：</span>
                東京メトロ千代田線「北綾瀬駅」より徒歩約10分
              </p>
            </div>
           
          </div>

          <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="伊藤税理士事務所 所在地"
            ></iframe>
          </div>
           <a 
              href="https://maps.app.goo.gl/R3uWv9Sg8wN9U7X66"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full text-center bg-blue-700 text-white py-4 rounded-md font-bold hover:bg-blue-800 transition shadow-md"
            >
              大きな地図で見る（Googleマップ）
            </a>
        </div>
      </div>
    </section>
  );
}