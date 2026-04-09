// Initialize AOS for Scroll Animations
AOS.init({
    once: true, // Only animate once
    mirror: false, // Do not animate out
    offset: 50, // Trigger early
    duration: 400 // Fast animation
});

// Typed.js for the Name typing effect in the Hero section
const typedName = new Typed('#typed-name', {
    strings: ['Alice.Dev', 'a System Architect', 'a Cyber Engineer', 'a UI/UX Specialist'],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
    backDelay: 1500
});

// Interactive Parallax Effect for Background
document.addEventListener("mousemove", parallaxEffect);

function parallaxEffect(e) {
    // Select the pseudo-element container
    const bg = document.getElementById("parallax-bg");
    
    // Calculate mouse position relative to center of screen
    const x = (e.clientX - window.innerWidth / 2) / 50;
    const y = (e.clientY - window.innerHeight / 2) / 50;
    
    // Transform grid to create parallax. Added scale to prevent white edges.
    bg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
}

// Generate Interactive Skills Cloud (Cleaned Grid)
const skills = [
    { name: "Python", icon: "fab fa-python", color: "#4B8BBE" },
    { name: "C++", icon: "fas fa-code", color: "#00599C" },
    { name: "SQL & MySQL", icon: "fas fa-database", color: "#4479A1" },
    { name: "NoSQL (MongoDB)", icon: "fas fa-leaf", color: "#47A248" },
    { name: "Cyber Security & Ethical Hacking", icon: "fas fa-user-secret", color: "#ff003c" },
    { name: "JavaScript", icon: "fab fa-js-square", color: "#F7DF1E" },
    { name: "React.js", icon: "fab fa-react", color: "#61DAFB" },
    { name: "Node.js", icon: "fab fa-node", color: "#339933" },
    { name: "Docker", icon: "fab fa-docker", color: "#2496ED" },
    { name: "Cloud Computing (AWS/Azure)", icon: "fas fa-cloud", color: "#00f0ff" },
    { name: "Git & GitHub", icon: "fab fa-github", color: "#ffffff" }
];

const skillsContainer = document.getElementById('skills-container');

skills.forEach((skillObj, index) => {
    const bubble = document.createElement('div');
    bubble.className = 'skill-bubble';
    bubble.style.setProperty('--order', index);
    
    // Integrate FontAwesome Icon with explicit neon glow using inline-styles mapping to the object color
    bubble.innerHTML = `<i class="${skillObj.icon}" style="font-size: 2rem; margin-bottom: 10px; display: block; color: ${skillObj.color}; text-shadow: 0 0 10px ${skillObj.color};"></i>${skillObj.name}`;
    
    // Add varying delays using AOS attributes for a fast staggered intro effect
    bubble.setAttribute('data-aos', 'fade-up');
    bubble.setAttribute('data-aos-delay', (index * 15).toString());
    
    // Add click listener to open skill modal
    bubble.addEventListener('click', () => openSkillModal(skillObj.name));
    
    skillsContainer.appendChild(bubble);
});

