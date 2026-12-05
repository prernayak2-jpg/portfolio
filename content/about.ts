// Everything shown on the About page lives here.

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Education = {
  degree: string;
  school: string;
  years?: string;
};

export type Job = {
  role: string;
  company: string;
  start: string; // e.g. "2024-05"
  end: string; // e.g. "2024-08" or "Present"
  description?: string;
};

export type About = {
  name: string;
  logo: string; // the name shown in the top bar
  title: string;
  statement: string[];
  homeText: string[]; // paragraphs on the Home page, below the first screen
  photo: string;
  cvFile: string;
  email: string;
  linkedin: string;
  instagram: string;
  phone: string; // with country code, e.g. "+91 98765 43210"
  skills: SkillGroup[];
  education: Education[];
  history: Job[];
};

export const about: About = {
  name: "Prerna Nayak",
  logo: "PRERNAYAK",
  title: "Designer | Architect",
  statement: [
    "A motivated and adaptable Architect with a growing focus on healthcare design and proficiency in BIM technologies. I am driven by a strong desire to learn, explore new ideas, and contribute meaningfully to collaborative design environments.",
  ],
  // Shown on the Home page when scrolling down. Each line in quotes is one paragraph.
  homeText: [
    "I've spent most of my life in Mangalore, a small coastal town that is also the medical hub of South India. Having grown up surrounded by doctors, it feels fitting that today I find myself learning and exploring healthcare design and planning.",
    "Outside of work, I'm usually side-questing, trying to produce, design and bring different ideas to life, or quite literally touching grass, out in a park with some paint and paper.",
  ],
  photo: "/placeholder.svg",
  cvFile: "/Resume_Prerna_Nayak.pdf", // copy of D:/Portfoliowebsite_data/Resume_Prerna_Nayak.pdf
  email: "prernayak2@gmail.com",
  linkedin: "https://www.linkedin.com/in/prernayak",
  instagram: "https://www.instagram.com/prernayak/", // @prernayak
  phone: "+91 00000 00000", // PLACEHOLDER: put your real number here

  skills: [
    // Same as the "key skills" on the resume.
    {
      category: "Key skills",
      items: ["Problem solving", "Concept storytelling", "AI-assisted rapid prototyping"],
    },
    {
      category: "Visualisation",
      items: [
        "Autodesk – AutoCAD",
        "Autodesk – Revit",
        "SketchUp",
        "Twinmotion",
        "Adobe – Photoshop",
        "Adobe – InDesign",
        "Microsoft Office",
      ],
    },
  ],

  // Most recent first. Add `years: "2019 – 2024"` to any line to show its dates.
  education: [
    {
      degree: "Bachelor of Architecture",
      school: "MSAP, Manipal School of Architecture and Planning, Manipal",
    },
    { degree: "Senior Secondary", school: "VIKAS PU, Mangalore" },
    { degree: "High School", school: "The Yenepoya School, Mangalore" },
  ],

  // Most recent job first.
  history: [
    {
      role: "Designer - Healthcare",
      company: "The Design Alphabet",
      start: "2024-08",
      end: "Present",
      description: "Engaged in hospital planning and design, pitch presentations, concept development, 3D modeling, and rendering. Actively involved in BIM workflows and developed an automation system to streamline repetitive tasks, improving team efficiency and design productivity.",
    },
    {
      role: "Architectural Intern",
      company: "Dutta Kannan Partners.",
      start: "2023-01",
      end: "2023-05",
      description: "Handled working drawings, modelling, rendering, BOQs, and client presentations for residential and commercial projects. Gained practical insight through site visits and vendor coordination, enhancing material knowledge and time management under deadlines.",
    },
    {
      role: "Architectural Intern",
      company: "Saldanha & Associates",
      start: "2022-01",
      end: "2022-03",
      description: "Worked on residential projects; prepared working and sanction drawings, developed detailing skills, and gained site experience observing construction processes.",
    },
    {
      role: "Design Intern",
      company: "Raj Consultants",
      start: "2021-07",
      end: "2021-08",
      description: "Assisted in workplace interior projects; created mood/material boards and gained exposure to client interactions, materials, and team workflows.",
    },
  ],
};
