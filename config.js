const SITE = {
  company: {
    name: "YOUR COMPANY NAME",
    shortName: "YOUR COMPANY",
    logo: "images/logo.png",
    website: "https://www.yourwebsite.com",
    tagline: "Engineered Formwork & Scaffolding Solutions",
  },
  contact: {
    email: "info@yourcompany.com",
    phone: "+91 XXXXX XXXXX",
    address: "YOUR OFFICE ADDRESS",
    mapUrl: "https://maps.google.com/",
  },
  social: { instagram: "https://instagram.com/" },
  navigation: [
    ["Home", "index.html"],
    ["About Us", "about.html"],
    ["Our Products", "products.html"],
    ["Projects", "projects.html"],
    ["Quality", "quality.html"],
    ["Clients", "clients.html"],
    ["Career", "career.html"],
    ["Contact Us", "contact.html"],
  ],
  hero: {
    eyebrow: "ENGINEERED FOR PERFORMANCE",
    title: "Formwork & Scaffolding",
    highlight: "Solutions Built for Projects.",
    description:
      "Design and manufacturing of engineered formwork and scaffolding systems, including cut and cover tunnel formwork and Ringlock access solutions.",
    background: "images/hero.jpg",
    primary: ["Explore Our Products", "products.html"],
    secondary: ["Partner With Us", "contact.html"],
  },
  trustedClients: {
    eyebrow: "TRUSTED BY PROJECT TEAMS",
    title: "Trusted clients. Proven capability.",
    view: ["View All Clients", "clients.html"],
    items: [
  { name: "Client 1", logo: "images/clients/client-01.png" },
  { name: "Client 2", logo: "images/clients/client-02.png" },
  { name: "Client 3", logo: "images/clients/client-03.png" },
  { name: "Client 4", logo: "images/clients/client-04.png" },
  { name: "Client 5", logo: "images/clients/client-05.png" },
  { name: "Client 6", logo: "images/clients/client-06.png" },
  { name: "Client 7", logo: "images/clients/client-07.png" },
],
  },
  quality: {
    eyebrow: "QUALITY",
    title: "Quality built into every stage.",
    description:
      "Our commitment to quality is reflected in our engineering, manufacturing processes and project-focused approach.",
    certification: {
      name: "ISO CERTIFICATION",
      title: "ISO XXXXX",
      description: "Certification details will be added here.",
      image: "images/certifications/iso.png",
    },
    view: ["View More", "quality.html"],
  },
  products: {
    eyebrow: "OUR PRODUCTS",
    title: "Engineered systems for demanding construction.",
    description:
      "Explore our range of formwork, scaffolding and access solutions.",
    view: ["View All Products", "products.html"],
    items: [
      [
        "Formwork Systems",
        "FORMWORK",
        "Engineered formwork solutions for project-specific requirements.",
        "formwork.jpg",
      ],
      [
        "Cut & Cover Tunnel Formwork",
        "TUNNEL",
        "Formwork solutions for cut and cover tunnel construction.",
        "tunnel.jpg",
      ],
      [
        "Ringlock Access Systems",
        "RINGLOCK",
        "Flexible access and scaffolding systems for demanding sites.",
        "ringlock.jpg",
      ],
      [
        "Product 04",
        "PRODUCT 04",
        "Product description will be added here.",
        "product-04.jpg",
      ],
      [
        "Product 05",
        "PRODUCT 05",
        "Product description will be added here.",
        "product-05.jpg",
      ],
      [
        "Product 06",
        "PRODUCT 06",
        "Product description will be added here.",
        "product-06.jpg",
      ],
      [
        "Product 07",
        "PRODUCT 07",
        "Product description will be added here.",
        "product-07.jpg",
      ],
    ].map((x) => ({
      name: x[0],
      short: x[1],
      description: x[2],
      image: `images/products/${x[3]}`,
      url: "products.html",
    })),
  },
  projects: {
    eyebrow: "PROJECTS",
    title: "Solutions developed around real project requirements.",
    description:
      "A selection of project applications demonstrating our formwork and scaffolding capabilities.",
    view: ["View All Projects", "projects.html"],
    items: [1, 2, 3, 4, 5, 6, 7].map((n, i) => ({
      category: ["INFRASTRUCTURE", "TUNNEL", "BUILDING"][i % 3],
      name: `Project 0${n}`,
      location: "Location to be added",
      description: "Project description will be added here.",
      image: `images/projects/project-0${n}.jpg`,
      url: "projects.html",
    })),
  },
  companyIntro: {
    eyebrow: "WHO WE ARE",
    title: "Engineering construction solutions with precision.",
    lead: "We specialize in the design and manufacturing of formwork and scaffolding systems for complex construction requirements.",
    description:
      "From formwork and access systems to cut and cover tunnel formwork and Ringlock solutions, our focus is on dependable systems that support safe, efficient and productive construction.",
    button: ["About Our Company", "about.html"],
  },
  whyUs: {
    eyebrow: "WHY PARTNER WITH US",
    title: "Capability that supports the project from concept to site.",
    items: [
      [
        "01",
        "Engineering-led approach",
        "Solutions are developed around project conditions, construction sequence and practical site requirements.",
      ],
      [
        "02",
        "Manufacturing capability",
        "Designed systems are translated into reliable and repeatable manufactured components.",
      ],
      [
        "03",
        "Project partnership",
        "We work with contractors, developers and project teams to address real construction challenges.",
      ],
    ],
  },
  cta: {
    eyebrow: "LET'S BUILD TOGETHER",
    title: "Looking for a formwork or scaffolding partner?",
    button: ["Discuss Your Project", "contact.html"],
  },
  footer: {
    description:
      "Engineered formwork and scaffolding solutions for demanding construction projects.",
    copyright: "All rights reserved.",
  },
};


// Page-specific content for Clients and Career pages.
SITE.clientsPage = {
  values: [
    ["01", "Technical understanding", "We approach client requirements with an engineering-led understanding of construction conditions and project constraints."],
    ["02", "Reliable delivery", "Our focus is on dependable systems and practical coordination that support project schedules and site requirements."],
    ["03", "Long-term partnerships", "We aim to build relationships based on responsiveness, trust and consistent project support."]
  ]
};

SITE.careerPage = {
  values: [
    ["01", "Learn and grow", "Work alongside a project-focused team where technical knowledge and practical experience continue to develop."],
    ["02", "Real project exposure", "Contribute to formwork, scaffolding and construction solutions connected to real project requirements."],
    ["03", "Take ownership", "We value people who are proactive, responsible and willing to solve challenges from concept through execution."]
  ],
  openings: [
    {
      title: "Project / Site Engineer",
      type: "ENGINEERING",
      location: "Project / Site Based",
      description: "Support project coordination, technical requirements and site execution for formwork and scaffolding solutions."
    },
    {
      title: "Design Engineer",
      type: "DESIGN & ENGINEERING",
      location: "Office / Project Based",
      description: "Develop and coordinate engineered formwork and scaffolding solutions around project-specific requirements."
    },
    {
      title: "Business Development",
      type: "BUSINESS DEVELOPMENT",
      location: "Office / Client Facing",
      description: "Build relationships with contractors, developers and project teams and help identify new project opportunities."
    }
  ]
};
