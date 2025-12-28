export default function Empregos() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-900">
      <h1 className="text-4xl font-bold mb-6">
        Empregos na Área de IAM
      </h1>

      <p className="text-lg text-slate-700 mb-6">
        Profissionais de Identity & Access Management são responsáveis
        por garantir acesso seguro a sistemas, aplicações e dados.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Cargos mais comuns
      </h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>IAM Engineer</li>
        <li>IAM Analyst</li>
        <li>Identity Architect</li>
        <li>IGA Specialist</li>
        <li>PAM Engineer</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Skills mais pedidas
      </h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Okta, Keycloak, Entra ID</li>
        <li>OAuth2, OIDC, SAML</li>
        <li>MFA, Passwordless</li>
        <li>Cloud (AWS, Azure, GCP)</li>
        <li>Automação e APIs</li>
      </ul>
    </main>
  );
}
