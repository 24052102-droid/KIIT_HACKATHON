"use client"

import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  Share2,
  Bookmark,
  ExternalLink,
  CheckCircle2,
  Briefcase,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ApplicationDialog } from "@/components/application-dialog"
import { cn } from "@/lib/utils"
import type { Job } from "@/lib/jobs-data"
import { JOB_TYPE_LABELS, JOB_CATEGORY_LABELS } from "@/lib/jobs-data"

const typeColorMap: Record<string, string> = {
  "full-time": "bg-chart-1/10 text-chart-1 border-chart-1/20",
  "part-time": "bg-chart-3/10 text-chart-3 border-chart-3/20",
  internship: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  contract: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  remote: "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

export function JobDetailClient({ job }: { job: Job }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm" role="list">
          <li>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Jobs
            </Link>
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main Content */}
        <article className="flex-1 min-w-0">
          {/* Header Card */}
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4 sm:gap-5">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-secondary text-lg font-bold text-secondary-foreground sm:h-16 sm:w-16"
                aria-hidden="true"
              >
                {job.companyInitial}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn("text-xs", typeColorMap[job.type])}
                  >
                    {JOB_TYPE_LABELS[job.type]}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {JOB_CATEGORY_LABELS[job.category]}
                  </Badge>
                  {job.featured && (
                    <Badge className="text-xs">Featured</Badge>
                  )}
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-1 text-lg text-muted-foreground">
                  {job.company}
                </p>
              </div>
            </div>

            {/* Meta Grid */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Posted {job.posted}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Apply by {job.deadline}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs font-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Action Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ApplicationDialog job={job}>
                <Button size="lg" className="gap-2">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  Apply Now
                </Button>
              </ApplicationDialog>
              <Button variant="outline" size="lg" className="gap-2" aria-label={`Save ${job.title}`}>
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                Save
              </Button>
              <Button variant="ghost" size="lg" className="gap-2" aria-label="Share this job">
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Share
              </Button>
            </div>
          </div>

          {/* Description */}
          <section className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8" aria-labelledby="description-heading">
            <h2 id="description-heading" className="text-xl font-semibold text-foreground">
              About This Role
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {job.description}
            </p>
          </section>

          {/* Responsibilities */}
          <section className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8" aria-labelledby="responsibilities-heading">
            <h2 id="responsibilities-heading" className="text-xl font-semibold text-foreground">
              Responsibilities
            </h2>
            <ul className="mt-4 flex flex-col gap-3" role="list">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8" aria-labelledby="requirements-heading">
            <h2 id="requirements-heading" className="text-xl font-semibold text-foreground">
              Requirements
            </h2>
            <ul className="mt-4 flex flex-col gap-3" role="list">
              {job.requirements.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8" aria-labelledby="benefits-heading">
            <h2 id="benefits-heading" className="text-xl font-semibold text-foreground">
              Benefits & Perks
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
              {job.benefits.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-chart-2" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-80" aria-label="Quick apply">
          <div className="sticky top-24 flex flex-col gap-4">
            {/* Apply Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">Quick Apply</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Submit your application directly through our platform.
              </p>
              <ApplicationDialog job={job}>
                <Button className="mt-4 w-full gap-2" size="lg">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  Apply Now
                </Button>
              </ApplicationDialog>
              <Button variant="outline" className="mt-2 w-full gap-2" size="default" asChild>
                <a href={job.applicationUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Apply on Company Site
                </a>
              </Button>
              <Separator className="my-4" />
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Deadline</span>
                  <span className="font-medium text-foreground">{job.deadline}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Type</span>
                  <span className="font-medium text-foreground">{JOB_TYPE_LABELS[job.type]}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Category</span>
                  <span className="font-medium text-foreground">{JOB_CATEGORY_LABELS[job.category]}</span>
                </div>
              </div>
            </div>

            {/* Company Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">About {job.company}</h2>
              <div className="mt-3 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-sm font-bold text-secondary-foreground"
                  aria-hidden="true"
                >
                  {job.companyInitial}
                </div>
                <div>
                  <p className="font-medium text-foreground">{job.company}</p>
                  <p className="text-sm text-muted-foreground">{job.location}</p>
                </div>
              </div>
              <Separator className="my-4" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Learn more about working at {job.company} and explore other
                open positions on their careers page.
              </p>
              <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                <Link href={`/jobs?q=${encodeURIComponent(job.company)}`}>
                  View all {job.company} jobs
                </Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
