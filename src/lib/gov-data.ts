import { AIModelOption, DocumentGuide, GovernmentScheme, TestCaseScenario, UserProfile } from '@/types';

export const AI_MODELS: AIModelOption[] = [
  {
    id: 'auto',
    name: 'GovAI Smart Router (Auto)',
    provider: 'Multi-Engine Hybrid',
    badge: 'Recommended',
    description: 'Automatically routes to the fastest reasoning LLM with multi-provider & offline fallback.',
  },
  {
    id: 'openai-fast',
    name: 'GPT-OSS 20B Reasoning',
    provider: 'Free Reasoning Engine',
    badge: 'Zero-Key',
    description: 'High-speed reasoning model optimized for structured Indian scheme & document guidance.',
  },
  {
    id: 'google/gemini-2.0-flash-001',
    name: 'Gemini 2.0 Flash',
    provider: 'Google via OpenRouter',
    badge: 'Fast',
    description: 'Ultra-low latency model with strong Indian multilingual and policy knowledge.',
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    name: 'Llama 3.3 70B Instruct',
    provider: 'Meta via OpenRouter',
    badge: '70B Open',
    description: 'Large 70B instruction-tuned model for detailed eligibility analysis.',
  },
  {
    id: 'deepseek/deepseek-chat:free',
    name: 'DeepSeek V3 Chat',
    provider: 'DeepSeek via OpenRouter',
    badge: 'Deep Analysis',
    description: 'Strong analytical model for complex multi-scheme comparisons and edge cases.',
  },
  {
    id: 'openai/gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'OpenAI via OpenRouter',
    badge: 'Balanced',
    description: 'Reliable instruction-following for step-by-step form filling and checklists.',
  },
];

