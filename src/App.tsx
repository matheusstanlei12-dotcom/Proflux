import { motion } from "framer-motion";
import { useEffect } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  Database,
  Layers3,
  LockKeyhole,
  Mail,
  Network,
  Phone,
  Rocket,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { AnimatedSection } from "./components/AnimatedSection";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { GlassCard } from "./components/GlassCard";
import { Header } from "./components/Header";
import { SectionHeading } from "./components/SectionHeading";
import {
  aiAutomationSignals,
  areas,
  contact,
  differentials,
  failureAnalysisModes,
  heroStats,
  navItems,
  problems,
  processSteps,
  solutions,
} from "./data/site";

const cardContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const technologyArchitecture = [
  {
    label: "Interface",
    title: "Telas rápidas e intuitivas",
    description: "Experiências web e mobile desenhadas para equipes usarem sem atrito.",
    icon: Layers3,
  },
  {
    label: "Dados",
    title: "Base centralizada",
    description: "Informações organizadas com histórico, permissões e rastreabilidade.",
    icon: Database,
  },
  {
    label: "Integração",
    title: "Fluxos conectados",
    description: "APIs, sistemas externos e automações trabalhando no mesmo processo.",
    icon: Network,
  },
  {
    label: "Escala",
    title: "Ambiente preparado",
    description: "Deploy em nuvem, segurança e evolução contínua sem travar a operação.",
    icon: ServerCog,
  },
];

