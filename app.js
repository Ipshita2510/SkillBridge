// ============================================================
//  SkillBridge AI — app.js
//  PDF parsing, skill detection, career matching & roadmap
// ============================================================

// Set PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// ---- SKILL DATABASE ----
const SKILL_DB = {
    tech: [
        'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'rust', 'ruby', 'php', 'kotlin', 'swift',
        'react', 'angular', 'vue', 'nextjs', 'nodejs', 'express', 'django', 'flask', 'spring', 'rails',
        'html', 'css', 'sass', 'tailwind', 'webpack', 'vite', 'graphql', 'rest api', 'rest', 'api',
        'docker', 'kubernetes', 'aws', 'gcp', 'azure', 'terraform', 'ansible', 'devops', 'ci/cd', 'jenkins',
        'git', 'linux', 'bash', 'sql', 'postgresql', 'mysql', 'mongodb', 'redis', 'firebase', 'supabase',
        'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'pandas', 'numpy',
        'nlp', 'computer vision', 'reinforcement learning', 'transformers', 'llm', 'langchain',
        'mlops', 'mlflow', 'kubeflow', 'data pipeline', 'etl', 'airflow',
        'cybersecurity', 'penetration testing', 'ethical hacking', 'network security', 'information security', 'siem', 'splunk',
        'blockchain', 'solidity', 'web3', 'smart contracts',
        'ios', 'android', 'react native', 'flutter', 'mobile development',
        'salesforce', 'sap', 'servicenow', 'erp', 'crm'
    ],
    data: [
        'data analysis', 'data analytics', 'data science', 'data engineering', 'data warehousing',
        'sql', 'excel', 'tableau', 'power bi', 'looker', 'qlik', 'metabase', 'matplotlib', 'seaborn',
        'statistics', 'statistical analysis', 'hypothesis testing', 'regression', 'a/b testing',
        'r programming', 'spss', 'sas', 'stata',
        'data visualization', 'dashboard', 'reporting',
        'spark', 'hadoop', 'hive', 'kafka', 'snowflake', 'bigquery', 'redshift', 'databricks'
    ],
    business: [
        'project management', 'product management', 'agile', 'scrum', 'kanban', 'jira', 'confluence',
        'business analysis', 'business intelligence', 'business development', 'business strategy',
        'market research', 'competitive analysis', 'swot', 'strategic planning',
        'sales', 'crm', 'salesforce', 'hubspot', 'lead generation', 'b2b', 'b2c',
        'finance', 'financial modeling', 'financial analysis', 'valuation', 'dcf', 'accounting', 'budgeting',
        'investment banking', 'equity research', 'portfolio management', 'risk management', 'derivatives',
        'excel', 'powerpoint', 'word', 'ms office', 'google workspace',
        'consulting', 'management consulting', 'operations', 'supply chain', 'logistics',
        'entrepreneurship', 'startup', 'venture capital', 'fundraising',
        'mba', 'economics', 'econometrics'
    ],
    education: [
        'teaching', 'curriculum development', 'lesson planning', 'pedagogy', 'instructional design',
        'classroom management', 'student assessment', 'tutoring', 'mentoring', 'training',
        'e-learning', 'lms', 'canvas', 'blackboard', 'moodle', 'coursera',
        'special education', 'early childhood education', 'higher education',
        'educational technology', 'edtech',
        'research', 'academic writing', 'thesis', 'dissertation', 'peer review',
        'stem education', 'literacy', 'numeracy'
    ],
    health: [
        'nursing', 'patient care', 'clinical skills', 'medical', 'healthcare',
        'ehr', 'electronic health records', 'epic', 'meditech',
        'pharmacology', 'anatomy', 'physiology', 'pathology',
        'surgery', 'diagnosis', 'treatment planning', 'medical coding', 'icd-10',
        'public health', 'epidemiology', 'biostatistics', 'global health',
        'mental health', 'counseling', 'therapy', 'psychology', 'psychiatry', 'cbt',
        'physical therapy', 'occupational therapy', 'speech therapy',
        'nutrition', 'dietetics', 'health coaching', 'wellness',
        'hipaa', 'compliance', 'medical billing', 'healthcare administration'
    ],
    legal: [
        'legal research', 'legal writing', 'case law', 'litigation', 'legal analysis',
        'contract law', 'contract drafting', 'corporate law', 'mergers and acquisitions',
        'intellectual property', 'patent', 'trademark', 'copyright',
        'criminal law', 'civil law', 'family law', 'real estate law', 'tax law',
        'compliance', 'regulatory', 'aml', 'kyc', 'gdpr',
        'paralegal', 'court filings', 'legal documentation', 'bar exam',
        'arbitration', 'mediation', 'dispute resolution'
    ],
    creative: [
        'ux design', 'ui design', 'figma', 'sketch', 'adobe xd', 'wireframing', 'prototyping', 'user research',
        'graphic design', 'adobe photoshop', 'illustrator', 'indesign', 'canva',
        'video editing', 'premiere pro', 'after effects', 'final cut pro', 'davinci resolve',
        '3d modeling', 'blender', 'maya', 'autocad',
        'content writing', 'copywriting', 'technical writing', 'blogging', 'seo writing',
        'photography', 'videography', 'animation', 'motion graphics',
        'brand design', 'logo design', 'typography', 'color theory'
    ],
    marketing: [
        'digital marketing', 'seo', 'sem', 'ppc', 'google ads', 'facebook ads', 'meta ads',
        'social media', 'instagram', 'linkedin', 'tiktok', 'twitter', 'content marketing',
        'email marketing', 'mailchimp', 'hubspot', 'marketo', 'klaviyo',
        'google analytics', 'analytics', 'conversion rate optimization', 'cro',
        'market research', 'brand strategy', 'pr', 'public relations', 'influencer marketing',
        'e-commerce', 'shopify', 'woocommerce', 'amazon', 'marketplace'
    ],
    soft: [
        'communication', 'leadership', 'teamwork', 'team management', 'collaboration',
        'problem solving', 'critical thinking', 'analytical thinking', 'decision making',
        'time management', 'organization', 'multitasking', 'prioritization',
        'creativity', 'innovation', 'adaptability', 'flexibility',
        'presentation', 'public speaking', 'negotiation', 'conflict resolution',
        'emotional intelligence', 'empathy', 'interpersonal skills',
        'self-motivated', 'detail-oriented', 'fast learner', 'growth mindset'
    ]
};

