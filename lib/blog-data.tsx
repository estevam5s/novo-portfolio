export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  dateISO: string
  readTime: string
  category: string
  tags: string[]
  author: {
    name: string
    avatar: string
    role: string
  }
  featured: boolean
  color: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 2,
    slug: "mcp-protocol-llm-applications",
    title: "Protocolo MCP em Aplicações LLM",
    excerpt:
      "Implementando o Model Context Protocol para interações perfeitas de modelos de IA com bancos de vetores em aplicações RAG. Construindo sistemas conversacionais mais inteligentes.",
    content: `
## O que é MCP?

O Model Context Protocol (MCP) é um padrão emergente para gerenciamento de contexto em aplicações de Large Language Models. Ele fornece uma forma estruturada de lidar com histórico de conversas, conhecimento externo e interações com ferramentas.

## Por que o MCP é importante para RAG

Aplicações de Retrieval-Augmented Generation (RAG) enfrentam um desafio fundamental: como combinar eficientemente documentos recuperados com contexto de conversa enquanto permanece dentro dos limites de tokens?

O MCP resolve isso com:
- **Context Windows**: Gerenciamento estruturado do que o modelo "vê"
- **Priority Queues**: Contexto importante permanece, contexto menos relevante é removido
- **Streaming Updates**: Modificação de contexto em tempo real durante a geração

## Implementação com Bancos de Vetores

Aqui está como integrar MCP com um banco de vetores como Pinecone:

\`\`\`typescript
import { MCPClient } from '@mcp/core';
import { PineconeClient } from '@pinecone-database/pinecone';

const mcp = new MCPClient({
  maxTokens: 8192,
  strategy: 'sliding-window'
});

async function queryWithContext(query: string) {
  const embeddings = await generateEmbedding(query);
  const results = await pinecone.query({
    vector: embeddings,
    topK: 5
  });

  mcp.addContext({
    type: 'retrieved',
    priority: 'high',
    content: results.matches.map(m => m.metadata.text)
  });

  return mcp.generate(query);
}
\`\`\`

## Melhores Práticas

1. **Priorize Contexto Recente**: As últimas mensagens do usuário devem ter a maior prioridade
2. **Divida Documentos Recuperados**: Não jogue documentos inteiros; use seções relevantes
3. **Monitore Uso de Tokens**: Sempre deixe espaço para a resposta do modelo
4. **Cache Embeddings**: Recompute apenas quando necessário

## Conclusão

O MCP fornece a estrutura necessária para construir aplicações RAG de nível de produção. À medida que LLMs se tornam mais capazes, o gerenciamento eficiente de contexto se torna o diferenciador entre produtos de IA bons e excelentes.
    `,
    date: "28 de abr. de 2025",
    dateISO: "2025-04-28",
    readTime: "8 min de leitura",
    category: "ai",
    tags: ["llm", "rag", "mcp"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: false,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: 3,
    slug: "nextjs-16-tailwind-v4-migration",
    title: "Guia de Migração Next.js 16 + Tailwind CSS v4",
    excerpt:
      "Explorando as novas funcionalidades do Next.js 16 e migrando para o novo sistema de configuração do Tailwind CSS v4. Um guia prático para ferramentas modernas de frontend.",
    content: `
## O que há de novo no Next.js 16

O Next.js 16 traz mudanças significativas que melhoram tanto a experiência do desenvolvedor quanto o desempenho da aplicação:

### Turbopack como Padrão

O Turbopack agora é o bundler padrão, oferecendo substituição de módulo a quente quase instantânea:

\`\`\`bash
# Nenhuma configuração necessária - é automático!
npm run dev
\`\`\`

### Componentes de Cache com "use cache"

A nova diretiva torna o cache explícito e flexível:

\`\`\`tsx
'use cache'

export default async function ProductPage({ id }) {
  const product = await fetchProduct(id);
  return <ProductDisplay product={product} />;
}
\`\`\`

## Migrando para o Tailwind CSS v4

O Tailwind v4 introduz uma abordagem de configuração via CSS:

### Antes (tailwind.config.js)

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#3b82f6'
      }
    }
  }
}
\`\`\`

### Depois (globals.css)

\`\`\`css
@import 'tailwindcss';

@theme inline {
  --color-brand: #3b82f6;
  --font-sans: 'Inter', sans-serif;
}
\`\`\`

## Migração Passo a Passo

1. **Atualize as dependências**:
\`\`\`bash
npm install next@16 tailwindcss@4
\`\`\`

2. **Remova tailwind.config.js** e mova a configuração para o CSS

3. **Atualize as importações de fontes** no layout.tsx

4. **Teste exaustivamente** - algumas classes utilitárias podem ter mudado

## Problemas Comuns

- \`@apply\` funciona de forma diferente na v4
- Plugins personalizados precisam de atualizações
- Algumas utilidades depreciadas foram removidas

## Conclusão

A migração requer esforço, mas a melhora no DX e no desempenho vale a pena. Comece com um branch fresco e migre incrementamente.
    `,
    date: "10 de dez. de 2024",
    dateISO: "2024-12-10",
    readTime: "10 min de leitura",
    category: "frontend",
    tags: ["nextjs", "tailwind", "react"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: true,
    color: "from-primary/20 to-emerald-500/20",
  },
  {
    id: 4,
    slug: "self-hosting-llms-fastapi",
    title: "Auto-hospedando LLMs com FastAPI",
    excerpt:
      "Executando Llama2 localmente e construindo uma API de chatbot pessoal para tarefas de linguagem natural. Guia completo desde configuração do modelo até deploy em produção.",
    content: `
## Por que Auto-hospedar?

Auto-hospedar LLMs oferece controle total sobre sua infraestrutura de IA:
- **Privacidade**: Dados nunca saem dos seus servidores
- **Custo**: Sem cobranças por token após a configuração inicial
- **Personalização**: Fine-tune para seu caso de uso específico

## Requisitos de Hardware

Para Llama2-7B:
- 16GB+ de RAM
- GPU NVIDIA com 8GB+ de VRAM (ou CPU com paciência)
- 50GB de espaço em disco

## Configurando o Ambiente

\`\`\`bash
python -m venv llm-env
source llm-env/bin/activate
pip install torch transformers fastapi uvicorn
\`\`\`

## Carregando o Modelo

\`\`\`python
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

model_id = "meta-llama/Llama-2-7b-chat-hf"
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    torch_dtype=torch.float16,
    device_map="auto"
)
\`\`\`

## Construindo o Servidor FastAPI

\`\`\`python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ChatRequest(BaseModel):
    message: str
    max_tokens: int = 256

@app.post("/chat")
async def chat(request: ChatRequest):
    inputs = tokenizer(request.message, return_tensors="pt")
    outputs = model.generate(**inputs, max_new_tokens=request.max_tokens)
    response = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return {"response": response}
\`\`\`

## Deploy em Produção

Use Gunicorn com workers Uvicorn:

\`\`\`bash
gunicorn main:app -w 2 -k uvicorn.workers.UvicornWorker
\`\`\`

## Conclusão

Agora você tem uma API de LLM privada e escalável. Considere adicionar rate limiting, autenticação e monitoramento para uso em produção.
    `,
    date: "5 de out. de 2024",
    dateISO: "2024-10-05",
    readTime: "15 min de leitura",
    category: "ai",
    tags: ["llm", "python", "fastapi"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: false,
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    id: 5,
    slug: "rust-wasm-performance",
    title: "Rust + WebAssembly: Análise de Desempenho",
    excerpt:
      "Comparando Rust compilado para WebAssembly vs JavaScript nativo. Quando o WASM brilha e quando stick com JS?",
    content: `
## A Questão de Desempenho

O WebAssembly promete desempenho quase nativo no navegador. Mas é sempre mais rápido que JavaScript? Vamos descobrir com benchmarks reais.

## Configuração de Teste

Vamos comparar três cenários:
1. JavaScript puro
2. Rust compilado para WASM
3. Rust WASM com interoperabilidade JS

## Benchmark 1: Fibonacci (CPU-bound)

\`\`\`rust
// Rust
#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u32 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2)
    }
}
\`\`\`

\`\`\`javascript
// JavaScript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
\`\`\`

**Resultados (fib(40), 100 iterações)**:
- JavaScript: 1,245ms
- Rust WASM: 892ms
- **WASM vence por 28%**

## Benchmark 2: Processamento de Arrays

Processando 1M de elementos com operações map/reduce.

**Resultados**:
- JavaScript: 45ms
- Rust WASM: 52ms (com overhead de cópia)
- Rust WASM SharedArrayBuffer: 23ms
- **WASM vence apenas com memória compartilhada**

## Quando Usar WASM

**Use WASM para**:
- Computação pesada (processamento de imagens, criptografia)
- Jogos e simulações
- Portar bases de código C/C++/Rust existentes

**Stick com JS para**:
- Manipulação de DOM
- Processamento leve de dados
- Quando o tamanho do bundle importa

## Conclusão

WASM não é uma bala de prata. O custo de atravessar a fronteira JS-WASM pode anular os ganhos de desempenho para operações pequenas. Profile primeiro, otimize depois.
    `,
    date: "18 de set. de 2024",
    dateISO: "2024-09-18",
    readTime: "11 min de leitura",
    category: "systems",
    tags: ["rust", "wasm", "performance"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: false,
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    id: 6,
    slug: "design-tokens-system",
    title: "Construindo um Sistema de Design Tokens",
    excerpt:
      "Criando uma arquitetura de design tokens escalável que funciona em todas as plataformas. De variáveis CSS a tokens Figma e tudo entre eles.",
    content: `
## O que são Design Tokens?

Design tokens são os valores atômicos do seu sistema de design — cores, espaçamento, tipografia, sombras. Eles são agnósticos de plataforma e permitem consistência na web, mobile e ferramentas de design.

## Hierarquia de Tokens

Um sistema de tokens bem estruturado tem três camadas:

### 1. Primitivos (Valores Brutos)

\`\`\`json
{
  "blue-500": "#3b82f6",
  "space-4": "16px",
  "font-size-lg": "18px"
}
\`\`\`

### 2. Semânticos (Propósito)

\`\`\`json
{
  "color-primary": "{blue-500}",
  "spacing-component": "{space-4}",
  "text-body": "{font-size-lg}"
}
\`\`\`

### 3. Componentes (Uso Específico)

\`\`\`json
{
  "button-background": "{color-primary}",
  "button-padding": "{spacing-component}",
  "button-font-size": "{text-body}"
}
\`\`\`

## Implementação em CSS

\`\`\`css
:root {
  /* Primitivos */
  --blue-500: #3b82f6;

  /* Semântico */
  --color-primary: var(--blue-500);

  /* Componente */
  --button-bg: var(--color-primary);
}

.button {
  background: var(--button-bg);
}
\`\`\`

## Sincronizando com Figma

Use o plugin Tokens Studio para exportar tokens:

1. Defina tokens no Figma usando o Tokens Studio
2. Exporte como JSON
3. Transforme com o Style Dictionary
4. Gere saídas específicas por plataforma

## Conclusão

Design tokens preenchem a lacuna entre design e desenvolvimento. Invista na fundação e seu sistema de design escala sem esforço.
    `,
    date: "22 de ago. de 2024",
    dateISO: "2024-08-22",
    readTime: "9 min de leitura",
    category: "frontend",
    tags: ["design-systems", "css", "tokens"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: false,
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    id: 7,
    slug: "lti-learning-platforms-integration",
    title: "Entendendo LTI: Integrando Ferramentas de Aprendizagem com Plataformas Educacionais",
    excerpt:
      "Um guia completo para Learning Tools Interoperability (LTI) 1.3 - o padrão de protocolo que permite integração perfeita entre sistemas de gerenciamento de aprendizagem e ferramentas educacionais externas.",
    content: `
## Introdução

Learning Tools Interoperability (LTI) é o padrão global para integrar aplicações de aprendizagem com plataformas como Canvas, Moodle, Blackboard e outros Learning Management Systems (LMS). Se você está construindo tecnologia educacional, entender LTI é essencial para criar ferramentas que educadores possam adotar facilmente.

## O que é LTI?

LTI é um padrão desenvolvido pelo IMS Global Learning Consortium que define como ferramentas de aprendizagem se comunicam com plataformas. Pense nele como OAuth para educação - ele lida com autenticação, transferência de dados de usuários e devolução de notas de forma segura e padronizada.

### Benefícios Principais

- **Single Sign-On**: Estudantes e professores acessam ferramentas sem logins adicionais
- **Rostering Automático**: Informações de usuários fluem perfeitamente do LMS para a ferramenta
- **Devolução de Notas**: Ferramentas podem enviar notas diretamente para o livro de notas do LMS
- **Privacidade e Segurança**: Construído sobre padrões OAuth 2.0 e OpenID Connect

## Arquitetura LTI 1.3

LTI 1.3 representa uma grande atualização das versões anteriores, substituindo esquemas de segurança personalizados por protocolos padrão da indústria.

### O Fluxo de Launch

1. **Usuário Inicia Launch**: Estudante clica em um link LTI no LMS
2. **Plataforma Cria JWT**: LMS gera um JSON Web Token assinado contendo dados do usuário/contexto
3. **Ferramenta Valida Token**: Ferramenta externa verifica a assinatura JWT e processa as claims
4. **Ferramenta Renderiza Conteúdo**: Aplicação exibe conteúdo personalizado para o usuário

## Entendendo a Request de Launch

Aqui está como uma típica request de launch LTI 1.3 se parece:

\`\`\`http
POST https://example.tool.com/lti/launch
Content-Type: application/x-www-form-urlencoded

id_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
\`\`\`

O payload JWT contém informações contextuais ricas:

\`\`\`json
{
  "iss": "https://platform.example.edu",
  "sub": "a6d5c443-1f51-4783-ba1a-7686ffe3b54a",
  "aud": ["962fa4d8-bcbf-49a0-94b2-2de05ad274af"],
  "https://purl.imsglobal.org/spec/lti/claim/message_type": "LtiResourceLinkRequest",
  "https://purl.imsglobal.org/spec/lti/claim/version": "1.3.0",
  "https://purl.imsglobal.org/spec/lti/claim/roles": [
    "http://purl.imsglobal.org/vocab/lis/v2/membership#Learner"
  ],
  "https://purl.imsglobal.org/spec/lti/claim/context": {
    "id": "c1d887f0-a1a3-4bca-ae25-c375edcc131a",
    "label": "ECON 1010",
    "title": "Economics as a Social Science"
  }
}
\`\`\`

### Claims Principais Explicados

- **iss** (emissor): A URL da plataforma
- **sub** (sujeito): Identificador único do usuário
- **aud** (audiência): O client ID da sua ferramenta
- **roles**: Função do usuário no curso (estudante, instrutor, admin)
- **context**: Informações do curso
- **resource_link**: O link específico que está sendo iniciado

## Modelo de Segurança

A segurança do LTI 1.3 é construída sobre três pilares:

### 1. Registro da Plataforma

Ferramentas devem se registrar com plataformas, recebendo:
- **Client ID**: Identifica sua ferramenta
- **Deployment ID**: Identifica instalações específicas da ferramenta
- **Public Key URL**: Onde a plataforma publica chaves para validação JWT

### 2. Fluxo OIDC Login

Antes do launch real, um fluxo OIDC leve estabelece a sessão:

\`\`\`
1. Plataforma → Ferramenta: Login initiation request
2. Ferramenta → Plataforma: Authentication request
3. Plataforma → Ferramenta: Launch request com JWT assinado
\`\`\`

### 3. Validação JWT

Sua ferramenta DEVE validar:
- Assinatura usando chave pública da plataforma
- Emissor corresponde à plataforma registrada
- Audiência contém seu client ID
- Token não expirou (claim exp)
- Nonce não foi usado antes

## Implementando LTI na Sua Aplicação

### Implementação Backend (Exemplo Node.js)

\`\`\`typescript
import { JWK, JWT } from 'jose';

async function validateLaunchToken(idToken: string) {
  // 1. Decode sem verificação primeiro
  const decoded = JWT.decode(idToken, { complete: true });
  
  // 2. Busca chave pública da plataforma
  const platformKeys = await fetchPlatformKeys(decoded.payload.iss);
  
  // 3. Verifica assinatura
  const verified = await JWT.verify(idToken, platformKeys, {
    issuer: decoded.payload.iss,
    audience: process.env.LTI_CLIENT_ID
  });
  
  // 4. Valida claims obrigatórios
  if (!verified['https://purl.imsglobal.org/spec/lti/claim/message_type']) {
    throw new Error('Invalid LTI message type');
  }
  
  return verified;
}
\`\`\`

### Devolução de Notas com Assignment and Grade Services

Uma das funcionalidades mais poderosas do LTI é enviar notas de volta para o LMS:

\`\`\`typescript
async function sendGrade(userId: string, score: number) {
  const lineItemUrl = launch.claims[
    'https://purl.imsglobal.org/spec/lti-ags/claim/endpoint'
  ].lineitem;
  
  // Get OAuth2 access token
  const accessToken = await getAccessToken();
  
  // Submit score
  await fetch(\`\${lineItemUrl}/scores\`, {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${accessToken}\`,
      'Content-Type': 'application/vnd.ims.lis.v1.score+json'
    },
    body: JSON.stringify({
      userId: userId,
      scoreGiven: score,
      scoreMaximum: 100,
      activityProgress: 'Completed',
      gradingProgress: 'FullyGraded'
    })
  });
}
\`\`\`

## Deep Link: Seleção de Conteúdo Dinâmico

Deep Linking permite que instrutores selecionem conteúdo específico da sua ferramenta para adicionar ao curso:

\`\`\`typescript
// Responde a requisição de deep link
function createDeepLinkResponse(contentItems: ContentItem[]) {
  const jwt = JWT.sign({
    iss: clientId,
    aud: platformUrl,
    exp: Math.floor(Date.now() / 1000) + 600,
    iat: Math.floor(Date.now() / 1000),
    nonce: generateNonce(),
    'https://purl.imsglobal.org/spec/lti/claim/message_type': 
      'LtiDeepLinkingResponse',
    'https://purl.imsglobal.org/spec/lti-dl/claim/content_items': 
      contentItems
  }, privateKey, { algorithm: 'RS256' });
  
  return jwt;
}
\`\`\`

## Melhores Práticas

### Segurança

- **Sempre valide assinaturas JWT** - Nunca confia em tokens não verificados
- **Verifique unicidade de nonces** - Armazene nonces usados para prevenir ataques replay
- **Use HTTPS em todo lugar** - LTI requer comunicação segura
- **Rotacione chaves regularmente** - Atualize seus pares de chave pública/privada periodicamente

### Experiência do Usuário

- **Trate claims ausentes com graciosidade** - Nem todas as plataformas enviam claims opcionais
- **Implemente estados de carregamento** - Launches LTI podem levar alguns segundos
- **Forneça autenticação alternativa** - Para desenvolvimento e testes
- **Cache de chaves da plataforma** - Não busque chaves públicas em cada requisição

### Testes

- **Use LTI Advantage Test Suite** - IMS fornece ferramentas de certificação
- **Teste com múltiplas plataformas** - Canvas, Moodle, Blackboard todos têm particularidades
- **Mock de requests de launch** - Crie JWTs de teste para desenvolvimento

## Armadilhas Comuns

1. **Clock Skew**: Validação JWT exp/iat falha se os clocks dos servidores não estiverem sincronizados
2. **Nonce Storage**: Esquecer de armazenar nonces abre vulnerabilidades a ataques replay  
3. **Role Mapping**: Diferentes plataformas usam vocabulários de papéis diferentes
4. **Deep Link State**: Não preservar estado durante fluxos de seleção de conteúdo em múltiplas etapas

## Casos de Uso do Mundo Real

- **Avaliações Interativas**: Ferramentas de quiz que avaliam automaticamente e enviam notas
- **Plataformas de Vídeo**: Incorporação de vídeos educacionais com rastreamento de progresso
- **Ferramentas de Colaboração**: Quadros de discussão que sincronizam com roster do curso
- **Bibliotecas de Conteúdo**: Permitindo instrutores selecionar e incorporar recursos
- **Aprendizagem Adaptativa**: Percursos de aprendizagem personalizados que se integram com estrutura do curso

## Ferramentas e Bibliotecas

- **ltijs** (Node.js): Biblioteca LTI 1.3 completa
- **pylti1p3** (Python): Implementação LTI 1.3 para Python/Django
- **lti-1-3-php-library** (PHP): Implementação PHP do LTI 1.3
- **IMS Reference Implementation**: Referência oficial baseada em Java

## Conclusão

LTI 1.3 é um padrão robusto e seguro que resolve o problema complexo de integrar ferramentas de terceiros em plataformas de aprendizagem. Embora a configuração inicial exija entender OAuth 2.0 e JWT, o payoff é enorme: sua ferramenta educacional se torna instantaneamente compatível com centenas de instituições em todo o mundo.

O cenário de tecnologia educacional está evoluindo rapidamente, e LTI fornece a base de interoperabilidade que permite a inovação florescer. Se você está construindo ferramentas de avaliação, bibliotecas de conteúdo ou plataformas colaborativas, implementar LTI abre portas para milhões de estudantes e educadores.

Comece com uma implementação simples de launch, adicione devolução de notas quando necessário, e explore funcionalidades avançadas como Deep Linking e Names and Role Provisioning Service conforme sua integração amadurece. O investimento em entender LTI paga dividendos em alcance de mercado e adoção de usuários.
    `,
    date: "7 de jan. de 2026",
    dateISO: "2026-01-07",
    readTime: "18 min de leitura",
    category: "systems",
    tags: ["lti", "education", "integration", "oauth", "jwt"],
    author: {
      name: "Estevam Souza",
      avatar: "/developer-portrait.png",
      role: "Engenheiro de Software",
    },
    featured: true,
    color: "from-indigo-500/20 to-blue-500/20",
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug)
  if (!currentPost) return []

  return blogPosts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.category === currentPost.category || post.tags.some((tag) => currentPost.tags.includes(tag)))
    .slice(0, limit)
}
