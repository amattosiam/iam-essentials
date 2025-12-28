export default function OQueEIAM() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-900">
      <h1 className="text-4xl font-bold mb-6">
        O que é Identity & Access Management (IAM)?
      </h1>

      <p className="text-lg text-slate-700 mb-6">
        Identity & Access Management (IAM) é o conjunto de processos,
        políticas e tecnologias que garantem que a pessoa certa tenha
        acesso ao recurso certo, no momento certo.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Por que IAM é essencial?
      </h2>

      <ul className="list-disc pl-6 text-slate-700 space-y-2">
        <li>Ambientes cloud e híbridos</li>
        <li>Trabalho remoto</li>
        <li>Aumento de ataques cibernéticos</li>
        <li>Requisitos de compliance e auditoria</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        IAM no dia a dia
      </h2>

      <p className="text-slate-700">
        IAM está presente em autenticação, Single Sign-On (SSO),
        Multi-Factor Authentication (MFA), controle de acessos e
        processos de onboarding e offboarding de usuários.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        IAM vs IGA vs PAM
      </h2>

      <ul className="list-disc pl-6 text-slate-700 space-y-2">
        <li><strong>IAM:</strong> autenticação e autorização</li>
        <li><strong>IGA:</strong> governança e compliance</li>
        <li><strong>PAM:</strong> acessos privilegiados</li>
      </ul>
    </main>
  );
}
