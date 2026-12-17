import { LeadForm } from "./LeadForm";

/** Lista de interesados en AF Academy Online (pestaña «Registros» del Google Sheets). */
export function OnlineLeadForm() {
  return (
    <LeadForm
      tipo="online"
      title="Sé el primero en enterarte"
      subtitle="Déjanos tus datos y te avisamos por WhatsApp cuando abramos inscripciones."
      submitLabel="Avísenme"
      successTitle="¡Ya estás en la lista!"
      successText="Te escribiremos por WhatsApp apenas lancemos AF Academy Online."
      consentAbout="sobre sus cursos online"
      fallbackIntro="¡Hola, {asesor}! Quiero que me avisen cuando lancen AF Academy Online."
    />
  );
}
