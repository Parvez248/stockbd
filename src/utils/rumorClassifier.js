import { SUSPICIOUS_KEYWORDS } from '../data/rumorKeywords';

export function classifyRumor(text) {
  const lowerText = text.toLowerCase();
  const matched = [];
  let totalScore = 0;
  const labels = new Set();

  for (const [category, config] of Object.entries(SUSPICIOUS_KEYWORDS)) {
    for (const keyword of config.keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        matched.push({ keyword, category, label: config.label });
        totalScore += config.weight;
        labels.add(config.label);
        break;
      }
    }
  }

  const riskScore = Math.min(100, totalScore);

  let predictedLabel;
  if (riskScore >= 70)      predictedLabel = 'High-Risk Promotional Message';
  else if (riskScore >= 45) predictedLabel = 'Misleading Claim';
  else if (riskScore >= 20) predictedLabel = 'Rumor / Hype';
  else if (riskScore >= 5)  predictedLabel = 'Neutral Discussion';
  else                       predictedLabel = 'Educational Content';

  const hasBangla  = /[ঀ-৿]/.test(text);
  const hasEnglish = /[a-zA-Z]/.test(text);
  const language   = hasBangla && hasEnglish ? 'Mixed (Bangla + English)'
                   : hasBangla ? 'Bangla'
                   : 'English / Roman Bangla';

  return {
    predictedLabel,
    riskScore,
    language,
    matchedKeywords: matched,
    detectedCategories: Array.from(labels),
    explanation: matched.length === 0
      ? 'No suspicious keywords detected. Text appears to be neutral discussion or educational content.'
      : `Text contains ${matched.length} suspicious indicator(s): ${Array.from(labels).join(', ')}. This pattern is commonly seen in promotional/misleading messages.`,
    advice: riskScore >= 45
      ? '⚠️ This message shows signs of promotional or misleading content. Verify any investment decision through official company sources (DSE/BSEC) before acting.'
      : '✓ This message appears relatively neutral, but always verify financial information from official sources.',
  };
}
