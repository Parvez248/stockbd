export const SUSPICIOUS_KEYWORDS = {
  guaranteed_profit: {
    weight: 70,
    label: 'Guaranteed Profit Claim',
    keywords: ['sure profit', 'guaranteed', '100% profit', 'নিশ্চিত লাভ', 'লস হবে না', 'guaranteed return', 'নিশ্চিত'],
  },
  insider_operator: {
    weight: 80,
    label: 'Insider/Operator Claim',
    keywords: ['operator ঢুকেছে', 'operator dhukse', 'insider news', 'গোপন খবর', 'gopon khobor', 'inside info', 'অপারেটর', 'operator'],
  },
  urgency: {
    weight: 25,
    label: 'Urgency Pressure',
    keywords: ['last chance', 'buy now', 'এখনই কিনুন', 'akhoni kinun', "don't miss", 'hurry up', 'সুযোগ হাতছাড়া'],
  },
  hype: {
    weight: 30,
    label: 'Hype Language',
    keywords: ['কাল উড়বে', 'kal urbe', 'kal double', 'কাল ডাবল হবে', 'rocket', 'moon', 'upper lock নিশ্চিত', 'upper lock', 'double', 'ডাবল'],
  },
  promotional: {
    weight: 20,
    label: 'Promotional Tone',
    keywords: ['ভাই কিনে রাখুন', 'bhai kine rakhen', "don't miss out", 'big news coming', 'বড় খবর আসছে', 'মিস করবেন না'],
  },
};
