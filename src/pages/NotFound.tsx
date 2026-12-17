export default function NotFound() {
  return (
    <section className="mx-auto max-w-[900px] px-6 pb-28 pt-44">
      <h1 className="font-serif text-5xl text-[#202739]">Página não encontrada</h1>
      <p className="mt-6 text-base leading-7 text-[#62666b]">O endereço pode ter sido alterado ou não estar disponível.</p>
      <a href="/" className="mt-8 inline-block bg-[#202739] px-6 py-4 font-semibold text-white">Voltar à página inicial</a>
    </section>
  );
}