// ---- CAREER DATABASE ----
const CAREER_DB = [
    {
        id: 'data-scientist',
        emoji: '🔬',
        title: 'Data Scientist',
        desc: 'Build predictive models and extract insights from large datasets',
        triggers: ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'python', 'statistics', 'nlp', 'computer vision'],
        required: ['python', 'statistics', 'machine learning', 'pandas', 'sql'],
        gaps: ['mlops', 'mlflow', 'spark', 'kubeflow', 'feature engineering', 'model deployment'],
        roadmap: [
            { month: 'Month 1–2', title: 'Python & Statistics Fundamentals', desc: 'Master NumPy, Pandas, and core statistical concepts (distributions, hypothesis testing, regression).' },
            { month: 'Month 2–3', title: 'Machine Learning Core', desc: 'Study scikit-learn: supervised & unsupervised learning, model evaluation, and feature engineering.' },
            { month: 'Month 3–4', title: 'Deep Learning', desc: 'Learn TensorFlow or PyTorch. Build CNNs, RNNs, and transformer architectures.' },
            { month: 'Month 4–5', title: 'Real-World Projects', desc: 'Kaggle competitions, end-to-end ML projects, and publishing to GitHub.' },
            { month: 'Month 5–6', title: 'MLOps & Deployment', desc: 'Learn MLflow, Docker, and serving models via REST APIs or cloud platforms.' }
        ]
    },
    {
        id: 'ml-engineer',
        emoji: '🤖',
        title: 'ML Engineer',
        desc: 'Design and deploy scalable machine learning systems in production',
        triggers: ['mlops', 'docker', 'kubernetes', 'deep learning', 'python', 'tensorflow', 'pytorch', 'ci/cd'],
        required: ['python', 'machine learning', 'docker', 'cloud', 'ci/cd'],
        gaps: ['kubeflow', 'mlflow', 'kafka', 'feature store', 'real-time inference', 'model monitoring'],
        roadmap: [
            { month: 'Month 1–2', title: 'Software Engineering for ML', desc: 'Strong Python, design patterns, and system design principles for ML systems.' },
            { month: 'Month 2–3', title: 'Cloud & Containers', desc: 'Docker, Kubernetes, and deploying ML workloads on AWS/GCP/Azure.' },
            { month: 'Month 3–4', title: 'ML Pipelines', desc: 'Build end-to-end pipelines with Airflow, MLflow, and feature stores.' },
            { month: 'Month 4–5', title: 'Model Serving', desc: 'REST APIs, gRPC, TorchServe, TensorFlow Serving, and A/B model testing.' },
            { month: 'Month 5–6', title: 'Monitoring & Reliability', desc: 'Drift detection, SLAs, alerting, and MLOps best practices at scale.' }
        ]
    },
    {
        id: 'data-analyst',
        emoji: '📊',
        title: 'Data Analyst',
        desc: 'Transform raw data into actionable insights through analysis and visualization',
        triggers: ['sql', 'excel', 'tableau', 'power bi', 'data analysis', 'data analytics', 'statistics'],
        required: ['sql', 'excel', 'data visualization', 'statistics'],
        gaps: ['python', 'tableau', 'power bi', 'a/b testing', 'advanced sql', 'bigquery'],
        roadmap: [
            { month: 'Month 1–2', title: 'SQL & Excel Mastery', desc: 'Write complex queries (JOINs, CTEs, window functions) and build Excel dashboards.' },
            { month: 'Month 2–3', title: 'Data Visualization', desc: 'Build interactive dashboards in Tableau or Power BI with storytelling principles.' },
            { month: 'Month 3–4', title: 'Python for Analytics', desc: 'Pandas, Matplotlib, Seaborn—automate reports and perform exploratory data analysis.' },
            { month: 'Month 4–5', title: 'Statistics & A/B Testing', desc: 'Hypothesis testing, confidence intervals, p-values, and experiment design.' },
            { month: 'Month 5–6', title: 'Business Acumen', desc: 'Domain knowledge: understand KPIs, business context, and presenting insights to stakeholders.' }
        ]
    },
    {
        id: 'software-engineer',
        emoji: '💻',
        title: 'Software Engineer',
        desc: 'Build robust applications, APIs, and distributed systems',
        triggers: ['javascript', 'typescript', 'react', 'nodejs', 'java', 'python', 'docker', 'kubernetes', 'api', 'git'],
        required: ['programming', 'git', 'data structures', 'algorithms'],
        gaps: ['system design', 'distributed systems', 'kubernetes', 'ci/cd', 'advanced testing'],
        roadmap: [
            { month: 'Month 1–2', title: 'Core Programming & DSA', desc: 'Data structures, algorithms, complexity analysis. LeetCode medium problems.' },
            { month: 'Month 2–3', title: 'Full-Stack Fundamentals', desc: 'Pick a stack (React + Node or similar). Build real CRUD apps with authentication.' },
            { month: 'Month 3–4', title: 'Databases & APIs', desc: 'SQL + NoSQL, REST API design, GraphQL basics, and API security.' },
            { month: 'Month 4–5', title: 'DevOps & Cloud', desc: 'Docker, CI/CD pipelines, cloud basics (AWS or GCP), and infrastructure as code.' },
            { month: 'Month 5–6', title: 'System Design', desc: 'Scalability, load balancing, caching, microservices, and real-world architecture.' }
        ]
    },
    {
        id: 'ux-designer',
        emoji: '🎨',
        title: 'UX/UI Designer',
        desc: 'Craft intuitive user experiences through research, design, and prototyping',
        triggers: ['figma', 'ux design', 'ui design', 'wireframing', 'prototyping', 'user research', 'sketch', 'adobe xd'],
        required: ['figma', 'wireframing', 'user research', 'prototyping'],
        gaps: ['usability testing', 'design systems', 'motion design', 'accessibility', 'user journey mapping'],
        roadmap: [
            { month: 'Month 1–2', title: 'UX Foundations', desc: 'Design thinking, user research methods, personas, user journey maps, and information architecture.' },
            { month: 'Month 2–3', title: 'Figma Mastery', desc: 'Components, auto-layout, variants, prototyping interactions, and design systems.' },
            { month: 'Month 3–4', title: 'Usability & Testing', desc: 'Conduct usability tests, analyze results, and implement data-driven design iterations.' },
            { month: 'Month 4–5', title: 'Portfolio Projects', desc: '3 end-to-end case studies: research → wireframes → hi-fi → prototype → user testing.' },
            { month: 'Month 5–6', title: 'Motion & Front-End Basics', desc: 'Micro-interactions in Figma, basic CSS/HTML to communicate with developers.' }
        ]
    },
    {
        id: 'product-manager',
        emoji: '🎯',
        title: 'Product Manager',
        desc: 'Drive product strategy, roadmaps, and cross-functional execution',
        triggers: ['product management', 'agile', 'scrum', 'jira', 'user research', 'roadmap', 'product strategy'],
        required: ['agile', 'jira', 'user research', 'stakeholder management'],
        gaps: ['product metrics', 'sql for pm', 'a/b testing', 'product analytics', 'okrs', 'prds'],
        roadmap: [
            { month: 'Month 1–2', title: 'PM Fundamentals', desc: 'Product lifecycle, PRDs, roadmapping, prioritization frameworks (RICE, MoSCoW).' },
            { month: 'Month 2–3', title: 'Agile & Execution', desc: 'Sprint planning, backlog grooming, working with engineering teams via Jira/Confluence.' },
            { month: 'Month 3–4', title: 'Data for PMs', desc: 'SQL basics, product analytics (Mixpanel/Amplitude), defining and tracking KPIs.' },
            { month: 'Month 4–5', title: 'User Research & Design', desc: 'Conduct customer interviews, usability tests, and collaborate with UX teams.' },
            { month: 'Month 5–6', title: 'Strategy & Go-to-Market', desc: 'Competitive analysis, positioning, pricing, and launch planning.' }
        ]
    },
    {
        id: 'digital-marketing',
        emoji: '📣',
        title: 'Digital Marketing Analyst',
        desc: 'Drive growth through data-driven digital marketing strategies',
        triggers: ['seo', 'sem', 'ppc', 'google analytics', 'social media', 'digital marketing', 'content marketing'],
        required: ['seo', 'google analytics', 'social media', 'content marketing'],
        gaps: ['google ads certification', 'meta ads manager', 'conversion rate optimization', 'email automation', 'marketing attribution'],
        roadmap: [
            { month: 'Month 1–2', title: 'Digital Marketing Foundations', desc: 'SEO principles, on-page/off-page optimization, Google Search Console, and keyword research.' },
            { month: 'Month 2–3', title: 'Paid Ads', desc: 'Google Ads and Meta Ads — campaign structure, bidding strategies, and A/B testing creatives.' },
            { month: 'Month 3–4', title: 'Analytics & Attribution', desc: 'Google Analytics 4, UTM parameters, conversion tracking, and reporting dashboards.' },
            { month: 'Month 4–5', title: 'Content & Email Marketing', desc: 'Content calendars, email sequences (Mailchimp/Klaviyo), and marketing automation.' },
            { month: 'Month 5–6', title: 'Growth Hacking', desc: 'CRO fundamentals, landing page optimization, funnel analysis, and experimentation.' }
        ]
    },
    {
        id: 'financial-analyst',
        emoji: '📈',
        title: 'Financial Analyst',
        desc: 'Evaluate financial data to guide investment and business decisions',
        triggers: ['finance', 'financial modeling', 'valuation', 'investment banking', 'excel', 'dcf', 'bloomberg'],
        required: ['excel', 'financial modeling', 'accounting', 'financial analysis'],
        gaps: ['dcf modeling', 'python for finance', 'bloomberg terminal', 'cfa preparation', 'sql for finance'],
        roadmap: [
            { month: 'Month 1–2', title: 'Finance Fundamentals', desc: 'Accounting basics, financial statements, ratio analysis, and time value of money.' },
            { month: 'Month 2–3', title: 'Financial Modeling in Excel', desc: '3-statement models, DCF valuation, and sensitivity analysis.' },
            { month: 'Month 3–4', title: 'Investment Analysis', desc: 'Equity research, comparable company analysis, precedent transactions, LBO basics.' },
            { month: 'Month 4–5', title: 'Python for Finance', desc: 'Pandas for financial data, stock screening, portfolio optimization with Python.' },
            { month: 'Month 5–6', title: 'CFA Preparation & Certifications', desc: 'Study CFA Level 1 material and pursue Bloomberg Market Concepts certification.' }
        ]
    },
    {
        id: 'teacher-educator',
        emoji: '🏫',
        title: 'Educator / Instructional Designer',
        desc: 'Create impactful learning experiences and shape the next generation',
        triggers: ['teaching', 'curriculum development', 'lesson planning', 'pedagogy', 'instructional design', 'classroom management', 'tutoring'],
        required: ['teaching', 'communication', 'lesson planning'],
        gaps: ['edtech tools', 'lms platforms', 'data-driven instruction', 'differentiated learning', 'assessment design'],
        roadmap: [
            { month: 'Month 1–2', title: 'Pedagogy & Learning Design', desc: 'Deep dive into learning theories, Bloom\'s taxonomy, and curriculum alignment frameworks.' },
            { month: 'Month 2–3', title: 'EdTech & LMS', desc: 'Get proficient with Canvas, Google Classroom, or Moodle. Create multimedia learning materials.' },
            { month: 'Month 3–4', title: 'Assessment & Analytics', desc: 'Design formative and summative assessments; use data to inform instruction.' },
            { month: 'Month 4–5', title: 'Differentiated Instruction', desc: 'Strategies for diverse learners, IEPs, UDL (Universal Design for Learning).' },
            { month: 'Month 5–6', title: 'Instructional Design Certification', desc: 'Pursue CPTD or eLearning Brothers certification; build a portfolio of course designs.' }
        ]
    },
    {
        id: 'nurse-healthcare',
        emoji: '🏥',
        title: 'Healthcare Professional',
        desc: 'Provide quality patient care and contribute to better health outcomes',
        triggers: ['nursing', 'patient care', 'clinical skills', 'medical', 'healthcare', 'ehr', 'pharmacology'],
        required: ['patient care', 'clinical skills', 'healthcare'],
        gaps: ['ehr system proficiency', 'telehealth', 'care coordination', 'evidence-based practice', 'quality improvement'],
        roadmap: [
            { month: 'Month 1–2', title: 'Clinical Skills Refresh', desc: 'Review evidence-based clinical protocols, patient assessment, and medication management.' },
            { month: 'Month 2–3', title: 'Health Informatics & EHR', desc: 'Get proficient in Epic or Cerner; understand health data standards (HL7, FHIR).' },
            { month: 'Month 3–4', title: 'Quality Improvement', desc: 'Six Sigma basics for healthcare, patient safety protocols, and PDCA cycles.' },
            { month: 'Month 4–5', title: 'Leadership in Healthcare', desc: 'Care coordination, interdisciplinary team collaboration, and health policy basics.' },
            { month: 'Month 5–6', title: 'Specialization & Certification', desc: 'Choose a specialty (ICU, oncology, pediatrics, telehealth) and pursue relevant certifications.' }
        ]
    },
    {
        id: 'lawyer-legal',
        emoji: '⚖️',
        title: 'Legal Professional',
        desc: 'Navigate complex legal frameworks and advocate for clients effectively',
        triggers: ['legal research', 'legal writing', 'litigation', 'contract law', 'compliance', 'corporate law', 'paralegal'],
        required: ['legal research', 'legal writing', 'legal analysis'],
        gaps: ['e-discovery tools', 'legal tech', 'contract management software', 'legalzoom', 'clio'],
        roadmap: [
            { month: 'Month 1–2', title: 'Legal Research Mastery', desc: 'Westlaw, LexisNexis, and case law analysis. Sharpen legal writing and memo drafting skills.' },
            { month: 'Month 2–3', title: 'Area of Law Deep Dive', desc: 'Choose your specialty (corporate, IP, litigation) and study leading cases and statutes.' },
            { month: 'Month 3–4', title: 'Legal Technology', desc: 'E-discovery platforms, contract management tools, document automation, and AI in law.' },
            { month: 'Month 4–5', title: 'Client & Practice Management', desc: 'Clio or PracticePanther; billing, client communication, and ethics in practice.' },
            { month: 'Month 5–6', title: 'Bar Prep / Specialization', desc: 'Targeted bar prep or pursue LLM/specialization certificate in your chosen area.' }
        ]
    },
    {
        id: 'content-creator',
        emoji: '✍️',
        title: 'Content Creator / Writer',
        desc: 'Create compelling content that engages audiences and drives brand storytelling',
        triggers: ['content writing', 'copywriting', 'blogging', 'seo writing', 'technical writing', 'social media', 'creative writing'],
        required: ['writing', 'content creation', 'communication'],
        gaps: ['seo tools', 'content strategy', 'video scripting', 'newsletter building', 'monetization'],
        roadmap: [
            { month: 'Month 1–2', title: 'Writing Fundamentals', desc: 'Storytelling techniques, writing for the web, headline formulas, and editing skills.' },
            { month: 'Month 2–3', title: 'SEO & Content Strategy', desc: 'Keyword research, on-page SEO, content calendars, and editorial strategy.' },
            { month: 'Month 3–4', title: 'Multi-format Content', desc: 'Long-form articles, email newsletters, social content, and video scripts.' },
            { month: 'Month 4–5', title: 'Analytics & Optimization', desc: 'Track content performance, analyze engagement metrics, and iterate on strategy.' },
            { month: 'Month 5–6', title: 'Brand & Audience Building', desc: 'Build a personal brand, grow a newsletter, pitch to publications, and monetize content.' }
        ]
    },
    {
        id: 'cybersecurity',
        emoji: '🛡️',
        title: 'Cybersecurity Analyst',
        desc: 'Protect systems, networks, and data from cyber threats',
        triggers: ['cybersecurity', 'penetration testing', 'ethical hacking', 'network security', 'information security', 'siem', 'splunk'],
        required: ['network security', 'linux', 'cybersecurity'],
        gaps: ['ceh certification', 'cissp', 'splunk siem', 'cloud security', 'incident response', 'threat intelligence'],
        roadmap: [
            { month: 'Month 1–2', title: 'Networking & Linux Fundamentals', desc: 'TCP/IP, OSI model, Linux command line, and basic network protocols.' },
            { month: 'Month 2–3', title: 'Security Foundations', desc: 'CompTIA Security+ concepts: threats, cryptography, identity management, and compliance.' },
            { month: 'Month 3–4', title: 'Ethical Hacking', desc: 'Kali Linux, OWASP Top 10, penetration testing methodology (TryHackMe, HackTheBox).' },
            { month: 'Month 4–5', title: 'SIEM & Incident Response', desc: 'Splunk or Microsoft Sentinel, log analysis, threat hunting, and IR playbooks.' },
            { month: 'Month 5–6', title: 'Certifications', desc: 'Pursue CEH, CompTIA Security+, or CISSP. Build a homelab and document CTF writeups.' }
        ]
    },
    {
        id: 'devops-engineer',
        emoji: '⚙️',
        title: 'DevOps / Cloud Engineer',
        desc: 'Bridge development and operations through automation and cloud infrastructure',
        triggers: ['devops', 'ci/cd', 'jenkins', 'kubernetes', 'docker', 'terraform', 'ansible', 'aws', 'gcp', 'azure'],
        required: ['docker', 'linux', 'cloud', 'ci/cd'],
        gaps: ['kubernetes operator patterns', 'service mesh', 'gitops', 'platform engineering', 'cost optimization'],
        roadmap: [
            { month: 'Month 1–2', title: 'Linux & Scripting', desc: 'Bash scripting, Linux administration, cron jobs, and system monitoring.' },
            { month: 'Month 2–3', title: 'Containers & Orchestration', desc: 'Docker deep dive, Kubernetes fundamentals, Helm charts, and service meshes.' },
            { month: 'Month 3–4', title: 'Cloud Platforms', desc: 'AWS Solutions Architect or GCP Associate: compute, storage, networking, IAM.' },
            { month: 'Month 4–5', title: 'Infrastructure as Code', desc: 'Terraform, Ansible, and CloudFormation for automated, reproducible deployments.' },
            { month: 'Month 5–6', title: 'CI/CD & Observability', desc: 'GitHub Actions or GitLab CI, Prometheus, Grafana, and SLO-based reliability engineering.' }
        ]
    }
];

