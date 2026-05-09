// src/services/newsApi.ts
import { Article, FetchNewsParams, Category } from '@/types';

const API_KEY = 'YOUR_GNEWS_API_KEY';
const USE_MOCK = API_KEY === 'YOUR_GNEWS_API_KEY';

const CATEGORY_DATA: Record<Category, { titles: string[]; sources: string[]; authors: string[] }> = {
  general: {
    titles: [
      'India Wins G20 Summit with Historic Climate Deal',
      'Supreme Court Issues Landmark Ruling on Privacy Rights',
      'Global Leaders Meet to Discuss AI Regulation Framework',
      'UN Report Warns of Rising Sea Levels in Coastal Cities',
      'New Study Shows Remote Work Boosts Productivity by 20%',
      'Government Announces $50 Billion Infrastructure Plan',
      'Historic Peace Agreement Signed Between Two Nations',
      'World Economy Shows Signs of Recovery After Slowdown',
      'Major Earthquake Strikes Pacific Region, No Tsunami Warning',
      'International Aid Organizations Respond to Humanitarian Crisis',
    ],
    sources: ['BBC News', 'Reuters', 'AP News', 'The Guardian', 'CNN'],
    authors: ['John Smith', 'Emily Davis', 'Raj Patel', 'Maria Garcia'],
  },
  technology: {
    titles: [
      'React 19 Ships Compiler Optimisations and New Hooks',
      'TypeScript 5.5 Adds Import Attributes and Inferred Predicates',
      'Next.js 15 Enables Partial Pre-Rendering by Default',
      'Vite 6.0 Released with Blazing Fast Cold Starts',
      'OpenAI Releases GPT-5 with Advanced Reasoning Capabilities',
      'Apple Announces M4 Chip with Neural Engine Upgrades',
      'Google DeepMind Achieves Breakthrough in Protein Folding',
      'Meta Open-Sources Llama 3.1 405B Model Weights',
      'Bun 1.2 Surpasses Node.js in All Performance Benchmarks',
      'GitHub Copilot Gets Workspace-Level Code Understanding',
    ],
    sources: ['TechCrunch', 'The Verge', 'Wired', 'Ars Technica', 'Dev.to'],
    authors: ['Sarah Chen', 'Mark Rivera', 'Priya Patel', "James O'Brien"],
  },
  business: {
    titles: [
      'Apple Becomes First Company to Hit $4 Trillion Market Cap',
      'Federal Reserve Cuts Interest Rates for Third Time This Year',
      'Amazon Acquires AI Startup for Record $3.2 Billion',
      'Tesla Reports Record Quarterly Deliveries Despite Competition',
      'Goldman Sachs Predicts Stock Market Rally in Q3 2025',
      'OPEC+ Agrees to Extend Oil Production Cuts Through 2026',
      'Microsoft Azure Revenue Surges 35% on AI Cloud Demand',
      'Startup Funding Rebounds with $80B Raised in Q1 2025',
      'India Becomes Third Largest Economy Overtaking Japan',
      'Bitcoin Hits New All-Time High Above $120,000',
    ],
    sources: ['Bloomberg', 'Financial Times', 'Forbes', 'Wall Street Journal', 'CNBC'],
    authors: ['Robert Chen', 'Lisa Park', 'David Kumar', 'Anna White'],
  },
  sports: {
    titles: [
      'India Beat Australia in Thrilling Test Match Finale',
      'Virat Kohli Scores 50th ODI Century Breaking Sachin Record',
      'Real Madrid Wins Champions League for Record 16th Time',
      'Neeraj Chopra Breaks World Record with 93.5m Javelin Throw',
      'IPL 2025 Final: Mumbai Indians vs Chennai Super Kings',
      'Novak Djokovic Wins Wimbledon for 25th Grand Slam Title',
      'FIFA World Cup 2026 Draw Announced — India in Group B',
      'PV Sindhu Claims Gold at Paris Olympics Badminton Final',
      'Formula 1: Max Verstappen Claims Fifth Consecutive Championship',
      'Rohit Sharma Named ICC Cricketer of the Year 2025',
    ],
    sources: ['ESPN', 'Sky Sports', 'BBC Sport', 'Sports Today', 'Cricinfo'],
    authors: ['Mike Johnson', 'Arun Sharma', 'Chris Williams', 'Pooja Iyer'],
  },
  entertainment: {
    titles: [
      'Bollywood Blockbuster Pushpa 3 Breaks All Box Office Records',
      'Netflix Announces Season 2 of Most-Watched Indian Series',
      'AR Rahman Wins Grammy for Best World Music Album',
      'Deepika Padukone Named Global Brand Ambassador for Dior',
      'Marvel Announces Phase 6 Lineup with Indian Superhero',
      'Cannes 2025: Indian Film Wins Palme dOr for First Time',
      'Spotify Reports Kesariya as Most Streamed Song of Decade',
      'Shah Rukh Khan Announces Retirement After 35-Year Career',
      'OTT Platforms Invest $2 Billion in Indian Original Content',
      'Diljit Dosanjh Becomes First Indian to Headline Coachella',
    ],
    sources: ['Variety', 'Filmfare', 'Bollywood Hungama', 'Screen', 'Pinkvilla'],
    authors: ['Neha Gupta', 'Rahul Verma', 'Anjali Singh', 'Karan Mehta'],
  },
  health: {
    titles: [
      'Daily 30-Minute Walk Reduces Heart Disease Risk by 40%: AIIMS Study',
      'India Approves First Indigenous mRNA Vaccine for Dengue',
      'New Cancer Drug Shows 90% Success Rate in Clinical Trials',
      'WHO Declares End to COVID-19 as Global Health Emergency',
      'Research Links Ultra-Processed Food to Early Cognitive Decline',
      'Yoga Proven to Reduce Anxiety Better Than Medication: Study',
      'Breakthrough Gene Therapy Cures Sickle Cell Disease Permanently',
      'India Launches Free Mental Health Helpline — 1 Crore Users in Week 1',
      'Scientists Discover New Antibiotic Effective Against Superbugs',
      'Diabetes Reversal Possible with 3-Month Diet Plan: New Research',
    ],
    sources: ['Health Line', 'WebMD', 'The Lancet', 'NDTV Health', 'Medical News Today'],
    authors: ['Dr. Anjali Mehta', 'Dr. Rohan Das', 'Dr. Priya Nair', 'Dr. Anil Kumar'],
  },
  science: {
    titles: [
      'ISRO Successfully Launches Gaganyaan — India First Crewed Mission',
      'Scientists Discover Earth-Like Planet Just 12 Light-Years Away',
      'CERN Physicists Find New Subatomic Particle Beyond Standard Model',
      'Chandrayaan-4 Confirms Water Ice on Moon South Pole',
      'NASA James Webb Telescope Captures Oldest Galaxy Ever Observed',
      'Fusion Energy Breakthrough: Reactor Generates Net Positive Power',
      'Archaeologists Uncover 5000-Year-Old Lost City in Amazon',
      'Scientists Successfully Reverse Aging in Human Cells by 30 Years',
      'AI Model Predicts Earthquake 72 Hours in Advance with 85% Accuracy',
      'Quantum Computer Solves in 4 Minutes What Would Take 10,000 Years',
    ],
    sources: ['NASA', 'Nature Journal', 'Science Daily', 'ISRO News', 'New Scientist'],
    authors: ['Dr. Vikram Nair', 'Dr. Sunita Rao', 'Dr. James Webb', 'Dr. Meera Iyer'],
  },
};

