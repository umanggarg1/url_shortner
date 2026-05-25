import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server";

export async function GET() {
  try{
    const urls = await prisma.url.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
    })
      
    return NextResponse.json(urls)
  }
  catch (error) {
    console.error("Error fetching URLs:", error);
    return NextResponse.json(
      { error: "Something went wrong while fetching URLs" },
      { status: 500 }
    )
  }
}
