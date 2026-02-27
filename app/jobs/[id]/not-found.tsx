import Link from "next/link"
import { Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function JobNotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
        <Briefcase className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">
        Job Not Found
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        This job listing may have been removed or the link is incorrect.
        Browse our current openings to find your next opportunity.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href="/jobs">Browse Jobs</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </main>
  )
}
