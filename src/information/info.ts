import type {ExperienceProps, ProjectProps} from "../types.ts";
import {
    IconBriefcase,
    IconCodeAi
} from "@tabler/icons-react";

export const techStack = {
    languages: ["Python", "TypeScript", "C", "Java"],
    frameworks: ["PostgreSQL", "Express", "React", "Node.js", "Mantine", "Bootstrap"],
    technologies: ["Git", "GitHub", "VS Code", "SQL", "Linux"],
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
        description: "Upcoming internship focused on software development. Will be contributing to real-world projects and gaining hands-on experience with industry best practices",
        skills: ["TypeScript", "PERN Stack", "Supabase", "Prisma ORM", "Agile", "Mantine", "Render", "Groq"],
        url: "https://hanover-ibank.onrender.com/",
        features: ["Content Management System"],
        organization: "CS 3733 Software Engineering (in collaboration with Hanover Insurance)"
    },
    {
        image: "projects/milk-it.png",
        title: "Milk-It!",
        description: "Upcoming internship focused on software development. Will be contributing to real-world projects and gaining hands-on experience with industry best practices",
        skills: ["Python", "FastAPI", "HTML", "JavaScript", "CSS", "Render"],
        url: "https://milk-it.onrender.com/",
        repo: "https://github.com/Flippyfun02/milk-it",
        features: ["Web Scraper for Recipes", "Dynamic Grocery List Management"]
    },
    {
        title: "Rate My Dorm",
        description: "Upcoming internship focused on software development. Will be contributing to real-world projects and gaining hands-on experience with industry best practices",
        skills: ["Python", "FastAPI", "HTML", "JavaScript", "CSS", "Railway"],
        // url: "https://milk-it.onrender.com/",
        features: ["Dorm Rating System", "Search"],
        organization: "GoatHacks 2026"
    },
]