import Link from "next/link"
import { Briefcase } from "lucide-react"

const footerLinks = {
  "For Students": [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/jobs?type=internship", label: "Internships" },
    { href: "/jobs?type=remote", label: "Remote Positions" },
    { href: "/jobs?type=full-time", label: "Full-time Roles" },
  ],
  Categories: [
    { href: "/jobs?category=engineering", label: "Engineering" },
    { href: "/jobs?category=design", label: "Design" },
    { href: "/jobs?category=marketing", label: "Marketing" },
    { href: "/jobs?category=data-science", label: "Data Science" },
  ],
  Resources: [
    { href: "#", label: "Career Advice" },
    { href: "#", label: "Resume Tips" },
    { href: "#", label: "Interview Prep" },
    { href: "#", label: "Salary Guide" },
  ],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              aria-label="StudentJobs home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary" aria-hidden="true">
                <Briefcase className="h-4 w-4 text-primary-foreground" />
              </span>
              <span className="text-lg font-semibold tracking-tight">StudentJobs</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Connecting students and recent graduates with opportunities at
              leading companies worldwide.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
              <ul className="mt-3 flex flex-col gap-2.5" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            {"2026 StudentJobs. All rights reserved. Built for students, by students."}
          </p>
        </div>
      </div>
    </footer>
  )
}