// ---- SKILL MATCHING ----
function detectSkills(text) {
    const lower = text.toLowerCase();
    const found = {};
    for (const [category, skills] of Object.entries(SKILL_DB)) {
        found[category] = [];
        for (const skill of skills) {
            if (lower.includes(skill) && !found[category].includes(skill)) {
                found[category].push(skill);
            }
        }
    }
    return found;
}

function matchCareers(detectedByCategory) {
    const allDetected = new Set(Object.values(detectedByCategory).flat());

    // Count skills per category
    const catCounts = {};
    for (const [cat, skills] of Object.entries(detectedByCategory)) {
        catCounts[cat] = skills.length;
    }

    const scored = CAREER_DB.map(career => {
        const triggerHits = career.triggers.filter(t => allDetected.has(t)).length;
        const triggerScore = career.triggers.length > 0
            ? (triggerHits / career.triggers.length) * 60
            : 0;
        const reqHits = career.required.filter(r => allDetected.has(r)).length;
        const reqScore = career.required.length > 0
            ? (reqHits / career.required.length) * 40
            : 0;
        const raw = triggerScore + reqScore;
        const score = Math.min(99, Math.round(raw));
        return { ...career, score, triggerHits };
    });

    // Filter out zero-trigger careers
    const nonZero = scored.filter(c => c.triggerHits > 0 || c.score > 10);

    if (nonZero.length === 0) {
        // Return top 3 by score even if weak
        return scored.sort((a, b) => b.score - a.score).slice(0, 3);
    }

    return nonZero.sort((a, b) => b.score - a.score).slice(0, 5);
}

