import type { BlogPost } from './blog-data'

export function generateBlogPostStructuredData(post: BlogPost, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${url}/og-images/${post.slug}.png`,
    datePublished: new Date(post.dateISO).toISOString(),
    dateModified: new Date(post.dateISO).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: 'https://github.com/estevamsouza',
    },
    publisher: {
      '@type': 'Person',
      name: 'Estevam Souza',
      url: 'https://eindev.ir',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${url}/blog/${post.slug}`,
    },
    articleSection: post.category,
    keywords: post.tags.join(', '),
    timeRequired: post.readTime,
  }
}

export function generateWebsiteStructuredData(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Estevam',
    description: "Um laboratório digital onde o código encontra a curiosidade. Experimentos, protótipos e artefatos de código aberto por Estevam Souza.",
    url: url,
    author: {
      '@type': 'Person',
      name: 'Estevam Souza',
      url: 'https://github.com/estevamsouza',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${url}/blog?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generatePersonStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Estevam Souza',
    url: 'https://eindev.ir',
    image: 'https://eindev.ir/developer-portrait.png',
    sameAs: [
      'https://github.com/estevamsouza',
      'https://twitter.com/estevamsouza',
      'https://linkedin.com/in/estevamsouza',
    ],
    jobTitle: 'Engenheiro de Software',
    worksFor: {
      '@type': 'Organization',
      name: 'Estevam',
    },
  }
}

export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
