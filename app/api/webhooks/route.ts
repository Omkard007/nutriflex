import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);

    const { id, email_addresses, first_name, last_name } = evt.data as any;
    const eventType = evt.type;

    if (eventType === "user.created") {
      const email = email_addresses?.[0]?.email_address || null;
      const name = [first_name, last_name].filter(Boolean).join(" ") || null;

      await prisma.user.upsert({
        where: { clerkId: id },
        update: { email, name },
        create: {
          clerkId: id,
          email,
          name,
          mealsPerDay: 3, // Set a default value or adjust as needed
        },
      });

      console.log(`✅ User stored in DB: ${id}`);
    }

    return new Response("Webhook received", { status: 200 });
  } catch (err) {
    console.error("❌ Error verifying webhook:", err);
    return new Response("Error verifying webhook", { status: 400 });
  }
}
