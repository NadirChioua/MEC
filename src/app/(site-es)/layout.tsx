import type { ReactNode } from "react";
import { SiteShell, siteMetadata } from "@/components/layout/SiteShell";
import "../globals.css";

export const metadata = siteMetadata;

/** Root layout of the es pages (the project has one root layout per language, plus the admin one). */
export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell lang="es">{children}</SiteShell>;
}
