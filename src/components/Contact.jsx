export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-blue-50">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-8 text-center">お問い合わせ</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold mb-2">お名前</label>
              <input type="text" className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="例：伊藤 太郎" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">メールアドレス</label>
              <input type="email" className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="example@mail.com" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">ご相談内容</label>
              <textarea className="w-full p-3 border border-slate-300 rounded-md h-32 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="こちらにご記入ください"></textarea>
            </div>
            <button className="w-full bg-blue-700 text-white py-4 rounded-md font-bold hover:bg-blue-800 transition shadow-lg">
              送信する
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}