// ---- PDF EXTRACTION ----
async function extractPDFText(file) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        fullText += content.items.map(item => item.str).join(' ') + '\n';
    }
    return fullText;
}

// ---- DOM REFS ----
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileSelected = document.getElementById('file-selected');
const fileNameEl = document.getElementById('file-name');
const fileSizeEl = document.getElementById('file-size');
const removeFileBtn = document.getElementById('remove-file');
const analyzeBtn = document.getElementById('analyze-btn');
const analyzeBtnText = document.getElementById('analyze-btn-text');
const spinner = document.getElementById('spinner');
const resultsSection = document.getElementById('results');
const uploadSection = document.getElementById('upload');
const reanalyzeBtn = document.getElementById('reanalyze-btn');
const navbar = document.getElementById('navbar');

let selectedFile = null;

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- FILE HANDLING ----
function setFile(file) {
    if (!file || file.type !== 'application/pdf') {
        alert('Please upload a PDF file.');
        return;
    }
    selectedFile = file;
    fileNameEl.textContent = file.name;
    fileSizeEl.textContent = (file.size / 1024).toFixed(1) + ' KB';
    dropZone.hidden = true;
    fileSelected.hidden = false;
    analyzeBtn.disabled = false;
}

function clearFile() {
    selectedFile = null;
    fileInput.value = '';
    dropZone.hidden = false;
    fileSelected.hidden = true;
    analyzeBtn.disabled = true;
}

