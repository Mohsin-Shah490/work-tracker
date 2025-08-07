const tracker = document.getElementById('tracker');

const courseStructure = [
    {
        title: "HTML Basics (Videos 1–13)",
        videos: [
            "Installing VS Code & How Websites Work",
            "Your First HTML Website",
            "Basic Structure of an HTML Website",
            "Heading, Paragraphs and Links",
            "Image, Lists, and Tables in HTML",
            "SEO and Core Web Vitals in HTML",
            "Forms and input tags in HTML",
            "Inline & Block Elements in HTML",
            "Id & Classes in HTML",
            "Video, Audio & Media in HTML",
            "Semantic Tags in HTML",
            "Exercise 1 - Pure HTML Media Player",
            "Entities, Code tag and more on HTML"
        ],
        projects: [
            "Personal Bio Page",
            "Simple Restaurant Menu Page"
        ]
    },
    {
        title: "CSS Basics (Videos 14–53)",
        videos: [
            "Introduction to CSS",
            "Inline, Internal & External CSS",
            "Exercise 1 - Solution & Shoutouts",
            "CSS Selectors MasterClass",
            "CSS Box Model - Margin, Padding & Borders",
            "CSS Fonts, Text & Color Properties",
            "CSS Challenge",
            "CSS Specificity & Cascade",
            "CSS Sizing Units - px, rem, em, vh, vw, %",
            "CSS Display Property",
            "CSS Shadows and Outlines",
            "Styling Lists using CSS",
            "CSS Overflow Property",
            "Exercise 2 - Solutions and Shoutouts",
            "CSS Position Property",
            "Exercise 3 - Design this Card",
            "CSS Variables",
            "CSS Media Queries",
            "Exercise 3 - Solution",
            "Multi Color Website",
            "CSS Float & Clear",
            "More on CSS Selectors",
            "Exercise 4 - Solution & Shoutouts",
            "CSS Exercise 5 - Design this Layout",
            "CSS Flexbox - Ultimate MasterClass",
            "CSS Grid - Ultimate MasterClass",
            "Exercise 5 - Solution & Shoutouts",
            "Navbar using Flexbox",
            "CSS Transforms MasterClass",
            "Exercise 6 - Solution & Shoutouts",
            "Exercise 7 - Design the Grid",
            "CSS Transition Property",
            "CSS Animations",
            "Exercise 7 - Solution & Shoutouts",
            "Bounce Animation",
            "CSS Object-fit and Object-cover",
            "CSS Filters",
            "Exercise 8: Solution & Shoutouts",
            "Figma Basics in One Video",
            "Netflix Clone Using HTML & CSS"
        ],
        projects: [
            "Product Landing Page",
            "Blog Article Page",
            "Responsive Travel Agency Homepage"
        ]
    },
    {
        title: "JavaScript Basics (Videos 54–84)",
        videos: [
            "Introduction to JavaScript & Installing Node.js",
            "JavaScript Variables, Data Types & Objects",
            "JavaScript Conditionals",
            "JavaScript Loops",
            "JavaScript Functions",
            "Exercise 9 - Faulty Calculator",
            "JavaScript Strings",
            "JavaScript Exercise 9 - Solution",
            "Business Name Generator",
            "JavaScript Arrays",
            "JavaScript Exercise 10 - Solution",
            "Factorial Calculator",
            "Document Object Model in JavaScript",
            "JavaScript DOM - Children, Parent & Sibling Nodes",
            "JavaScript - Selecting by Ids, Classes, and More",
            "JavaScript Exercise 11 - Solution",
            "Color the Boxes",
            "Inserting and Removing Elements",
            "JavaScript Exercise 12 - Solution",
            "Dynamic Website Builder",
            "Events, Event Bubbling, setInterval & setTimeout",
            "JavaScript Callbacks & Promises",
            "Async/Await & Fetch API",
            "JavaScript Exercise 13 - Solution",
            "Hacker's Terminal",
            "JavaScript try catch & Error Handling",
            "Classes & Objects - OOP in JS",
            "JavaScript Exercise 14 - Solution",
            "Advanced JavaScript",
            "JavaScript Interview Questions",
            "Spotify Clone using HTML, CSS & JavaScript"
        ],
        projects: [
            "Tip Calculator App",
            "Countdown Timer",
            "Simple Quiz Game"
        ]
    },
    {
        title: "Backend with Node.js & MongoDB (Videos 85–104)",
        videos: [
            "Backend, Node.js & npm",
            "CommonJs Vs EcmaScript Modules",
            "Working with Files: fs and path Modules",
            "Introduction to Express Js",
            "Response, Request and Routers in Express",
            "Middlewares in Express Js",
            "Exercise 15 - Clear the Clutter",
            "ejs Template Engine in Express",
            "Exercise 15 - Solution",
            "Installing MongoDB & MongoDB Compass",
            "CRUD Operations in MongoDB",
            "Installing Mongoose & Using it with Express",
            "Exercise 16 - Dummy Data Generator",
            "Tailwind CSS in one Video",
            "Exercise 16 - Solution",
            "Design This Layout",
            "Twitter Clone using Tailwind CSS",
            "Exercise 17 - Solution",
            "What is Hosting?",
            "Hosting an Express App on Ubuntu VPS"
        ],
        projects: [
            "Contact Form with MongoDB",
            "Guestbook Website"
        ]
    },
    {
        title: "React Basics (Videos 105–120)",
        videos: [
            "Introduction to React & Why use React?",
            "Components, Props and JSX in React",
            "Hooks & State in React",
            "The useEffect Hook in React",
            "The useRef Hook in React",
            "Conditional Rendering & Rendering Lists",
            "Exercise 18 - Display the Cards",
            "Handling Events in React",
            "Exercise 18 - Solution",
            "TodoList App using React",
            "React Router: Routing in React",
            "The useContext hook in React",
            "The useMemo hook in React",
            "The useCallback hook in React",
            "Handling Forms + Connecting React to Backend",
            "Learn Redux in One video"
        ],
        projects: [
            "Weather App",
            "Todo List"
        ]
    },
    {
        title: "Next.js (Videos 121–138)",
        videos: [
            "Introduction to Next.js & File based routing",
            "Server Components in Next.js",
            "Script, Link & Image components in Next.js",
            "Creating APIs in Next.js",
            "Server Actions in Next.js",
            "Middleware in Next.js",
            "Auth.js - Authentication in Next.js",
            "Dynamic Routes in Next.js",
            "Layouts in Next.js",
            "Password Manager in Next.js",
            "Project GetMeAChai - Patreon Clone",
            "Understanding next/navigation module",
            "SSR, SSG & ISR in Next.js",
            "Environment Variables in Next.js",
            "Styled JSX and other ways to Style in Next.js",
            "Build a Url Shortener",
            "Build a LinkTree Clone",
            "Deploying Next.js App to Vercel"
        ],
        projects: [
            "Blog Website",
            "Portfolio Website"
        ]
    }
];

