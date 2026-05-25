import { prisma } from "@/lib/prisma"

export async function GET() {
  const result = await prisma.url.findMany()

  return Response.json(result)
}