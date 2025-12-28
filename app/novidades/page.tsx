export default function Novidades() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20 text-slate-900">
      <h1 className="text-4xl font-bold mb-10">
        Novidades em IAM
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Passwordless está substituindo senhas?",
            desc: "Entenda o impacto real do passwordless nas empresas.",
          },
          {
            title: "Zero Trust e IAM",
            desc: "Por que identidade é o novo perímetro.",
          },
          {
            title: "Novidades em plataformas IAM",
            desc: "O que mudou nas ferramentas líderes do mercado.",
          },
        ].map((post, i) => (
          <div key={i} className="border rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
            <p className="text-slate-600 text-sm">{post.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
