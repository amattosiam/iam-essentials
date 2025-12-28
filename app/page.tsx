export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-bold mb-4">
          IAM Essentials
        </h1>

        <p className="text-xl text-slate-600 mb-2">
          identidade, acesso e segurança
        </p>

        <p className="text-lg text-slate-700 max-w-2xl mb-8">
          Fundamentos e práticas modernas de Identity & Access Management
          para profissionais de TI e empresas.
        </p>

        <div className="flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
            Começar pelos fundamentos
          </button>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg">
            Ver ferramentas IAM
          </button>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-xl mb-2">
              Profissionais de TI
            </h3>
            <p className="text-slate-600">
              Infra, Cloud e Security que querem evoluir para IAM.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-xl mb-2">
              Empresas
            </h3>
            <p className="text-slate-600">
              Pequenas e médias empresas que precisam entender IAM.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-xl mb-2">
              Iniciantes
            </h3>
            <p className="text-slate-600">
              Quem quer aprender IAM do zero, de forma clara.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
