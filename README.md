<!-- Logo -->
<p align="center">
  <img src="./public/profile.png" alt="Logo Estevam" width="700" />
</p>

<h1 align="center">Estevam — Portfólio Digital</h1>

<p align="center">
  <strong>Um laboratório digital onde o código encontra a curiosidade.</strong><br />
  Portfólio pessoal, experimentos e artefatos de código aberto construídos com as mais modernas tecnologias web.
</p>

---

## 📋 Sobre o Projeto

Este é o meu portfólio digital pessoal, um espaço dedicado a demonstrar projetos, experimentos e artefatos de código aberto. O site funciona como um "laboratório digital" onde compartilho minhas experiências, descobertas técnicas e projetos em andamento.

### 🎯 Objetivos

- **Demonstrar habilidades** em desenvolvimento web e engenharia de software
- **Compartilhar conhecimento** através de artigos técnicos e notas de laboratório
- **展示 Projetos open source** e contribuições para a comunidade
- **Conectar-se** com outros desenvolvedores e oportunidades de colaboração

### ✨ Características Principais

- 🌙 Design moderno com suporte a tema claro/escuro
- 📱 Interface responsiva e adaptável para todos os dispositivos
- 🚀 Performance otimizada com Next.js 16 e React 19
- 🎨 Componentes de UI modernos e elegantes
- 📝 Blog técnico com artigos aprofundados
- 💻 Seção Workbench com projetos em andamento

---

## 🛠️ Tecnologias Utilizadas

### Framework e Biblioteca Principal

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Next.js** | 16.1.0 | Framework React full-stack com App Router |
| **React** | 19.2.3 | Biblioteca JavaScript para interfaces de usuário |
| **TypeScript** | 5.9.3 | Superset tipado de JavaScript |

### Estilização e UI

| Tecnologia | Descrição |
|-----------|-----------|
| **Tailwind CSS** | Framework de utilitários CSS |
| **Radix UI** | Primitivas de UI acessíveis e sem estilo |
| **shadcn/ui** | Componentes UI reutilizáveis baseados em Radix |
| **Lucide React** | Biblioteca de ícones |

### Funcionalidades e Utilitários

| Tecnologia | Descrição |
|-----------|-----------|
| **Zod** | Validação de schema TypeScript |
| **React Hook Form** | Gerenciamento de formulários |
| **Class Variance Authority (CVA)** | Criação de variantes de componentes |
| **Tailwind Merge** | Utilitário para mesclar classes Tailwind |
| **Vercel Analytics** | Análise de métricas |

---

## 📁 Estrutura do Projeto

```
├── app/                          # Next.js App Router
│   ├── (public)/                 # Páginas públicas
│   │   ├── blog/                # Página do blog
│   │   ├── introduction/        # Página de introdução
│   │   ├── notes/               # Página de notas
│   │   ├── projects/            # Página de projetos
│   │   └── workbench/           # Página do workbench
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Página inicial
│   └── globals.css              # Estilos globais
│
├── components/                   # Componentes React
│   ├── ui/                      # Componentes shadcn/ui
│   ├── public/                  # Componentes das páginas públicas
│   │   ├── blog/                # Componentes do blog
│   │   ├── notes/               # Componentes de notas
│   │   ├── projects/            # Componentes de projetos
│   │   └── workbench/           # Componentes do workbench
│   ├── footer.tsx               # Rodapé
│   ├── header.tsx               # Cabeçalho
│   ├── hero-section.tsx         # Seção hero
│   ├── lab-notes.tsx            # Notas do laboratório
│   ├── projects-grid.tsx        # Grade de projetos
│   └── workbench.tsx            # Workbench
│
├── lib/                         # Utilitários e helpers
│   ├── blog-data.tsx            # Dados dos posts do blog
│   ├── structured-data.tsx       # Dados estruturados para SEO
│   └── utils.ts                 # Funções utilitárias
│
├── public/                      # Arquivos estáticos
│   ├── og-images/               # Imagens para Open Graph
│   ├── profile.png              # Foto de perfil
│   └── icon.svg                # Ícone do site
│
├── styles/                      # Estilos globais
└── package.json                 # Dependências do projeto
```

