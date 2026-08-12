export type Campaign = {
  id: string
  name: string
  description: string
  logo?: string
  technologies: string[]
  issueCount: number
  contributorCount: number
}

export type Issue = {
  id: string
  title: string
  description: string
  campaignId: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  technologies: string[]
  applicants: number
  labels: string[]
}

export type Contributor = {
  username: string
  name: string
  avatar?: string
  bio: string
  skills: string[]
  contributions: number
  mergedPRs: number
}