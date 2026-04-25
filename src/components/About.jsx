export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* 代表写真（仮） */}
          <div className="w-full md:w-1/3">
            <div className="aspect-[3/4] bg-slate-200 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
              <span className="text-slate-400 text-sm">代表写真（スーツ姿推奨）</span>
            </div>
          </div>

          {/* プロフィール・理念 */}
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl font-bold mb-6 border-l-4 border-blue-700 pl-4">事務所概要</h2>
            <p className="text-xl font-bold text-blue-900 mb-4">代表税理士：伊藤 徹</p>
            
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                「数字の先にある、お客様の笑顔のために」を理念に、これまで15年にわたり多種多様な企業の税務に携わってまいりました。
              </p>
              <p>
                税金の話は難しく、相談しにくいと感じる方も多いかもしれません。当事務所では、専門用語を極力使わず、丁寧で分かりやすい説明を心がけております。
              </p>
            </div>

            {/* 略歴テーブル */}
            <div className="mt-8 overflow-hidden rounded-lg border border-slate-100">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="bg-slate-50 p-4 font-bold w-32">事務所名</td>
                    <td className="p-4">伊藤税理士事務所</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="bg-slate-50 p-4 font-bold">所在地</td>
                    <td className="p-4">〒121-0055 東京都足立区加平3丁目4-1 ベルクス足立加平店3F</td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 p-4 font-bold">電話番号</td>
                    <td className="p-4"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}