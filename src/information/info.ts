import type {ExperienceProps, ProjectProps} from "../types.ts";
import {
    IconBriefcase,
    IconCodeAi
} from "@tabler/icons-react";

export const techStack = {
    languages: ["Python", "TypeScript", "C", "Java", "HTML", "CSS", "JavaScript"],
    frameworks: ["PostgreSQL", "Express", "React", "Node.js", "Mantine", "Bootstrap"],
    technologies: ["Git", "GitHub", "Visual Studio Code", "Webstorm", "SQL", "Oracle", "Linux"],
}

export const courses = [
    "Algorithms",
    "Software Engineering",
    "Accelerated Object Oriented Programming",
    "Foundations of Computer Science",
    "Operating Systems",
    "Database Systems I",
    "Systems Programming",
    "Machine Organization & Assembly",
    "Introduction to Artificial Intelligence",
    "Data Science II: Statistical Modeling",
    "Probability for Applications"
]

export const experiences: ExperienceProps[] = [
    {
        icon: IconBriefcase,
        title: "Student Assistant",
        organization: "New York State Department of Transportation",
        description: "Upcoming internship focused on software development. Will be contributing to real-world projects and gaining hands-on experience with industry best practices",
        skills: ["C", "C#"],
        duration: "June 4, 2026 - Present"
    },
    {
        icon: IconCodeAi,
        title: "AI Fellow",
        organization: "Break Through Tech",
        description: "Selected for a competitive AI fellowship program. Will be working on machine learning projects and collaborating with industry professionals.",
        skills: ["Python", "Machine Learning"],
        duration: "April 1, 2026 - Present"
    },
];

export const projects: ProjectProps[] = [
    {
        image: "projects/ibank.png",
        title: "Hanover iBank",
        description: `
        This D term, I worked on a 9-person team to apply Agile development methodologies and software design patterns in the creation of a cloud-hosted web application prototype for Hanover Insurance. The final software application prototype included a content management system, user and role management system, login authentication, data analytics, and a customizable dashboard. 
        As an Assistant Lead Software Engineer, I played a significant role in project coordination and technical leadership throughout the project lifecycle. I worked closely with the lead team to coordinate project tasks and keep the team aligned and on schedule across the entire eight-week development cycle.
        I served as the technical backend team lead and developed several core application features, including bulk content uploading, JWT-protected routes, AI-powered search, and claims workflow functionality.
        `,
        skills: ["Project Management", "TypeScript", "PERN Stack", "Supabase", "Prisma ORM", "Agile", "Mantine", "Render", "Groq"],
        url: "https://hanover-ibank.onrender.com/",
        features: ["Content Management System", "Role-Based User Management", "Authentication", "Customizable Analytics Dashboard", "Protected Routes", "AI-Powered Search + Filters", "Claims Workflow"],
        organization: "CS 3733 Software Engineering (in collaboration with Hanover Insurance)"
    },
    {
        image: "projects/milk-it.png",
        title: "Milk-It!",
        description: `
        Milk-It is a grocery list manager that can take a recipe link and add all the ingredients into a succinct list. The app uses the pint library to add the exact amount of each ingredient the user needs. 
        The app also can dynamically scale recipe ingredients. I started this project when I took an interest in cooking and caught myself going down rabbit holes of recipe ideas but was too lazy to write a list. 
        I've learned through this project, from python packages and touching the surface of NLP to fully developing a dynamic front end with JavaScript and connecting it to my python backend with FastAPI. I had so 
        much fun designing this site and as I learn new skills, I plan on expanding upon the foundation I've laid.
        `,
        skills: ["Python", "FastAPI", "HTML", "JavaScript", "CSS", "Render"],
        url: "https://milk-it.onrender.com/",
        repo: "https://github.com/Flippyfun02/milk-it",
        features: ["Web Scraper for Recipes", "Dynamic Grocery List Management", "Recipe Scaler"]
    },
    {
        title: "Rate My Dorm",
        description: `
        For GoatHacks 2026, I worked with a team of developers to create a solution. Rate My Dorm is a website that helps students decide which on-campus residence best suits their needs based on room size, dining proximity, academic building proximity, amenities, and other features.
        For our team, this was our first time not only taking on such an intensive idea, it was our first time coordinating 5 developers simultaneously. Despite these challenges, in just 36 hours, we were able to design and implement a working UI, integrate a backend database, and deploy our appliation
        using Railway. In the end, we won "Best Community Hack" among our peers. 
        `,
        skills: ["Python", "FastAPI", "MongoDB", "HTML", "JavaScript", "CSS", "Railway"],
        // url: "https://milk-it.onrender.com/",
        features: ["Dorm Rating System", "Search"],
        organization: "GoatHacks 2026",
        repo: "https://github.com/VZamora5/rate-my-dorm",
    },
]