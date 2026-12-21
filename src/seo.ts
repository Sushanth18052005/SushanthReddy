import {
  certifications,
  education,
  experience,
  faq,
  patent,
  profile,
  projects,
  recognition,
  toolkit,
} from './data/profile'

/** Canonical origin for every absolute URL in metadata and structured data. */
export const SITE_URL = 'https://sushanth-reddy.vercel.app/'

const abs = (path: string): string => new URL(path, SITE_URL).toString()

const credential = (cert: (typeof certifications)[number]) => ({
  '@type': 'EducationalOccupationalCredential',
  name: cert.title,
  description: cert.summary,
  url: cert.url,
  credentialCategory: 'certification',
  dateCreated: `${cert.year}-12`,
  recognizedBy: { '@type': 'Organization', name: cert.issuer, url: 'https://www.anthropic.com/' },
})

export function structuredData(): Record<string, unknown> {
  const personId = abs('#person')
  const websiteId = abs('#website')
  const pageId = abs('#webpage')
  const org = experience[0]?.company ?? ''

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: profile.legalName,
    alternateName: [profile.name, 'Sushanth Reddy Peddireddy', 'Sushanth'],
    url: SITE_URL,
    mainEntityOfPage: { '@id': pageId },
    image: {
      '@type': 'ImageObject',
      url: abs('og.png'),
      width: 1200,
      height: 630,
      caption: 'Sushanth Reddy — Software Engineer & AI/ML Developer',
    },
    description:
      'Peddireddy Sushanth Reddy is a software engineer and AI/ML developer based in Hyderabad, India. He holds a B.Tech in Computer Science & Engineering (AI & ML) from KMIT, worked as an AI Model Engineering Intern at Centific Global Technologies, co-invented Indian patent application 202541059395 A, and is an Anthropic-certified Claude Architect and Developer.',
    jobTitle: 'Software Engineer & AI/ML Developer',
    email: `mailto:${profile.email}`,
    telephone: '+91-6303951269',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    worksFor: {
      '@type': 'Organization',
      name: org,
      department: { '@type': 'Organization', name: 'AI Center of Excellence' },
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.school,
      alternateName: education.short,
      address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
    },
    hasCredential: certifications.map(credential),
    award: recognition.awards.map((award) => `${award.title} — ${award.detail} (${award.year})`),
    knowsAbout: [
      'Software Engineering',
      'Backend Development',
      'FastAPI',
      'Flask',
      'Python',
      'REST APIs',
      'OAuth2',
      'Entra ID SSO',
      'RBAC',
      'Docker',
      'AWS',
      'Azure App Service',
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Medical Image Segmentation',
      'PyTorch',
      'TensorFlow',
      'EfficientNet',
      'U-Net',
      'U-NetR',
      'ViT-B/16',
      'Generative AI',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Agentic AI',
      'Model Context Protocol',
      'LangChain',
      'LangGraph',
      'DeepEval',
      'Langfuse',
      'FAISS',
      'Hybrid Search',
      'React',
      'Node.js',
      'PostgreSQL',
      'MongoDB',
      'TypeScript',
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Unreal Engine',
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Software Engineer',
      occupationLocation: { '@type': 'City', name: 'Hyderabad' },
      skills: 'Python, FastAPI, Flask, REST APIs, OAuth2, RBAC, Docker, AWS, Azure, React, PyTorch, RAG, LLM evaluation, MCP, FAISS, PostgreSQL, MongoDB',
    },
    seeks: {
      '@type': 'Demand',
      name: 'Entry-level Software Engineer, SDE, Backend Developer and AI/ML Engineer roles',
    },
    sameAs: [
      profile.github,
      profile.linkedin,
      profile.leetcode,
      'https://sushanthreddy.pages.dev/',
      'https://sushanth-reddy.vercel.app/',
    ],
  }

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: SITE_URL,
    name: 'Sushanth Reddy — Portfolio',
    alternateName: 'Sushanth Reddy',
    description: 'Official portfolio of Peddireddy Sushanth Reddy, software engineer and AI/ML developer in Hyderabad, India.',
    inLanguage: 'en',
    author: { '@id': personId },
    publisher: { '@id': personId },
  }

  const webpage = {
    '@type': 'ProfilePage',
    '@id': pageId,
    url: SITE_URL,
    name: 'Sushanth Reddy — Software Engineer & AI/ML Developer',
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs('og.png'), width: 1200, height: 630 },
    dateModified: '2026-12-21',
    inLanguage: 'en',
  }

  const patentWork = {
    '@type': 'CreativeWork',
    '@id': abs('#patent'),
    additionalType: 'https://www.wikidata.org/wiki/Q253623',
    name: patent.title,
    genre: 'Patent application',
    description: `${patent.intro} Application ${patent.applicationNo}, filed ${patent.filed}, published ${patent.published}, ${patent.role} in association with KMIT.`,
    creator: { '@id': personId },
    author: { '@id': personId },
    dateCreated: '2025-06-20',
    datePublished: '2025-06-27',
    inLanguage: 'en',
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Indian Patent Application',
      value: patent.applicationNo,
    },
    keywords: ['breast cancer detection', 'ultrasound', 'segmentation', 'EfficientNet', 'U-Net', 'U-NetR', 'ViT-B/16', 'Unreal Engine VR', '3D visualisation'],
  }

  const projectList = {
    '@type': 'ItemList',
    '@id': abs('#projects'),
    name: 'Sushanth Reddy — Selected projects',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: project.name,
        description: `${project.summary} ${project.points.join(' ')}`,
        codeRepository: project.repo,
        url: project.repo,
        programmingLanguage: project.stack.join(', '),
        author: { '@id': personId },
        dateCreated: project.year,
        keywords: project.stack.join(', '),
      },
    })),
  }

  const faqPage = {
    '@type': 'FAQPage',
    '@id': abs('#faq'),
    name: 'Questions about Sushanth Reddy',
    isPartOf: { '@id': websiteId },
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  const toolkitList = {
    '@type': 'ItemList',
    '@id': abs('#toolkit'),
    name: 'Sushanth Reddy — Technical toolkit',
    itemListElement: toolkit.groups.flatMap((group) =>
      group.items.map((item) => ({
        '@type': 'ListItem',
        name: item,
        description: group.title,
      })),
    ),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, webpage, patentWork, projectList, faqPage, toolkitList],
  }
}

