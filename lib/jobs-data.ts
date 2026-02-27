export type JobType = "full-time" | "part-time" | "internship" | "contract" | "remote"

export type JobCategory =
  | "engineering"
  | "design"
  | "marketing"
  | "sales"
  | "finance"
  | "operations"
  | "data-science"
  | "product"

export interface Job {
  id: string
  title: string
  company: string
  companyInitial: string
  location: string
  type: JobType
  category: JobCategory
  salary: string
  posted: string
  deadline: string
  description: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
  tags: string[]
  featured: boolean
  applicationUrl: string
}

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  internship: "Internship",
  contract: "Contract",
  remote: "Remote",
}

export const JOB_CATEGORY_LABELS: Record<JobCategory, string> = {
  engineering: "Engineering",
  design: "Design",
  marketing: "Marketing",
  sales: "Sales",
  finance: "Finance",
  operations: "Operations",
  "data-science": "Data Science",
  product: "Product",
}

export const jobs: Job[] = [
  {
    id: "1",
    title: "Frontend Engineering Intern",
    company: "Stripe",
    companyInitial: "S",
    location: "San Francisco, CA",
    type: "internship",
    category: "engineering",
    salary: "$45 - $55/hr",
    posted: "2 days ago",
    deadline: "March 30, 2026",
    description:
      "Join Stripe's frontend engineering team to build world-class payment experiences. You'll work alongside experienced engineers on features that impact millions of businesses worldwide. This is a 12-week summer internship program designed for students passionate about crafting exceptional user interfaces.",
    responsibilities: [
      "Build and ship user-facing features using React and TypeScript",
      "Collaborate with designers to implement pixel-perfect interfaces",
      "Write clean, tested, and well-documented code",
      "Participate in code reviews and engineering discussions",
      "Present your work to the broader engineering organization",
    ],
    requirements: [
      "Currently pursuing a BS/MS in Computer Science or related field",
      "Strong fundamentals in HTML, CSS, and JavaScript",
      "Experience with React or similar modern frameworks",
      "Familiarity with version control systems (Git)",
      "Excellent problem-solving and communication skills",
    ],
    benefits: [
      "Competitive hourly compensation",
      "Housing stipend for the duration of the internship",
      "Mentorship from senior engineers",
      "Access to company events and networking opportunities",
      "Potential for full-time return offer",
    ],
    tags: ["React", "TypeScript", "CSS", "Frontend"],
    featured: true,
    applicationUrl: "#",
  },
  {
    id: "2",
    title: "Product Design Intern",
    company: "Figma",
    companyInitial: "F",
    location: "New York, NY",
    type: "internship",
    category: "design",
    salary: "$42 - $50/hr",
    posted: "1 day ago",
    deadline: "April 5, 2026",
    description:
      "Figma is looking for a Product Design Intern to join our growing design team. You'll contribute to the design of features used by millions of designers and developers around the world. This role focuses on end-to-end product design from research and ideation through prototyping and final handoff.",
    responsibilities: [
      "Design intuitive user interfaces for web and mobile platforms",
      "Conduct user research and usability testing sessions",
      "Create wireframes, prototypes, and high-fidelity mockups",
      "Collaborate closely with engineers and product managers",
      "Contribute to and evolve our design system",
    ],
    requirements: [
      "Currently enrolled in a design, HCI, or related program",
      "Strong portfolio demonstrating product design skills",
      "Proficiency in Figma and design tools",
      "Understanding of design systems and component-based design",
      "Strong visual design and interaction design skills",
    ],
    benefits: [
      "Competitive compensation",
      "Free lunch and snacks",
      "Mentorship from senior designers",
      "Professional development budget",
      "Team building events and activities",
    ],
    tags: ["UI/UX", "Figma", "Prototyping", "Research"],
    featured: true,
    applicationUrl: "#",
  },
  {
    id: "3",
    title: "Software Engineer, New Grad",
    company: "Google",
    companyInitial: "G",
    location: "Mountain View, CA",
    type: "full-time",
    category: "engineering",
    salary: "$125,000 - $145,000/yr",
    posted: "3 days ago",
    deadline: "April 15, 2026",
    description:
      "Google is seeking new graduates to join our engineering team. As a Software Engineer at Google, you'll work on technology projects that affect hundreds of millions of users. You'll design, develop, and maintain software in a fast-paced environment with the freedom to explore innovative solutions.",
    responsibilities: [
      "Design and implement features for Google products at scale",
      "Write maintainable, performant, and thoroughly tested code",
      "Collaborate with cross-functional teams across the organization",
      "Contribute to technical design documents and architecture decisions",
      "Debug production issues and improve system reliability",
    ],
    requirements: [
      "BS/MS in Computer Science or equivalent practical experience",
      "Experience in one or more general-purpose programming languages",
      "Strong understanding of data structures and algorithms",
      "Ability to learn new technologies and adapt quickly",
      "Strong analytical and problem-solving skills",
    ],
    benefits: [
      "Competitive salary with equity and bonuses",
      "Comprehensive health, dental, and vision insurance",
      "401k with company match",
      "Free meals, gym membership, and wellness programs",
      "20 days PTO plus company holidays",
    ],
    tags: ["Python", "Java", "Distributed Systems", "Cloud"],
    featured: true,
    applicationUrl: "#",
  },
  {
    id: "4",
    title: "Data Science Intern",
    company: "Spotify",
    companyInitial: "S",
    location: "Remote",
    type: "remote",
    category: "data-science",
    salary: "$40 - $52/hr",
    posted: "5 days ago",
    deadline: "March 25, 2026",
    description:
      "Spotify is hiring a Data Science Intern to join our recommendation algorithms team. You'll work on models that power music discovery for over 500 million users. This is a fully remote internship where you'll gain hands-on experience with real-world machine learning systems.",
    responsibilities: [
      "Develop and evaluate machine learning models for music recommendations",
      "Analyze large-scale user behavior data to extract insights",
      "Build data pipelines for feature engineering and model training",
      "Present findings and recommendations to stakeholders",
      "Collaborate with engineers to deploy models to production",
    ],
    requirements: [
      "Pursuing a degree in Data Science, Statistics, CS, or related field",
      "Experience with Python and data science libraries (pandas, scikit-learn)",
      "Understanding of machine learning fundamentals",
      "Strong statistical reasoning and quantitative skills",
      "Experience with SQL and data querying",
    ],
    benefits: [
      "Competitive hourly compensation",
      "Remote work flexibility with home office stipend",
      "Free Spotify Premium subscription",
      "Mentorship from world-class data scientists",
      "Company-wide hackathon participation",
    ],
    tags: ["Python", "Machine Learning", "SQL", "Analytics"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "5",
    title: "Marketing Coordinator",
    company: "HubSpot",
    companyInitial: "H",
    location: "Boston, MA",
    type: "full-time",
    category: "marketing",
    salary: "$55,000 - $68,000/yr",
    posted: "1 week ago",
    deadline: "April 1, 2026",
    description:
      "HubSpot is looking for a Marketing Coordinator to help drive our content and campaign strategy. This entry-level role is perfect for recent graduates who are passionate about digital marketing and want to build a career at one of the top marketing technology companies.",
    responsibilities: [
      "Assist in planning and executing marketing campaigns",
      "Create content for social media, email, and blog channels",
      "Analyze campaign performance metrics and generate reports",
      "Coordinate with cross-functional teams on campaign logistics",
      "Help maintain and optimize our marketing automation workflows",
    ],
    requirements: [
      "Bachelor's degree in Marketing, Communications, or related field",
      "Strong written and verbal communication skills",
      "Familiarity with social media platforms and analytics",
      "Basic understanding of SEO and content marketing",
      "Detail-oriented with strong organizational skills",
    ],
    benefits: [
      "Competitive starting salary",
      "Unlimited PTO policy",
      "Comprehensive health benefits",
      "Tuition reimbursement program",
      "Access to HubSpot Academy courses",
    ],
    tags: ["Content", "Social Media", "SEO", "Analytics"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "6",
    title: "Backend Engineering Intern",
    company: "Airbnb",
    companyInitial: "A",
    location: "San Francisco, CA",
    type: "internship",
    category: "engineering",
    salary: "$50 - $60/hr",
    posted: "4 days ago",
    deadline: "March 28, 2026",
    description:
      "Airbnb is looking for Backend Engineering Interns to join our platform team for a summer internship. You'll work on services that power the Airbnb marketplace, serving millions of hosts and guests worldwide. This is an incredible opportunity to build scalable distributed systems.",
    responsibilities: [
      "Design and implement backend services and APIs",
      "Work with databases and data storage systems at scale",
      "Write comprehensive tests and documentation",
      "Participate in system design discussions and code reviews",
      "Optimize service performance and reliability",
    ],
    requirements: [
      "Pursuing a BS/MS in Computer Science or related field",
      "Proficiency in Java, Python, or Go",
      "Understanding of RESTful API design principles",
      "Familiarity with databases (SQL and NoSQL)",
      "Interest in distributed systems and scalability",
    ],
    benefits: [
      "Top-of-market internship compensation",
      "Corporate housing or housing stipend",
      "Travel credit for Airbnb experiences",
      "Dedicated mentor and intern cohort events",
      "Path to full-time conversion",
    ],
    tags: ["Java", "Python", "APIs", "Databases"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "7",
    title: "UX Research Assistant",
    company: "Microsoft",
    companyInitial: "M",
    location: "Redmond, WA",
    type: "part-time",
    category: "design",
    salary: "$28 - $35/hr",
    posted: "6 days ago",
    deadline: "April 10, 2026",
    description:
      "Microsoft is hiring a part-time UX Research Assistant to support our Surface product line research. You'll help plan and conduct user studies, analyze qualitative and quantitative data, and communicate findings to product teams. Ideal for students looking for practical research experience.",
    responsibilities: [
      "Recruit and schedule participants for user studies",
      "Assist in conducting usability tests and interviews",
      "Transcribe and analyze research session recordings",
      "Organize and synthesize research findings into reports",
      "Help maintain our research repository and documentation",
    ],
    requirements: [
      "Enrolled in a Human-Computer Interaction, Psychology, or related program",
      "Interest in user experience research methodologies",
      "Strong attention to detail and note-taking skills",
      "Excellent interpersonal and communication skills",
      "Available to work 20 hours per week",
    ],
    benefits: [
      "Flexible part-time schedule",
      "Microsoft product discounts",
      "Access to research labs and tools",
      "Mentorship from senior researchers",
      "Networking with the Microsoft UX community",
    ],
    tags: ["User Research", "Usability", "Qualitative", "HCI"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "8",
    title: "Product Manager, Entry Level",
    company: "Meta",
    companyInitial: "M",
    location: "Menlo Park, CA",
    type: "full-time",
    category: "product",
    salary: "$110,000 - $135,000/yr",
    posted: "3 days ago",
    deadline: "April 20, 2026",
    description:
      "Meta is looking for entry-level Product Managers to help shape the future of social technology. You'll define product strategy, work with engineers and designers, and ship features to billions of users. This role is ideal for recent graduates with analytical thinking and a passion for technology.",
    responsibilities: [
      "Define product roadmaps and feature specifications",
      "Collaborate with engineering, design, and data science teams",
      "Analyze user data and market trends to inform decisions",
      "Manage the full product development lifecycle",
      "Communicate product vision and progress to stakeholders",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, Business, or related field",
      "Strong analytical and quantitative reasoning skills",
      "Excellent written and verbal communication abilities",
      "Demonstrated interest in consumer technology products",
      "Ability to work in a fast-paced, ambiguous environment",
    ],
    benefits: [
      "Competitive salary with RSUs and performance bonuses",
      "Premium health insurance coverage",
      "On-campus amenities including meals and fitness",
      "Professional development and conference budget",
      "Generous parental leave policy",
    ],
    tags: ["Strategy", "Analytics", "Leadership", "Agile"],
    featured: true,
    applicationUrl: "#",
  },
  {
    id: "9",
    title: "Financial Analyst Intern",
    company: "Goldman Sachs",
    companyInitial: "G",
    location: "New York, NY",
    type: "internship",
    category: "finance",
    salary: "$38 - $48/hr",
    posted: "1 week ago",
    deadline: "March 20, 2026",
    description:
      "Goldman Sachs is seeking a Financial Analyst Intern to join our Investment Banking division for a 10-week summer program. You'll work directly with analysts and associates on live transactions, gaining exposure to financial modeling, due diligence, and client presentations.",
    responsibilities: [
      "Build and maintain financial models and valuation analyses",
      "Prepare client presentations and pitch materials",
      "Conduct industry research and competitive analysis",
      "Support deal teams on live M&A and capital markets transactions",
      "Participate in training sessions and professional development workshops",
    ],
    requirements: [
      "Pursuing a degree in Finance, Economics, Accounting, or related field",
      "Strong proficiency in Excel and financial modeling",
      "Solid understanding of accounting and financial statements",
      "Excellent attention to detail and work ethic",
      "Strong analytical and communication skills",
    ],
    benefits: [
      "Competitive internship compensation",
      "Structured mentorship program",
      "Professional development workshops",
      "Networking events with firm leadership",
      "Full-time offer consideration",
    ],
    tags: ["Finance", "Modeling", "Excel", "Investment Banking"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "10",
    title: "Operations Associate",
    company: "Amazon",
    companyInitial: "A",
    location: "Seattle, WA",
    type: "full-time",
    category: "operations",
    salary: "$65,000 - $80,000/yr",
    posted: "2 days ago",
    deadline: "April 8, 2026",
    description:
      "Amazon is hiring an Operations Associate to join our fulfillment operations team. This role offers new graduates the opportunity to manage and optimize processes that deliver millions of packages daily. You'll lead a team and use data to drive improvements in efficiency and customer satisfaction.",
    responsibilities: [
      "Manage daily fulfillment center operations and team performance",
      "Analyze operational metrics to identify process improvements",
      "Lead and develop a team of warehouse associates",
      "Implement safety protocols and quality standards",
      "Collaborate with cross-functional teams on process optimization",
    ],
    requirements: [
      "Bachelor's degree in any discipline",
      "Strong leadership and team management skills",
      "Analytical mindset with data-driven decision-making",
      "Ability to work flexible shifts including weekends",
      "Physical ability to stand and walk for extended periods",
    ],
    benefits: [
      "Competitive salary with sign-on bonus",
      "Comprehensive benefits from day one",
      "Employee discount on Amazon purchases",
      "Career advancement opportunities",
      "Relocation assistance available",
    ],
    tags: ["Operations", "Leadership", "Analytics", "Logistics"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "11",
    title: "Sales Development Representative",
    company: "Salesforce",
    companyInitial: "S",
    location: "Chicago, IL",
    type: "full-time",
    category: "sales",
    salary: "$52,000 - $65,000/yr + commission",
    posted: "4 days ago",
    deadline: "April 12, 2026",
    description:
      "Salesforce is looking for motivated recent graduates to join our Sales Development team. As an SDR, you'll be on the front lines of revenue generation, connecting with prospective customers and setting the stage for successful partnerships. This is the launching pad for a career in enterprise sales.",
    responsibilities: [
      "Generate and qualify new business leads through outbound outreach",
      "Conduct discovery calls to understand prospect needs",
      "Collaborate with Account Executives to develop pipeline",
      "Maintain accurate records in Salesforce CRM",
      "Meet and exceed monthly and quarterly activity targets",
    ],
    requirements: [
      "Bachelor's degree required",
      "Excellent verbal and written communication skills",
      "Self-motivated with a competitive drive",
      "Ability to manage time effectively and prioritize tasks",
      "Interest in technology and enterprise software",
    ],
    benefits: [
      "Base salary plus uncapped commission",
      "Comprehensive sales training program (Trailhead)",
      "Health, dental, and vision coverage",
      "Volunteer time off (7 days per year)",
      "Clear career progression path",
    ],
    tags: ["Sales", "CRM", "B2B", "Communication"],
    featured: false,
    applicationUrl: "#",
  },
  {
    id: "12",
    title: "Machine Learning Engineer",
    company: "OpenAI",
    companyInitial: "O",
    location: "San Francisco, CA",
    type: "contract",
    category: "data-science",
    salary: "$75 - $95/hr",
    posted: "1 day ago",
    deadline: "April 25, 2026",
    description:
      "OpenAI is hiring a contract Machine Learning Engineer to support our research team on foundational model development. You'll contribute to training infrastructure, experiment tooling, and evaluation pipelines. This 6-month contract is ideal for recent MS/PhD graduates with deep ML experience.",
    responsibilities: [
      "Build and maintain ML training pipelines and infrastructure",
      "Implement and evaluate model architectures and training strategies",
      "Optimize training code for performance across GPU clusters",
      "Create tools for experiment tracking and reproducibility",
      "Document processes and contribute to technical publications",
    ],
    requirements: [
      "MS or PhD in Machine Learning, CS, or related field",
      "Strong experience with PyTorch and deep learning frameworks",
      "Experience with distributed training and GPU computing",
      "Strong Python programming skills",
      "Familiarity with transformer architectures and NLP",
    ],
    benefits: [
      "Premium contract rate",
      "Flexible work arrangements",
      "Access to cutting-edge compute infrastructure",
      "Collaboration with world-class researchers",
      "Potential conversion to full-time role",
    ],
    tags: ["Machine Learning", "PyTorch", "NLP", "GPUs"],
    featured: true,
    applicationUrl: "#",
  },
]

export function getJobById(id: string): Job | undefined {
  return jobs.find((job) => job.id === id)
}

export function searchJobs(params: {
  query?: string
  type?: JobType | "all"
  category?: JobCategory | "all"
  location?: string
}): Job[] {
  let filtered = [...jobs]

  if (params.query) {
    const q = params.query.toLowerCase()
    filtered = filtered.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        job.description.toLowerCase().includes(q)
    )
  }

  if (params.type && params.type !== "all") {
    filtered = filtered.filter((job) => job.type === params.type)
  }

  if (params.category && params.category !== "all") {
    filtered = filtered.filter((job) => job.category === params.category)
  }

  if (params.location && params.location !== "all") {
    if (params.location === "remote") {
      filtered = filtered.filter(
        (job) => job.location.toLowerCase() === "remote"
      )
    } else {
      filtered = filtered.filter((job) =>
        job.location.toLowerCase().includes(params.location!.toLowerCase())
      )
    }
  }

  return filtered
}

export function getFeaturedJobs(): Job[] {
  return jobs.filter((job) => job.featured)
}

export const LOCATIONS = [
  { value: "all", label: "All Locations" },
  { value: "san-francisco", label: "San Francisco, CA" },
  { value: "new-york", label: "New York, NY" },
  { value: "seattle", label: "Seattle, WA" },
  { value: "boston", label: "Boston, MA" },
  { value: "mountain-view", label: "Mountain View, CA" },
  { value: "menlo-park", label: "Menlo Park, CA" },
  { value: "redmond", label: "Redmond, WA" },
  { value: "chicago", label: "Chicago, IL" },
  { value: "remote", label: "Remote" },
]