fileInput.addEventListener('change', e => {
    if (e.target.files[0]) setFile(e.target.files[0]);
});
removeFileBtn.addEventListener('click', clearFile);

// Drag & Drop
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
});
dropZone.addEventListener('click', () => fileInput.click());

// ---- ANALYZE ----
analyzeBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    // Show loading
    analyzeBtnText.textContent = 'Analyzing…';
    spinner.hidden = false;
    analyzeBtn.disabled = true;

    try {
        const text = await extractPDFText(selectedFile);
        const detectedByCategory = detectSkills(text);
        const allDetected = Object.values(detectedByCategory).flat();
        const careers = matchCareers(detectedByCategory);

        renderResults(detectedByCategory, allDetected, careers);

        resultsSection.hidden = false;
        requestAnimationFrame(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    } catch (err) {
        console.error(err);
        alert('Could not parse the PDF. Make sure it\'s a text-based PDF, not a scanned image.');
    } finally {
        analyzeBtnText.textContent = 'Analyze Resume';
        spinner.hidden = true;
        analyzeBtn.disabled = false;
    }
});

// Re-analyze
reanalyzeBtn.addEventListener('click', () => {
    resultsSection.hidden = true;
    clearFile();
    uploadSection.scrollIntoView({ behavior: 'smooth' });
});

