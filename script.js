// Data
const skills = [
    'Python', 'Machine Learning', 'Deep Learning', 'Data Science',
    'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas',
    'NumPy', 'Git', 'SQL', 'Docker'
];

const experiences = [
    {
        role: 'Senior ML Engineer',
        company: 'Tech Corp',
        duration: '2023 - Present',
        points: [
            'Led a team of 5 engineers in developing ML models',
            'Improved model accuracy by 25% using advanced techniques',
            'Implemented CI/CD pipeline for ML models',
            'Mentored junior engineers in ML best practices'
        ]
    },
    {
        role: 'ML Engineer',
        company: 'AI Solutions',
        duration: '2021 - 2023',
        points: [
            'Developed and deployed ML models for client projects',
            'Reduced inference time by 40% through optimization',
            'Collaborated with cross-functional teams'
        ]
    }
];

const projects = [
    {
        title: 'Computer Vision Project',
        points: [
            'Developed object detection system using YOLO',
            'Achieved 95% accuracy on test dataset',
            'Deployed model using Docker and Flask'
        ]
    },
    {
        title: 'NLP Chatbot',
        points: [
            'Built conversational AI using transformer architecture',
            'Implemented custom training pipeline',
            'Reduced response time by 60%'
        ]
    }
];

const education = [
    {
        institution: 'Tech University',
        degree: 'Master of Science in Computer Science',
        duration: '2019 - 2021'
    },
    {
        institution: 'Engineering College',
        degree: 'Bachelor of Technology in Computer Science',
        duration: '2015 - 2019'
    }
];

// Populate Skills
const skillsContainer = document.querySelector('#skills div');
skills.forEach(skill => {
    const skillChip = document.createElement('div');
    skillChip.className = 'skill-chip animate-fadeIn';
    skillChip.textContent = skill;
    skillsContainer.appendChild(skillChip);
});

// Helper function to create collapsible sections
function createCollapsible(title, content) {
    const div = document.createElement('div');
    div.className = 'collapsible p-4 cursor-pointer animate-fadeIn';
    
    const header = document.createElement('div');
    header.className = 'flex justify-between items-center';
    header.innerHTML = `
        <h3 class="text-xl font-bold">${title}</h3>
        <span class="transform transition-transform duration-300">▼</span>
    `;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'collapsible-content mt-4';
    contentDiv.innerHTML = content;
    
    div.appendChild(header);
    div.appendChild(contentDiv);
    
    div.addEventListener('click', () => {
        div.classList.toggle('active');
        const arrow = div.querySelector('span');
        arrow.style.transform = div.classList.contains('active') ? 'rotate(180deg)' : '';
    });
    
    return div;
}

// Populate Experience
const experienceContainer = document.querySelector('#experience div');
experiences.forEach(exp => {
    const content = `
        <div class="ml-4">
            <p class="text-blue-400">${exp.company}</p>
            <p class="text-sm text-gray-400 mb-2">${exp.duration}</p>
            <ul class="list-disc ml-4">
                ${exp.points.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
    `;
    experienceContainer.appendChild(createCollapsible(exp.role, content));
});

// Populate Projects
const projectsContainer = document.querySelector('#projects div');
projects.forEach(project => {
    const content = `
        <div class="ml-4">
            <ul class="list-disc ml-4">
                ${project.points.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
    `;
    projectsContainer.appendChild(createCollapsible(project.title, content));
});

// Populate Education
const educationContainer = document.querySelector('#education div');
education.forEach(edu => {
    const content = `
        <div class="ml-4">
            <p class="text-blue-400">${edu.institution}</p>
            <p class="text-sm text-gray-400">${edu.duration}</p>
        </div>
    `;
    educationContainer.appendChild(createCollapsible(edu.degree, content));
});

// Add scroll animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeIn');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
