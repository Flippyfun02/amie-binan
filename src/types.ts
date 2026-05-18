import { IconCode } from "@tabler/icons-react";

export type ExperienceProps = {
    icon: typeof IconCode,
    title: string,
    organization: string,
    description: string,
    skills: string[],
    duration: string
}

export type ProjectProps = {
    image?: string,
    title: string,
    description: string,
    skills: string[],
    url?: string,
    repo?: string,
    features: string[],
    organization?: string,
}