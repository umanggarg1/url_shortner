import { prisma } from "@/lib/prisma"
import { generateShortCode } from "@/lib/shortner"
import { isValidUrl } from "@/lib/validation"
import { NextRequest, NextResponse } from "next/server"


export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url } = body

    if (!url || !isValidUrl(url)) {
      return Response.json(
        { error: "Invalid URL" },
        { status: 400 }
      )
    }

    const shortCode = generateShortCode()

    const newUrl = await prisma.url.create({
      data: {
        originalUrl: url,
        shortUrl: shortCode,
      },
    })

    return NextResponse.json({
      shortUrl: `http://localhost:3000/${newUrl.shortUrl}`,
    })

  } catch (error) {
    return Response.json(
      { error: "Something went wrong", errorMessage: (error as Error).message },
      { status: 500 }
    )
  }
}