"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { JOB_TYPE_LABELS, JOB_CATEGORY_LABELS } from "@/lib/jobs-data"
import type { JobType, JobCategory } from "@/lib/jobs-data"

export function SearchBar({
  defaultQuery = "",
  defaultType = "all",
  defaultCategory = "all",
  variant = "hero",
}: {
  defaultQuery?: string
  defaultType?: string
  defaultCategory?: string
  variant?: "hero" | "compact"
}) {
  const router = useRouter()
  const [query, setQuery] = useState(defaultQuery)
  const [type, setType] = useState(defaultType)
  const [category, setCategory] = useState(defaultCategory)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set("q", query)
    if (type && type !== "all") params.set("type", type)
    if (category && category !== "all") params.set("category", category)
    router.push(`/jobs?${params.toString()}`)
  }

  if (variant === "hero") {
    return (
      <form onSubmit={handleSearch} role="search" aria-label="Search jobs">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-lg sm:flex-row sm:items-end sm:gap-2">
          <div className="flex-1">
            <label htmlFor="hero-search" className="sr-only">
              Search jobs by title, company, or keyword
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="hero-search"
                type="search"
                placeholder="Job title, company, or keyword..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-11 pl-9 text-sm"
              />
            </div>
          </div>

          <div className="flex gap-2 sm:shrink-0">
            <div className="flex-1 sm:w-40">
              <label htmlFor="hero-type" className="sr-only">
                Job type
              </label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger id="hero-type" className="h-11 w-full">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {(Object.entries(JOB_TYPE_LABELS) as [JobType, string][]).map(
                    ([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 sm:w-40">
              <label htmlFor="hero-category" className="sr-only">
                Category
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="hero-category" className="h-11 w-full">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {(
                    Object.entries(JOB_CATEGORY_LABELS) as [JobCategory, string][]
                  ).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" size="lg" className="h-11 shrink-0 px-6 sm:w-auto">
            <Search className="mr-2 h-4 w-4" aria-hidden="true" />
            Search
          </Button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSearch} role="search" aria-label="Filter jobs" className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <label htmlFor="compact-search" className="sr-only">
          Search jobs
        </label>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          id="compact-search"
          type="search"
          placeholder="Search jobs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-10 pl-9"
        />
      </div>

      <div className="flex gap-2">
        <div className="w-36">
          <label htmlFor="compact-type" className="sr-only">Job type</label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger id="compact-type" className="h-10 w-full">
              <SelectValue placeholder="Job Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {(Object.entries(JOB_TYPE_LABELS) as [JobType, string][]).map(
                ([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        <div className="w-40">
          <label htmlFor="compact-category" className="sr-only">Category</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="compact-category" className="h-10 w-full">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {(
                Object.entries(JOB_CATEGORY_LABELS) as [JobCategory, string][]
              ).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button type="submit" size="default" className="h-10 shrink-0">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only sm:ml-2">Search</span>
        </Button>
      </div>
    </form>
  )
}