export const CURATED_SCHEMES: GovernmentScheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM Kisan Samman Nidhi (PM-KISAN)',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'agriculture',
    description:
      'Direct income support of ₹6,000 per year in three equal installments of ₹2,000 every 4 months transferred directly via DBT into Aadhaar-seeded bank accounts of landholding farmer families.',
    eligibility: [
      'Small and marginal farmer families owning cultivable agricultural land',
      'Indian citizen with valid land records (7/12 extract, Khasra/Khatauni)',
      'Not an institutional landholder, income tax payer, or regular government employee',
    ],
    benefits: '₹6,000 per year (₹2,000 every 4 months via Direct Benefit Transfer)',
    documents: ['Aadhaar Card', 'Land Holding Papers (7/12 or Khasra Khatauni)', 'Bank Account Passbook (Aadhaar-linked)', 'Mobile Number linked with Aadhaar'],
    applicationProcess: [
      'Visit https://pmkisan.gov.in and click on "New Farmer Registration" under Farmers Corner.',
      'Select Rural or Urban Farmer, enter Aadhaar number, mobile number, and select your State.',
      'Verify via OTP sent to your Aadhaar-registered mobile number.',
      'Fill in land record details (Survey/Khata/Khasra number) and upload supporting land documents.',
      'Complete e-KYC online via OTP or biometric authentication at your nearest CSC center.',
    ],
    applicationUrl: 'https://pmkisan.gov.in',
    helpline: '155261 / 011-24300606',
    tags: ['farmer', 'agriculture', 'dbt', 'income-support', 'rural', 'kisan'],
    matchScore: 88,
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    ministry: 'Ministry of Health & Family Welfare',
    category: 'health',
    description:
      'World’s largest health assurance scheme providing cashless secondary and tertiary hospitalization cover of up to ₹5 Lakh per family per year across 27,000+ empanelled public and private hospitals.',
    eligibility: [
      'Families listed in SECC 2011 deprivation/occupational criteria or holding BPL/NFSA Ration Card',
      'All senior citizens aged 70 years and above (irrespective of income under Vay Vandana expansion)',
      'No restriction on family size, age, or pre-existing medical conditions',
    ],
    benefits: '₹5,00,000 cashless health insurance cover per family per year (Zero premium)',
    documents: ['Aadhaar Card', 'Ration Card (BPL / NFSA / State Family ID)', 'Active Mobile Number'],
    applicationProcess: [
      'Go to https://beneficiary.nha.gov.in or download the Ayushman App from Google Play Store.',
      'Log in as Beneficiary using your mobile number and OTP.',
      'Select State, Scheme (PMJAY), District, and search by Family ID (Ration Card) or Aadhaar number.',
      'Click on the family member name and complete Aadhaar e-KYC (OTP/Face Auth) to download your Ayushman Card.',
    ],
    applicationUrl: 'https://pmjay.gov.in',
    helpline: '14555 / 1800-111-565',
    tags: ['health', 'insurance', 'hospital', 'medical', 'bpl', 'senior-citizen', 'cashless'],
    matchScore: 92,
  },
  {
    id: 'pm-ujjwala',
    name: 'Pradhan Mantri Ujjwala Yojana 2.0 (PMUY)',
    ministry: 'Ministry of Petroleum & Natural Gas',
    category: 'women',
    description:
      'Provides deposit-free LPG gas connection along with first free cylinder refill, pressure regulator, and hotplate (stove) to women from BPL and low-income households.',
    eligibility: [
      'Adult woman (18+ years) belonging to SC/ST, Most Backward Classes (MBC), AAY, PMAY, or SECC household',
      'No existing LPG connection in the same household',
      'BPL Ration Card or Self-Declaration for migrant families under Ujjwala 2.0',
    ],
    benefits: 'Free LPG Connection (₹1,600 support) + Free First Cylinder Refill & Stove + ₹300/cylinder subsidy',
    documents: ['Aadhaar Card', 'BPL Ration Card or State Family Certificate', 'Bank Account Passbook', 'Passport Size Photo'],
    applicationProcess: [
      'Visit https://www.pmuy.gov.in and click "Apply for New Ujjwala 2.0 Connection".',
      'Choose your preferred LPG distributor (Indane, Bharatgas, or HP Gas).',
      'Complete Aadhaar e-KYC and fill household member details.',
      'Upload Ration Card (or Annexure-I self-declaration for migrants) and Bank Account details.',
      'Submit online or visit your nearest LPG distributor agency for physical verification.',
    ],
    applicationUrl: 'https://www.pmuy.gov.in',
    helpline: '1906 / 1800-266-6696',
    tags: ['women', 'lpg', 'gas-cylinder', 'bpl', 'homemaker', 'subsidy'],
    matchScore: 86,
  },
  {
    id: 'pm-awas-yojana',
    name: 'Pradhan Mantri Awas Yojana (PMAY - Urban & Gramin)',
    ministry: 'Ministry of Housing & Urban Affairs / Rural Development',
    category: 'housing',
    description:
      'Financial assistance and interest subsidy to help Economically Weaker Section (EWS), Low Income Group (LIG), and rural kutcha-house families build or purchase an all-weather pucca house.',
    eligibility: [
      'Family must not own a pucca house anywhere in India',
      'Annual household income up to ₹3 Lakh (EWS) or ₹3L–₹6L (LIG)',
      'Female head/co-ownership mandatory for EWS/LIG category unless no adult female in family',
    ],
    benefits: '₹1.20 Lakh – ₹2.50 Lakh direct assistance OR up to 6.5% interest subsidy on home loans',
    documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Passbook', 'Ration Card', 'Affidavit of not owning a pucca house'],
    applicationProcess: [
      'Visit https://pmaymis.gov.in (Urban) or https://pmayg.nic.in (Gramin).',
      'Select "Citizen Assessment" -> "Apply Online" and verify your 12-digit Aadhaar number.',
      'Fill in personal, family income, current residential address, and bank account details.',
      'Save the application number and print the receipt for verification at your Municipality or Gram Panchayat.',
    ],
    applicationUrl: 'https://pmaymis.gov.in',
    helpline: '1800-11-3377 / 1800-11-6446',
    tags: ['housing', 'home-loan', 'subsidy', 'ews', 'lig', 'rural', 'urban'],
    matchScore: 89,
  },
  {
    id: 'nsp-post-matric',
    name: 'National Scholarship Portal — Post-Matric Scholarship (SC/ST/OBC/EWS)',
    ministry: 'Ministry of Social Justice & Empowerment / Minority Affairs',
    category: 'education',
    description:
      'Covers full non-refundable tuition fees, academic allowance, and monthly maintenance stipend for students studying in Class 11, 12, Diploma, UG, PG, or Ph.D. courses at recognized institutions.',
    eligibility: [
      'Indian student studying in Class 11 to Post-Graduation at a recognized school/college/university',
      'Belonging to SC, ST, OBC, EWS, or Minority community',
      'Annual family income below ₹2.5 Lakh (SC/ST/OBC)',
    ],
    benefits: '100% Tuition Fee Reimbursement + ₹5,000 to ₹13,500/year Academic Maintenance Allowance',
    documents: ['Aadhaar Card', 'Caste Certificate (SC/ST/OBC)', 'Income Certificate', 'Domicile Certificate', 'Previous Year Marksheet', 'Bonafide Student Certificate', 'Bank Account (Aadhaar seeded)'],
    applicationProcess: [
      'Visit https://scholarships.gov.in and complete One-Time Registration (OTR) using Aadhaar.',
      'Log in with your OTR ID and fill the Common Scholarship Application Form.',
      'Enter academic institute AISHE/UDISE code, roll number, and upload Income & Caste Certificates.',
      'Submit online and submit one printed copy with documents to your college Scholarship Nodal Officer.',
    ],
    applicationUrl: 'https://scholarships.gov.in',
    helpline: '0120-6619540',
    tags: ['student', 'education', 'scholarship', 'obc', 'sc', 'st', 'college', 'tuition'],
    matchScore: 90,
  },
  {
    id: 'pm-vishwakarma',
    name: 'PM Vishwakarma Kaushal Samman Yojana',
    ministry: 'Ministry of Micro, Small & Medium Enterprises (MSME)',
    category: 'employment',
    description:
      'Holistic support for traditional artisans and craftspeople (carpenters, tailors, blacksmiths, potters, masons, barbers, cobblers, etc.) with PM Vishwakarma Certificate, toolkit grant, skill stipend, and collateral-free loan.',
    eligibility: [
      'Self-employed artisan or craftsperson aged 18+ working in 18 traditional trades',
      'Not availed Mudra/SVANidhi/PMEGP loan in the past 5 years (unless fully repaid)',
      'No family member in government service',
    ],
    benefits: '₹15,000 Free Toolkit e-Voucher + ₹500/day Training Stipend + Collateral-free Loan up to ₹3 Lakh at 5% interest',
    documents: ['Aadhaar Card', 'Mobile Number linked to Aadhaar', 'Bank Account Passbook', 'Ration Card'],
    applicationProcess: [
      'Visit your nearest Common Service Centre (CSC) or https://pmvishwakarma.gov.in.',
      'Complete Aadhaar biometric authentication and Artisan Registration.',
      'Undergo 3-tier verification (Gram Panchayat/ULB -> District Committee -> Screening Committee).',
      'Receive Digital PM Vishwakarma ID, attend 5-day basic skill training, and claim ₹15,000 toolkit grant.',
    ],
    applicationUrl: 'https://pmvishwakarma.gov.in',
    helpline: '1800-267-7777 / 17923',
    tags: ['self-employed', 'artisan', 'loan', 'skill', 'msme', 'toolkit', 'employment'],
    matchScore: 84,
  },
  {
    id: 'pm-mudra-yojana',
    name: 'Pradhan Mantri MUDRA Yojana (PMMY — Shishu, Kishore, Tarun)',
    ministry: 'Ministry of Finance',
    category: 'financial',
    description:
      'Provides collateral-free institutional business loans up to ₹10 Lakh (and up to ₹20 Lakh under Tarun Plus) for non-corporate, non-farm small/micro enterprises, shopkeepers, and self-employed youth.',
    eligibility: [
      'Indian citizen aged 18–65 years starting or expanding a micro/small business, service, or shop',
      'No CIBIL default history with any bank or NBFC',
      'Shishu (up to ₹50K), Kishore (₹50K–₹5L), Tarun (₹5L–₹10L)',
    ],
    benefits: 'Collateral-free business loan from ₹50,000 up to ₹20,00,000 with zero processing fee for Shishu loans',
    documents: ['Aadhaar Card', 'PAN Card', 'Bank Account Statement (Last 6 months)', 'Business Address Proof / Udyam Registration', 'Quotation of Machinery/Items to purchase'],
    applicationProcess: [
      'Visit https://www.jansamarth.in or https://www.udyamimitra.in.',
      'Register and select "Business Activity Loan (PMMY)" to check eligibility across 200+ banks.',
      'Fill the online application form and upload Aadhaar, PAN, and simple business plan.',
      'Select your preferred bank branch for digital sanction and loan disbursement.',
    ],
    applicationUrl: 'https://www.jansamarth.in',
    helpline: '1800-180-1111',
    tags: ['business', 'self-employed', 'loan', 'mudra', 'startup', 'finance'],
    matchScore: 85,
  },
  {
    id: 'pm-svanidhi',
    name: 'PM Street Vendor’s AtmaNirbhar Nidhi (PM SVANidhi)',
    ministry: 'Ministry of Housing & Urban Affairs',
    category: 'financial',
    description:
      'Special micro-credit facility providing affordable working capital loans (₹10,000 -> ₹20,000 -> ₹50,000) to street vendors, hawkers, and thelewala with 7% interest subsidy and ₹1,200/year UPI cashback.',
    eligibility: [
      'Street vendors / hawkers engaged in vending in urban or peri-urban areas',
      'Holding Certificate of Vending / ID Card or Letter of Recommendation (LoR) from ULB/TVC',
    ],
    benefits: 'Working capital loan of ₹10K / ₹20K / ₹50K + 7% interest subsidy + ₹1,200 digital cashback',
    documents: ['Aadhaar Card', 'Bank Account Passbook', 'Voter ID Card', 'Vending Certificate or ULB Letter of Recommendation'],
    applicationProcess: [
      'Visit https://pmsvanidhi.mohua.gov.in or apply at any CSC / Municipal office.',
      'Click "Apply Loan 10K" (or apply for LoR if you do not have a Vending ID).',
      'Verify mobile number via OTP and complete Aadhaar e-KYC.',
      'Choose a preferred lender (PSU Bank/MFI) and submit for instant working capital disbursement.',
    ],
    applicationUrl: 'https://pmsvanidhi.mohua.gov.in',
    helpline: '1800-11-1979',
    tags: ['daily-wage', 'self-employed', 'street-vendor', 'loan', 'micro-credit'],
    matchScore: 82,
  },
  {
    id: 'eshram-portal',
    name: 'e-Shram National Database & PMSBY Accidental Cover',
    ministry: 'Ministry of Labour & Employment',
    category: 'social',
    description:
      'National registration card (UAN) for unorganized sector workers providing ₹2 Lakh accidental insurance cover and seamless portability of social security benefits across India.',
    eligibility: [
      'Unorganized worker aged 16–59 years (daily wage workers, agricultural labourers, gig workers, domestic workers, drivers, construction workers)',
      'Not a member of EPFO/ESIC and not an income tax payer',
    ],
    benefits: 'Universal Account Number (e-Shram Card) + ₹2 Lakh Accidental Death/Disability Insurance + Priority access to welfare schemes',
    documents: ['Aadhaar Card', 'Mobile Number linked with Aadhaar', 'Bank Account Passbook'],
    applicationProcess: [
      'Visit https://eshram.gov.in and click on "Register on eShram".',
      'Enter your Aadhaar-linked mobile number and verify OTP.',
      'Enter your 12-digit Aadhaar number and fill occupation, income, and bank details.',
      'Download your 12-digit UAN e-Shram Card immediately as PDF.',
    ],
    applicationUrl: 'https://eshram.gov.in',
    helpline: '14434',
    tags: ['daily-wage', 'labour', 'unorganized', 'insurance', 'worker', 'farmer'],
    matchScore: 87,
  },
  {
    id: 'sukanya-samriddhi',
    name: 'Sukanya Samriddhi Yojana (SSY)',
    ministry: 'Ministry of Finance / Women & Child Development',
    category: 'women',
    description:
      'Government-backed high-interest small savings scheme (8.2% p.a. tax-free) designed for parents to build a secure corpus for a girl child’s higher education and marriage.',
    eligibility: [
      'Parents or legal guardians of a girl child aged below 10 years',
      'Maximum 2 accounts per family (one for each girl child)',
    ],
    benefits: '8.2% p.a. compound interest + 100% Tax-Free maturity & Section 80C deduction up to ₹1.5 Lakh',
    documents: ['Birth Certificate of Girl Child', 'Aadhaar Card of Parent/Guardian', 'PAN Card of Parent/Guardian', 'Passport Size Photos'],
    applicationProcess: [
      'Visit any India Post Office or authorized Public/Private sector bank branch.',
      'Fill Form-1 (Sukanya Samriddhi Account Opening Form).',
      'Attach the girl child’s Birth Certificate along with Parent’s Aadhaar & PAN.',
      'Deposit initial contribution (minimum ₹250, up to ₹1.5 Lakh per financial year).',
    ],
    applicationUrl: 'https://www.indiapost.gov.in',
    helpline: '1800-266-6868',
    tags: ['women', 'girl-child', 'education', 'savings', 'tax-free', 'finance'],
    matchScore: 80,
  },
  {
    id: 'pm-surya-ghar',
    name: 'PM Surya Ghar: Muft Bijli Yojana',
    ministry: 'Ministry of New & Renewable Energy',
    category: 'housing',
    description:
      'Provides up to 300 units of free electricity every month to 1 Crore households with a direct central government subsidy of up to ₹78,000 for installing rooftop solar panels.',
    eligibility: [
      'Indian citizen owning a house with a suitable roof for solar panel installation',
      'Valid residential electricity connection in the applicant’s name',
      'Must not have availed any previous rooftop solar subsidy',
    ],
    benefits: '₹30,000 (1 kW), ₹60,000 (2 kW), up to ₹78,000 (3 kW+) direct subsidy + 300 units free electricity/month',
    documents: ['Aadhaar Card', 'Latest Electricity Bill', 'Bank Account Passbook / Cancelled Cheque', 'Roof Ownership Proof'],
    applicationProcess: [
      'Register at https://pmsuryaghar.gov.in by selecting your State and Electricity Distribution Company (DISCOM).',
      'Enter your Electricity Consumer Number, Mobile Number, and apply for Rooftop Solar.',
      'Once feasibility approval arrives from DISCOM, get the plant installed by a registered vendor.',
      'Submit net-metering & commissioning certificate online to receive up to ₹78,000 subsidy in your bank account within 30 days.',
    ],
    applicationUrl: 'https://pmsuryaghar.gov.in',
    helpline: '15555',
    tags: ['solar', 'electricity', 'housing', 'subsidy', 'energy'],
    matchScore: 81,
  },
  {
    id: 'atal-pension-yojana',
    name: 'Atal Pension Yojana (APY)',
    ministry: 'Ministry of Finance (PFRDA)',
    category: 'social',
    description:
      'Guaranteed monthly pension scheme for unorganized sector workers, homemakers, and youth providing a fixed pension of ₹1,000 to ₹5,000 per month after age 60.',
    eligibility: [
      'Indian citizen aged between 18 and 40 years',
      'Hold a savings bank account or post office savings account',
      'Not an income-tax payer',
    ],
    benefits: 'Guaranteed lifelong pension of ₹1,000 to ₹5,000/month after age 60 (Spouse receives same pension thereafter)',
    documents: ['Aadhaar Card', 'Active Savings Bank Account', 'Mobile Number'],
    applicationProcess: [
      'Log in to your bank’s net banking/mobile app or visit https://enps.nsdl.com.',
      'Select Atal Pension Yojana (APY) and choose your desired monthly pension (₹1,000 to ₹5,000).',
      'Provide nominee details and authorize auto-debit of monthly contribution (starts as low as ₹42/month at age 18).',
    ],
    applicationUrl: 'https://www.npscra.nsdl.co.in',
    helpline: '1800-110-069',
    tags: ['pension', 'social-security', 'retirement', 'unorganized', 'savings'],
    matchScore: 83,
  },
  {
    id: 'kisan-credit-card',
    name: 'Kisan Credit Card (KCC) Scheme',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'agriculture',
    description:
      'Short-term revolving credit for farmers, dairy, and fishery workers at a subsidized 4% effective interest rate (with 3% prompt repayment incentive) for seeds, fertilizers, and farm maintenance.',
    eligibility: [
      'Owner cultivators, tenant farmers, oral lessees, sharecroppers, and SHGs',
      'Dairy farmers, poultry farmers, and inland/marine fisherfolk',
    ],
    benefits: 'Collateral-free farm credit up to ₹1.60 Lakh (up to ₹3 Lakh at 4% p.a. effective interest)',
    documents: ['Aadhaar Card', 'PAN Card', 'Land Record Documents (7/12 / Khasra)', 'Bank Account Passbook', 'Passport Size Photo'],
    applicationProcess: [
      'Download the 1-page KCC form from https://pmkisan.gov.in or apply via https://www.jansamarth.in.',
      'Submit the form along with Aadhaar and land records at the bank branch where you receive PM-KISAN.',
      'Bank processes and issues the RuPay Kisan Credit Card within 14 working days.',
    ],
    applicationUrl: 'https://pmkisan.gov.in',
    helpline: '1800-180-1551',
    tags: ['farmer', 'agriculture', 'loan', 'kcc', 'credit', 'subsidy'],
    matchScore: 85,
  },
  {
    id: 'stand-up-india',
    name: 'Stand-Up India Scheme (SC/ST & Women Entrepreneurs)',
    ministry: 'Ministry of Finance',
    category: 'employment',
    description:
      'Facilitates bank loans between ₹10 Lakh and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one Woman borrower per bank branch for setting up a greenfield enterprise.',
    eligibility: [
      'SC/ST and/or Woman entrepreneur aged 18 years or above',
      'Setting up a new (greenfield) enterprise in manufacturing, services, agri-allied, or trading sector',
      'At least 51% shareholding must be held by SC/ST or Woman entrepreneur for non-individual enterprises',
    ],
    benefits: 'Composite business loan from ₹10 Lakh to ₹1 Crore with up to 7 years repayment & CGTMSE credit guarantee',
    documents: ['Aadhaar Card', 'PAN Card', 'Caste Certificate (for SC/ST applicants)', 'Business Project Report', 'Bank Account Statement'],
    applicationProcess: [
      'Visit https://www.standupmitra.in or https://www.jansamarth.in.',
      'Register as a Trainee or Ready Borrower and complete the online application.',
      'Get connected with Lead District Manager (LDM) / SIDBI handholding support for project report preparation.',
      'Submit to your preferred scheduled commercial bank branch for sanction.',
    ],
    applicationUrl: 'https://www.standupmitra.in',
    helpline: '1800-180-1111',
    tags: ['women', 'sc', 'st', 'business', 'entrepreneur', 'loan', 'startup'],
    matchScore: 84,
  },
];

