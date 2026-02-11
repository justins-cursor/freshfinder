import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const reviewSchema = z.object({
  marketId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(1, "Title is required").max(200),
  body: z.string().min(1, "Review body is required").max(2000),
});

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "You must be signed in to leave a review" }, { status: 401 });
    }

    const body = await request.json();
    const data = reviewSchema.parse(body);

    // Verify market exists
    const market = await prisma.market.findUnique({
      where: { id: data.marketId },
    });

    if (!market) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 });
    }

    const review = await prisma.review.create({
      data: {
        rating: data.rating,
        title: data.title,
        body: data.body,
        userId: session.user.id,
        marketId: data.marketId,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
