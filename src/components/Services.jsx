const services = [
  { title: "法人決算・税務申告", desc: "正確な記帳と申告により、経営のリスクを最小限に抑えます。" },
  { title: "経営コンサルティング", desc: "数字に基づいた客観的な視点で、貴社の成長をバックアップします。" },
  { title: "相続・事業承継", desc: "デリケートな相続問題も、経験豊富な税理士が丁寧に対応します。" }
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-16">業務内容</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto font-bold text-xl">{i+1}</div>
              <h3 className="text-xl font-bold mb-4">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}