export const DOCUMENT_GUIDES: DocumentGuide[] = [
  {
    id: 'income-certificate',
    name: 'Income Certificate (Aay Praman Patra)',
    category: 'income_caste',
    icon: '📄',
    authority: 'Tehsildar / Sub-Divisional Magistrate (SDM) / Revenue Department',
    processingTime: '7 to 15 Working Days',
    fee: '₹15 – ₹50 (State e-District / CSC fee)',
    description:
      'Official state revenue certificate proving annual family income from all sources. Mandatory for Post-Matric Scholarships, EWS/OBC benefits, Ration Card, and fee waivers.',
    requiredProofs: [
      'Aadhaar Card of Applicant & Head of Family',
      'Ration Card / Electricity Bill (Address Proof)',
      'Salary Slip / Form-16 (if salaried) OR Self-Declaration / Talathi / Patwari Income Report (if farmer/unorganized)',
      'Passport-size Photograph',
    ],
    onlineSteps: [
      'Visit your State e-District Portal (e.g., Aaple Sarkar for Maharashtra, e-District UP/Delhi/MP, Seva Sindhu for Karnataka).',
      'Register as a Citizen using your mobile number and Aadhaar OTP.',
      'Select "Revenue Department" -> "Income Certificate (Aay Praman Patra)".',
      'Enter family member details, occupation, and annual income, then upload Aadhaar, Ration Card, and Self-Declaration.',
      'Pay the nominal ₹15–₹30 fee via UPI and download your digitally signed Income Certificate once approved.',
    ],
    offlineSteps: [
      'Visit your nearest Common Service Centre (CSC), Maha e-Seva Kendra, Jan Seva Kendra, or Tehsil Office.',
      'Carry original Aadhaar, Ration Card, and get the Talathi / Patwari / Gram Sevak income verification report.',
      'Collect the acknowledgment slip with Application ID to track status via SMS.',
    ],
    portalUrl: 'https://services.india.gov.in',
  },
  {
    id: 'caste-certificate',
    name: 'OBC / SC / ST Caste Certificate (Jati Praman Patra)',
    category: 'income_caste',
    icon: '📜',
    authority: 'Tehsildar / SDM / Deputy Collector',
    processingTime: '15 to 21 Working Days',
    fee: '₹20 – ₹50',
    description:
      'Certifies that an individual belongs to a Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC - including Non-Creamy Layer) for scholarships, reservations, and welfare schemes.',
    requiredProofs: [
      'Aadhaar Card & Address Proof (Ration Card / Electricity Bill)',
      'Father’s or Blood Relative’s Caste Certificate OR School Leaving Certificate mentioning Caste',
      'Income Certificate (Required for OBC Non-Creamy Layer / NCL certificate)',
      'Self-Declaration Affidavit (Form-A/B)',
    ],
    onlineSteps: [
      'Log in to your State e-District / ServicePlus portal (https://serviceonline.gov.in).',
      'Choose "Issue of Caste Certificate (SC / ST / OBC)" and for Central Govt schemes/jobs also select "OBC Non-Creamy Layer (Central Format)".',
      'Fill in blood-relative caste details and upload School Leaving Certificate / Father’s Caste Proof.',
      'Submit and download the digitally signed certificate with QR verification code.',
    ],
    offlineSteps: [
      'Apply at your Tehsil / SDM Office or nearest CSC / Setu Suvidha Kendra.',
      'Attach notarized genealogy (Vanshavali) affidavit if family caste certificate is not available.',
    ],
    portalUrl: 'https://serviceonline.gov.in',
  },
  {
    id: 'domicile-certificate',
    name: 'Domicile / Residence Certificate (Niwas Praman Patra)',
    category: 'income_caste',
    icon: '🏡',
    authority: 'Tehsildar / Sub-Divisional Magistrate (SDM)',
    processingTime: '7 to 15 Working Days',
    fee: '₹20 – ₹50',
    description:
      'Proves permanent residence in a particular Indian State/UT. Essential for State quota college admissions, state government jobs, and state-specific welfare schemes.',
    requiredProofs: [
      'Aadhaar Card & Voter ID / Ration Card',
      'Proof of continuous residence (10th/12th School Leaving Certificate, Electricity Bills, or Birth Certificate in the state)',
      'Self-Declaration Form',
    ],
    onlineSteps: [
      'Visit your State e-District portal or https://serviceonline.gov.in.',
      'Select "Domicile / Residence Certificate" under Revenue Services.',
      'Enter number of years residing in the state/district and upload school leaving or utility proofs.',
      'Pay the portal fee and download the digitally signed certificate upon Tehsildar approval.',
    ],
    offlineSteps: [
      'Visit your nearest CSC / Tehsil office with original school certificates and ration card.',
    ],
    portalUrl: 'https://serviceonline.gov.in',
  },
  {
    id: 'aadhaar-card',
    name: 'Aadhaar Card & Mobile/Bank Seeding (NPCI DBT Link)',
    category: 'identity',
    icon: '🪪',
    authority: 'Unique Identification Authority of India (UIDAI)',
    processingTime: '3 to 10 Working Days',
    fee: 'Free (Enrolment) / ₹50 (Biometric/Mobile Update)',
    description:
      '12-digit unique identity number and NPCI DBT bank mapper link required for almost all government Direct Benefit Transfers (PM-KISAN, Scholarships, LPG Subsidy).',
    requiredProofs: [
      'Proof of Identity (PAN Card / Voter ID / Passport / School ID)',
      'Proof of Address (Ration Card / Electricity Bill / Domicile / Sarpanch Certificate)',
      'Birth Certificate (for children)',
    ],
    onlineSteps: [
      'Visit https://myaadhaar.uidai.gov.in to check Aadhaar status, download e-Aadhaar, or check "Bank Seeding Status" (NPCI DBT Mapper).',
      'Book an appointment at an Aadhaar Seva Kendra online for new enrolment or mobile number linking.',
      'To enable DBT in your bank account, submit the Aadhaar NPCI Seeding Form at your bank branch.',
    ],
    offlineSteps: [
      'Visit any Aadhaar Seva Kendra, Post Office, or designated Bank Branch for biometric & mobile number update (₹50 fee).',
    ],
    portalUrl: 'https://myaadhaar.uidai.gov.in',
  },
  {
    id: 'ration-card',
    name: 'Ration Card (NFSA / BPL / Antyodaya / One Nation One Ration)',
    category: 'welfare',
    icon: '🌾',
    authority: 'Department of Food, Civil Supplies & Consumer Affairs',
    processingTime: '15 to 30 Working Days',
    fee: '₹5 – ₹45',
    description:
      'Provides free/subsidized food grains under PM Garib Kalyan Anna Yojana and serves as the primary family ID for Ayushman Bharat, Ujjwala LPG, and housing schemes.',
    requiredProofs: [
      'Aadhaar Cards of all family members',
      'Income Certificate of Head of Family',
      'Electricity Bill / Gas Connection / Rent Agreement (Address Proof)',
      'Family Group Photograph / Head of Family Passport Photo',
    ],
    onlineSteps: [
      'Visit https://nfsa.gov.in or your State Food Portal and click "Apply for New Ration Card online".',
      'Add all family members with their Aadhaar numbers and complete Aadhaar e-KYC.',
      'Upload Income Certificate and Address Proof to be categorized under PHH (Priority Household), AAY, or NPHH.',
    ],
    offlineSteps: [
      'Apply via Gram Panchayat, Tehsil Supply Office (DSO), or CSC Center.',
    ],
    portalUrl: 'https://nfsa.gov.in',
  },
  {
    id: 'pan-card',
    name: 'Instant e-PAN / PAN Card',
    category: 'property_finance',
    icon: '💳',
    authority: 'Income Tax Department (NSDL / Protean / UTIITSL)',
    processingTime: '10 Minutes (Instant e-PAN) / 10 Days (Physical Card)',
    fee: 'Free (Instant e-PAN) / ₹107 (Physical Card)',
    description:
      '10-character Permanent Account Number required for bank accounts, Mudra/Stand-Up loans, Sukanya Samriddhi, scholarships above ₹50,000, and tax compliance.',
    requiredProofs: [
      'Aadhaar Card with active linked Mobile Number (for Instant Free e-PAN)',
      'Passport-size Photo & Signature (if applying via NSDL Form 49A)',
    ],
    onlineSteps: [
      'Visit https://www.incometax.gov.in/iec/foportal/ and click "Instant e-PAN" under Quick Links.',
      'Click "Get New e-PAN", enter your 12-digit Aadhaar number, and verify via Aadhaar OTP.',
      'Download your valid digital e-PAN PDF free of cost within 10 minutes!',
    ],
    offlineSteps: [
      'Apply at any PAN Facilitation Center (TIN-FC / UTIITSL) or CSC with Form 49A and ₹107 fee for a physical PVC card.',
    ],
    portalUrl: 'https://www.incometax.gov.in',
  },
];

