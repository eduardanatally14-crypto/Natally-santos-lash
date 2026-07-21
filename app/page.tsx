export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Menu */}
      <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md text-white z-50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
          <h1 className="text-2xl font-bold text-rose-300">
            Natally Santos
          </h1>

          <div className="hidden md:flex gap-8">
            <a href="#" className="hover:text-rose-300 transition">
              Início
            </a>

            <a href="#sobre" className="hover:text-rose-300 transition">
              Sobre
            </a>

            <a href="#servicos" className="hover:text-rose-300 transition">
              Serviços
            </a>

            <a href="#contato" className="hover:text-rose-300 transition">
              Contato
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-black via-gray-900 to-black text-white pt-40 pb-24 px-6 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-rose-300">
          Natally Santos
        </h1>

        <p className="mt-3 text-2xl md:text-3xl tracking-widest">
          Lash Designer
        </p>

        <p className="mt-8 max-w-2xl mx-auto text-lg text-gray-300">
          Transformando olhares com elegância, delicadeza e qualidade.
          Cada atendimento é pensado para valorizar sua beleza natural.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <a
            href="https://wa.me/5565981013709"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-rose-400 px-8 py-4 text-lg font-semibold text-white hover:bg-rose-500 transition"
          >
            Agendar Agora
          </a>

          <a
            href="#servicos"
            className="rounded-full border border-white px-8 py-4 text-lg hover:bg-white hover:text-black transition"
          >
            Conheça os Serviços
          </a>
        </div>
      </section>

      {/* Sobre */}
      <section
        id="sobre"
        className="py-20 px-8 max-w-6xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Sobre a Natally
            </h2>

            <p className="text-lg text-gray-600 leading-8">
              Sou Lash Designer apaixonada por transformar olhares.
              Trabalho com dedicação, técnicas modernas e produtos
              de alta qualidade para proporcionar uma experiência
              única e elevar a autoestima de cada cliente.
            </p>
          </div>

          <div className="h-96 rounded-3xl bg-rose-100 flex items-center justify-center text-8xl">
            👁️
          </div>

        </div>
      </section>

      {/* Serviços */}
      <section
        id="servicos"
        className="py-20 px-8 bg-rose-50"
      >
        <h2 className="text-4xl font-bold text-center">
          Nossos Serviços
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Procedimentos realizados com produtos de alta qualidade.
        </p>

        <div className="grid gap-8 md:grid-cols-3">

          <div className="bg-white rounded-3xl shadow-lg p-8 transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl mb-5">✨</div>

            <h3 className="text-2xl font-bold text-rose-500">
              Mega Brasileiro
            </h3>

            <p className="mt-4 text-gray-600">
              Ideal para quem deseja um efeito marcante,
              elegante e sofisticado.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl mb-5">👁️</div>

            <h3 className="text-2xl font-bold text-rose-500">
              Volume Glamour
            </h3>

            <p className="mt-4 text-gray-600">
              Volume intenso para destacar ainda mais o seu olhar.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl mb-5">🤎</div>

            <h3 className="text-2xl font-bold text-rose-500">
              Design com Henna
            </h3>

            <p className="mt-4 text-gray-600">
              Sobrancelhas perfeitamente desenhadas
              e com acabamento natural.
            </p>
          </div>

        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-14">
          Por que escolher a Natally?
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">

          <div>
            <div className="text-5xl">💖</div>
            <h3 className="font-bold mt-4">
              Atendimento Exclusivo
            </h3>
          </div>

          <div>
            <div className="text-5xl">✨</div>
            <h3 className="font-bold mt-4">
              Produtos Premium
            </h3>
          </div>

          <div>
            <div className="text-5xl">⭐</div>
            <h3 className="font-bold mt-4">
              Alta Durabilidade
            </h3>
          </div>

          <div>
            <div className="text-5xl">🌸</div>
            <h3 className="font-bold mt-4">
              Resultado Natural
            </h3>
          </div>

        </div>
      </section>

      {/* Contato */}
      <section
        id="contato"
        className="bg-rose-400 text-white py-20 text-center px-6"
      >
        <h2 className="text-4xl font-bold">
          Agende seu horário hoje mesmo
        </h2>

        <p className="mt-4 text-lg">
          Venha realçar ainda mais a sua beleza.
        </p>

        <a
          href="https://wa.me/5565981013709"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 rounded-full bg-white px-10 py-4 text-lg font-bold text-rose-500 hover:scale-105 transition"
        >
          Falar no WhatsApp
        </a>
      </section>

      {/* Rodapé */}
      <footer className="bg-black py-8 text-center text-white">
        <h3 className="text-2xl font-bold text-rose-300">
          Natally Santos Lash Designer
        </h3>

        <p className="mt-3 text-gray-400">
          Beleza • Elegância • Autoestima
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 Todos os direitos reservados.
        </p>
      </footer>

      {/* Botão Flutuante */}
      <a
        href="https://wa.me/5565981013709"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition"
      >
        💬
      </a>

    </main>
  );
}