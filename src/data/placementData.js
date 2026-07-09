/**
 * Lalith's Portfolio Data Configuration
 * 
 * INSTRUCTIONS FOR ADDING / DELETING / EDITING INFORMATION:
 * 
 * 1. EDIT PERSONAL DETAILS:
 *    - Update the values inside the `personal` object (name, title, email, linkedin, github, elevatorPitch).
 * 
 * 2. ADD/DELETE EDUCATION:
 *    - To add: Copy an existing block `{ degree: ..., institution: ... }` and add it to the `education` array.
 *    - To delete: Remove the block from the `education` array.
 * 
 * 3. ADD/DELETE SKILLS:
 *    - Add new strings to the `skills.software` or `skills.electrical` arrays.
 *    - Remove items by deleting strings from the arrays.
 * 
 * 4. ADD/DELETE PROJECTS:
 *    - To add: Duplicate a project block `{ id: ..., title: ..., ... }` inside the `projects` array. Make sure the `id` is unique.
 *    - To delete: Delete the block from the `projects` array.
 * 
 * 5. ADD/DELETE ACHIEVEMENTS & ACTIVITIES:
 *    - Simply add a new string item to the `achievements` array, or delete an existing one.
 */

export const placementData = {
  personal: {
    name: "Mukku Lalith",
    title: "Electrical Engineering Student & Aspiring Developer",
    subTitle: "B.Tech EEE at NIT Puducherry (2024–2028) | Passionate about Software & Embedded Systems",
    email: "your.email@example.com", // Edit with your real email
    location: "India",
    linkedin: "https://www.linkedin.com/in/lalithmukku/",
    github: "https://github.com/Smasher-Lab",
    elevatorPitch: "I am a B.Tech Electrical & Electronics Engineering student at NIT Puducherry with a strong interest in Software Development. I love building web applications and exploring the intersection of hardware and software. I am working on strengthening my skills in Data Structures, Algorithms, and Full-Stack Development while maintaining a solid foundation in my core EEE subjects."
  },
  education: [
    {
      degree: "B.Tech in Electrical & Electronics Engineering",
      institution: "National Institute of Technology, Puducherry",
      duration: "2024 - 2028",
      grade: "CGPA: 8.76 / 10.0", // Edit with your CGPA
      highlights: [
        "Relevant Coursework: Data Structures & Algorithms, OOPs, Microprocessors & Microcontrollers, Digital Electronics, Circuit Theory.",
        "Active member of the Technical & Web Development Club."
      ]
    },
    {
      degree: "Class XII",
      institution: "Narayana Junior College, Vijayawada",
      duration: "2022 - 2024",
      grade: "Percentage: 96.4%",
      highlights: ["Focused on Mathematics, Physics, and Chemistry."]
    }
  ],
  codingProfiles: {
    github: "https://github.com/Smasher-Lab",
    linkedin: "https://www.linkedin.com/in/lalithmukku/",
    leetcode: "https://leetcode.com/u/lalithmukku/"
  },
  skills: {
    software: [
      "Data Structures & Algorithms",
      "React.js",
      "Node.js & Express.js",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "C++ / Python",
      "Database Management Systems (DBMS)",
      "Operating Systems (OS)",
      "Git & GitHub"
    ],
    electrical: [
      "Embedded C",
      "Microcontrollers (Arduino, ESP32)",
      "Digital Electronics",
      "Analog Electronics",
      "Circuit Design & Analysis",
      "MATLAB"
    ]
  },
  achievements: [
    "Active solver on LeetCode focusing on Data Structures & Algorithms",
    "Member of the College Photography Club (captured campus fests and events)",
    "Technical volunteer for college symposium web portal design"
  ],
  projects: [
    {
      id: 1,
      title: "Portfolio Website",
      category: "software",
      description: "Personal portfolio website built with React and modern CSS to showcase projects, skills, and coding profiles.",
      challenge: "Creating a responsive layout with smooth transitions and theme switching.",
      solution: "Utilized CSS variables for theme states and implemented custom React state toggles for seamless switching.",
      image: "/projects/Portfolio.png",
      live: "#",
      github: "https://github.com/Smasher-Lab/Portfolio.git",
      tech: ["React", "CSS", "Vite"]
    },
    {
      id: 2,
      title: "Keeper App",
      category: "software",
      description: "Notes application with user authentication, database persistence, and full CRUD features.",
      challenge: "Syncing client-side note creation and deletion state with the database.",
      solution: "Created robust REST APIs with Express.js to handle asynchronous DB calls and update the React state on resolve.",
      image: "/projects/Keeper-APp.png",
      live: "#",
      github: "https://github.com/Smasher-Lab/Keeper.git",
      tech: ["React", "Node.js", "Express.js", "MongoDB"]
    },
    {
      id: 3,
      title: "Anime Tracker",
      category: "software",
      description: "Track your favorite anime series with a clean, intuitive interface, watchlist management, and ratings.",
      challenge: "Handling watchlist state persistence without database backend.",
      solution: "Implemented HTML5 LocalStorage configuration to save the user's list directly on their browser session.",
      image: "/projects/animetracker.png",
      live: "#",
      github: "https://github.com/Smasher-Lab/My-Anime-Tracker.git",
      tech: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      id: 4,
      title: "Weather App",
      category: "software",
      description: "A lightweight weather application integrated with a weather API to fetch real-time forecasts.",
      challenge: "Handling API rate limits and unexpected network failures gracefully.",
      solution: "Added error boundaries and user-friendly fallback screens in JavaScript for cases when requests fail.",
      image: "#",
      live: "#",
      github: "#",
      tech: ["HTML5", "CSS3", "JavaScript", "OpenWeather API"]
    }
  ]
};
