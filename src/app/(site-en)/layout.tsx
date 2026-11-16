import type { ReactNode } from "react";
import { SiteShell, siteMetadata } from "@/components/layout/SiteShell";
import "../globals.css";

export const metadata = siteMetadata;

/** Root layout of the en pages (the project has one root layout per language, plus the admin one). */
export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