---

## 🚀 Como Utilizar

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** versão 18 ou superior
- **pnpm** (recomendado) — [Instalar](https://pnpm.io/pt/)

### Instalação

1. **Clone o repositório**

```bash
git clone https://github.com/estevamsouza/portfolio.git
cd portfolio
```

2. **Instale as dependências**

```bash
pnpm install
```

3. **Inicie o servidor de desenvolvimento**

```bash
pnpm dev
```

4. **Acesse o projeto**

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Cria a build de produção |
| `pnpm start` | Inicia o servidor de produção |
| `pnpm lint` | Executa o ESLint para verificação de código |
| `pnpm analyze` | Executa análise experimental de bundle |

### Build de Produção

```bash
# Criar a build de produção
pnpm build

# Iniciar o servidor de produção
pnpm start
```

---

## 🎨 Personalização

### Alterando Informações Pessoais

Para personalizar o portfólio com suas informações:

1. **Dados do autor** — Edite `app/layout.tsx` para alterar nome, descrição e metadados
2. **Projetos** — Modifique `components/projects-grid.tsx` e `components/public/projects/projects-page-content.tsx`
3. **Notas do Blog** — Atualize `lib/blog-data.tsx` com seus artigos
4. **Links Sociais** — Altere os URLs em `components/header.tsx` e `components/footer.tsx`

### Temas

O projeto suporta tema claro e escuro automaticamente baseado nas preferências do sistema. Para customizar as cores:

- Edite o arquivo `app/globals.css`
- Modifique as variáveis CSS definidas no tema

---

## 🔧 Tecnologias e Conceitos Aplicados

Este projeto demonstra a aplicação das seguintes tecnologias e conceitos:

### Next.js 16

- **App Router** — Nova arquitetura de roteamento
- **Server Components** — Componentes renderizados no servidor
- **Partial Prerendering** — Renderização parcial
- **Cache Strategies** — Estratégias de cache

### React 19

- **Hooks** — useState, useEffect, useRef, useCallback
- **Server Components** — Componentes服务端
- **Actions** — Ações server-side

### UI/UX

- **Design Responsivo** — Layout adaptável
- **Animações** — Transições suaves com CSS e Framer
- **Acessibilidade** — Componentes acessíveis via Radix UI
- **SEO** — Meta tags otimizadas e dados estruturados

### Performance

- **Code Splitting** — Divisão automática de código
- **Image Optimization** — Otimização de imagens
- **Font Optimization** — Otimização de fontes com `next/font`
- **Lazy Loading** — Carregamento sob demanda

---

## 📱 Páginas do Projeto

| Página | Descrição |
|--------|-----------|
| **/** | Página inicial com hero, projetos, notas e workbench |
| **/introduction** | Página de introdução e sobre |
| **/projects** | Galeria completa de projetos open source |
| **/blog** | Artigos técnicos e tutoriais |
| **/notes** | Notas de laboratório e descobertas técnicas |
| **/workbench** | Projetos em andamento com progresso |

---

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

### Diretrizes

- Mantenha as mudanças pequenas e focadas
- Inclua descrições detalhadas nas mudanças
- Se for mudança na UI, adicione screenshots
- Execute `pnpm lint` antes de submeter

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 📧 Contato

- **GitHub**: [github.com/estevamsouza](https://github.com/estevamsouza)
- **LinkedIn**: [linkedin.com/in/estevamsouza](https://linkedin.com/in/estevamsouza)
- **Email**: contato@estevamsouza.dev

---

<p align="center">
  <em>Construído com 💚 e código aberto.</em>
</p>
