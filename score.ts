import { Connection, ScoredConnection, Mode } from './types';

// Seniority keywords for influence scoring
const SENIORITY_KEYWORDS = [
  'founder', 'co-founder', 'cofounder', 'ceo', 'chief executive',
  'managing director', 'md', 'partner', 'principal', 'vp', 'vice president',
  'avp', 'head of', 'director', 'gm', 'general manager', 'president',
  'cmo', 'cto', 'cfo', 'cio', 'chro', 'coo', 'chief',
  'editor-in-chief', 'editor in chief', 'bureau chief'
];

const POWER_DOMAINS = [
  'ventures', 'capital', 'vc', 'venture capital', 'private equity', 
  'fund', 'investments', 'strategy', 'consulting', 'media', 'news',
  'studios', 'broadcast', 'research', 'product', 'engineering',
  'ai', 'artificial intelligence', 'ml', 'machine learning'
];

const INFLUENCE_BOOSTERS = [
  'global', 'group', 'board', 'advisory', 'chair', 'chairman', 'chairwoman'
];

// Mode-specific keywords
const MODE_KEYWORDS: Record<Mode, string[]> = {
  career: [
    'director', 'head', 'vp', 'leader', 'leadership', 'manager',
    'hr', 'people', 'talent', 'coach', 'mentor', 'mentorship',
    'professor', 'educator', 'teacher', 'learning', 'development'
  ],
  business: [
    'sales', 'growth', 'partnerships', 'bd', 'business development',
    'marketing', 'founder', 'ceo', 'agency', 'client', 'revenue',
    'commercial', 'enterprise', 'account'
  ],
  collab: [
    'creative director', 'producer', 'filmmaker', 'editor', 'designer',
    'studio', 'content', 'brand', 'art director', 'vfx', 'visual',
    'writer', 'author', 'journalist', 'media', 'creative'
  ],
  investing: [
    'investor', 'fund', 'vc', 'venture', 'pe', 'private equity',
    'analyst', 'portfolio', 'trader', 'equity', 'research',
    'banking', 'investment', 'capital', 'markets', 'finance'
  ],
  fun: [
    'astronomer', 'wildlife', 'robotics', 'journalist', 'pilot',
    'chef', 'artist', 'musician', 'explorer', 'scientist',
    'adventurer', 'photographer', 'documentary', 'curator', 'space'
  ]
};

export function scoreConnections(connections: Connection[], mode: Mode): ScoredConnection[] {
  return connections.map(conn => {
    const influenceScore = calculateInfluence(conn);
    const { score: modeFitScore, keywords } = calculateModeFit(conn, mode);
    const freshnessScore = calculateFreshness(conn);
    
    const totalScore = Math.min(100, influenceScore + modeFitScore + freshnessScore);
    
    return {
      ...conn,
      score: totalScore,
      influenceScore,
      modeFitScore,
      freshnessScore,
      matchedKeywords: keywords
    };
  });
}

function calculateInfluence(conn: Connection): number {
  let score = 0;
  const text = `${conn.position || ''} ${conn.company || ''}`.toLowerCase();
  
  // Seniority keywords (0-35 points)
  let seniorityPoints = 0;
  for (const keyword of SENIORITY_KEYWORDS) {
    if (text.includes(keyword)) {
      seniorityPoints += keyword.includes('founder') || keyword.includes('ceo') ? 8 : 5;
    }
  }
  score += Math.min(35, seniorityPoints);
  
  // Power domains (0-15 points)
  let domainPoints = 0;
  for (const domain of POWER_DOMAINS) {
    if (text.includes(domain)) {
      domainPoints += 4;
    }
  }
  score += Math.min(15, domainPoints);
  
  // Influence boosters (0-5 points)
  let boosterPoints = 0;
  for (const booster of INFLUENCE_BOOSTERS) {
    if (text.includes(booster)) {
      boosterPoints += 2;
    }
  }
  score += Math.min(5, boosterPoints);
  
  return Math.min(55, score);
}

function calculateModeFit(conn: Connection, mode: Mode): { score: number; keywords: string[] } {
  const text = `${conn.position || ''} ${conn.company || ''}`.toLowerCase();
  const keywords = MODE_KEYWORDS[mode];
  const matched: string[] = [];
  
  let score = 0;
  
  for (const keyword of keywords) {
    if (text.includes(keyword)) {
      matched.push(keyword);
      score += 5;
    }
  }
  
  // For "fun" mode, also boost high influence
  if (mode === 'fun') {
    const influence = calculateInfluence(conn);
    if (influence > 30) {
      score += 10;
      if (!matched.length) {
        matched.push('high-influence');
      }
    }
  }
  
  // If no matches, give neutral score
  if (score === 0) {
    score = 12;
  }
  
  return { 
    score: Math.min(30, score),
    keywords: matched
  };
}

function calculateFreshness(conn: Connection): number {
  if (!conn.connectedOn) {
    return 8; // neutral mid-score
  }
  
  const now = new Date();
  const daysSince = (now.getTime() - conn.connectedOn.getTime()) / (1000 * 60 * 60 * 24);
  
  if (daysSince <= 90) {
    return 15;
  } else if (daysSince <= 365) {
    return 10;
  } else {
    return 6;
  }
}

export function findCoolestConnection(scoredConnections: ScoredConnection[]): ScoredConnection {
  if (scoredConnections.length === 0) {
    throw new Error('No connections to analyze');
  }
  
  // Sort with comprehensive tiebreakers
  const sorted = [...scoredConnections].sort((a, b) => {
    // Primary: total score
    const scoreDiff = b.score - a.score;
    if (Math.abs(scoreDiff) > 0.5) return scoreDiff;
    
    // Tiebreaker 1: Mode-fit score
    const modeFitDiff = b.modeFitScore - a.modeFitScore;
    if (modeFitDiff !== 0) return modeFitDiff;
    
    // Tiebreaker 2: Influence score
    const influenceDiff = b.influenceScore - a.influenceScore;
    if (influenceDiff !== 0) return influenceDiff;
    
    // Tiebreaker 3: Presence of profile URL
    if (a.profileUrl && !b.profileUrl) return -1;
    if (!a.profileUrl && b.profileUrl) return 1;
    
    // Tiebreaker 4: Alphabetical by name
    return a.fullName.localeCompare(b.fullName);
  });
  
  return sorted[0];
}

export function getTopFive(scoredConnections: ScoredConnection[]): ScoredConnection[] {
  if (scoredConnections.length === 0) {
    return [];
  }
  
  const sorted = [...scoredConnections].sort((a, b) => {
    const scoreDiff = b.score - a.score;
    if (Math.abs(scoreDiff) > 0.5) return scoreDiff;
    
    const modeFitDiff = b.modeFitScore - a.modeFitScore;
    if (modeFitDiff !== 0) return modeFitDiff;
    
    const influenceDiff = b.influenceScore - a.influenceScore;
    if (influenceDiff !== 0) return influenceDiff;
    
    if (a.profileUrl && !b.profileUrl) return -1;
    if (!a.profileUrl && b.profileUrl) return 1;
    
    return a.fullName.localeCompare(b.fullName);
  });
  
  return sorted.slice(0, 5);
}
