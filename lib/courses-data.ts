export type Course = {
  slug: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  students: number;
  category: string;
  thumbnailGradient: string;
  description: string;
  curriculum: {
    section: string;
    lessons: string[];
  }[];
};

export const courses: Course[] = [
  {
    slug: "modern-web-dev",
    title: "Modern Web Development with Next.js",
    instructor: "Sarah Miller",
    price: 49.99,
    rating: 4.8,
    students: 1240,
    category: "Programming",
    thumbnailGradient: "from-blue-600 to-sky-400",
    description: "Master the latest Next.js features, React Server Components, and advanced styling with Tailwind CSS.",
    curriculum: [
      { section: "Introduction", lessons: ["Welcome to the Course", "Prerequisites", "Environment Setup"] },
      { section: "Core Concepts", lessons: ["App Router Fundamentals", "Server vs Client Components", "Route Groups"] },
    ],
  },
  {
    slug: "adv-physics",
    title: "Advanced Physics: Classical to Quantum",
    instructor: "Dr. David Chen",
    price: 35.0,
    rating: 4.9,
    students: 850,
    category: "Science",
    thumbnailGradient: "from-purple-600 to-indigo-400",
    description: "A deep dive into advanced physical concepts designed for engineering students and enthusiasts.",
    curriculum: [
      { section: "Classical Mechanics", lessons: ["Lagrangian Dynamics", "Hamiltonian Formulations"] },
      { section: "Quantum Intro", lessons: ["The Wave Function", "Schrödinger's Equation"] },
    ],
  },
  {
    slug: "creative-writing",
    title: "Creative Writing: The Art of Storytelling",
    instructor: "Elena Petrov",
    price: 25.0,
    rating: 4.7,
    students: 620,
    category: "Humanities",
    thumbnailGradient: "from-rose-500 to-orange-400",
    description: "Learn how to build compelling characters, intricate plots, and immersive worlds.",
    curriculum: [
      { section: "Foundations", lessons: ["The Hero's Journey", "Character Archetypes"] },
    ],
  },
];
