import type { Metadata } from "next"
import { Suspense } from "react"
import { JobsPageClient } from "./jobs-page-client"

export const metadata: Metadata = {
  title: "Browse Jobs",
  description:
    "Search and filter through hundreds of jobs, internships, and career opportunities for students and recent graduates.",
}

function JobsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <div className="h-9 w-48 animate-pulse rounded-md bg-secondary" />
        <div className="mt-2 h-5 w-32 animate-pulse rounded-md bg-secondary" />
      </div>
      <div className="mb-6 h-10 animate-pulse rounded-md bg-secondary" />
      <div className="flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-xl border border-border bg-card"
          />
        ))}
      </div>
    </div>
  )
}

export default function JobsPage() {
  return (
    <Suspense fallback={<JobsLoading />}>
      <div className="fade-in">
        <JobsPageClient />
      </div>
    </Suspense>
  )
}