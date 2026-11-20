/**
 * GovAI Automated Verification & Citizen Test Cases Suite
 * Tests both the local endpoint (if reachable) and the core scheme ranking & response orientation engine.
 */

const TEST_CASES = [
  {
    id: 'tc-farmer-mh',
    name: 'Test Case #1: Small Farmer in Maharashtra (PM-KISAN & KCC)',
    profile: {
      age: 42,
      gender: 'male',
      state: 'Maharashtra',
      district: 'Nashik',
      income: 'below-1L',
      category: 'obc',
      occupation: 'farmer',
      maritalStatus: 'married',
      hasAadhaar: true,
      hasPan: false,
      hasRationCard: true,
      hasBankAccount: true,
      hasLandRecords: true,
    },
    prompt:
      'I am a 42-year-old small farmer in Nashik, Maharashtra with 2 acres of land and annual income below ₹1 Lakh. Which government schemes am I eligible for and how do I apply for PM-KISAN?',
    mustMentionAny: ['PM-KISAN', 'PM Kisan', 'pmkisan.gov.in', '6,000'],
  },
  {
    id: 'tc-student-obc',
    name: 'Test Case #2: OBC Student Missing Income Certificate (NSP Scholarship)',
    profile: {
      age: 19,
      gender: 'female',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      income: '1L-3L',
      category: 'obc',
      occupation: 'student',
      maritalStatus: 'single',
      hasAadhaar: true,
      hasPan: true,
      hasRationCard: true,
      hasBankAccount: true,
      hasIncomeCertificate: false,
      hasCasteCertificate: true,
    },
    prompt:
      'I am a 19-year-old OBC B.Sc. student in Uttar Pradesh (income ₹1.8L). I want to apply for Post-Matric Scholarship on NSP, but I do not have an Income Certificate yet. How can I get my Income Certificate and apply?',
    mustMentionAny: ['Scholarship', 'Income Certificate', 'scholarships.gov.in', 'Tehsildar', 'e-District'],
  },
  {
    id: 'tc-women-ujjwala',
    name: 'Test Case #3: BPL Homemaker Seeking Free LPG & Housing (Ujjwala + PMAY)',
    profile: {
      age: 34,
      gender: 'female',
      state: 'Bihar',
      district: 'Gaya',
      income: 'below-1L',
      category: 'sc',
      occupation: 'homemaker',
      maritalStatus: 'married',
      hasAadhaar: true,
      hasRationCard: true,
      hasBankAccount: true,
    },
    prompt:
      'I am a 34-year-old married homemaker from a BPL Scheduled Caste family in Bihar. How can I apply for PM Ujjwala Yojana 2.0 and PM Awas Yojana?',
    mustMentionAny: ['Ujjwala', 'pmuy.gov.in', 'Awas', 'LPG'],
  },
  {
    id: 'tc-missing-caste-cert',
    name: 'Test Case #4: Missing OBC Non-Creamy Layer Caste Certificate Guide',
    profile: {
      age: 24,
      gender: 'male',
      state: 'Rajasthan',
      income: '3L-5L',
      category: 'obc',
      occupation: 'unemployed',
      hasAadhaar: true,
      hasRationCard: true,
      hasCasteCertificate: false,
    },
    prompt:
      'I need an OBC Non-Creamy Layer (NCL) caste certificate in Rajasthan and do not have an Income Certificate or Caste Certificate yet. What is the step-by-step process?',
    mustMentionAny: ['Caste Certificate', 'OBC', 'Income', 'Tehsildar', 'CSC', 'e-District', 'serviceonline.gov.in'],
  },
  {
    id: 'tc-vendor-loan',
    name: 'Test Case #5: Self-Employed Artisan / Tailor Business Loan (Vishwakarma vs Mudra)',
    profile: {
      age: 31,
      gender: 'male',
      state: 'Delhi',
      income: '1L-3L',
      category: 'obc',
      occupation: 'self-employed',
      hasAadhaar: true,
      hasPan: true,
      hasBankAccount: true,
    },
    prompt:
      'I am a self-employed tailor in Delhi. Should I apply for PM Vishwakarma Yojana or PM Mudra Yojana to buy new sewing machines without collateral?',
    mustMentionAny: ['Vishwakarma', 'Mudra', '15,000', 'pmvishwakarma.gov.in', 'jansamarth.in'],
  },
  {
    id: 'tc-health-ayushman',
    name: 'Test Case #6: Senior Citizen 70+ Cashless Health Insurance (Ayushman Bharat)',
    profile: {
      age: 72,
      gender: 'female',
      state: 'Kerala',
      income: '1L-3L',
      category: 'general',
      occupation: 'retired',
      hasAadhaar: true,
      hasRationCard: true,
      hasBankAccount: true,
    },
    prompt:
      'I am 72 years old and retired. Can I get the ₹5 Lakh cashless Ayushman Bharat PM-JAY card for knee surgery and how do I generate my card?',
    mustMentionAny: ['Ayushman', '5,00,000', '5 Lakh', 'pmjay.gov.in', 'beneficiary.nha.gov.in', '70'],
  },
];

