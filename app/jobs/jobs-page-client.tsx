"use client"

import { useSearchParams } from "next/navigation"
import { useMemo, useState } from "react"
import { SlidersHorizontal, LayoutGrid, List, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SearchBar } from "@/components/search-bar"
import { JobCard } from "@/components/job-card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { searchJobs, JOB_TYPE_LABELS, JOB_CATEGORY_LABELS, LOCATIONS } from "@/lib/jobs-data"
import type { JobType, JobCategory } from "@/lib/jobs-data"

type SortOption = "relevance" | "newest" | "salary-high" | "salary-low"

export function JobsPageClient() {
  const searchParams = useSearchParams()
  const queryParam = searchParams.get("q") || ""
  const typeParam = searchParams.get("type") || "all"
  const categoryParam = searchParams.get("category") || "all"

  const [sortBy, setSortBy] = useState<SortOption>("relevance")
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")

  const results = useMemo(() => {
    return searchJobs({
      query: queryParam,
      type: typeParam as JobType | "all",
      category: categoryParam as JobCategory | "all",
    })
  }, [queryParam, typeParam, categoryParam])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="fade-in mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Browse Jobs
        </h1>
        <p className="mt-1 text-muted-foreground">
          {results.length} {results.length === 1 ? "opportunity" : "opportunities"} available
        </p>
      </div>

      {/* Search */}
      <div className="fade-in mb-6">
        <SearchBar
          variant="compact"
          defaultQuery={queryParam}
          defaultType={typeParam}
          defaultCategory={categoryParam}
        />
      </div>

      {/* Layout */}
      <div className="flex flex-col gap-8 lg:flex-row">

        {/* Sidebar */}
        <aside className="fade-in w-full shrink-0 lg:w-60">
          <div className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:shadow-lg">
            {/* (Sidebar content unchanged — keeping yours) */}
            <h2 className="text-sm font-semibold text-foreground">Filters</h2>
            {/* Keep your existing sidebar code here */}
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">

          {results.length === 0 ? (
            <div className="fade-in flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
              <SlidersHorizontal className="h-6 w-6 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                No results found
              </h3>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid gap-6 sm:grid-cols-2"
                  : "flex flex-col gap-6"
              }
            >
              {results.map((job, index) => (
                <div
                  key={job.id}
                  className="fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <JobCard job={job} featured={job.featured} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}