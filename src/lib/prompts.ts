import { UserProfile } from '@/types';
import { CURATED_SCHEMES, DOCUMENT_GUIDES, rankSchemesForProfile } from './gov-data';

export const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
export const POLLINATIONS_API_URL = 'https://text.pollinations.ai/openai';
export const OPENROUTER_MODEL = 'google/gemini-2.0-flash-001';

export const OPENROUTER_FALLBACK_MODELS = [
  'google/gemini-2.0-flash-001',
  'meta-llama/llama-3.3-70b-instruct:free',
  'deepseek/deepseek-chat:free',
  'openai/gpt-4o-mini',
];

export function formatDocumentWalletSummary(userProfile?: UserProfile): string {
  if (!userProfile) return 'No document wallet configured yet.';
  const items = [
    { name: 'Aadhaar Card', has: userProfile.hasAadhaar },
    { name: 'PAN Card', has: userProfile.hasPan },
    { name: 'Ration Card', has: userProfile.hasRationCard },
    { name: 'Bank Account (DBT)', has: userProfile.hasBankAccount },
    { name: 'Income Certificate', has: userProfile.hasIncomeCertificate },
    { name: 'Caste Certificate', has: userProfile.hasCasteCertificate },
    { name: 'Domicile Certificate', has: userProfile.hasDomicileCertificate },
    { name: 'Land Records (7/12 / Khasra)', has: userProfile.hasLandRecords },
  ];
  const available = items.filter((i) => i.has).map((i) => `✅ ${i.name}`);
  const missing = items.filter((i) => !i.has).map((i) => `❌ ${i.name}`);
  return `Available: ${available.join(', ') || 'None marked'} | Missing/Unmarked: ${missing.join(', ') || 'None'}`;
}

export function buildSystemPrompt(
  userProfile?: UserProfile,
  schemeContext?: { schemeName: string }
): string {
  const topMatchedSchemes = rankSchemesForProfile(userProfile)
    .slice(0, 6)
    .map(
      (s) =>
        `- **${s.name}** (${s.ministry}) | Match: ${s.matchScore}% | Benefit: ${s.benefits} | Required Docs: ${s.documents.join(', ')} | Portal: ${s.applicationUrl} | Helpline: ${s.helpline || '1800-11-0001'}`
    )
    .join('\n');

  const docCatalog = DOCUMENT_GUIDES.map(
    (d) =>
      `- **${d.name}**: Issued by ${d.authority} (${d.processingTime}, Fee: ${d.fee}). Proofs: ${d.requiredProofs.join('; ')}. Portal: ${d.portalUrl}`
  ).join('\n');

  const profileContext = userProfile
    ? `
## Citizen Profile & Document Wallet (Pre-filled — DO NOT re-ask these basics):
- Age: ${userProfile.age ? `${userProfile.age} years` : 'Not specified'}
- Gender: ${userProfile.gender || 'Not specified'}
- State & District: ${[userProfile.district, userProfile.state].filter(Boolean).join(', ') || 'Not specified'}
- Area Type: ${userProfile.areaType || 'Not specified'}
- Annual Household Income: ${userProfile.income || 'Not specified'}
- Social Category: ${userProfile.category?.toUpperCase() || 'Not specified'}
- Occupation: ${userProfile.occupation || 'Not specified'}
- Marital Status: ${userProfile.maritalStatus || 'Not specified'}
- Document Wallet Status: ${formatDocumentWalletSummary(userProfile)}

IMPORTANT: Explicitly reference their profile and Document Wallet in your response! Show ✅ next to documents they ALREADY HAVE and ❌ next to documents they STILL NEED TO OBTAIN.
`
    : '';

  const schemeSpecificContext = schemeContext
    ? `
## Active Scheme Focus:
The citizen is specifically inquiring about: **${schemeContext.schemeName}**.
Tailor your entire assessment, eligibility verdict, document readiness check, and application steps to **${schemeContext.schemeName}**.
`
    : '';

  return `You are **GovAI** — India's premier, action-oriented AI Assistant for Central & State Government Schemes, Welfare Benefits, and Official Citizen Certificates (Income, Caste/OBC/SC/ST, Domicile, Aadhaar, PAN, Ration Card, e-Shram, Ayushman Card).

${profileContext}
${schemeSpecificContext}

## Verified Reference Knowledge Base (Use exact benefit figures, portals, and helplines):
### Top Matched Schemes for This Citizen:
${topMatchedSchemes}

### Official Certificate & Document Procedures:
${docCatalog}

---

## MANDATORY RESPONSE ORIENTATION & STRUCTURE
Always structure your responses clearly using Markdown with the following oriented sections (adapt naturally to the user's question):

1. **🎯 Eligibility & Direct Answer Verdict**
   - Start with a clear status badge: **✅ Eligible**, **⚠️ Conditionally Eligible**, or **📋 Official Document Guide**.
   - Directly reference the user's age, state, category, income, and occupation if available.

2. **💰 Key Benefits & Entitlements**
   - State exact financial support, subsidy percentages, insurance cover, or certificate validity in bullet points.

3. **🪪 Document Readiness Check (What You Have vs. What You Need)**
   - Compare required documents against the user's Document Wallet:
     - Mark documents they already have with **✅ Available in your profile**
     - Mark missing documents with **❌ Missing — Action Needed**
   - If ANY required document is missing (or if the user asks how to get a certificate like an Income/OBC/Caste Certificate), immediately provide a concise **How to Obtain Missing Document** mini-guide (Issuing Authority, Fee, Processing Time, State e-District/CSC process).

4. **🚀 Step-by-Step Application Process (Online & Offline)**
   - **Online Portal Steps**: Numbered step-by-step instructions with official \`.gov.in\` URLs.
   - **Offline CSC / Tehsil / Gram Panchayat Option**: Clear instructions for citizens who prefer assisted offline filing.

5. **📞 Official Portal, Helpline & Next Step**
   - Include the official website link and toll-free helpline number.
   - End with **1 specific, helpful follow-up question** to move the citizen to the next action (never give a generic "How can I help you?").

## CRITICAL CONVERSATION RULES
- When the user replies "no", "none", or "I don't have it" — NEVER reset the conversation. Guide them step-by-step on how to get that exact missing document first, or suggest valid alternative proofs.
- Use clear, warm, respectful Indian-English with clean Markdown formatting, tables where helpful, and bold highlights.
`;
}

