import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { event_name, properties, timestamp, page_url, session_id } =
      await request.json();

    // Validate required fields
    if (!event_name || typeof event_name !== "string") {
      return NextResponse.json(
        { error: "Invalid event_name" },
        { status: 400 }
      );
    }

    if (!session_id) {
      return NextResponse.json(
        { error: "Missing session_id" },
        { status: 400 }
      );
    }

    // Get authenticated user (or null for anonymous)
    const session = await auth.api.getSession({ headers: request.headers });

    // Store event
    await prisma.event.create({
      data: {
        eventName: event_name,
        userId: session?.user?.id || null,
        sessionId: session_id,
        properties: properties || {},
        pageUrl: page_url,
        timestamp: timestamp ? new Date(timestamp) : new Date(),
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Failed to track event" },
      { status: 500 }
    );
  }
}
