import type { Campaign } from "../types"

export const campaigns: Campaign[] = [
  {
    id: "grantfox",
    name: "GrantFox",
    description:
      "An open-source platform helping developers discover projects, contribute to campaigns, and build their open-source reputation.",
    technologies: ["React", "TypeScript", "Rust"],
    issueCount: 24,
    contributorCount: 18,
  },
  {
    id: "stellar-tools",
    name: "Stellar Tools",
    description:
      "Developer tools and interfaces for exploring and building on the Stellar ecosystem.",
    technologies: ["React", "TypeScript", "Stellar"],
    issueCount: 16,
    contributorCount: 11,
  },
  {
    id: "oss-health",
    name: "OSS Health",
    description:
      "A project for analyzing the health, activity, and maintainability of open-source repositories.",
    technologies: ["React", "TypeScript", "GitHub API"],
    issueCount: 12,
    contributorCount: 9,
  },
]