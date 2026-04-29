export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Skill {
  category: string;
  icon: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  metric: string;
  tags: string[];
  status: "completed" | "in-progress";
}

export interface Certification {
  name: string;
  issuer: string;
  status: "active" | "in-progress";
}

export const experiences: Experience[] = [
  {
    title: "Sr. Information Security Analyst",
    company: "Alipro",
    location: "Bloomington, IL",
    period: "Sep 2025 -- Present",
    highlights: [
      "Lead enterprise GRC program across multiple compliance frameworks including NIST 800-53, SOC 2, and ISO 27001",
      "Develop and maintain System Security Plans (SSP), POA&Ms, and continuous monitoring strategies",
      "Conduct risk assessments and security control evaluations for cloud-hosted environments",
      "Collaborate with engineering teams to implement Zero Trust architecture principles",
    ],
  },
  {
    title: "Sr. Information Security Engineer Analyst",
    company: "United Health Group (Optum)",
    location: "Hyderabad, India",
    period: "Jul 2020 -- Sep 2025",
    highlights: [
      "Managed end-to-end Assessment & Authorization (A&A) for healthcare platforms achieving 95% ATO acceptance",
      "Authored and maintained 200+ security controls mapped to NIST 800-53 and HIPAA frameworks",
      "Built Power BI dashboards for executive-level security posture reporting",
      "Led POA&M remediation efforts achieving 90%+ on-time closure rates",
      "Implemented IAM governance reducing unauthorized access by 60%",
    ],
  },
  {
    title: "Sr. Reporting Analyst",
    company: "Infinity Education Consultants",
    location: "Hyderabad, India",
    period: "Jul 2020 -- Sep 2021",
    highlights: [
      "Designed compliance reporting workflows and data governance frameworks",
      "Built analytical dashboards using Tableau and Power BI for stakeholder reporting",
      "Automated reporting pipelines reducing manual effort by 40%",
    ],
  },
  {
    title: "AWS Cloud Security Engineer",
    company: "Storyqube / Voiceqube",
    location: "Hyderabad, India",
    period: "Oct 2018 -- Apr 2019",
    highlights: [
      "Hardened AWS infrastructure: S3 bucket policies, CloudTrail logging, IAM role governance",
      "Implemented security monitoring using CloudWatch and GuardDuty",
      "Configured VPC security groups and network ACLs following CIS benchmarks",
    ],
  },
  {
    title: "Associate",
    company: "Wipro / Google",
    location: "Hyderabad, India",
    period: "Oct 2017 -- Oct 2018",
    highlights: [
      "Managed data operations and quality assurance for Google projects",
      "Developed process documentation and standard operating procedures",
      "Supported incident management and escalation workflows",
    ],
  },
];

