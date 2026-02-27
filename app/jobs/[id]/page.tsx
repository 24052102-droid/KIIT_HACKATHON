import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getJobById, jobs } from "@/lib/jobs-data"
import { JobDetailClient } from "./job-detail-client"

export async function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const job = getJobById(id)
  if (!job) return { title: "Job Not Found" }

  return {
    title: `${job.title} at ${job.company}`,
    description: job.description.slice(0, 160),
  }
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const job = getJobById(id)
  if (!job) notFound()

  return <JobDetailClient job={job} />
}