const DESCRIPTIONS: Record<Category, string> = {
  general: 'Breaking news and top stories from around the world covering politics, economy, and international affairs.',
  technology: 'Latest updates from the tech world covering software, hardware, AI, and developer tools.',
  business: 'Financial markets, corporate news, startups, and economic analysis from global experts.',
  sports: 'Live scores, match reports, player news, and analysis from cricket, football, tennis and more.',
  entertainment: 'Movies, music, celebrities, OTT, and pop culture from Bollywood and beyond.',
  health: 'Medical research, wellness tips, fitness advice, and healthcare news from leading experts.',
  science: 'Space exploration, scientific discoveries, research breakthroughs, and innovation.',
};

function makeMock(category: Category, page: number, count = 10): Article[] {
  const data = CATEGORY_DATA[category];
  return Array.from({ length: count }, (_, i) => {
    const idx = (page - 1) * count + i;
    const titleIdx = idx % data.titles.length;
    return {
      id: `${category}-p${page}-${i}`,
      title: data.titles[titleIdx] + (idx >= data.titles.length ? ` (Part ${Math.floor(idx / data.titles.length) + 1})` : ''),
      description: DESCRIPTIONS[category],
      content: `Full article content for this ${category} story.\n\nOur correspondent reports that this development has significant implications. Multiple experts have weighed in with their analysis.\n\n"This is a major milestone," said one industry insider. "We have not seen something like this in years."\n\nThe story continues to develop. Stay tuned for more updates.`,
      url: `https://example.com/${category}/article-${idx}`,
      urlToImage: `https://picsum.photos/seed/${category}-${idx}/800/450`,
      publishedAt: new Date(Date.now() - idx * 3_600_000).toISOString(),
      source: { id: null, name: data.sources[idx % data.sources.length] },
      author: data.authors[idx % data.authors.length],
    };
  });
}

