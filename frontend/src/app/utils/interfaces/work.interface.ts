import { ProjectMandate } from "../enums/work.enum"

export interface Project {
    thumbnail: string,
    preThumbnail: string,
    name: string,
    preName?: string,
    type: ProjectTypes,
    intro: string,
    description: string,
    impact: string[],
    techstack: ProjectTechstack[],
    links: ProjectLinks,
}

interface ProjectLinks {
    repo: string,
    demo?: string,
    live?: string
}

interface ProjectTypes {
    stack: string,
    mandate: ProjectMandate
}

interface ProjectTechstack {
    name: string,
    icon: string,
    link: string
}