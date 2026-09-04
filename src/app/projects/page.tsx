import type { Metadata } from "next";
import { ProjectsListClient } from "@/components/projects/ProjectsListClient";

export const metadata: Metadata = {
  title: "Projects — Dimas Satrio Nugroho",
  description:
    "Web applications and enterprise systems built by Dimas Satrio Nugroho — from business management to financial automation.",
};

export default function ProjectsPage() {
  return <ProjectsListClient />;
}
