import { contact } from "../data/contact";

// Texto preliminar: validar inventário de dados, controlador e bases legais antes da publicação.
export default function Privacy() {
  return (
    <section className="mx-auto max-w-[900px] px-6 pb-24 pt-44">
      <h1 className="font-serif text-4xl text-[#202739] md:text-5xl">Privacidade</h1>
      <p className="mt-6 text-base leading-7 text-[#62666b]">Aviso preliminar, sujeito à revisão do escritório antes da publicação definitiva.</p>
      <h2 className="mt-10 font-serif text-2xl text-[#202739]">Contato e informações pessoais</h2>
      <p className="mt-4 leading-7 text-[#62666b]">O site apresenta informações institucionais e direciona para canais de atendimento. Evite enviar documentos, senhas ou dados médicos antes de receber orientação da equipe. O WhatsApp é um serviço de terceiros, sujeito às suas próprias práticas de privacidade.</p>
      <h2 className="mt-10 font-serif text-2xl text-[#202739]">Dúvidas sobre privacidade</h2>
      <p className="mt-4 leading-7 text-[#62666b]">Para esclarecer dúvidas relacionadas às informações pessoais, entre em contato com o escritório pelo <a className="font-semibold underline" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappLabel}</a>.</p>
    </section>
  );
}