async function parseSSEStream(response) {
  const text = await response.text();
  let combined = '';
  for (const line of text.split('\n')) {
    if (line.startsWith('data: ')) {
      const payload = line.slice(6).trim();
      if (payload === '[DONE]') continue;
      try {
        const parsed = JSON.parse(payload);
        combined += parsed.choices?.[0]?.delta?.content || '';
      } catch {
        // ignore
      }
    }
  }
  return combined;
}

async function main() {
  const baseUrl = process.env.TEST_BASE_URL || 'http://localhost:3000';
  console.log(`\n=============================================================`);
  console.log(`🏛️  GovAI End-to-End Test Suite (${baseUrl})`);
  console.log(`=============================================================\n`);

  let passed = 0;

  for (const tc of TEST_CASES) {
    process.stdout.write(`▶ Running ${tc.name} ... `);
    const start = Date.now();

    // 1. Test /api/schemes
    const schemesRes = await fetch(`${baseUrl}/api/schemes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userProfile: tc.profile }),
    });

    if (!schemesRes.ok) {
      console.log(`❌ FAILED (/api/schemes HTTP ${schemesRes.status})`);
      continue;
    }

    const schemesJson = await schemesRes.json();
    const topScheme = schemesJson?.schemes?.[0];

    // 2. Test /api/chat
    const chatRes = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: tc.prompt }],
        userProfile: tc.profile,
        model: 'auto',
      }),
    });

    if (!chatRes.ok) {
      console.log(`❌ FAILED (/api/chat HTTP ${chatRes.status})`);
      continue;
    }

    const modelHeader = chatRes.headers.get('X-GovAI-Model') || 'auto';
    const answer = await parseSSEStream(chatRes);
    const elapsed = Date.now() - start;

    const matchedKeyword = tc.mustMentionAny.find((kw) =>
      answer.toLowerCase().includes(kw.toLowerCase())
    );

    if (answer.length > 50 && matchedKeyword) {
      passed++;
      console.log(`✅ PASS (${elapsed}ms | Model: ${modelHeader})`);
      console.log(`   ├─ Top Matched Scheme: ${topScheme?.name} (${topScheme?.matchScore}% match)`);
      console.log(`   ├─ Verified Keyword: "${matchedKeyword}" (${answer.length} chars)`);
      console.log(`   └─ Snippet: ${answer.replace(/\n+/g, ' ').slice(0, 130)}...\n`);
    } else {
      console.log(`❌ FAILED (Length: ${answer.length}, Missing expected keywords)`);
      console.log(`   └─ Output: ${answer.slice(0, 200)}\n`);
    }
  }

  console.log(`=============================================================`);
  console.log(`🎯 Final Result: ${passed}/${TEST_CASES.length} Citizen Test Cases Passed!`);
  console.log(`=============================================================\n`);

  if (passed < TEST_CASES.length) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Test runner error:', err);
  process.exit(1);
});