export const TEST_CASE_SCENARIOS: TestCaseScenario[] = [
  {
    id: 'tc-farmer-mh',
    title: 'Small Farmer Seeking Income & Crop Credit Support',
    category: 'Agriculture',
    badge: 'Test Case #1',
    personaName: 'Ramesh Patil (Farmer, Maharashtra)',
    profile: {
      age: 42,
      gender: 'male',
      state: 'Maharashtra',
      district: 'Nashik',
      income: 'below-1L',
      category: 'obc',
      occupation: 'farmer',
      maritalStatus: 'married',
      areaType: 'rural',
      hasAadhaar: true,
      hasPan: false,
      hasRationCard: true,
      hasBankAccount: true,
      hasLandRecords: true,
      hasIncomeCertificate: false,
      hasCasteCertificate: true,
      isCompleted: true,
    },
    prompt:
      'I am a 42-year-old small farmer in Nashik, Maharashtra with 2 acres of land and annual income below ₹1 Lakh. Which government schemes am I eligible for, what documents do I already have vs need, and how do I apply for PM-KISAN and Kisan Credit Card?',
    expectedHighlights: [
      'Identifies PM-KISAN (₹6,000/yr) & Kisan Credit Card (4% interest) & e-Shram / Ayushman Bharat',
      'Uses pre-filled profile (Aadhaar ✅, Ration Card ✅, Bank A/C ✅, Land Records ✅, PAN ❌)',
      'Provides step-by-step pmkisan.gov.in application and Instant e-PAN guide if needed',
    ],
  },
  {
    id: 'tc-student-obc',
    title: 'OBC College Student Missing Income Certificate for Scholarship',
    category: 'Education & Documents',
    badge: 'Test Case #2',
    personaName: 'Priya Sharma (Student, Uttar Pradesh)',
    profile: {
      age: 19,
      gender: 'female',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      income: '1L-3L',
      category: 'obc',
      occupation: 'student',
      maritalStatus: 'single',
      areaType: 'urban',
      hasAadhaar: true,
      hasPan: true,
      hasRationCard: true,
      hasBankAccount: true,
      hasIncomeCertificate: false,
      hasCasteCertificate: true,
      hasDomicileCertificate: true,
      isCompleted: true,
    },
    prompt:
      'I am a 19-year-old OBC B.Sc. student in Uttar Pradesh (family income ₹1.8 Lakh/year). I want to apply for the Post-Matric Scholarship on NSP, but I do not have an Income Certificate yet. Am I eligible, and how can I quickly get my Income Certificate and apply?',
    expectedHighlights: [
      'Confirms eligibility for NSP Post-Matric Scholarship for OBC students (income < ₹2.5L)',
      'Flags missing Income Certificate while noting Aadhaar, OBC Caste Cert, and Bank Account are ready',
      'Explains step-by-step how to obtain UP e-District Income Certificate (edistrict.up.gov.in / Jan Seva Kendra) and then apply on scholarships.gov.in',
    ],
  },
  {
    id: 'tc-women-ujjwala',
    title: 'Homemaker Seeking Free LPG Connection & Pucca Housing',
    category: 'Women & Housing',
    badge: 'Test Case #3',
    personaName: 'Sunita Devi (Homemaker, Bihar)',
    profile: {
      age: 34,
      gender: 'female',
      state: 'Bihar',
      district: 'Gaya',
      income: 'below-1L',
      category: 'sc',
      occupation: 'homemaker',
      maritalStatus: 'married',
      areaType: 'rural',
      hasAadhaar: true,
      hasPan: false,
      hasRationCard: true,
      hasBankAccount: true,
      hasIncomeCertificate: true,
      hasCasteCertificate: true,
      isCompleted: true,
    },
    prompt:
      'I am a 34-year-old married homemaker from a BPL Scheduled Caste family in Gaya, Bihar. We live in a kutcha house and do not have an LPG gas cylinder. How can I apply for PM Ujjwala Yojana 2.0 and PM Awas Yojana Gramin?',
    expectedHighlights: [
      'Confirms ✅ Eligible for both PM Ujjwala Yojana 2.0 and PMAY-Gramin',
      'Verifies all required documents (Aadhaar, BPL Ration Card, Bank Account, SC Certificate) are already available in her profile',
      'Provides online & offline application steps for pmuy.gov.in and pmayg.nic.in',
    ],
  },
  {
    id: 'tc-missing-caste-cert',
    title: 'How to Apply for an OBC Non-Creamy Layer (NCL) Certificate',
    category: 'Document Assistance',
    badge: 'Test Case #4',
    personaName: 'Arjun Yadav (Job Seeker, Rajasthan)',
    profile: {
      age: 24,
      gender: 'male',
      state: 'Rajasthan',
      district: 'Jaipur',
      income: '3L-5L',
      category: 'obc',
      occupation: 'unemployed',
      maritalStatus: 'single',
      hasAadhaar: true,
      hasPan: true,
      hasRationCard: true,
      hasBankAccount: true,
      hasIncomeCertificate: false,
      hasCasteCertificate: false,
      isCompleted: true,
    },
    prompt:
      'I need an OBC Non-Creamy Layer (NCL) certificate for government job & scheme applications in Rajasthan, and I do not have an Income Certificate or Caste Certificate yet. What documents do I need and what is the step-by-step online and offline process?',
    expectedHighlights: [
      'Explains why Income Certificate (< ₹8 Lakh NCL limit) is required first for OBC-NCL',
      'Lists exact required proofs (Aadhaar, Ration Card, Father’s caste proof/school certificate, income report)',
      'Provides Rajasthan e-Mitra / SSO portal online steps and Tehsil offline workflow',
    ],
  },
  {
    id: 'tc-vendor-loan',
    title: 'Street Vendor & Artisan Seeking Collateral-Free Business Loan',
    category: 'Employment & Finance',
    badge: 'Test Case #5',
    personaName: 'Mohammad Irfan (Self-Employed Tailor, Delhi)',
    profile: {
      age: 31,
      gender: 'male',
      state: 'Delhi',
      district: 'New Delhi',
      income: '1L-3L',
      category: 'obc',
      occupation: 'self-employed',
      maritalStatus: 'married',
      areaType: 'urban',
      hasAadhaar: true,
      hasPan: true,
      hasRationCard: false,
      hasBankAccount: true,
      isCompleted: true,
    },
    prompt:
      'I am a self-employed tailor in Delhi earning around ₹2 Lakh a year. I want to buy two new sewing machines and expand my shop without giving any collateral. Should I apply for PM Vishwakarma Yojana or PM Mudra Yojana, and how?',
    expectedHighlights: [
      'Compares PM Vishwakarma (Tailor is one of the 18 eligible trades: ₹15K free toolkit + ₹1L–₹3L loan at 5% interest) vs PM Mudra Shishu/Kishore loan',
      'Recommends PM Vishwakarma first due to 5% subsidized interest and ₹15,000 toolkit grant',
      'Details application steps on pmvishwakarma.gov.in and jansamarth.in',
    ],
  },
  {
    id: 'tc-health-ayushman',
    title: 'Family & Senior Citizen ₹5 Lakh Cashless Hospitalization',
    category: 'Health & Social',
    badge: 'Test Case #6',
    personaName: 'Lakshmi Nair (Retired Senior Citizen, Kerala)',
    profile: {
      age: 72,
      gender: 'female',
      state: 'Kerala',
      district: 'Ernakulam',
      income: '1L-3L',
      category: 'general',
      occupation: 'retired',
      maritalStatus: 'widowed',
      hasAadhaar: true,
      hasPan: true,
      hasRationCard: true,
      hasBankAccount: true,
      isCompleted: true,
    },
    prompt:
      'I am 72 years old and retired. My knee replacement surgery is recommended by doctors. Can I get the ₹5 Lakh cashless Ayushman Bharat PM-JAY card even though I am in the General category, and how do I generate my card right now?',
    expectedHighlights: [
      'Confirms 100% Eligibility under the Ayushman Vay Vandana expansion for all senior citizens aged 70+ regardless of income or category',
      'Lists required documents (Only Aadhaar Card + linked mobile number)',
      'Provides step-by-step instructions for beneficiary.nha.gov.in / Ayushman App e-KYC',
    ],
  },
];

