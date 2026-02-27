"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function PostJobPage() {
  const [title, setTitle] = useState("")
  const [company, setCompany] = useState("")
  const [location, setLocation] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert("Job posted successfully! (Demo Mode)")
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">

      <h1 className="text-3xl font-bold xenova-gradient-text mb-8">
        Post a Job
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-border bg-card p-8 shadow-sm"
      >
        <div>
          <label className="block text-sm font-medium">Job Title</label>
          <input
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Company Name</label>
          <input
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Location</label>
          <input
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <Button type="submit" size="lg" className="w-full">
          Publish Job
        </Button>
      </form>

    </main>
  )
}