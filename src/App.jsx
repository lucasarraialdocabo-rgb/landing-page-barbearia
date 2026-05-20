const { useEffect, useMemo, useState } = React;

const whatsappNumber = "5511999999999";
const whatsappText = encodeURIComponent(
  "Ola! Quero agendar um horario na Corte Nobre Barbearia."
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

function Icon({ name, className = "h-5 w-5" }) {
  return <i data-lucide={name} className={className} aria-hidden="true"></i>;
}

const navItems = [
  { label: "Serviços", href: "#servicos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

const services = [
  {
    name: "Corte Signature",
    price: "R$ 85",
    time: "45 min",
    icon: "scissors",
    detail: "Consultoria de estilo, lavagem, corte técnico e finalização premium.",
  },
  {
    name: "Barba Ritual",
    price: "R$ 65",
    time: "35 min",
    icon: "sparkles",
    detail: "Toalha quente, desenho preciso, navalha e balm de acabamento.",
  },
  {
    name: "Combo Executivo",
    price: "R$ 135",
    time: "75 min",
    icon: "badge-check",
    detail: "Corte, barba, sobrancelha e finalização para uma presença impecável.",
  },
  {
    name: "Dia do Noivo",
    price: "Sob consulta",
    time: "120 min",
    icon: "gem",
    detail: "Atendimento reservado, grooming completo e experiência personalizada.",
  },
];

const features = [
  {
    title: "Atendimento no horário",
    text: "Agenda organizada para quem valoriza pontualidade e uma rotina sem correria.",
    icon: "clock-3",
  },
  {
    title: "Técnica e consultoria",
    text: "O corte é pensado para o formato do rosto, textura do cabelo e estilo de vida.",
    icon: "scan-face",
  },
  {
    title: "Ambiente reservado",
    text: "Música baixa, bebidas selecionadas e uma experiência discreta do começo ao fim.",
    icon: "armchair",
  },
];

const barbers = [
  {
    name: "Rafael Costa",
    role: "Especialista em cortes clássicos",
    metric: "12 anos",
  },
  {
    name: "Diego Prado",
    role: "Barba, navalha e visagismo",
    metric: "8 anos",
  },
  {
    name: "Lucas Meyer",
    role: "Degradês e finalização",
    metric: "6 anos",
  },
];

const testimonials = [
  {
    quote: "Atendimento impecável. O corte dura mais, encaixa melhor e o ambiente é outro nível.",
    author: "Marcos A.",
  },
  {
    quote: "Fui antes de uma reunião importante e virei cliente. Pontuais, técnicos e muito caprichosos.",
    author: "Henrique V.",
  },
  {
    quote: "A barba com toalha quente é excelente. Dá para sentir o cuidado em cada detalhe.",
    author: "Bruno R.",
  },
];

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-nav">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Corte Nobre">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-gold">
            <Icon name="scissors" className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold">Corte Nobre</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-steel">
              Barbearia
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-carbon transition hover:text-copper"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white transition hover:bg-carbon"
          >
            <Icon name="calendar-check" className="h-4 w-4" />
            Agendar
          </a>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menu"
        >
          <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-cream px-5 py-4 shadow-premium md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-carbon hover:bg-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white"
            >
              <Icon name="message-circle" className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero-image relative min-h-[78svh] overflow-hidden pt-20 text-white">
      <div className="mx-auto flex max-w-7xl flex-col px-5 pb-10 pt-8 lg:px-8 lg:pt-16">
        <div className="reveal max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Icon name="map-pin" className="h-4 w-4 text-gold" />
            São Paulo, SP
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Corte Nobre Barbearia
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            Grooming premium para homens que querem corte, barba e presença com acabamento de alto padrão.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-extrabold text-ink transition hover:bg-[#dfb762]"
            >
              <Icon name="calendar-plus" className="h-5 w-5" />
              Reservar horário
            </a>
            <a
              href="#servicos"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/22 bg-white/10 px-7 text-sm font-bold text-white backdrop-blur transition hover:bg-white/16"
            >
              <Icon name="list-checks" className="h-5 w-5" />
              Ver serviços
            </a>
          </div>
        </div>

        <div className="mt-10 hidden gap-3 sm:grid sm:grid-cols-3 lg:max-w-3xl">
          {[
            ["4.9", "avaliação média"],
            ["25k+", "atendimentos"],
            ["12 anos", "de experiência"],
          ].map(([value, label]) => (
            <div key={label} className="border border-white/16 bg-white/10 p-4 backdrop-blur">
              <strong className="block text-2xl font-extrabold text-white">{value}</strong>
              <span className="mt-1 block text-sm font-semibold text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [selected, setSelected] = useState(0);
  const active = services[selected];

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [selected]);

  return (
    <section id="servicos" className="bg-cream pb-20 pt-10 sm:pb-24 sm:pt-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-copper">
            Menu premium
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Serviços feitos para manter presença todos os dias.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <button
                key={service.name}
                onClick={() => setSelected(index)}
                className={`service-card min-h-[220px] border p-6 text-left ${
                  selected === index
                    ? "border-gold bg-white shadow-premium"
                    : "border-ink/10 bg-white/70 hover:border-gold/60 hover:bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-smoke px-3 py-1 text-sm font-bold text-carbon">
                    {service.time}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{service.name}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-steel">{service.detail}</p>
                <div className="mt-5 flex items-center justify-between">
                  <strong className="text-2xl font-extrabold">{service.price}</strong>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-copper">
                    Selecionar
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <aside className="flex flex-col justify-between bg-ink p-7 text-white lg:p-9">
            <div>
              <div className="gold-line h-1 w-24"></div>
              <h3 className="mt-8 font-display text-3xl font-extrabold">{active.name}</h3>
              <p className="mt-4 text-base leading-7 text-white/74">{active.detail}</p>
              <dl className="mt-8 grid grid-cols-2 gap-4">
                <div className="border border-white/12 p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">Valor</dt>
                  <dd className="mt-2 text-2xl font-extrabold text-gold">{active.price}</dd>
                </div>
                <div className="border border-white/12 p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">Tempo</dt>
                  <dd className="mt-2 text-2xl font-extrabold text-gold">{active.time}</dd>
                </div>
              </dl>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-extrabold text-ink transition hover:bg-[#dfb762]"
            >
              <Icon name="send" className="h-5 w-5" />
              Agendar este serviço
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="soft-grid bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-copper">
            Experiência
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            O ritual de uma barbearia clássica com precisão contemporânea.
          </h2>
          <p className="mt-6 text-lg leading-8 text-steel">
            Da recepção à finalização, cada etapa foi pensada para entregar conforto,
            consistência e um resultado que permanece bonito depois que você sai da cadeira.
          </p>
        </div>

        <div className="grid gap-4">
          {features.map((feature) => (
            <article key={feature.title} className="grid gap-5 border border-ink/10 bg-cream p-6 sm:grid-cols-[auto_1fr]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold">
                <Icon name={feature.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold">{feature.title}</h3>
                <p className="mt-2 leading-7 text-steel">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="equipe" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-gold">
              Equipe
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Barbeiros que unem técnica, repertório e cuidado.
            </h2>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full border border-white/18 px-5 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <Icon name="users-round" className="h-5 w-5" />
            Escolher profissional
          </a>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {barbers.map((barber) => (
            <article key={barber.name} className="border border-white/12 bg-white/[0.04] p-6">
              <div className="flex h-56 items-end bg-[linear-gradient(135deg,#c59a4b,#2a2f38_52%,#111318)] p-5">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-ink">
                  {barber.metric}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold">{barber.name}</h3>
              <p className="mt-2 leading-7 text-white/64">{barber.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-smoke py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-copper">
              Clientes
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Quem senta na cadeira volta pelo resultado.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.author} className="bg-white p-6 shadow-sm">
                <div className="flex gap-1 text-gold">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon key={star} name="star" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-sm leading-7 text-carbon">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm font-extrabold text-ink">{item.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const hours = useMemo(
    () => [
      ["Seg a Sex", "09h às 20h"],
      ["Sábado", "09h às 18h"],
      ["Domingo", "Fechado"],
    ],
    []
  );

  return (
    <section id="contato" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="bg-ink p-7 text-white sm:p-10">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-gold">
            Reserva
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Seu próximo corte começa com um horário bem escolhido.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
            Clique para abrir o WhatsApp com a mensagem pronta e confirmar disponibilidade.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-extrabold text-ink transition hover:bg-[#dfb762]"
            >
              <Icon name="message-circle" className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
            <a
              href="tel:+5511999999999"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/18 px-7 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Icon name="phone" className="h-5 w-5" />
              Ligar agora
            </a>
          </div>
        </div>

        <aside className="border border-ink/10 bg-white p-7 sm:p-10">
          <h3 className="text-2xl font-extrabold">Rua Augusta, 1280</h3>
          <p className="mt-2 leading-7 text-steel">Consolação, São Paulo - SP</p>

          <div className="my-8 h-px bg-ink/10"></div>

          <div className="grid gap-4">
            {hours.map(([day, time]) => (
              <div key={day} className="flex items-center justify-between gap-4">
                <span className="font-bold text-carbon">{day}</span>
                <span className="text-steel">{time}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 border border-ink/10 bg-smoke p-5">
            <div className="flex items-start gap-3">
              <Icon name="navigation" className="mt-1 h-5 w-5 text-copper" />
              <p className="text-sm leading-6 text-carbon">
                Estacionamento conveniado a 80 metros e fácil acesso pela estação Consolação.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-steel sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© 2026 Corte Nobre Barbearia. Todos os direitos reservados.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="font-bold transition hover:text-copper">Instagram</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="font-bold transition hover:text-copper">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Experience />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