// Skill Learning Data Dictionary
const skillData = {
    "Python": {
        roadmap: ["Syntax, Data Types & Variables", "Control flow, Functions & Data Structures", "OOPs & Modules", "Data Science or Automation Security scripts"],
        notes: ["Extremely readable and versatile.", "Used widely in Backend, Data Science, and Hacking.", "Indentation is strictly enforced syntax."],
        resources: '<a href="https://docs.python.org/3/" target="_blank" style="color: var(--neon-blue);">Python.org Docs</a>'
    },
    "C++": {
        roadmap: ["Variables, Data Types & Operators", "Pointers, References & Memory Management", "Object-Oriented Programming (OOP)", "Standard Template Library (STL)"],
        notes: ["Low-level memory access capability.", "Used in game engines and high-performance apps.", "Requires explicit garbage collection & memory management."],
        resources: '<a href="https://cplusplus.com/" target="_blank" style="color: var(--neon-blue);">Cplusplus.com Docs</a>'
    },
    "SQL & MySQL": {
        roadmap: ["Relational Database Basics", "CRUD Operations (SELECT, INSERT, UPDATE, DELETE)", "Joins & Subqueries", "Database Normalization & Indexing"],
        notes: ["Primary language for structured data.", "Understanding Joins is critical for performance.", "Always sanitize inputs to prevent SQL Injection vulnerabilities."],
        resources: '<a href="https://dev.mysql.com/doc/" target="_blank" style="color: var(--neon-blue);">MySQL Documentation</a>'
    },
    "NoSQL (MongoDB)": {
        roadmap: ["Document-based Storage Concepts", "CRUD with BSON/JSON", "Indexing & Aggregation Pipeline", "Data Modeling & Replication"],
        notes: ["Stores data in flexible JSON-like documents.", "Highly scalable across distributed clusters.", "Schema-less dynamic structures excellent for agile dev."],
        resources: '<a href="https://www.mongodb.com/docs/" target="_blank" style="color: var(--neon-blue);">MongoDB Docs</a>'
    },
    "Cyber Security & Ethical Hacking": {
        roadmap: ["Networking Basics (OSI, TCP/IP)", "Linux Skills & Command Line Mastery", "Web Application Vulnerabilities (OWASP Top 10)", "Penetration Testing & Reporting"],
        notes: ["Always establish legal scope and get permission.", "Defend your perimeter by thinking like an attacker.", "Stay updated with CVEs and automated exploit vectors."],
        resources: '<a href="https://www.hackerone.com/" target="_blank" style="color: var(--neon-blue);">HackerOne Resources</a>'
    },
    "JavaScript": {
        roadmap: ["Vanilla JS Basics", "DOM Manipulation", "ES6+ Features (Arrow functions, Promises)", "Async/Await & Fetch API"],
        notes: ["Runs on the V8 engine.", "Single-threaded but handles async via Event Loop.", "Master closures and hoisting for advanced concepts."],
        resources: '<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" style="color: var(--neon-blue);">MDN Web Docs - JS</a>'
    },
    "React.js": {
        roadmap: ["JSX & Components", "State & Props", "Hooks (useState, useEffect)", "Context API & Routing"],
        notes: ["Component-based architecture.", "Virtual DOM for high performance.", "Think in React: unidirectional data flow."],
        resources: '<a href="https://react.dev/" target="_blank" style="color: var(--neon-blue);">React Official Docs</a>'
    },
    "Node.js": {
        roadmap: ["V8 Runtime Environment", "Modules, Require & NPM", "Express.js framework & REST APIs", "Authentication & Middleware integration"],
        notes: ["JavaScript outside the browser natively.", "Asynchronous and event-driven architecture.", "Perfect for highly scalable I/O bound backends."],
        resources: '<a href="https://nodejs.org/en/docs/" target="_blank" style="color: var(--neon-blue);">Node.js Docs</a>'
    },
    "Docker": {
        roadmap: ["Virtualization vs Containerization", "Dockerfiles & Image Building", "Container Lifecycle Management", "Docker Compose for Multi-container apps"],
        notes: ["Isolates application dependencies flawlessly.", "Works perfectly with CI/CD deployment pipelines.", "If it runs on your machine, it runs everywhere."],
        resources: '<a href="https://docs.docker.com/" target="_blank" style="color: var(--neon-blue);">Docker Documentation</a>'
    },
    "Cloud Computing (AWS/Azure)": {
        roadmap: ["Cloud Foundational Concepts (IaaS, PaaS, SaaS)", "Compute Services (EC2 / VMs)", "Storage & Databases (S3 / RDS)", "Identity & Access Management (IAM)"],
        notes: ["Scalable resources via global data centers.", "Pay-as-you-go elastic infrastructure models.", "Always set up strict billing alarms and MFA."],
        resources: '<a href="https://aws.amazon.com/training/" target="_blank" style="color: var(--neon-blue);">AWS Cloud Training</a>'
    },
    "Git & GitHub": {
        roadmap: ["Version Control Concepts", "Init, Add, Commit, Push & Pull", "Branching & Merging Strategies", "Pull Requests & Collaborative Workflows"],
        notes: ["Never push sensitive API keys directly (use .env files).", "Commit often with meaningful log messages.", "Use branches for isolated feature development."],
        resources: '<a href="https://docs.github.com/en" target="_blank" style="color: var(--neon-blue);">GitHub Docs</a>'
    },
    "default": {
        roadmap: ["Basics & Syntax", "Core Concepts & Architecture", "Advanced Implementation", "Best Practices"],
        notes: ["Practice makes perfect.", "Build small projects to learn deeply.", "Read the official documentation."],
        resources: '<span style="color: #8892b0;">Search via your preferred search engine.</span>'
    }
};