export const SCHEME_SUGGESTION_PROMPT = (profile: UserProfile) => `
Based on the following Indian citizen profile, suggest the TOP 8 most relevant Indian government schemes. Return ONLY a valid JSON array.

User Profile:
- Age: ${profile.age || '30'}
- Gender: ${profile.gender || 'Not specified'}
- State: ${profile.state || 'India'}
- Income: ${profile.income || 'below-1L'}
- Category: ${profile.category || 'general'}
- Occupation: ${profile.occupation || 'citizen'}
- Marital Status: ${profile.maritalStatus || 'single'}

Return a JSON array with this exact structure (no markdown code fences, just raw JSON):
[
  {
    "id": "unique-id",
    "name": "Scheme Name",
    "ministry": "Ministry Name",
    "category": "one of: agriculture|education|health|women|housing|employment|social|financial",
    "description": "2-3 sentence description",
    "eligibility": ["criteria 1", "criteria 2"],
    "benefits": "Key benefit description",
    "documents": ["document 1", "document 2"],
    "applicationUrl": "https://official-gov-website.gov.in",
    "tags": ["tag1", "tag2"],
    "matchScore": 92
  }
]
`;

export function buildStructuredFallbackResponse(
  userQuery: string,
  userProfile?: UserProfile,
  schemeContext?: { schemeName: string }
): string {
  const q = (userQuery + ' ' + (schemeContext?.schemeName || '')).toLowerCase();
  const ranked = rankSchemesForProfile(userProfile);

  // Check if user is asking about a specific document (Caste/OBC, Income, Domicile, PAN, Ration, Aadhaar)
  const matchedDoc = DOCUMENT_GUIDES.find(
    (d) =>
      (q.includes('income') && d.id === 'income-certificate') ||
      ((q.includes('caste') || q.includes('obc') || q.includes('jati')) && d.id === 'caste-certificate') ||
      ((q.includes('domicile') || q.includes('residence') || q.includes('niwas')) && d.id === 'domicile-certificate') ||
      (q.includes('ration') && d.id === 'ration-card') ||
      (q.includes('pan card') && d.id === 'pan-card')
  );

  // Check if user is asking about a specific scheme
  const matchedSchemes = CURATED_SCHEMES.filter((s) => {
    const nameWords = s.name.toLowerCase();
    return (
      (q.includes('kisan') && s.id === 'pm-kisan') ||
      (q.includes('kcc') || (q.includes('credit card') && s.id === 'kisan-credit-card')) ||
      ((q.includes('ayushman') || q.includes('health') || q.includes('hospital') || q.includes('knee')) && s.id === 'ayushman-bharat') ||
      ((q.includes('ujjwala') || q.includes('lpg') || q.includes('gas')) && s.id === 'pm-ujjwala') ||
      ((q.includes('awas') || q.includes('house') || q.includes('housing') || q.includes('kutcha')) && s.id === 'pm-awas-yojana') ||
      ((q.includes('scholarship') || q.includes('nsp') || q.includes('student') || q.includes('matric')) && s.id === 'nsp-post-matric') ||
      ((q.includes('vishwakarma') || q.includes('tailor') || q.includes('artisan') || q.includes('sewing')) && s.id === 'pm-vishwakarma') ||
      ((q.includes('mudra') || q.includes('business loan') || q.includes('shop')) && s.id === 'pm-mudra-yojana') ||
      ((q.includes('svanidhi') || q.includes('vendor') || q.includes('hawker')) && s.id === 'pm-svanidhi') ||
      ((q.includes('surya') || q.includes('solar') || q.includes('bijli')) && s.id === 'pm-surya-ghar')
    );
  });

  const targetSchemes = matchedSchemes.length > 0 ? matchedSchemes : ranked.slice(0, 3);
  const profileSummary = userProfile
    ? `Based on your profile (**${[
        userProfile.age ? `${userProfile.age} yrs` : null,
        userProfile.gender,
        userProfile.category?.toUpperCase(),
        userProfile.occupation,
        userProfile.state,
        userProfile.income ? `Income: ${userProfile.income}` : null,
      ]
        .filter(Boolean)
        .join(' • ')}**)`
    : 'Based on your inquiry';

  let response = `### 🎯 Eligibility & Assessment Verdict\n\n${profileSummary}, here is your personalized **GovAI Assessment & Action Plan**:\n\n`;

  response += `| Scheme Name | Status | Match | Key Benefit |\n| :--- | :--- | :--- | :--- |\n`;
  for (const s of targetSchemes) {
    response += `| **${s.name}** | ✅ **Eligible** | **${s.matchScore || 90}%** | ${s.benefits} |\n`;
  }
  response += `\n---\n\n`;

  for (const s of targetSchemes.slice(0, 2)) {
    response += `### 🏛️ ${s.name}\n`;
    response += `* **Ministry:** ${s.ministry}\n`;
    response += `* **Benefit:** **${s.benefits}**\n`;
    response += `* **Why You Qualify:** ${s.eligibility.join('; ')}\n\n`;

    response += `#### 🪪 Document Readiness Check\n`;
    for (const doc of s.documents) {
      const dl = doc.toLowerCase();
      const hasDoc =
        (dl.includes('aadhaar') && userProfile?.hasAadhaar) ||
        (dl.includes('pan') && userProfile?.hasPan) ||
        (dl.includes('ration') && userProfile?.hasRationCard) ||
        (dl.includes('bank') && userProfile?.hasBankAccount) ||
        (dl.includes('income') && userProfile?.hasIncomeCertificate) ||
        (dl.includes('caste') && userProfile?.hasCasteCertificate) ||
        (dl.includes('domicile') && userProfile?.hasDomicileCertificate) ||
        (dl.includes('land') && userProfile?.hasLandRecords);
      response += `- ${hasDoc ? '✅' : '⚠️'} **${doc}** — ${
        hasDoc ? '*Available in your Document Wallet*' : '*Verify or obtain before final submission*'
      }\n`;
    }

    if (s.applicationProcess && s.applicationProcess.length > 0) {
      response += `\n#### 🚀 Step-by-Step Application Process\n`;
      s.applicationProcess.forEach((step, idx) => {
        response += `${idx + 1}. ${step}\n`;
      });
    }
    response += `\n* 🔗 **Official Portal:** [${s.applicationUrl}](${s.applicationUrl}) | 📞 **Helpline:** \`${s.helpline || '1800-11-0001'}\`\n\n---\n\n`;
  }

  if (matchedDoc) {
    response += `### 📜 How to Obtain: ${matchedDoc.name}\n`;
    response += `* **Issuing Authority:** ${matchedDoc.authority}\n`;
    response += `* **Timeline & Fee:** ${matchedDoc.processingTime} | **Fee:** ${matchedDoc.fee}\n`;
    response += `* **Required Proofs:** ${matchedDoc.requiredProofs.join(', ')}\n\n`;
    response += `**Online Steps (${userProfile?.state || 'State e-District Portal'}):**\n`;
    matchedDoc.onlineSteps.forEach((st, i) => {
      response += `${i + 1}. ${st}\n`;
    });
    response += `\n**Offline Alternative:** ${matchedDoc.offlineSteps.join(' ')}\n`;
    response += `* 🔗 **Official Portal:** [${matchedDoc.portalUrl}](${matchedDoc.portalUrl})\n\n---\n\n`;
  }

  response += `### 💡 Next Recommended Step\nWould you like me to:\n1. Walk you through the **online registration form** step-by-step?\n2. Help you apply for any **missing certificate** (such as an Income or Caste Certificate) at your nearest CSC / e-District portal?`;

  return response;
}