export const skills: Skill[] = [
  {
    category: "GRC & Compliance",
    icon: "shield",
    items: [
      "NIST 800-53",
      "RMF",
      "FedRAMP",
      "FISMA",
      "ISO 27001",
      "NIST CSF 2.0",
      "SOC 2",
      "CIS",
      "PCI DSS",
      "HIPAA",
      "COBIT",
      "FAIR",
    ],
  },
  {
    category: "Cloud Security",
    icon: "cloud",
    items: ["Azure", "AWS", "GCP"],
  },
  {
    category: "IAM & Zero Trust",
    icon: "lock",
    items: ["Entra ID", "RBAC", "MFA", "Conditional Access"],
  },
  {
    category: "A&A & ATO",
    icon: "file-check",
    items: ["SSP", "SAR", "POA&M", "RSA Archer"],
  },
  {
    category: "SIEM & Monitoring",
    icon: "monitor",
    items: ["Sentinel", "QRadar", "Splunk", "Nessus", "Qualys"],
  },
  {
    category: "Tools & Reporting",
    icon: "bar-chart",
    items: [
      "Power BI",
      "ServiceNow GRC",
      "JIRA",
      "SharePoint",
      "Tableau",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "ATO Acceleration -- Azure",
    description:
      "Led end-to-end Assessment & Authorization for Azure-hosted healthcare platforms, streamlining the ATO process.",
    metric: "95% acceptance rate",
    tags: ["NIST 800-53", "Azure", "A&A"],
    status: "completed",
  },
  {
    title: "Enterprise Healthcare SSP",
    description:
      "Developed reusable System Security Plan templates for enterprise healthcare applications, standardizing compliance documentation.",
    metric: "30% reduction in drafting time",
    tags: ["SSP", "HIPAA", "Documentation"],
    status: "completed",
  },
  {
    title: "IAM Governance -- Azure CRM",
    description:
      "Implemented identity and access management governance for Azure CRM platforms with RBAC and conditional access policies.",
    metric: "60% reduction in unauthorized access",
    tags: ["IAM", "Azure", "Zero Trust"],
    status: "completed",
  },
  {
    title: "AWS Cloud Hardening",
    description:
      "Hardened AWS cloud infrastructure including S3 bucket policies, CloudTrail logging, and IAM role governance.",
    metric: "CIS Benchmark compliant",
    tags: ["AWS", "S3", "CloudTrail"],
    status: "completed",
  },
  {
    title: "Security Dashboards",
    description:
      "Built executive-level security posture dashboards using Power BI for real-time risk visibility and compliance tracking.",
    metric: "Leadership visibility",
    tags: ["Power BI", "Reporting", "Risk"],
    status: "completed",
  },
  {
    title: "POA&M Remediation Engine",
    description:
      "Designed and managed a POA&M tracking and remediation workflow achieving consistent on-time closure of security findings.",
    metric: "90%+ on-time resolution",
    tags: ["POA&M", "Risk Management", "GRC"],
    status: "completed",
  },
  {
    title: "Vibe Coding: AI-Powered GRC Dashboard",
    description:
      "Building an AI-powered GRC dashboard that automates control mapping, risk scoring, and compliance gap analysis.",
    metric: "In development",
    tags: ["AI", "GRC", "Automation"],
    status: "in-progress",
  },
];

export const certifications: Certification[] = [
  { name: "CISSP", issuer: "ISC²", status: "in-progress" },
  { name: "CompTIA Security+", issuer: "CompTIA", status: "active" },
  {
    name: "CC -- Certified in Cybersecurity",
    issuer: "ISC²",
    status: "active",
  },
  {
    name: "NIST SP 800-53",
    issuer: "NIST",
    status: "active",
  },
  {
    name: "SAFe Scrum Master 6.0",
    issuer: "Scaled Agile",
    status: "active",
  },
  {
    name: "Azure Administrator AZ-104",
    issuer: "Microsoft",
    status: "active",
  },
  { name: "ITIL 4 & ITSM", issuer: "Axelos", status: "active" },
];

export const jobsIntelData = {
  sectors: [
    { name: "Information Security", employment: 163000, medianPay: 112000, aiExposure: 5 },
    { name: "Software Development", employment: 1847900, medianPay: 127260, aiExposure: 8 },
    { name: "Network Administration", employment: 367300, medianPay: 90520, aiExposure: 4 },
    { name: "Database Administration", employment: 168000, medianPay: 101000, aiExposure: 6 },
    { name: "IT Management", employment: 485600, medianPay: 164070, aiExposure: 5 },
    { name: "Data Science", employment: 192700, medianPay: 108020, aiExposure: 9 },
    { name: "Systems Analysis", employment: 569600, medianPay: 102240, aiExposure: 7 },
    { name: "Cloud Architecture", employment: 87400, medianPay: 136300, aiExposure: 6 },
    { name: "Cybersecurity GRC", employment: 52000, medianPay: 105000, aiExposure: 3 },
    { name: "IT Audit", employment: 118800, medianPay: 98000, aiExposure: 5 },
    { name: "Risk Management", employment: 64200, medianPay: 110000, aiExposure: 4 },
    { name: "Compliance", employment: 94500, medianPay: 95000, aiExposure: 3 },
  ],
  educationLevels: [
    { level: "High School", percentage: 5 },
    { level: "Associate", percentage: 10 },
    { level: "Bachelor's", percentage: 55 },
    { level: "Master's", percentage: 25 },
    { level: "Doctorate", percentage: 5 },
  ],
  outlookData: [
    { year: 2024, jobs: 163000 },
    { year: 2025, jobs: 172000 },
    { year: 2026, jobs: 182000 },
    { year: 2027, jobs: 193000 },
    { year: 2028, jobs: 205000 },
    { year: 2029, jobs: 218000 },
    { year: 2030, jobs: 232000 },
    { year: 2031, jobs: 247000 },
    { year: 2032, jobs: 263000 },
    { year: 2033, jobs: 280000 },
  ],
};