// ---- RENDER RESULTS ----
function renderResults(detectedByCategory, allDetected, careers) {
    renderSkills(detectedByCategory, allDetected.length);
    renderCareers(careers);
    if (careers.length > 0) {
        renderGap(careers[0], allDetected);
        renderRoadmap(careers[0]);
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ---- DOMAIN DETECTION ----
// Maps each category to which "domain buckets" it belongs to
const DOMAIN_CATEGORIES = {
    tech: { domains: ['tech', 'data'], label: '🖥️ Technical / Engineering Resume', accent: '#7c3aed' },
    data: { domains: ['tech', 'data'], label: '📊 Data & Analytics Resume', accent: '#06b6d4' },
    business: { domains: ['business', 'marketing'], label: '💼 Business & Finance Resume', accent: '#f59e0b' },
    marketing: { domains: ['business', 'marketing'], label: '📣 Marketing Resume', accent: '#f43f5e' },
    education: { domains: ['education'], label: '🏫 Education Resume', accent: '#10b981' },
    health: { domains: ['health'], label: '🏥 Healthcare Resume', accent: '#34d399' },
    legal: { domains: ['legal'], label: '⚖️ Legal Resume', accent: '#fbbf24' },
    creative: { domains: ['creative', 'marketing'], label: '🎨 Creative / Design Resume', accent: '#f43f5e' },
};

// Which categories to show per domain
const DOMAIN_SHOW_CATS = {
    tech: ['tech', 'data', 'soft'],
    data: ['data', 'tech', 'soft'],
    business: ['business', 'marketing', 'soft'],
    marketing: ['marketing', 'business', 'creative', 'soft'],
    education: ['education', 'soft'],
    health: ['health', 'soft'],
    legal: ['legal', 'soft'],
    creative: ['creative', 'marketing', 'soft'],
};

function detectDomain(byCategory) {
    // Find the non-soft category with most detected skills
    const scored = Object.entries(byCategory)
        .filter(([cat]) => cat !== 'soft')
        .map(([cat, skills]) => ({ cat, count: skills.length }))
        .sort((a, b) => b.count - a.count);

    const top = scored[0];
    if (!top || top.count === 0) return null; // No clear domain

    return top.cat; // e.g. 'tech', 'health', 'education' …
}

function renderSkills(byCategory, total) {
    document.getElementById('skill-count-badge').textContent = `${total} skill${total !== 1 ? 's' : ''} detected`;
    const container = document.getElementById('skills-by-category');
    container.innerHTML = '';

    const categoryLabels = {
        tech: 'Technical / Engineering',
        data: 'Data & Analytics',
        business: 'Business & Finance',
        education: 'Education & Teaching',
        health: 'Healthcare & Medical',
        legal: 'Legal & Compliance',
        creative: 'Design & Creative',
        marketing: 'Marketing & Growth',
        soft: 'Soft Skills'
    };

    const totalNonSoft = Object.entries(byCategory)
        .filter(([cat]) => cat !== 'soft')
        .reduce((sum, [, skills]) => sum + skills.length, 0);

    // ---- Detect domain ----
    const dominantCat = detectDomain(byCategory);
    const domainInfo = dominantCat ? DOMAIN_CATEGORIES[dominantCat] : null;
    const allowedCats = dominantCat ? DOMAIN_SHOW_CATS[dominantCat] : Object.keys(byCategory);

    // ---- Resume type badge ----
    if (domainInfo && totalNonSoft > 0) {
        const typeBadge = document.createElement('div');
        typeBadge.className = 'resume-type-badge';
        typeBadge.style.setProperty('--badge-accent', domainInfo.accent);
        typeBadge.innerHTML = `<span>${domainInfo.label}</span>`;
        container.appendChild(typeBadge);
    }

    // ---- Primary skills (domain-matched cats) ----
    let primaryCount = 0;
    for (const cat of allowedCats) {
        const skills = byCategory[cat];
        if (!skills || skills.length === 0) continue;
        primaryCount++;
        const div = document.createElement('div');
        div.className = 'skill-category';
        div.innerHTML = `
      <div class="skill-category-label">${categoryLabels[cat] || cat}</div>
      <div class="skill-tags">
        ${skills.map(s => `<span class="skill-tag ${cat}">${s}</span>`).join('')}
      </div>`;
        container.appendChild(div);
    }

    // ---- Other detected skills (collapsed) ----
    const otherCats = Object.entries(byCategory)
        .filter(([cat, skills]) => !allowedCats.includes(cat) && skills.length > 0);

    if (otherCats.length > 0) {
        const details = document.createElement('details');
        details.className = 'other-skills-details';
        const otherTotal = otherCats.reduce((s, [, sk]) => s + sk.length, 0);
        details.innerHTML = `
      <summary class="other-skills-summary">
        <span>➕ ${otherTotal} additional skill${otherTotal !== 1 ? 's' : ''} detected</span>
        <span class="other-skills-arrow">▾</span>
      </summary>
      <div class="other-skills-body">
        ${otherCats.map(([cat, skills]) => `
          <div class="skill-category" style="margin-top:14px">
            <div class="skill-category-label">${categoryLabels[cat] || cat}</div>
            <div class="skill-tags">
              ${skills.map(s => `<span class="skill-tag ${cat}">${s}</span>`).join('')}
            </div>
          </div>`).join('')}
      </div>`;
        container.appendChild(details);
    }

    if (primaryCount === 0 && otherCats.length === 0) {
        container.innerHTML = '<p style="color:var(--text-secondary);font-size:14px;">No recognized skills were detected. Make sure you\'re uploading a text-based PDF.</p>';
    }
}

function renderCareers(careers) {
    const grid = document.getElementById('careers-grid');
    grid.innerHTML = '';
    const best = careers[0] ? careers[0].score : 1;

    careers.forEach((career, i) => {
        const pct = Math.round((career.score / Math.max(best, 1)) * 100);
        const card = document.createElement('div');
        card.className = `career-card${i === 0 ? ' top-match' : ''}`;
        card.innerHTML = `
      <div class="career-rank">#${i + 1}</div>
      <div class="career-emoji">${career.emoji}</div>
      <div class="career-info">
        <div class="career-name">${career.title}${i === 0 ? ' <span style="font-size:11px;color:var(--accent-2);font-weight:600;">★ Best Match</span>' : ''}</div>
        <div class="career-desc">${career.desc}</div>
        <div class="career-bar-wrap">
          <div class="career-bar" style="width:0%" data-width="${pct}%"></div>
        </div>
      </div>
      <div class="career-score-wrap">
        <div class="career-score-num">${career.score}%</div>
        <div class="career-score-label">match</div>
      </div>
    `;
        grid.appendChild(card);
    });

    // Animate bars after render
    requestAnimationFrame(() => {
        document.querySelectorAll('.career-bar').forEach(bar => {
            bar.style.width = bar.dataset.width;
        });
    });
}

function renderGap(topCareer, allDetected) {
    document.getElementById('gap-career-label').textContent = `for ${topCareer.title}`;
    const have = topCareer.required.filter(r => allDetected.includes(r));
    const need = topCareer.gaps.filter(g => !allDetected.includes(g));

    const haveList = document.getElementById('skills-have');
    const needList = document.getElementById('skills-need');
    haveList.innerHTML = have.length
        ? have.map(s => `<li>${s}</li>`).join('')
        : '<li style="opacity:.5">Keep building!</li>';
    needList.innerHTML = need.length
        ? need.map(s => `<li>${s}</li>`).join('')
        : '<li style="color:var(--success);border-color:rgba(16,185,129,0.3)">You\'re fully equipped! 🎉</li>';
}

function renderRoadmap(topCareer) {
    document.getElementById('roadmap-career-label').textContent = `Personalized plan for ${topCareer.title}`;
    const container = document.getElementById('roadmap');
    container.innerHTML = topCareer.roadmap.map((step, i) => `
    <div class="roadmap-step">
      <div class="roadmap-step-left">
        <div class="roadmap-dot">${i + 1}</div>
        <div class="roadmap-line"></div>
      </div>
      <div class="roadmap-step-content">
        <div class="roadmap-step-month">${step.month}</div>
        <div class="roadmap-step-title">${step.title}</div>
        <div class="roadmap-step-desc">${step.desc}</div>
      </div>
    </div>
  `).join('');
}
