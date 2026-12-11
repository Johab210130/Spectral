import type {
  AboutContent,
  NewsItem,
  Opportunity,
  Person,
  Project,
  Publication,
  ResearchArea,
  Resource,
  SiteSettings,
} from "@/types";

const NOW = "2026-01-15T00:00:00.000Z";

export const initialSiteSettings: SiteSettings = {
  labFullName:
    "Spectroscopic Perception & Explainable Computer-Vision for Transdisciplinary Research using Artificial Intelligence Lab",
  labShortName: "SPECTRAL Lab",
  department: "Department of Computer Science and Engineering (CSE)",
  university: "Pabna University of Science and Technology (PUST)",
  location: "Pabna, Bangladesh",
  address:
    "Department of Computer Science and Engineering, Pabna University of Science and Technology, Pabna-6600, Bangladesh",
  contactEmail: "contact@spectra-lab.example.edu",
  universityWebsite: "https://www.pust.ac.bd",
  googleMapsEmbedUrl: "",
  googleScholarUrl: "",
  githubUrl: "",
  linkedinUrl: "",
  heroHeadline:
    "Advancing Scientific Discovery through Spectroscopy, Computer Vision and Explainable AI",
  heroSubheadline:
    "An interdisciplinary academic research laboratory at the Department of Computer Science and Engineering, Pabna University of Science and Technology.",
  showStatistics: true,
  enableApplicationForm: true,
  updatedAt: NOW,
};

export const initialAboutContent: AboutContent = {
  overview:
    "[PLACEHOLDER] The Spectroscopic Perception & Explainable Computer-Vision for Transdisciplinary Research using Artificial Intelligence Lab (SPECTRAL Lab) is an academic research laboratory in the Department of Computer Science and Engineering at Pabna University of Science and Technology (PUST). Replace this overview with the laboratory's official introduction.",
  vision:
    "[PLACEHOLDER] To advance transparent, interpretable, and scientifically grounded artificial intelligence systems for spectroscopic sensing, computer vision, and transdisciplinary applications.",
  mission:
    "[PLACEHOLDER] Conduct rigorous foundational and applied research in hyperspectral imaging, spectroscopic perception, and explainable AI; mentor undergraduate and graduate researchers; and foster collaborative scientific computing.",
  researchPhilosophy:
    "[PLACEHOLDER] We emphasize reproducibility, physical interpretability, and open scientific methodology—combining domain knowledge in spectroscopy and optics with modern machine learning.",
  researchMethodology:
    "[PLACEHOLDER] Our research integrates SPECTRAL Lab data acquisition, mathematical modeling, deep representation learning, and post-hoc as well asante-hoc explainability frameworks.",
  interdisciplinaryApproach:
    "[PLACEHOLDER] SPECTRAL Lab bridges Computer Science and Engineering with agricultural sciences, environmental monitoring, remote sensing, and biomedical/material spectroscopy.",
  institutionalAffiliation:
    "Department of Computer Science and Engineering (CSE), Pabna University of Science and Technology (PUST), Pabna, Bangladesh.",
  labHistory:
    "[PLACEHOLDER] Laboratory history and founding milestones will be added here by the administrator.",
  infrastructure:
    "[PLACEHOLDER] Details of computing clusters, SPECTRAL Lab imaging equipment, and laboratory facilities will be updated by the administrator.",
  updatedAt: NOW,
};

