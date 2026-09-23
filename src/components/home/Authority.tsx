import { ArrowUpRight } from "lucide-react";
import logo from "../../assets/images/logo.jpg";

export default function Authority() {
  return (
    <section className="relative overflow-hidden bg-[#f9f0e9] py-24 lg:py-32">
      <div className="pointer-events-none absolute left-[-180px] top-[-150px] h-[430px] w-[430px] rounded-full border border-[#e87822]/10" />

      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
        <div className="relative min-h-[500px] overflow-hidden bg-[#202739] shadow-[0_30px_70px_rgba(32,39,57,0.14)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(232,120,34,0.28),transparent_30%),linear-gradient(145deg,#202739_0%,#0c1014_100%)]" />

          <div className="absolute right-[-100px] top-[-100px] h-[400px] w-[400px] rounded-full border border-[#e87822]/20" />

          <div className="absolute bottom-[-120px] left-[-80px] h-[300px] w-[300px] rounded-full border border-[#e87822]/10" />

          <div className="relative flex min-h-[500px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto rounded-full border border-[#e87822]/30 p-5">
                <img
                  src={logo}
                  alt="Isabella Valões Advocacia"
                  className="h-36 w-36 rounded-full object-cover sm:h-44 sm:w-44"
                />
              </div>

              <span className="mt-7 block text-[9px] font-semibold uppercase tracking-[0.3em] text-[#f3a05d]">
                Isabella Valões
              </span>

              <span className="mt-2 block text-[7px] uppercase tracking-[0.28em] text-white/40">
                Advocacia
              </span>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gradient-to-t from-[#0c1014] via-[#0c1014]/70 to-transparent px-7 pb-7 pt-24">
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#f3a05d]">
              Perfil profissional
            </span>
          </div>
        </div>

        <div className="max-w-[650px]">
          <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
            Autoridade e proximidade
          </span>

          <h2 className="font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#202739]">
            Direito explicado de forma{" "}
            <span className="text-[#e87822]">
              clara e responsável.
            </span>
          </h2>

          <p className="mt-7 text-[16px] leading-8 text-[#62666b]">
            O escritório será apresentado de maneira transparente, mostrando
            sua equipe, formação, experiência e forma de atuação.
          </p>

          <p className="mt-5 text-[14px] leading-7 text-[#62666b]">
            Esta área será preenchida com as informações oficiais fornecidas
            pelo escritório. O objetivo é apresentar as pessoas por trás do
            atendimento e fortalecer a confiança de quem chega ao site.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="border border-[#d8cbc1] bg-white px-5 py-4">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#e87822]">
                Especialidade
              </span>

              <span className="mt-1 block text-[12px] text-[#202739]">
                Direito Previdenciário
              </span>
            </div>

            <div className="border border-[#d8cbc1] bg-white px-5 py-4">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#e87822]">
                Atendimento
              </span>

              <span className="mt-1 block text-[12px] text-[#202739]">
                Presencial e remoto
              </span>
            </div>
          </div>

          <a
            href="#contato"
            className="group mt-8 inline-flex items-center gap-3 bg-[#202739] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#e87822]"
          >
            Conheça nossa equipe

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}