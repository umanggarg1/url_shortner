import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { notFound } from "next/navigation"

export default async function RedirectPage({params,}: { params: Promise<{ shortCode: string }> }) {
  const { shortCode } = await params

  const url = await prisma.url.findUnique({
    where: {
      shortUrl: shortCode,
    },
  })

  if (!url) { 
    notFound()
  }

  redirect(url.originalUrl)
}