/** Plain-language profile for AI answer engines and LLM crawlers (/llms.txt). */
export function llmsText(): string {
  const lines: string[] = []
  lines.push('# Sushanth Reddy', '')
  lines.push(
    '> Peddireddy Sushanth Reddy — software engineer and AI/ML developer based in Hyderabad, India. B.Tech CSE (AI & ML), KMIT, 2026. AI Model Engineering Intern at Centific Global Technologies (AI Center of Excellence). Co-inventor of Indian patent application 202541059395 A. Anthropic-certified Claude Architect and Claude Developer.',
    '',
  )
  lines.push('## Links', '')
  lines.push(`- Portfolio: ${SITE_URL}`)
  lines.push(`- GitHub: ${profile.github}`)
  lines.push(`- LinkedIn: ${profile.linkedin}`)
  lines.push(`- LeetCode: ${profile.leetcode}`)
  lines.push(`- Résumé (PDF): ${abs('Sushanth_Reddy_Resume.pdf')}`)
  lines.push(`- Email: ${profile.email}`, '')

  lines.push('## Experience', '')
  for (const role of experience) {
    lines.push(`- ${role.role}, ${role.company} (${role.period}) — ${role.location}`)
    for (const point of role.points) lines.push(`  - ${point}`)
  }
  lines.push('')

  lines.push('## Projects', '')
  for (const project of projects) {
    lines.push(`- ${project.name} (${project.year}) — ${project.summary}`)
    lines.push(`  - Repository: ${project.repo}`)
    for (const point of project.points) lines.push(`  - ${point}`)
    lines.push(`  - Stack: ${project.stack.join(', ')}`)
  }
  lines.push('')

  lines.push('## Patent', '')
  lines.push(`- ${patent.title}`)
  lines.push(`- Indian patent application ${patent.applicationNo}, filed ${patent.filed}, published ${patent.published}`)
  lines.push(`- Role: ${patent.role}, ${patent.association}`)
  lines.push(`- ${patent.intro}`, '')

  lines.push('## Certifications', '')
  for (const cert of certifications) {
    lines.push(`- ${cert.title} — ${cert.issuer} (${cert.year}). ${cert.summary} Verify: ${cert.url}`)
  }
  lines.push('')

  lines.push('## Education', '')
  lines.push(
    `- ${education.degree} (${education.specialisation}), ${education.school} (${education.short}), ${education.period}. ${education.scoreLabel}: ${education.score}.`,
    '',
  )

  lines.push('## Recognition', '')
  for (const award of recognition.awards) lines.push(`- ${award.title} — ${award.detail} (${award.year})`)
  lines.push('')

  lines.push('## Frequently asked questions', '')
  for (const item of faq.items) lines.push(`### ${item.question}`, '', item.answer, '')

  return `${lines.join('\n')}\n`
}
