import Link from "next/link"
import { ArrowRight, Building2, MapPin, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SearchBar } from "@/components/search-bar"
import { JobCard } from "@/components/job-card"
import { StatCard } from "@/components/stat-card"
import { getFeaturedJobs, JOB_CATEGORY_LABELS } from "@/lib/jobs-data"
import type { JobCategory } from "@/lib/jobs-data"

const categoryIcons: Record<string, React.ReactNode> = {
  engineering: <span aria-hidden="true" className="text-lg">{"</>"}</span>,
  design: <span aria-hidden="true" className="text-lg">{"*"}</span>,
  marketing: <span aria-hidden="true" className="text-lg">{"M"}</span>,
  sales: <span aria-hidden="true" className="text-lg">{"$"}</span>,
  finance: <span aria-hidden="true" className="text-lg">{"F"}</span>,
  operations: <span aria-hidden="true" className="text-lg">{"O"}</span>,
  "data-science": <span aria-hidden="true" className="text-lg">{"D"}</span>,
  product: <span aria-hidden="true" className="text-lg">{"P"}</span>,
}

export default function HomePage() {
  const featuredJobs = getFeaturedJobs()

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-card" aria-labelledby="hero-heading">
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4 px-3 py-1">
              Over 500+ opportunities this month
            </Badge>
            <h1 id="hero-heading" className="text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Find your next{" "}
              <span className="text-primary">opportunity</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Discover internships, entry-level jobs, and career opportunities
              tailored for students and recent graduates at top companies.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
            <SearchBar />
          </div>

          <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Popular:</span>
            {["Software Engineer", "Design Intern", "Data Science", "Marketing"].map((term) => (
              <Link
                key={term}
                href={`/jobs?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-border bg-background px-3 py-1 text-sm transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label="Platform statistics">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard icon={Building2} value="200+" label="Companies Hiring" />
          <StatCard icon={TrendingUp} value="500+" label="Open Positions" />
          <StatCard icon={Users} value="10K+" label="Students Placed" />
          <StatCard icon={MapPin} value="50+" label="Cities Covered" />
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8" aria-labelledby="featured-heading">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold tracking-tight text-foreground">
              Featured Opportunities
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Hand-picked roles from top employers
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/jobs">
              View all jobs
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} featured />
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" asChild className="w-full">
            <Link href="/jobs">
              View all jobs
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-border bg-card" aria-labelledby="categories-heading">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 id="categories-heading" className="text-2xl font-bold tracking-tight text-foreground">
              Browse by Category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore roles across different fields
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {(Object.entries(JOB_CATEGORY_LABELS) as [JobCategory, string][]).map(
              ([value, label]) => (
                <Link
                  key={value}
                  href={`/jobs?category=${value}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-all hover:border-primary/30 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary font-semibold text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                    {categoryIcons[value]}
                  </span>
                  <div>
                    <span className="text-sm font-medium text-foreground">{label}</span>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="cta-heading">
        <div className="rounded-2xl border border-primary/20 bg-primary/5 px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 id="cta-heading" className="text-pretty text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Ready to start your career?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-muted-foreground">
            Join thousands of students who found their dream job through
            StudentJobs. New opportunities are added every day.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/jobs">
                Browse All Jobs
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/jobs?type=internship">View Internships</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