const trustSignals = [
  { value: "Seguro", label: "perfis, dados e acessos controlados", icon: LockKeyhole },
  { value: "Rápido", label: "interfaces leves para rotina operacional", icon: Zap },
  { value: "Escalável", label: "arquitetura pronta para novas áreas", icon: Rocket },
];

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <span className="mb-5 grid h-12 w-12 place-items-center rounded-lg border border-cyanGlow/25 bg-cyanGlow/10 text-cyanGlow shadow-[0_0_24px_rgba(25,217,255,0.18)]">
      {children}
    </span>
  );
}

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("nome") ?? "");
  const company = String(formData.get("empresa") ?? "");
  const phone = String(formData.get("telefone") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("mensagem") ?? "");

  const text = encodeURIComponent(
    `Olá, Proflux Tecnologia! Quero solicitar uma demonstração.\n\nNome: ${name}\nEmpresa: ${company}\nTelefone: ${phone}\nE-mail: ${email}\nMensagem: ${message}`,
  );

  window.open(`https://wa.me/${contact.whatsappNumber}?text=${text}`, "_blank", "noreferrer");
}

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";

    const scrollToHash = () => {
      const targetId = window.location.hash.replace("#", "");

      if (!targetId) {
        return;
      }

      document.getElementById(targetId)?.scrollIntoView({ behavior: "instant", block: "start" });
    };

    const timeoutId = window.setTimeout(scrollToHash, 260);

    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <Header />
      <FloatingWhatsApp />

      <main>
        <section id="inicio" className="relative min-h-[74svh] overflow-hidden pt-20 md:min-h-[80svh]">
          <div className="absolute inset-0">
            <img
              src="/images/proflux-hero-dashboard.png"
              alt="Dashboard futurista com painéis digitais e fluxo de dados"
              className="h-full w-full object-cover object-center opacity-[0.72]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#031427_0%,rgba(3,20,39,0.9)_34%,rgba(3,20,39,0.48)_72%,rgba(3,20,39,0.88)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,20,39,0.08),#031427_96%)]" />
            <div className="absolute inset-0 tech-grid opacity-70" />
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              <span className="data-beam left-[7%] top-[24%] w-[42%]" />
              <span className="data-beam right-[8%] top-[36%] w-[34%] [animation-delay:1.4s]" />
              <span className="data-beam left-[28%] top-[67%] w-[48%] [animation-delay:2.1s]" />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[calc(74svh-5rem)] max-w-7xl flex-col justify-center px-5 py-10 sm:px-6 md:min-h-[calc(80svh-5rem)] md:py-14 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <div className="mb-6 inline-flex w-full max-w-full items-center gap-3 rounded-lg border border-white/[0.12] bg-white/[0.07] px-3 py-2 shadow-glow backdrop-blur-xl sm:w-auto">
                <img
                  src="/images/proflux-logo.jpeg"
                  alt="Logo da Proflux Tecnologia"
                  className="h-9 w-9 shrink-0 rounded-lg object-cover sm:h-10 sm:w-10"
                />
                <span className="min-w-0 text-xs font-semibold leading-5 text-cyan-100 sm:text-sm">
                  Proflux Tecnologia - software para operações inteligentes
                </span>
              </div>

              <h1 className="max-w-4xl break-words text-[2.15rem] font-semibold leading-[1.08] text-white sm:text-4xl md:text-6xl lg:text-7xl">
                Tecnologia que transforma processos em resultados
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:mt-7 md:text-xl md:leading-9">
                A Proflux desenvolve sistemas, aplicativos e dashboards inteligentes para
                empresas que desejam automatizar processos, controlar operações e tomar
                decisões com dados reais.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10 md:gap-4">
                <a
                  href="#contato"
                  className="shine-button inline-flex w-full items-center justify-center gap-3 rounded-lg bg-cyanGlow px-5 py-4 text-base font-bold text-ink shadow-[0_0_34px_rgba(25,217,255,0.35)] transition hover:-translate-y-1 hover:bg-white sm:w-auto sm:px-7"
                >
                  Solicitar demonstração
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#solucoes"
                  className="shine-button inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] px-5 py-4 text-base font-bold text-white backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyanGlow/45 hover:bg-white/[0.1] sm:w-auto sm:px-7"
                >
                  Conhecer soluções
                  <ChevronRight className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            <div className="mt-8 grid w-full max-w-3xl grid-cols-3 gap-2 sm:gap-3 md:mt-12">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-h-20 rounded-lg border border-white/10 bg-white/[0.075] px-3 py-3 backdrop-blur-xl sm:px-5 sm:py-4"
                >
                  <strong className="block text-xl font-semibold text-cyanGlow md:text-2xl">
                    {stat.value}
                  </strong>
                  <span className="mt-1 block text-[0.72rem] leading-4 text-slate-300 sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AnimatedSection id="sobre" className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Sobre a Proflux"
                title="Somos a ponte entre operação e tecnologia"
                description="A Proflux Tecnologia nasceu para ajudar empresas a saírem das planilhas, papéis e controles manuais. Criamos soluções digitais sob medida para centralizar informações, automatizar tarefas, gerar relatórios profissionais e transformar dados operacionais em inteligência para tomada de decisão."
              />
              <div className="mt-9 flex flex-wrap gap-3">
                {["Automação", "Rastreabilidade", "Produtividade", "Dados em tempo real"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-cyanGlow/20 bg-cyanGlow/[0.08] px-4 py-2 text-sm font-semibold text-cyan-100"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <GlassCard accent="green" className="p-0">
              <div className="relative overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(25,217,255,0.2),transparent_35%,rgba(60,255,176,0.12))]" />
                <div className="relative p-7">
                  <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/proflux-logo.jpeg"
                        alt="Logo da Proflux Tecnologia"
                        className="h-14 w-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-sm text-slate-300">Núcleo Proflux</p>
                        <h3 className="text-xl font-semibold text-white">Operação conectada</h3>
                      </div>
                    </div>
                    <ShieldCheck className="h-7 w-7 text-techGreen" />
                  </div>

                  <div className="space-y-4">
                    {[
                      "Centralização de dados operacionais",
                      "Fluxos digitais com permissões por perfil",
                      "Relatórios automáticos e dashboards gerenciais",
                      "Integrações com sistemas, APIs e bancos de dados",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-techGreen/15 text-techGreen">
                          <Check className="h-4 w-4" />
                        </span>
                        <p className="text-base leading-7 text-slate-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </AnimatedSection>

        <AnimatedSection className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Problemas que resolvemos"
              title="Menos improviso, mais controle operacional"
              description="Transformamos rotinas dispersas em processos digitais rastreáveis, com informação organizada e visão clara para gestores e equipes."
              align="center"
            />

            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-120px" }}
              className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {problems.map((problem) => (
                <motion.article key={problem.title} variants={cardItem}>
                  <GlassCard className="h-full">
                    <IconFrame>
                      <problem.icon className="h-6 w-6" />
                    </IconFrame>
                    <h3 className="text-lg font-semibold text-white">{problem.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{problem.description}</p>
                  </GlassCard>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="solucoes" className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
              <SectionHeading
                eyebrow="Soluções"
                title="Produtos digitais sob medida para a sua operação"
                description="Da coleta de dados em campo até dashboards executivos, criamos plataformas que organizam a rotina e dão velocidade à tomada de decisão."
              />
              <p className="max-w-2xl text-base leading-8 text-slate-300 lg:ml-auto">
                Cada solução é desenhada para reduzir retrabalho, eliminar controles manuais e
                criar uma base confiável de dados para a empresa crescer com previsibilidade.
              </p>
            </div>

            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-120px" }}
              className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            >
              {solutions.map((solution, index) => (
                <motion.article key={solution.title} variants={cardItem}>
                  <GlassCard
                    className="h-full"
                    accent={index === 3 || index === 5 ? "green" : "blue"}
                  >
                    <IconFrame>
                      <solution.icon className="h-6 w-6" />
                    </IconFrame>
                    <h3 className="text-xl font-semibold text-white">{solution.title}</h3>
                    <p className="mt-4 text-base leading-7 text-slate-300">
                      {solution.description}
                    </p>
                  </GlassCard>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>

        <AnimatedSection
          id="analise-falhas"
          className="relative scroll-mt-28 overflow-hidden px-5 py-24 sm:px-6 lg:px-8"
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(25,217,255,0.12),transparent_34%,rgba(60,255,176,0.08)_72%,transparent)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyanGlow/45 to-transparent" />

          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Análise de falhas + IA"
                title="Falhas deixam de ser ocorrência e viram inteligência operacional"
                description="A Proflux cria plataformas para registrar, investigar e tratar falhas com apoio de IA. O cliente pode conduzir as análises internamente ou contar com nosso engenheiro mecânico para estruturar causas, evidências e planos de ação."
              />

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {failureAnalysisModes.map((mode, index) => (
                  <motion.article
                    key={mode.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ duration: 0.42, delay: index * 0.05 }}
                  >
                    <GlassCard
                      className="h-full min-h-56"
                      accent={index === 1 || index === 2 ? "green" : "blue"}
                    >
                      <IconFrame>
                        <mode.icon className="h-6 w-6" />
                      </IconFrame>
                      <h3 className="text-xl font-semibold text-white">{mode.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-slate-300">{mode.description}</p>
                    </GlassCard>
                  </motion.article>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="failure-console relative overflow-hidden rounded-lg border border-cyanGlow/25 bg-white/[0.06] p-5 shadow-glow backdrop-blur-xl md:p-7">
                <div className="absolute inset-0 circuit-flow opacity-50" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-normal text-techGreen">
                        Painel inteligente
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">
                        Investigação guiada por dados
                      </h3>
                    </div>
                    <span className="grid h-12 w-12 place-items-center rounded-lg bg-red-500/10 text-red-200">
                      <AlertTriangle className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="grid gap-4">
                    {[
                      ["Falha registrada", "Sintomas, fotos, equipamento, data e responsável."],
                      ["IA cruza histórico", "Recorrência, criticidade, padrões e dados operacionais."],
                      ["Causa provável", "Hipóteses organizadas para validação técnica."],
                      ["Plano de ação", "Tratativas, responsáveis, prazos e evidências."],
                    ].map(([title, description], index) => (
                      <motion.div
                        key={title}
                        initial={{ opacity: 0, x: 18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        className="failure-step relative rounded-lg border border-white/10 bg-ink/70 p-4"
                      >
                        <span className="absolute left-4 top-4 h-2.5 w-2.5 rounded-full bg-techGreen shadow-[0_0_18px_rgba(60,255,176,0.9)]" />
                        <div className="pl-7">
                          <p className="font-semibold text-white">{title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-300">{description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-lg border border-techGreen/20 bg-techGreen/[0.07] p-4">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-normal text-techGreen">
                      IA trabalhando para facilitar a rotina
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {aiAutomationSignals.map((signal) => (
                        <span
                          key={signal}
                          className="rounded-lg border border-white/10 bg-ink/65 px-3 py-2 text-xs font-semibold text-slate-100"
                        >
                          {signal}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#contato"
                      className="shine-button inline-flex items-center justify-center gap-3 rounded-lg bg-cyanGlow px-5 py-4 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-white"
                    >
                      Ver demonstração
                      <ArrowRight className="h-5 w-5" />
                    </a>
                    <a
                      href="#solucoes"
                      className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] px-5 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-techGreen/40 hover:bg-white/[0.1]"
                    >
                      Explorar serviços
                      <ChevronRight className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Áreas atendidas"
              title="Tecnologia para operações que precisam enxergar o que acontece"
              description="A Proflux atua em ambientes onde processo, prazo, evidência e rastreabilidade precisam andar juntos."
              align="center"
            />

            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {areas.map((area) => (
                <div
                  key={area.title}
                  className="flex min-h-20 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-4 py-4 transition hover:border-cyanGlow/35 hover:bg-cyanGlow/10"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-cyanGlow">
                    <area.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-slate-100">{area.title}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="relative scroll-mt-28 px-5 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(25,217,255,0.1),transparent_38%,rgba(60,255,176,0.08)_72%,transparent)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Diferenciais"
                title="A força de uma software house com visão de processo"
                description="Unimos tecnologia, design de interface e entendimento operacional para entregar sistemas que realmente entram na rotina."
              />
            </div>

            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-120px" }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {differentials.map((differential, index) => (
                <motion.article key={differential.title} variants={cardItem}>
                  <GlassCard
                    className="h-full"
                    accent={index % 3 === 1 ? "green" : "neutral"}
                  >
                    <IconFrame>
                      <differential.icon className="h-6 w-6" />
                    </IconFrame>
                    <h3 className="text-lg font-semibold text-white">{differential.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {differential.description}
                    </p>
                  </GlassCard>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Como funciona"
              title="Do diagnóstico à evolução contínua"
              description="Um processo claro para transformar necessidades operacionais em sistemas digitais prontos para uso."
              align="center"
            />

            <div className="relative mt-14">
              <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyanGlow via-white/15 to-techGreen md:block lg:left-1/2" />
              <div className="grid gap-5">
                {processSteps.map((item, index) => (
                  <motion.article
                    key={item.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.55, delay: index * 0.04 }}
                    className={`relative grid gap-4 md:grid-cols-[72px_1fr] lg:grid-cols-2 ${
                      index % 2 === 1 ? "lg:[&>div:last-child]:col-start-2" : ""
                    }`}
                  >
                    <div className="hidden md:flex lg:justify-center">
                      <span className="relative z-10 grid h-12 w-12 place-items-center rounded-lg border border-cyanGlow/35 bg-ink text-cyanGlow shadow-glow">
                        {index + 1}
                      </span>
                    </div>
                    <GlassCard
                      className={`md:col-start-2 lg:col-start-auto ${
                        index % 2 === 1 ? "lg:col-start-2" : "lg:col-start-1"
                      }`}
                      accent={index % 2 === 0 ? "blue" : "green"}
                    >
                      <p className="text-sm font-semibold uppercase tracking-normal text-cyan-200">
                        {item.step}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-300">{item.description}</p>
                    </GlassCard>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection
          id="tecnologias"
          className="relative scroll-mt-28 overflow-hidden px-5 py-24 sm:px-6 lg:px-8"
        >
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(25,217,255,0.12),transparent_34%,rgba(60,255,176,0.08)_68%,transparent)]" />
          <div className="absolute inset-0 tech-grid opacity-25" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Tecnologias"
                  title="Arquitetura moderna para sistemas que vendem confiança"
                  description="A Proflux combina interfaces rápidas, dados centralizados, integrações e segurança para criar plataformas que parecem premium e funcionam na rotina real da operação."
                />

                <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {trustSignals.map((signal) => (
                    <motion.div
                      key={signal.value}
                      whileHover={{ y: -5, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl"
                    >
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-techGreen via-cyanGlow to-transparent" />
                      <signal.icon className="mb-4 h-5 w-5 text-techGreen" />
                      <strong className="block text-lg font-semibold text-white">
                        {signal.value}
                      </strong>
                      <span className="mt-2 block text-sm leading-5 text-slate-300">
                        {signal.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-lg border border-cyanGlow/20 bg-white/[0.055] p-5 shadow-card backdrop-blur-xl md:p-7">
                  <div className="absolute inset-0 circuit-flow opacity-70" />
                  <div className="relative">
                    <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-normal text-techGreen">
                          Arquitetura Proflux
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">
                          Do dado operacional ao indicador de decisão
                        </h3>
                      </div>
                      <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-cyanGlow/25 bg-cyanGlow/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                        <span className="h-2 w-2 rounded-full bg-techGreen shadow-[0_0_18px_rgba(60,255,176,0.9)]" />
                        fluxo ativo
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {technologyArchitecture.map((item, index) => (
                        <motion.article
                          key={item.title}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-80px" }}
                          whileHover={{ y: -6 }}
                          transition={{ duration: 0.45, delay: index * 0.05 }}
                          className="group relative min-h-44 overflow-hidden rounded-lg border border-white/10 bg-ink/60 p-5"
                        >
                          <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-cyanGlow via-techGreen to-transparent opacity-70" />
                          <div className="mb-5 flex items-center justify-between gap-4">
                            <span className="grid h-11 w-11 place-items-center rounded-lg bg-cyanGlow/10 text-cyanGlow transition group-hover:bg-techGreen/15 group-hover:text-techGreen">
                              <item.icon className="h-5 w-5" />
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-normal text-slate-400">
                              0{index + 1}
                            </span>
                          </div>
                          <p className="text-xs font-semibold uppercase tracking-normal text-techGreen">
                            {item.label}
                          </p>
                          <h4 className="mt-2 text-lg font-semibold text-white">{item.title}</h4>
                          <p className="mt-3 text-sm leading-6 text-slate-300">
                            {item.description}
                          </p>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-techGreen/20 bg-techGreen/[0.06] p-5">
                  <p className="text-sm font-semibold uppercase tracking-normal text-techGreen">
                    O foco não é a ferramenta. É o resultado.
                  </p>
                  <p className="mt-3 text-base leading-7 text-slate-200">
                    A tecnologia fica nos bastidores para entregar controle, automação,
                    rastreabilidade e decisões mais rápidas para a operação.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-cyanGlow/25 bg-[linear-gradient(135deg,rgba(25,217,255,0.18),rgba(255,255,255,0.06)_42%,rgba(60,255,176,0.12))] p-8 shadow-glow md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-normal text-techGreen">
                  <Sparkles className="h-4 w-4" />
                  Chamada comercial
                </p>
                <h2 className="max-w-4xl text-3xl font-semibold leading-tight text-white md:text-5xl">
                  Sua empresa ainda depende de planilhas para controlar processos?
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-200 md:text-lg">
                  Está na hora de transformar controles manuais em sistemas inteligentes, com
                  dados centralizados, relatórios automáticos e indicadores em tempo real.
                </p>
              </div>
              <a
                href="#contato"
                className="shine-button inline-flex items-center justify-center gap-3 rounded-lg bg-techGreen px-7 py-4 text-base font-bold text-ink shadow-[0_0_34px_rgba(60,255,176,0.3)] transition hover:-translate-y-1 hover:bg-white"
              >
                Quero uma demonstração
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="contato" className="scroll-mt-28 px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr]">
            <div>
              <SectionHeading
                eyebrow="Contato"
                title="Vamos transformar sua operação em uma plataforma inteligente?"
                description="Envie uma mensagem para a Proflux e conte qual processo precisa ser digitalizado, automatizado ou acompanhado com indicadores."
              />

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.05] p-4 transition hover:border-cyanGlow/35 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-cyanGlow/10 text-cyanGlow">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-400">E-mail</span>
                    <span className="block font-semibold text-white">{contact.email}</span>
                  </span>
                </a>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.05] p-4 transition hover:border-techGreen/35 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-techGreen/10 text-techGreen">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-400">WhatsApp</span>
                    <span className="block font-semibold text-white">{contact.whatsappDisplay}</span>
                  </span>
                </a>
              </div>
            </div>

            <GlassCard accent="blue" className="p-6 md:p-8">
              <form onSubmit={handleContactSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-200">Nome</span>
                    <input
                      name="nome"
                      required
                      className="h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyanGlow"
                      placeholder="Seu nome"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-200">Empresa</span>
                    <input
                      name="empresa"
                      required
                      className="h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyanGlow"
                      placeholder="Nome da empresa"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-200">Telefone</span>
                    <input
                      name="telefone"
                      required
                      className="h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyanGlow"
                      placeholder="Informe seu telefone"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-200">E-mail</span>
                    <input
                      name="email"
                      type="email"
                      required
                      className="h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyanGlow"
                      placeholder="seuemail@empresa.com"
                    />
                  </label>
                </div>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-slate-200">Mensagem</span>
                  <textarea
                    name="mensagem"
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyanGlow"
                    placeholder="Conte quais processos você deseja digitalizar ou controlar melhor."
                  />
                </label>

                <button
                  type="submit"
                  className="shine-button inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-cyanGlow px-6 py-4 text-base font-bold text-ink shadow-[0_0_30px_rgba(25,217,255,0.3)] transition hover:-translate-y-1 hover:bg-white"
                >
                  Enviar mensagem
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </GlassCard>
          </div>
        </AnimatedSection>
      </main>

      <footer className="relative overflow-hidden border-t border-white/10 px-5 py-12 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(25,217,255,0.1),transparent_42%,rgba(60,255,176,0.07)_78%,transparent)]" />
        <div className="absolute inset-0 tech-grid opacity-20" />

        <div className="relative mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.05] shadow-card backdrop-blur-xl">
            <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <img
                  src="/images/proflux-logo.jpeg"
                  alt="Logo da Proflux Tecnologia"
                  className="h-24 w-24 shrink-0 rounded-lg border border-cyanGlow/25 object-cover shadow-glow"
                />
                <div className="max-w-2xl">
                  <p className="mb-3 inline-flex items-center gap-2 rounded-lg border border-techGreen/20 bg-techGreen/[0.08] px-3 py-2 text-xs font-semibold uppercase tracking-normal text-techGreen">
                    <span className="h-1.5 w-1.5 rounded-full bg-techGreen shadow-[0_0_14px_rgba(60,255,176,0.9)]" />
                    Software para operações inteligentes
                  </p>
                  <h2 className="text-3xl font-semibold text-white">Proflux Tecnologia</h2>
                  <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                    Sistemas, aplicativos, dashboards, automação e análise inteligente de falhas
                    para empresas que precisam transformar processos em controle real.
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-cyanGlow/20 bg-ink/60 p-5">
                <p className="text-sm font-semibold uppercase tracking-normal text-techGreen">
                  Fale com a Proflux
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Atendimento direto para entender seu processo e desenhar a melhor solução.
                </p>

                <div className="mt-5 grid gap-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-4 py-4 text-slate-100 transition hover:border-cyanGlow/40 hover:bg-white/[0.08]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cyanGlow/10 text-cyanGlow transition group-hover:bg-cyanGlow/20">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 truncate text-sm font-semibold md:text-base">
                      {contact.email}
                    </span>
                  </a>

                  <a
                    href={`https://wa.me/${contact.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-4 py-4 text-slate-100 transition hover:border-techGreen/40 hover:bg-white/[0.08]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-techGreen/10 text-techGreen transition group-hover:bg-techGreen/20">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold md:text-base">
                      {contact.whatsappDisplay}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 px-6 py-5 md:px-8 lg:px-10">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <nav className="flex flex-wrap gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-lg border border-white/10 bg-ink/55 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyanGlow/35 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <a
                  href="#contato"
                  className="shine-button inline-flex w-fit items-center justify-center gap-3 rounded-lg bg-cyanGlow px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-1 hover:bg-white"
                >
                  Solicitar demonstração
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Proflux Tecnologia. Todos os direitos reservados.</span>
            <a href="#inicio" className="w-fit text-slate-400 transition hover:text-white">
              Voltar ao topo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