export function rankSchemesForProfile(profile?: UserProfile): GovernmentScheme[] {
  if (!profile) {
    return CURATED_SCHEMES.map((s) => ({
      ...s,
      matchReasons: ['Popular national flagship scheme'],
    }));
  }

  const scored = CURATED_SCHEMES.map((scheme) => {
    let score = 68;
    const reasons: string[] = [];

    const occ = (profile.occupation || '').toLowerCase();
    const inc = profile.income || '';
    const isLowIncome = inc === 'below-1L' || inc === '1L-3L' || !inc;
    const isMidIncome = inc === '3L-5L';
    const cat = profile.category;
    const gender = profile.gender;
    const age = profile.age || 30;

    if (scheme.id === 'pm-kisan' || scheme.id === 'kisan-credit-card') {
      if (occ === 'farmer') {
        score += 28;
        reasons.push('Matches your occupation: Farmer');
      } else {
        score -= 20;
      }
      if (profile.hasLandRecords) {
        score += 5;
        reasons.push('Land records available');
      }
    }

    if (scheme.id === 'ayushman-bharat') {
      if (isLowIncome || profile.hasRationCard) {
        score += 18;
        reasons.push('Matches income & ration card criteria');
      }
      if (age >= 70) {
        score = 99;
        reasons.push('100% eligible under 70+ Senior Citizen Vay Vandana');
      }
    }

    if (scheme.id === 'pm-ujjwala') {
      if (gender === 'female' && occ !== 'student') {
        score += 22;
        reasons.push('Designed for adult women applicants');
      } else {
        score -= 12;
      }
      if (occ === 'homemaker' || isLowIncome) {
        score += 10;
        reasons.push('Matches low-income household criteria');
      }
    }

    if (scheme.id === 'pm-awas-yojana') {
      if (isLowIncome || isMidIncome) {
        score += 20;
        reasons.push('Income within EWS/LIG housing limit');
      }
    }

    if (scheme.id === 'nsp-post-matric') {
      if (occ === 'student') {
        score += 32;
        reasons.push('Matches your occupation: Student');
      } else if (age >= 15 && age <= 25) {
        score += 16;
        reasons.push('Matches youth education profile');
      } else {
        score -= 18;
      }
      if (cat && cat !== 'general') {
        score += 8;
        reasons.push(`Priority scholarship for ${cat.toUpperCase()} category`);
      }
    }

    if (scheme.id === 'pm-vishwakarma' || scheme.id === 'pm-mudra-yojana' || scheme.id === 'pm-svanidhi') {
      if (['self-employed', 'business', 'daily-wage'].includes(occ)) {
        score += 29;
        reasons.push(`Ideal for ${occ.replace('-', ' ')} livelihood growth`);
      } else if (occ === 'unemployed') {
        score += 20;
        reasons.push('Supports self-employment startup credit');
      }
    }

    if (scheme.id === 'eshram-portal') {
      if (['daily-wage', 'farmer', 'self-employed', 'homemaker', 'unemployed'].includes(occ) && age >= 16 && age <= 59) {
        score += 22;
        reasons.push('Eligible unorganized sector profile (16–59 yrs)');
      }
    }

    if (scheme.id === 'sukanya-samriddhi') {
      if (gender === 'female' || profile.maritalStatus === 'married') {
        score += 16;
        reasons.push('High-return tax-free savings for family/girl child');
      }
    }

    if (scheme.id === 'stand-up-india') {
      if (gender === 'female' || cat === 'sc' || cat === 'st') {
        score += 22;
        reasons.push('Exclusive priority for SC/ST & Women entrepreneurs');
      } else {
        score -= 15;
      }
    }

    if (scheme.id === 'atal-pension-yojana') {
      if (age >= 18 && age <= 40) {
        score += 18;
        reasons.push(`Age ${age} is within the 18–40 yrs APY window`);
      } else {
        score -= 20;
      }
    }

    if (scheme.id === 'pm-surya-ghar') {
      score += 14;
      reasons.push('Universal household rooftop solar subsidy');
    }

    // Document readiness bonus
    if (profile.hasAadhaar && profile.hasBankAccount) {
      score += 3;
      if (reasons.length < 2) reasons.push('Aadhaar & Bank Account ready for DBT');
    }

    const clampedScore = Math.max(55, Math.min(99, score));
    return {
      ...scheme,
      matchScore: clampedScore,
      matchReasons: reasons.length > 0 ? reasons : ['Eligible national welfare scheme'],
    };
  });

  return scored.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}

