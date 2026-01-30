import { ScoredConnection, Mode } from './types';

export interface Explanation {
  whyBullets: string[];
  bestReason: string;
  messageOpener: string;
}

export function generateExplanation(winner: ScoredConnection, mode: Mode): Explanation {
  const whyBullets = generateWhyBullets(winner);
  const bestReason = generateBestReason(winner, mode);
  const messageOpener = generateMessageOpener(winner, mode);
  
  return {
    whyBullets,
    bestReason,
    messageOpener
  };
}

function generateWhyBullets(winner: ScoredConnection): string[] {
  const bullets: string[] = [];
  
  // Bullet 1: Position/seniority signal
  if (winner.position) {
    bullets.push(`Senior role signal: ${winner.position}`);
  } else {
    bullets.push('Strong seniority signals in their profile');
  }
  
  // Bullet 2: Company/domain signal
  if (winner.company) {
    bullets.push(`High-signal domain/company: ${winner.company}`);
  } else if (winner.influenceScore > 20) {
    bullets.push('Strong domain signals based on their professional profile');
  } else {
    bullets.push('Unique professional background with strong signals');
  }
  
  // Bullet 3: Mode fit or other signals
  if (winner.matchedKeywords.length > 0) {
    const keywordDisplay = winner.matchedKeywords.slice(0, 3).join(', ');
    bullets.push(`Strong fit based on keywords: ${keywordDisplay}`);
  } else if (winner.freshnessScore === 15) {
    bullets.push('Recent connection (within last 90 days) - perfect timing to reach out');
  } else if (winner.influenceScore > 35) {
    bullets.push('Exceptional influence score from leadership position and domain');
  } else {
    bullets.push('Standout profile with compelling professional attributes');
  }
  
  return bullets;
}

function generateBestReason(winner: ScoredConnection, mode: Mode): string {
  const industry = extractIndustry(winner);
  
  switch (mode) {
    case 'career':
      return `Ask for a quick 10-min perspective on ${industry} and one career move you should make next.`;
    case 'business':
      return "Explore whether there's a quick collaboration or referral path between your worlds.";
    case 'collab':
      return 'Propose a small creative collab idea aligned to their role—low effort, high signal.';
    case 'investing':
      return 'Ask for one contrarian sector bet and one risk to watch this quarter.';
    case 'fun':
      return "Tell them they're your 'coolest connection' and ask what they're currently obsessed with building.";
  }
}

function generateMessageOpener(winner: ScoredConnection, mode: Mode): string {
  const name = winner.fullName.split(' ')[0]; // Use first name
  const posCompany = winner.position && winner.company 
    ? `${winner.position} at ${winner.company}`
    : winner.position || winner.company || 'your role';
  
  switch (mode) {
    case 'career':
      return `Hi ${name}, I've been thinking about ${extractIndustry(winner)} lately and your path is inspiring. Would you have 10 mins for a quick question about navigating this space?`;
    case 'business':
      return `Hi ${name}, I came across your work at ${winner.company || 'your company'} and saw some interesting overlap with what we're building. Quick 15-min call to explore synergies?`;
    case 'collab':
      return `Hi ${name}, love what you're doing with ${extractFocus(winner)}. I have a small creative idea that might align perfectly—want to hear it?`;
    case 'investing':
      return `Hi ${name}, given your ${posCompany} perspective, I'd love your quick take on one contrarian bet you're watching. 10 mins?`;
    case 'fun':
      return `Hi ${name}, just realized you're my coolest LinkedIn connection (genuine). What are you currently obsessed with building or exploring?`;
  }
}

function extractIndustry(winner: ScoredConnection): string {
  const company = winner.company?.toLowerCase() || '';
  const position = winner.position?.toLowerCase() || '';
  
  if (company.includes('tech') || position.includes('engineer') || position.includes('software')) {
    return 'tech';
  } else if (company.includes('media') || position.includes('journalist') || position.includes('editor')) {
    return 'media';
  } else if (company.includes('capital') || company.includes('fund') || position.includes('investor')) {
    return 'investing';
  } else if (position.includes('design') || position.includes('creative')) {
    return 'creative work';
  } else if (position.includes('market')) {
    return 'markets';
  } else {
    return 'this space';
  }
}

function extractFocus(winner: ScoredConnection): string {
  if (winner.position) {
    // Extract key focus area from position
    const position = winner.position.toLowerCase();
    if (position.includes('product')) return 'product';
    if (position.includes('design')) return 'design';
    if (position.includes('content')) return 'content';
    if (position.includes('creative')) return 'creative work';
    if (position.includes('brand')) return 'branding';
  }
  
  return winner.company || 'your work';
}

export function getModeLabel(mode: Mode): string {
  switch (mode) {
    case 'career': return 'Career / Mentorship';
    case 'business': return 'Business / Leads';
    case 'collab': return 'Collab / Creative';
    case 'investing': return 'Investing / Markets';
    case 'fun': return 'Just for Fun';
  }
}