function openSkillModal(skillName) {
    const data = skillData[skillName] || skillData["default"];
    
    // Set Title
    document.getElementById('skill-modal-title').innerText = `[root@SYS.dev: ~]$ access_notes --${skillName.replace(/\s+/g, '_')}`;
    
    // Populate Roadmap
    const roadmapEl = document.getElementById('skill-modal-roadmap');
    roadmapEl.innerHTML = '';
    data.roadmap.forEach(step => {
        let li = document.createElement('li');
        li.innerText = step;
        roadmapEl.appendChild(li);
    });

    // Populate Notes
    const notesEl = document.getElementById('skill-modal-notes');
    notesEl.innerHTML = '';
    data.notes.forEach(note => {
        let li = document.createElement('li');
        li.innerText = note;
        notesEl.appendChild(li);
    });

    // Populate Resources
    document.getElementById('skill-modal-resources').innerHTML = data.resources;

    // Setup Download Button
    const downloadBtn = document.getElementById('download-notes-btn');
    if (downloadBtn) {
        downloadBtn.onclick = () => downloadSkillNotes(skillName, data);
    }

    // Display Modal
    document.getElementById('skill-modal').classList.add('active');
}

function downloadSkillNotes(skillName, data) {
    let content = `[root@SYS.dev: ~]$ access_notes --${skillName.replace(/\s+/g, '_')}\n\n`;
    content += `=====================================\n`;
    content += `SKILL REPORT: ${skillName.toUpperCase()}\n`;
    content += `=====================================\n\n`;
    
    content += `[+] RECONNAISSANCE // Roadmap\n`;
    data.roadmap.forEach(r => content += `   - ${r}\n`);
    
    content += `\n[+] EXPLOITATION // Quick Notes\n`;
    data.notes.forEach(n => content += `   * ${n}\n`);
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${skillName.replace(/\s+/g, '_')}_Notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function closeSkillModal() {
    document.getElementById('skill-modal').classList.remove('active');
}

// Add listener to close modal on background click
document.addEventListener('DOMContentLoaded', () => {
    const skillModal = document.getElementById('skill-modal');
    if (skillModal) {
        skillModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeSkillModal();
            }
        });
    }
});

// ============================================================
// Service Card Modal Data & Logic
// ============================================================
const serviceData = {
    "Security Audits": {
        icon: "fas fa-shield-alt",
        color: "#9d4edd",
        categories: [
            {
                label: "Tools & Languages",
                prefix: "LANG",
                items: ["Python", "Bash", "SQL"]
            },
            {
                label: "Frameworks / Tools",
                prefix: "FW",
                items: ["Metasploit", "Nmap", "Wireshark", "Burp Suite", "SQLmap"]
            },
            {
                label: "Focus Areas",
                prefix: "FOCUS",
                items: ["Penetration Testing", "Vulnerability Assessment", "Network Scanning"]
            }
        ]
    },
    "Full-Stack Dev": {
        icon: "fas fa-code",
        color: "#00f0ff",
        categories: [
            {
                label: "Frontend",
                prefix: "UI",
                items: ["React.js", "Next.js", "Tailwind CSS", "GSAP (Animations)"]
            },
            {
                label: "Backend",
                prefix: "API",
                items: ["Node.js", "Express.js"]
            },
            {
                label: "Deployment",
                prefix: "DEPLOY",
                items: ["Vercel", "Netlify"]
            }
        ]
    },
    "Python Automation": {
        icon: "fab fa-python",
        color: "#4B8BBE",
        categories: [
            {
                label: "Core Libraries",
                prefix: "CORE",
                items: ["Selenium", "PyAutoGUI (GUI Automation)"]
            },
            {
                label: "Web Scraping",
                prefix: "SCRAPE",
                items: ["BeautifulSoup", "Scrapy"]
            },
            {
                label: "API / System",
                prefix: "SYS",
                items: ["Requests", "OS", "Subprocess"]
            },
            {
                label: "Bot Development",
                prefix: "BOT",
                items: ["Python-Telegram-Bot", "Discord.py"]
            }
        ]
    },
    "Database Architecture": {
        icon: "fas fa-database",
        color: "#47A248",
        categories: [
            {
                label: "Relational (SQL)",
                prefix: "SQL",
                items: ["MySQL — Structured data, ACID compliance", "PostgreSQL — Structured data, ACID compliance"]
            },
            {
                label: "NoSQL",
                prefix: "NOSQL",
                items: ["MongoDB — Document-based, Scalable"]
            },
            {
                label: "Architecture Patterns",
                prefix: "ARCH",
                items: ["MVC Pattern", "Schema Design", "Data Normalization"]
            }
        ]
    }
};

