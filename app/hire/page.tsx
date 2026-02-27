import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Hire Talent",
  description: "Post jobs and connect with top student talent on Xenova.",
}

export default function HirePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">

      {/* Hero Section */}
      <section className="fade-in text-center">
        <h1 className="text-4xl font-bold tracking-tight xenova-gradient-text">
          Hire Top Student Talent
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Post internships, entry-level roles, and connect directly with
          motivated students and graduates.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/hire/post-job">
              Post a Job
            </Link>
          </Button>

          <Button variant="outline" size="lg">
            View Pricing
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="mt-20 grid gap-8 sm:grid-cols-3">
        <div className="card-hover rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Targeted Reach</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Connect with students across engineering, business, design, and more.
          </p>
        </div>

        <div className="card-hover rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Fast Applications</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Receive applications instantly and manage them in one dashboard.
          </p>
        </div>

        <div className="card-hover rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Verified Profiles</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Review candidate skills, resumes, and portfolios easily.
          </p>
        </div>
      </section>

    </main>
  )
}