function makeSearchMock(query: string, page: number): { articles: Article[]; totalResults: number } {
  const allArticles: Article[] = [];
  const categories = Object.keys(CATEGORY_DATA) as Category[];
  categories.forEach(cat => {
    CATEGORY_DATA[cat].titles.forEach((title, i) => {
      allArticles.push({
        id: `search-${cat}-${i}`,
        title,
        description: DESCRIPTIONS[cat],
        content: `Full article content for "${title}".`,
        url: `https://example.com/${cat}/article-${i}`,
        urlToImage: `https://picsum.photos/seed/${cat}-${i}/800/450`,
        publishedAt: new Date(Date.now() - i * 3_600_000).toISOString(),
        source: { id: null, name: CATEGORY_DATA[cat].sources[i % CATEGORY_DATA[cat].sources.length] },
        author: CATEGORY_DATA[cat].authors[i % CATEGORY_DATA[cat].authors.length],
      });
    });
  });

  const q = query.toLowerCase();
  const filtered = allArticles.filter(a =>
    a.title.toLowerCase().includes(q) ||
    (a.description ?? '').toLowerCase().includes(q) ||
    a.source.name.toLowerCase().includes(q)
  );

  const start = (page - 1) * 10;
  return { articles: filtered.slice(start, start + 10), totalResults: filtered.length };
}

async function fetchGNews(params: FetchNewsParams) {
  const { category = 'general', query, page = 1, pageSize = 10 } = params;
  const url = new URL('https://gnews.io/api/v4/search');
  url.searchParams.set('q', query || category);
  url.searchParams.set('lang', 'en');
  url.searchParams.set('max', String(pageSize));
  url.searchParams.set('page', String(page));
  url.searchParams.set('apikey', API_KEY);

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`GNews ${res.status}`);
  const data = await res.json();

  const articles: Article[] = (data.articles ?? []).map((a: any, i: number) => ({
    id: `${page}-${i}-${a.publishedAt}`,
    title: a.title,
    description: a.description,
    content: a.content,
    url: a.url,
    urlToImage: a.image,
    publishedAt: a.publishedAt,
    source: { id: null, name: a.source?.name ?? 'Unknown' },
    author: a.author ?? null,
  }));

  return { articles, totalResults: data.totalArticles ?? 100 };
}

export const newsService = {
  async fetchNews(params: FetchNewsParams) {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 400));
      const cat = (params.category ?? 'general') as Category;
      return {
        articles: makeMock(cat, params.page ?? 1, params.pageSize ?? 10),
        totalResults: 100,
      };
    }
    return fetchGNews(params);
  },

  async searchNews(query: string, page = 1) {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 300));
      return makeSearchMock(query, page);
    }
    return fetchGNews({ query, page });
  },
};