// src/data/projects.ts
export interface Project {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  summary: string;
  features: string[];
  techStack: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: 'Veritas',
    slug: 'veritas',
    description:
      'A real-time intelligence platform that visualizes how news narratives are shaped and spread globally using a 3D interactive globe, multi-model AI analysis, and vector-powered semantic search.',
    summary:
      'Veritas is a truth radar for global news. Rather than showing what is happening, it reveals how stories are engineered — tracking disinformation routes, media bias, and narrative shifts across countries and time. It combines a striking 3D globe visualization with a three-agent AI pipeline that analyzes articles for bias, contradictions, and propaganda patterns.',
    features: [
      'Animated narrative arcs on a 3D globe tracing how stories propagate across countries and media outlets',
      'Bias heatmap with 3D cylindrical data cores color-coded by sentiment and propaganda intensity',
      'Time-travel slider to rewind and replay how a narrative evolved over time',
      'AI Analysis Triad — a three-agent pipeline (Analyst, Sentinel, Arbiter) generating bias verdicts per article',
      'RAG-powered chat interface with vector search over ingested articles',
      'Intelligence dossiers — region-triggered deep-dive reports from multi-source analysis',
      'Perspective filter to view news through the lens of specific geopolitical actors',
    ],
    techStack: [
      'Ruby on Rails 8.1',
      'PostgreSQL + pgvector',
      'OpenRouter (GPT-4o, Claude, Gemini)',
      'Globe.gl + Three.js',
      'Hotwire / Turbo / Stimulus',
      'Tailwind CSS',
      'ElevenLabs (audio)',
      'NewsAPI + GDELT / BigQuery',
      'Docker + Kamal',
    ],
    tags: ['AI/ML', 'Full-Stack', 'Data Visualization', 'NLP'],
    link: 'https://veritas-intelligence.org/',
  },
];
