import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { contact } from "../data/contact";

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#202739] px-6 pb-20 pt-36 text-white lg:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="max-w-[850px] font-serif text-[clamp(2.5rem,6vw,6rem)] leading-[1.05] tracking-[-0.05em]">Fale com a <span className="text-[#f3a05d]">Isabella Valões Advocacia.</span></h1>
          <p className="mt-8 max-w-[620px] text-[17px] leading-8 text-white/80">Entre em contato pelos canais do escritório para obter informações sobre atendimento presencial ou remoto.</p>
        </div>
      </section>
      <section className="bg-[#f9f0e9] py-20">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-6 md:grid-cols-3 lg:px-8">
          <article className="bg-white p-7">
            <MessageCircle className="text-[#a64c09]" aria-hidden="true" />
            <h2 className="mt-6 font-serif text-2xl text-[#202739]">WhatsApp</h2>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-[#202739] underline">{contact.whatsappLabel}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <p className="mt-4 text-sm leading-6 text-[#62666b]">Evite enviar documentos pessoais ou médicos no primeiro contato.</p>
          </article>
          {contact.units.map(unit => (
            <article key={unit.city} className="bg-white p-7">
              <MapPin className="text-[#a64c09]" aria-hidden="true" />
              <h2 className="mt-6 font-serif text-2xl text-[#202739]">{unit.city}</h2>
              <address className="mt-4 text-base not-italic leading-7 text-[#62666b]">{unit.address}<br/>{unit.district}<br/>{unit.city} — {unit.state}</address>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
