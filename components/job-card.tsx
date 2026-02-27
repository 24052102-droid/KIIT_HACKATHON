import Link from "next/link"
import { MapPin, Clock, DollarSign, Bookmark } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Job } from "@/lib/jobs-data"
import { JOB_TYPE_LABELS } from "@/lib/jobs-data"

const typeColorMap: Record<string, string> = {
  "full-time": "bg-chart-1/10 text-chart-1 border-chart-1/20",
  "part-time": "bg-chart-3/10 text-chart-3 border-chart-3/20",
  internship: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  contract: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  remote: "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

export function JobCard({ job, featured = false }: { job: Job; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative rounded-xl border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md focus-within:ring-2 focus-within:ring-ring",
        featured && "border-primary/20 ring-1 ring-primary/10"
      )}
    >
      {featured && (
        <span className="absolute -top-2.5 left-4 inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
          Featured
        </span>
      )}

      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-sm font-bold text-secondary-foreground"
          aria-hidden="true"
        >
          {job.companyInitial}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href={`/jobs/${job.id}`}
                className="text-base font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              >
                <span className="absolute inset-0" aria-hidden="true" />
                {job.title}
              </Link>
              <p className="mt-0.5 text-sm text-muted-foreground">{job.company}</p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              className="relative z-10 shrink-0 text-muted-foreground hover:text-primary"
              aria-label={`Save ${job.title} at ${job.company}`}
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{job.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DollarSign className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{job.salary}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{job.posted}</span>
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn("text-xs", typeColorMap[job.type])}
            >
              {JOB_TYPE_LABELS[job.type]}
            </Badge>
            {job.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
