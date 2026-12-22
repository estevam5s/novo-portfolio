import { Code2, Layers, FileText, Zap, Bot, Globe } from "lucide-react";

export default function IntroductionPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground">
                Bem-vindo ao Estevam
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                Onde o Código Encontra a{" "}
                <span className="bg-gradient-to-l from-primary/50 to-accent text-transparent bg-clip-text">
                  Criatividade
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-3xl">
              Estevam é um laboratório digital e plataforma de portfólio projetado para desenvolvedores que
              acreditam em construir em público. É um espaço onde as ideias tomam forma, experimentos
              se desenrolam e projetos de código aberto ganham vida.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded border border-border/50 bg-card/50 p-6 sm:p-10 backdrop-blur-sm space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary">
                Sobre a Plataforma
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Oficina Digital de um Desenvolvedor
              </h2>
            </div>

            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
              <p>
                Estevam não é apenas outro site de portfólio — é uma vitrine viva e em constante evolução
                de aprendizado contínuo e experimentação. Construído por desenvolvedores, para
                desenvolvedores, representa a filosofia de que a melhor forma de aprender é construir,
                compartilhar e iterar.
              </p>

              <p>
                Se você está explorando integrações de IA de ponta, mergulhando na programação de sistemas
                ou buscando padrões modernos de desenvolvimento web, Estevam oferece uma janela para
                projetos do mundo real em vários estágios de desenvolvimento — desde experimentos iniciais
                até soluções prontas para produção.
              </p>

              <p>
                A plataforma é totalmente open-source, incentivando a colaboração e o compartilhamento de conhecimento
                dentro da comunidade de desenvolvedores. Cada projeto, cada nota de laboratório e cada linha de
                código foi projetado para inspirar e educar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 space-y-4 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary">
              Recursos da Plataforma
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Construído para o Desenvolvimento Moderno
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Code2,
                title: "Projetos Open Source",
                description:
                  "Cada projeto está disponível no GitHub para aprendizado e colaboração. Processo de desenvolvimento transparente do início ao fim.",
              },
              {
                icon: Layers,
                title: "Workbench do Desenvolvedor",
                description:
                  "Um espaço dedicado para experimentos e protótipos em andamento. Assista as ideias evoluírem do conceito à implementação.",
              },
              {
                icon: FileText,
                title: "Notas do Laboratório",
                description:
                  "Documentação detalhada de jornadas de aprendizado, insights técnicos e padrões de desenvolvimento descobertos ao longo do caminho.",
              },
              {
                icon: Zap,
                title: "Tech Stack Moderna",
                description:
                  "Construído com tecnologias de ponta incluindo Next.js, React, TypeScript e Tailwind CSS para desempenho ideal.",
              },
              {
                icon: Bot,
                title: "Integração com IA",
                description:
                  "Explorando a interseção entre IA e desenvolvimento web com implementações práticas e casos de uso do mundo real.",
              },
              {
                icon: Globe,
                title: "Localização",
                description:
                  "Suporte multilíngue com integração i18n, tornando os projetos acessíveis para uma comunidade global de desenvolvedores.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group rounded border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/80"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded border border-primary/30 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-wider text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