export const initialResearchAreas: ResearchArea[] = [
  {
    id: "ra-1",
    title: "Hyperspectral Imaging",
    slug: "hyperspectral-imaging",
    shortDescription:
      "Acquisition, dimensionality reduction, and spatial-SPECTRAL Lab analysis of high-dimensional hyperspectral data cubes.",
    description:
      "Research on hyperspectral image reconstruction, band selection, unmixing, and spatial-SPECTRAL Lab feature extraction for scientific and industrial sensing.",
    objectives: [
      "Develop efficient spatial-SPECTRAL Lab representation models",
      "Investigate noise-robust hyperspectral unmixing and band selection",
      "Enable real-time SPECTRAL Lab imaging pipelines",
    ],
    relatedProjectIds: ["proj-1"],
    relatedPublicationIds: ["pub-1"],
    relatedPersonIds: ["person-pi", "person-ra-1"],
    displayOrder: 1,
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-2",
    title: "Spectroscopic Perception",
    slug: "spectroscopic-perception",
    shortDescription:
      "Computational perception and machine learning models for optical, NIR, and multispectral spectroscopy.",
    description:
      "Bridging physical spectroscopy with machine perception to infer material, chemical, and biological properties non-destructively.",
    objectives: [
      "Model non-linear SPECTRAL Lab responses using physics-informed learning",
      "Design calibration-transferable spectroscopic models",
    ],
    relatedProjectIds: ["proj-1"],
    relatedPublicationIds: [],
    relatedPersonIds: ["person-pi"],
    displayOrder: 2,
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-3",
    title: "Computer Vision",
    slug: "computer-vision",
    shortDescription:
      "Visual recognition, segmentation, and multimodal scene understanding for scientific imagery.",
    description:
      "Advancing core computer vision algorithms tailored to scientific, medical, and environmental imaging modalities.",
    objectives: [
      "Build robust detection and segmentation architectures",
      "Explore multimodal fusion across RGB, thermal, and SPECTRAL Lab bands",
    ],
    relatedProjectIds: ["proj-2"],
    relatedPublicationIds: ["pub-2"],
    relatedPersonIds: ["person-pi", "person-ra-1"],
    displayOrder: 3,
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-4",
    title: "Artificial Intelligence and Machine Learning",
    slug: "artificial-intelligence-and-machine-learning",
    shortDescription:
      "Foundational deep learning, representation learning, and data-efficient algorithms.",
    description:
      "Investigating generalizable, data-efficient, and reliable machine learning methods for complex real-world scientific datasets.",
    objectives: [
      "Improve generalization under limited labeled scientific data",
      "Develop self-supervised and domain-adaptive learning frameworks",
    ],
    relatedProjectIds: [],
    relatedPublicationIds: [],
    relatedPersonIds: ["person-pi"],
    displayOrder: 4,
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-5",
    title: "Explainable AI",
    slug: "explainable-ai",
    shortDescription:
      "Interpretable neural architectures, attribution methods, and transparent decision systems.",
    description:
      "Designing explainable AI (XAI) techniques that provide human-understandable, scientifically verifiable rationales for model predictions.",
    objectives: [
      "Develop spectral-aware attribution and saliency methods",
      "Evaluate faithfulness and stability of explanations in scientific domains",
    ],
    relatedProjectIds: ["proj-2"],
    relatedPublicationIds: ["pub-1"],
    relatedPersonIds: ["person-pi", "person-ra-1"],
    displayOrder: 5,
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-7",
    title: "Remote Sensing",
    slug: "remote-sensing",
    shortDescription:
      "Satellite and UAV-based multispectral and hyperspectral earth observation.",
    description:
      "Automated analysis of aerial and satellite imagery for land-cover mapping, environmental monitoring, and disaster assessment.",
    objectives: [
      "Fuse multi-sensor satellite observations",
      "Monitor regional environmental dynamics",
    ],
    relatedProjectIds: [],
    relatedPublicationIds: [],
    relatedPersonIds: [],
    displayOrder: 7,
    featured: false,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "ra-8",
    title: "Agricultural and Environmental Applications",
    slug: "agricultural-and-environmental-applications",
    shortDescription:
      "Precision agriculture, crop health assessment, and environmental sustainability.",
    description:
      "Applying spectroscopy, computer vision, and explainable AI to address regional and global challenges in agriculture and environmental science.",
    objectives: [
      "Non-destructive crop stress and quality assessment",
      "Soil and water quality estimation via SPECTRAL Lab sensing",
    ],
    relatedProjectIds: ["proj-1"],
    relatedPublicationIds: [],
    relatedPersonIds: ["person-ra-1"],
    displayOrder: 8,
    featured: false,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialPeople: Person[] = [
  {
    id: "person-pi",
    fullName: "Dr. Md. Toukir Ahmed",
    slug: "dr-md-toukir-ahmed",
    photoUrl: "/images/toukir sir.jpg",
    designation: "Founder & Director",
    academicPosition:
      "Associate Professor, Department of CSE, Pabna University of Science and Technology (PUST)",
    category: "founder_pi",
    biography:
      "Dr. Md. Toukir Ahmed is an Associate Professor in the Department of Computer Science and Engineering at Pabna University of Science and Technology (PUST) since May 17, 2025, and the Founder & Director of SPECTRAL Lab. He earned his Ph.D. with a Data Science & Engineering concentration from the Department of Agricultural and Biological Engineering (ABE) at the University of Illinois Urbana-Champaign (UIUC), USA (2021–2025, CGPA: 4.00/4.00), and his B.Sc. in CSE from Bangladesh University of Engineering and Technology (BUET) (2012–2017, CGPA: 3.67/4.00). Previously, he served as a Graduate Research Assistant at UIUC (IOSNEL Lab), conducting research on ML-based SPECTRAL Lab data analysis, hyperspectral image reconstruction, and spectroscopic software design, and received the Ben and Georgeann Jones Graduate Student Award for Research Excellence (2025).",
    researchInterests: [
      "Machine Learning",
      "Deep Learning",
      "Explainable Artificial Intelligence",
      "Computer Vision",
      "Bioinformatics",
      "Spectroscopy",
      "Hyperspectral Image Processing",
      "Image Reconstruction",
    ],
    education: [
      "Ph.D. (Data Science & Engineering concentration), Dept. of ABE, University of Illinois Urbana-Champaign (UIUC), USA (2021–2025, CGPA: 4.00/4.00)",
      "B.Sc. in Computer Science and Engineering, Bangladesh University of Engineering and Technology (BUET), Dhaka (2012–2017, CGPA: 3.67/4.00)",
    ],
    joiningDate: "2025-05-17",
    email: "toukir@pust.ac.bd",
    isEmailPublic: true,
    publicationIds: ["pub-1", "pub-2"],
    projectIds: ["proj-1", "proj-2"],
    displayOrder: 1,
    featured: true,
    visible: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "person-additional-director",
    fullName: "S. M. Hasan Sazzad Iqbal",
    slug: "s-m-hasan-sazzad-iqbal",
    photoUrl: "/images/sazzad_iqbal.jpeg",
    designation: "Additional Director",
    academicPosition:
      "Associate Professor, Department of CSE, Pabna University of Science and Technology (PUST)",
    category: "founder_pi",
    biography:
      "S. M. Hasan Sazzad Iqbal is an Associate Professor in the Department of Computer Science and Engineering at Pabna University of Science and Technology (PUST), Bangladesh. He received both his B.Sc. (Hons.) and M.Sc. degrees in Information and Communication Engineering from the University of Rajshahi, Bangladesh. His research interests include machine learning, artificial intelligence, computer vision, image processing, wireless networks, and biomedical data analysis. He has authored numerous research articles published in national and international journals and conferences, with contributions spanning medical image analysis, disease prediction, deep learning, and intelligent computing. In addition to his research activities, he is actively involved in undergraduate teaching and academic supervision, contributing to the advancement of computer science education and applied artificial intelligence research at PUST.",
    researchInterests: [
      "Machine Learning",
      "Artificial Intelligence",
      "Computer Vision",
      "Image Processing",
      "Wireless Networks",
      "Biomedical Data Analysis",
    ],
    education: [
      "M.Sc. in Information and Communication Engineering, University of Rajshahi, Bangladesh",
      "B.Sc. (Hons.) in Information and Communication Engineering, University of Rajshahi, Bangladesh",
    ],
    joiningDate: "2025-05-17",
    isEmailPublic: false,
    publicationIds: [],
    projectIds: [],
    displayOrder: 2,
    featured: true,
    visible: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "person-ra-1",
    fullName: "Md. Zohurul Islam",
    slug: "md-zohurul-islam",
    photoUrl: "/images/Zohurul .JPG",
    designation: "Research Assistant",
    academicPosition: "B.Sc. in CSE, Pabna University of Science and Technology (PUST)",
    category: "current_ra",
    biography:
      "Md. Zohurul Islam is a Computer Science and Engineering graduate from Pabna University of Science and Technology, Bangladesh. His research interests include Artificial Intelligence, Machine Learning, Computer Vision, Hyperspectral Imaging, Image Reconstruction, and Spectroscopy. He developed an interest in research during his undergraduate studies, focusing on the application of AI and machine learning techniques to real-world challenges in imaging, intelligent systems, and complex data analysis. His work aims to develop innovative computational approaches for extracting meaningful insights from visual and SPECTRAL Lab data.",
    researchInterests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Hyperspectral Imaging",
      "Image Reconstruction",
      "Spectroscopy",
    ],
    education: ["B.Sc. in Computer Science and Engineering, PUST, Bangladesh"],
    joiningDate: "2025-06-01",
    isEmailPublic: false,
    publicationIds: ["pub-1"],
    projectIds: ["proj-1"],
    displayOrder: 2,
    featured: true,
    visible: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "person-ra-2",
    fullName: "Johab",
    slug: "johab",
    photoUrl: "/images/Johab.png",
    designation: "Research Assistant",
    academicPosition: "B.Sc. in CSE, Pabna University of Science and Technology (PUST)",
    category: "current_ra",
    biography:
      "Johab is a Computer Science and Engineering graduate from Pabna University of Science and Technology, Bangladesh. His research interests include Artificial Intelligence, Machine Learning, Computer Vision, Hyperspectral Imaging, Image Reconstruction, and Spectroscopy. He developed an interest in research during his undergraduate studies, focusing on the application of AI and machine learning techniques to real-world challenges in imaging, intelligent systems, and complex data analysis. His work aims to develop innovative computational approaches for extracting meaningful insights from visual and SPECTRAL Lab data.",
    researchInterests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Hyperspectral Imaging",
      "Image Reconstruction",
      "Spectroscopy",
    ],
    education: ["B.Sc. in Computer Science and Engineering, PUST, Bangladesh"],
    joiningDate: "2025-06-01",
    isEmailPublic: false,
    publicationIds: [],
    projectIds: [],
    displayOrder: 3,
    featured: true,
    visible: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialPublications: Publication[] = [
  {
    id: "pub-1",
    title:
      "[DEMO / PLACEHOLDER] Explainable Spatial-SPECTRAL Lab Representation Learning for Hyperspectral Perception",
    slug: "demo-explainable-spatial-spectral-representation",
    authors: [
      {
        name: "[PLACEHOLDER] Principal Investigator",
        personSlug: "principal-investigator-placeholder",
      },
      {
        name: "[PLACEHOLDER] Research Assistant 1",
        personSlug: "research-assistant-1-placeholder",
      },
    ],
    year: 2026,
    type: "journal",
    venue: "[DEMO] Sample Journal of SPECTRAL Lab & Vision Research",
    volume: "1",
    issue: "1",
    pages: "1-12",
    publisher: "Sample Publisher",
    abstract:
      "[DEMO / PLACEHOLDER] This is a sample publication entry to demonstrate the publication listing, filtering, abstract expansion, and BibTeX copy functionality. Replace or delete this entry from the Admin Dashboard.",
    keywords: [
      "Hyperspectral Imaging",
      "Explainable AI",
      "Spectroscopic Perception",
    ],
    researchAreaId: "ra-1",
    researchAreaTitle: "Hyperspectral Imaging",
    relatedProjectIds: ["proj-1"],
    featured: true,
    publicationDate: "2026-01-10",
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "pub-2",
    title:
      "[DEMO / PLACEHOLDER] Interpretable Computer Vision Pipelines for Scientific Imaging",
    slug: "demo-interpretable-computer-vision-pipelines",
    authors: [
      {
        name: "[PLACEHOLDER] Principal Investigator",
        personSlug: "principal-investigator-placeholder",
      },
      {
        name: "[PLACEHOLDER] Previous Research Assistant",
        personSlug: "previous-research-assistant-placeholder",
      },
    ],
    year: 2025,
    type: "conference",
    venue: "[DEMO] Sample International Conference on Computer Vision",
    abstract:
      "[DEMO / PLACEHOLDER] Sample conference paper entry. Replace with verified laboratory publications.",
    keywords: ["Computer Vision", "Explainable AI"],
    researchAreaId: "ra-3",
    researchAreaTitle: "Computer Vision",
    relatedProjectIds: ["proj-2"],
    featured: true,
    publicationDate: "2025-11-15",
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialProjects: Project[] = [
  {
    id: "proj-icestep",
    title: "ICSETEP-PUSTCSE-B9",
    slug: "icsetep-pustcse-b9",
    description:
      "Smart, Affordable, and Sustainable Agro-Tech Transformation in Bangladesh is a flagship research initiative under the Improving Computer and Software Engineering Tertiary Education Project.",
    objectives: [
      "Advance smart, affordable, and sustainable agro-tech transformation in Bangladesh",
      "Integrate hyperspectral imaging, computer vision, and AI for agricultural applications",
    ],
    researchAreaId: "ra-8",
    researchAreaTitle: "Agricultural and Environmental Applications",
    status: "ongoing",
    startDate: "2025-06-01",
    principalInvestigator: "Dr. Md. Toukir Ahmed",
    teamMemberIds: ["person-pi", "person-ra-1", "person-ra-2"],
    collaborators: [],
    fundingOrganization:
      "Improving Computer and Software Engineering Tertiary Education Project (ICSETEP)",
    imageUrl: "/images/inception.jpg",
    publicationIds: [],
    resourceIds: [],
    featured: true,
    isPlaceholder: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialResources: Resource[] = [
  {
    id: "res-1",
    title: "[DEMO / PLACEHOLDER] SpectralXAI Benchmark Toolkit",
    slug: "demo-spectralxai-benchmark-toolkit",
    description:
      "[DEMO / PLACEHOLDER] Sample open-source research toolkit entry. Replace with actual lab datasets, code repositories, or pretrained models.",
    category: "research_tools",
    researchAreaId: "ra-5",
    researchAreaTitle: "Explainable AI",
    license: "MIT",
    authors: ["SPECTRAL Lab"],
    datePublished: "2026-01-05",
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialNews: NewsItem[] = [
  {
    id: "news-1",
    title: "[DEMO / PLACEHOLDER] SPECTRAL Lab Website & Research Portal Launched",
    slug: "demo-spectra-lab-portal-launched",
    excerpt:
      "[DEMO / PLACEHOLDER] Welcome to the official research portal of SPECTRAL Lab at the Department of CSE, Pabna University of Science and Technology.",
    content:
      "[DEMO / PLACEHOLDER] This is a sample announcement. Administrators can publish news, conference updates, workshops, and lab events from the Admin Dashboard.",
    category: "announcements",
    publicationDate: "2026-01-15",
    author: "SPECTRAL Lab",
    relatedPersonIds: ["person-pi"],
    relatedProjectIds: ["proj-1"],
    featured: true,
    published: true,
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const initialOpportunities: Opportunity[] = [
  {
    id: "opp-1",
    title: "[DEMO / PLACEHOLDER] Undergraduate Research & Thesis Opportunities",
    description:
      "[DEMO / PLACEHOLDER] Motivated undergraduate students in CSE and related disciplines at PUST are invited to apply for research and thesis supervision in hyperspectral imaging, computer vision, and explainable AI.",
    type: "undergraduate",
    requirements: [
      "Strong foundation in Python and linear algebra",
      "Interest in computer vision, machine learning, or scientific computing",
      "Commitment to rigorous academic research",
    ],
    applicationInstructions:
      "Submit your academic CV and statement of research interest using the application form or contact the laboratory email.",
    status: "open",
    contactEmail: "contact@spectra-lab.example.edu",
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "opp-2",
    title: "[DEMO / PLACEHOLDER] Research Assistant (RA) Position",
    description:
      "[DEMO / PLACEHOLDER] Opportunities for dedicated Research Assistants to collaborate on ongoing projects in spectroscopic perception and explainable AI.",
    type: "research_assistant",
    requirements: [
      "B.Sc. in CSE or related field (or final-year student)",
      "Experience with PyTorch or TensorFlow",
    ],
    applicationInstructions:
      "Please apply via the form below or email your CV and portfolio.",
    status: "open",
    contactEmail: "contact@spectra-lab.example.edu",
    isPlaceholder: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
