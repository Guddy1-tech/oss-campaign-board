import type { Issue } from "../types"

export const issues: Issue[] = [
  {
    id: "issue-1",
    title: "Create responsive navigation",
    description:
      "Build the main responsive navigation for the OSS Campaign Board. The navigation should work across desktop, tablet, and mobile screen sizes.",
    campaignId: "grantfox",
    difficulty: "Beginner",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    applicants: 3,
    labels: ["frontend", "good-first-issue", "ui"],
  },
  {
    id: "issue-2",
    title: "Implement campaign search",
    description:
      "Add search functionality to the campaign discovery page. Users should be able to search campaigns by name and description.",
    campaignId: "grantfox",
    difficulty: "Intermediate",
    technologies: ["React", "TypeScript"],
    applicants: 5,
    labels: ["frontend", "search"],
  },
  {
    id: "issue-3",
    title: "Add campaign filtering",
    description:
      "Allow users to filter campaigns based on technologies such as React, TypeScript, Rust, and Stellar.",
    campaignId: "grantfox",
    difficulty: "Intermediate",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    applicants: 2,
    labels: ["frontend", "filtering"],
  },
  {
    id: "issue-4",
    title: "Build issue details layout",
    description:
      "Create the issue details page displaying the issue description, technologies, difficulty, labels, applicants, and application action.",
    campaignId: "grantfox",
    difficulty: "Beginner",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    applicants: 1,
    labels: ["frontend", "good-first-issue"],
  },
  {
    id: "issue-5",
    title: "Create contributor profile",
    description:
      "Build a contributor profile page showing contributor information, skills, contributions, and merged pull requests.",
    campaignId: "grantfox",
    difficulty: "Intermediate",
    technologies: ["React", "TypeScript"],
    applicants: 4,
    labels: ["frontend", "profile"],
  },
  {
    id: "issue-6",
    title: "Add loading skeletons",
    description:
      "Create reusable loading skeleton components for campaign cards and issue cards.",
    campaignId: "grantfox",
    difficulty: "Beginner",
    technologies: ["React", "Tailwind CSS"],
    applicants: 0,
    labels: ["frontend", "good-first-issue", "ui"],
  },
  {
    id: "issue-7",
    title: "Add accessible modal component",
    description:
      "Create a reusable accessible modal component that supports keyboard navigation, focus management, and closing with the Escape key.",
    campaignId: "grantfox",
    difficulty: "Advanced",
    technologies: ["React", "TypeScript"],
    applicants: 6,
    labels: ["frontend", "accessibility"],
  },
]