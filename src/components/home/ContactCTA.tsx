import { ArrowUpRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section
      id="contato"
      className="bg-[#f9f0e9] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="relative overflow-hidden bg-[#e87822] px-7 py-14 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute right-[-120px] top-[-180px] h-[450px] w-[450px] rounded-full border border-white/15" />

          <div className="pointer-events-none absolute bottom-[-180px] left-[-120px] h-[400px] w-[400px] rounded-full border border-[#202739]/10" />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#202739]">
                Fale com o escritório
              </span>

              <h2 className="max-w-[760px] font-serif text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#202739]">
                Tem uma dúvida previdenciária?{" "}
                <span className="text-[#202739]">
                  Comece pelo primeiro contato.
                </span>
              </h2>
            </div>

            <a
              href="/contato"
              className="group inline-flex shrink-0 items-center justify-center gap-3 bg-[#202739] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#0c1014]"
            >
              Entrar em contato

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}