// Generate HTML
courseStructure.forEach(section => {
    const sec = document.createElement('section');
    sec.innerHTML = `<h2>${section.title}</h2>`;
    
    section.videos.forEach((video, i) => {
        sec.innerHTML += `
            <div class="video-item">
                <span>${video}</span>
                <input type="checkbox" data-key="${section.title}-video-${i}">
            </div>
        `;
    });

    section.projects.forEach((project, i) => {
        sec.innerHTML += `
            <div class="project-item">
                <strong>Project:</strong> ${project}
                <input type="checkbox" data-key="${section.title}-project-${i}">
            </div>
        `;
    });

    tracker.appendChild(sec);
});

// Restore saved progress
document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    const key = checkbox.dataset.key;
    checkbox.checked = localStorage.getItem(key) === 'true';
    checkbox.addEventListener('change', () => {
        localStorage.setItem(key, checkbox.checked);
    });
});

// Extra Projects
const extraSec = document.createElement('section');
extraSec.innerHTML = `<h2>Extra Portfolio Projects</h2>
    <div class="project-item"><strong>Project:</strong> E-commerce Store <input type="checkbox" data-key="extra-ecom"></div>
    <div class="project-item"><strong>Project:</strong> Business Dashboard <input type="checkbox" data-key="extra-dashboard"></div>
    <div class="project-item"><strong>Project:</strong> Real-time Chat App <input type="checkbox" data-key="extra-chat"></div>
    <div class="project-item"><strong>Project:</strong> Personal Portfolio v2 <input type="checkbox" data-key="extra-portfolio-v2"></div>
    <div class="project-item"><strong>Project:</strong> Rao Talha Clinic Website <input type="checkbox" data-key="extra-clinic"></div>
`;

tracker.appendChild(extraSec);

document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    const key = checkbox.dataset.key;
    checkbox.checked = localStorage.getItem(key) === 'true';
    checkbox.addEventListener('change', () => {
        localStorage.setItem(key, checkbox.checked);
    });
});

