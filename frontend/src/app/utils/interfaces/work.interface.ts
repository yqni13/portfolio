import { ProjectMandate } from "../enums/work.enum"

export interface Project {
    detailImg: string,
    previewImg: string,
    name: string,
    title: string,
    type: ProjectTypes,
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