function openServiceModal(serviceName) {
    const data = serviceData[serviceName];
    if (!data) return;

    // Set command line & title
    document.getElementById('service-modal-cmd').innerText = serviceName.replace(/\s+/g, '_');
    document.getElementById('service-modal-title').innerText = `// ${serviceName.toUpperCase()} :: TECH_STACK`;

    // Build category blocks
    const container = document.getElementById('service-modal-categories');
    container.innerHTML = '';

    data.categories.forEach((cat, catIndex) => {
        // Category header
        const header = document.createElement('h4');
        header.style.cssText = `color: var(--neon-purple); margin-bottom: 10px; margin-top: ${catIndex > 0 ? '22px' : '0'}; font-size: 1rem; letter-spacing: 1px; font-family: var(--font-terminal);`;
        header.innerHTML = `<span style="color:#8892b0;">[${cat.prefix}]</span> &gt; ${cat.label}`;
        container.appendChild(header);

        // Item list
        const ul = document.createElement('ul');
        ul.style.cssText = 'list-style: none; padding-left: 20px; margin-bottom: 5px; border-left: 2px solid rgba(157, 78, 221, 0.35);';

        cat.items.forEach((item, i) => {
            const li = document.createElement('li');
            li.style.cssText = 'color: #a8b2d1; font-family: var(--font-terminal); font-size: 0.92rem; line-height: 2; position: relative; padding-left: 30px;';
            li.innerHTML = `<span style="position:absolute; left:0; color: var(--neon-blue); font-weight: bold; text-shadow: 0 0 6px rgba(0,240,255,0.6);">[+]</span>${item}`;

            // Staggered fade-in via inline animation delay
            li.style.opacity = '0';
            li.style.animation = `svcItemFadeIn 0.4s ease forwards`;
            li.style.animationDelay = `${(catIndex * 0.15) + (i * 0.07)}s`;

            ul.appendChild(li);
        });

        container.appendChild(ul);
    });

    // Show modal
    document.getElementById('service-modal').classList.add('active');
}

function closeServiceModal() {
    document.getElementById('service-modal').classList.remove('active');
}

// Close service modal on overlay click
document.addEventListener('DOMContentLoaded', () => {
    const svcModal = document.getElementById('service-modal');
    if (svcModal) {
        svcModal.addEventListener('click', function(e) {
            if (e.target === this) closeServiceModal();
        });
    }
});

// Terminal Modal Functions
function openModal(name, desc, tech) {
    document.getElementById('modal-project-name').innerText = name.replace(/\s+/g, '_').toLowerCase();
    document.getElementById('modal-project-desc').innerText = desc;
    document.getElementById('modal-project-tech').innerText = `[ ${tech} ]`;
    document.getElementById('project-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('project-modal').classList.remove('active');
}

// Close the modal when clicking outside the content box
document.getElementById('project-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Active Nav Link Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        // Adding a threshold offset to active state
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLi.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href") === `#${current}`) {
            a.classList.add("active");
        }
    });
});

// Particles.js Configuration for Neon Cyberpunk Background
if (typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#00f0ff" },
            "shape": { "type": "circle" },
            "opacity": {
                "value": 0.5,
                "random": true,
                "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": { "enable": false, "speed": 40, "size_min": 0.1, "sync": false }
            },
            "line_linked": { "enable": false }, /* No lines, just floating dots */
            "move": {
                "enable": true,
                "speed": 1.5,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
            }
        },
        "interactivity": {
            "detect_on": "window", /* Ensures mouse is detected above all layers */
            "events": {
                "onhover": { "enable": true, "mode": "repel" },
                "onclick": { "enable": true, "mode": "push" },
                "resize": true
            },
            "modes": {
                "repel": { "distance": 120, "duration": 0.4 },
                "push": { "particles_nb": 4 }
            }
        },
        "retina_detect": true
    });
}
