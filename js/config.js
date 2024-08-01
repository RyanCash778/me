// Profile Configuration
// This file contains all customizable profile data
// To create a new profile, simply update the values in this object

const profileConfig = {
    // Personal Information
    name: "Ryan Cash",
    title: "Cloud Security",
    subtitle: "Open Source Contributor",
    location: "",
    email: "ryancash445@gmail.com",
    phone: "", // Removed as requested
    
    // Education
    education: {
        institution: "Cloud Security",
        degree: "Cloud Security",
        status: "Professional"
    },
    
    // Current Work/Experience
    currentWork: {
        show: false, // Set to true if you want to show current work
        company: "",
        description: "",
        link: ""
    },
    
    // Skills and Technologies
    skills: [
        "Kubernetes Security",
        "Container Security",
        "Cloud Security",
        "AWS Security",
        "Azure Security",
        "GCP Security",
        "Helm",
        "Docker",
        "Security Compliance",
        "DevSecOps",
        "Vulnerability Management",
        "Network Security",
        "IAM",
        "Python",
        "Bash",
        "Git/GitHub"
    ],
    
    // Experience (years calculation)
    experience: {
        startDate: "January 1 2018 00:00", // Format: "Month Day Year HH:MM"
        show: true
    },
    
    // Interests/Hobbies
    interests: [
        "Open Source Contributions",
        "Cloud Security",
        "Kubernetes Security",
        "Container Security",
        "Security Compliance",
        "DevSecOps",
        "Security Research"
    ],
    
    // Social Media Links
    social: {
        github: "https://github.com/RyanCash778",
        linkedin: "", // Add if available
        medium: "", // Add if available
        twitter: "", // Add if available
        email: "ryancash445@gmail.com"
    },
    
    // Open Source Contributions
    openSource: {
        highlight: true,
        description: "Active contributor to Kubernetes and cloud security projects. Passionate about securing cloud infrastructure, container security, and building secure cloud solutions. Contributing to Kubernetes ecosystem projects with a focus on security.",
        projects: [
            {
                name: "examples",
                description: "Contributing to Kubernetes application examples - helping developers understand secure deployment patterns and best practices",
                link: "https://github.com/RyanCash778/examples"
            },
            {
                name: "enhancements",
                description: "Working on Kubernetes enhancements - contributing to security improvements and feature development in the Kubernetes ecosystem",
                link: "https://github.com/RyanCash778/enhancements"
            },
            {
                name: "chartmuseum",
                description: "Contributing to Helm ChartMuseum - working on secure chart repository server for Kubernetes applications",
                link: "https://github.com/RyanCash778/chartmuseum"
            }
        ]
    },
    
    // Typed.js Terminal Messages
    terminal: {
        skillSetQuestion: "Skill Set?",
        experienceQuestion: "Experience?",
        interestsQuestion: "My Interests?",
        coolStuffQuestion: "Open Source Contributions?"
    },
    
    // SEO Meta Tags
    seo: {
        description: "Ryan Cash, Cloud Security specialist specializing in Cloud Computing and Kubernetes Security. Securing cloud infrastructure and contributing to open source security projects.",
        keywords: "Ryan Cash, Cloud Security, Kubernetes Security, Container Security, AWS Security, Azure Security, GCP Security, DevSecOps, Security Compliance, Open Source",
        author: "Ryan Cash"
    },
    
    // Additional Info
    additionalInfo: "Passionate Cloud Security specialist with expertise in Kubernetes security, container security, and cloud security practices. Committed to securing cloud infrastructure and implementing security best practices. Active open source contributor focused on Kubernetes ecosystem projects with a security focus. Innovate through simplicity."
};

