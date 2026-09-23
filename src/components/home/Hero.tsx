import { ArrowDown, ArrowUpRight } from "lucide-react";
import logo from "../../assets/images/logo.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f9f0e9] pt-[117px] lg:pt-[117px]">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full border border-[#e87822]/10" />

      <div className="pointer-events-none absolute -right-12 top-44 h-[360px] w-[360px] rounded-full border border-[#e87822]/10" />

      <div className="pointer-events-none absolute -left-52 bottom-[-300px] h-[560px] w-[560px] rounded-full border border-[#202739]/5" />

      <div className="relative mx-auto grid min-h-[calc(100vh-117px)] max-w-[1280px] grid-cols-1 items-center gap-14 px-6 py-16 lg:grid-cols-[1.04fr_0.96fr] lg:px-8 lg:py-20">
        {/* Conteúdo */}
        <div className="relative z-10 max-w-[700px]">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e87822]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e87822]">
              Direito Previdenciário
            </span>
          </div>

          <h1 className="max-w-[720px] font-serif text-[clamp(3.3rem,6vw,5.9rem)] font-normal leading-[0.94] tracking-[-0.055em] text-[#202739]">
            Orientação jurídica para{" "}
            <span className="text-[#e87822]">
              decisões que importam.
            </span>
          </h1>

          <p className="mt-8 max-w-[590px] text-[16px] leading-7 text-[#62666b] lg:text-[18px] lg:leading-8">
            Atendimento jurídico especializado em Direito Previdenciário,
            com informação clara, análise responsável e acompanhamento
            próximo em cada etapa.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-3 bg-[#202739] px-6 py-4 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#e87822]"
            >
              <span>Falar com o escritório</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                className="text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#atuacao"
              className="inline-flex items-center justify-center gap-3 border border-[#202739]/20 bg-white/50 px-6 py-4 text-[12px] font-semibold text-[#202739] transition-all duration-300 hover:border-[#e87822] hover:bg-white hover:text-[#e87822]"
            >
              Conhecer nossa atuação
            </a>
          </div>

          {/* Informações institucionais */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-[#202739]/10 pt-6">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e87822]">
                Especialidade
              </span>

              <span className="mt-1 block text-[13px] text-[#62666b]">
                Direito Previdenciário
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e87822]">
                Atendimento
              </span>

              <span className="mt-1 block text-[13px] text-[#62666b]">
                Presencial e remoto
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e87822]">
                Atuação
              </span>

              <span className="mt-1 block text-[13px] text-[#62666b]">
                Em todo o Brasil
              </span>
            </div>
          </div>
        </div>

        {/* Área visual */}
        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="relative aspect-[0.88] overflow-hidden bg-[#202739] shadow-[0_30px_80px_rgba(32,39,57,0.16)]">
            {/* Fundo */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(232,120,34,0.28),transparent_30%),linear-gradient(145deg,#202739_0%,#111722_100%)]" />

            {/* Elementos gráficos */}
            <div className="absolute right-[-110px] top-[-100px] h-[400px] w-[400px] rounded-full border border-[#e87822]/20" />

            <div className="absolute right-[-55px] top-[-45px] h-[290px] w-[290px] rounded-full border border-[#f3a05d]/10" />

            <div className="absolute bottom-[-140px] left-[-110px] h-[320px] w-[320px] rounded-full border border-[#e87822]/10" />

            {/* Logo real */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <div className="rounded-full border border-[#e87822]/30 bg-[#202739]/40 p-7 backdrop-blur-sm">
                <img
                  src={logo}
                  alt=""
                  className="h-36 w-36 rounded-full object-cover sm:h-44 sm:w-44"
                />
              </div>

              <div className="mt-6 text-center">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f3a05d]">
                  Isabella Valões
                </span>

                <span className="mt-2 block text-[7px] uppercase tracking-[0.3em] text-white/45">
                  Advocacia
                </span>
              </div>
            </div>

            {/* Selo lateral */}
            <div className="absolute right-7 top-7 flex h-[94px] w-[94px] rotate-6 items-center justify-center rounded-full border border-[#f3a05d]/35 text-center">
              <div>
                <span className="block text-[7px] font-semibold uppercase tracking-[0.18em] text-[#f3a05d]">
                  Direito
                </span>

                <span className="mt-1 block text-[7px] uppercase tracking-[0.12em] text-white/65">
                  Previdenciário
                </span>

                <span className="mx-auto mt-2 block h-px w-6 bg-[#e87822]" />

                <span className="mt-2 block text-[6px] uppercase tracking-[0.15em] text-white/45">
                  Especializado
                </span>
              </div>
            </div>

            {/* Rodapé visual */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gradient-to-t from-[#0c1014]/90 via-[#0c1014]/30 to-transparent px-7 pb-7 pt-20">
              <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#f3a05d]">
                Advocacia especializada
              </span>

              <p className="mt-2 font-serif text-[28px] leading-tight text-white">
                Direito Previdenciário
              </p>
            </div>
          </div>

          {/* Destaque inferior */}
          <div className="absolute -bottom-5 -left-5 hidden border border-[#202739]/10 bg-white px-5 py-4 shadow-[0_15px_50px_rgba(32,39,57,0.10)] sm:block">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#e87822]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#202739]">
                Atendimento especializado
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#escritorio"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#202739]/50 transition-colors hover:text-[#e87822] lg:flex"
        aria-label="Rolar para o conteúdo"
      >
        <span className="text-[8px] font-semibold uppercase tracking-[0.25em]">
          Explorar
        </span>

        <ArrowDown size={15} strokeWidth={1.4} />
      </a>
    </section>
  );
}