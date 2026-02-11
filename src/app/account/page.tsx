import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AccountClient } from "./AccountClient";

export const metadata = {
  title: "My Account",
};

export default async function AccountPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true },
  });

  if (!user) {
    redirect("/login");
  }

  const reviews = await prisma.review.findMany({
    where: { userId: session.user.id },
    include: {
      market: { select: { name: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AccountClient
      user={JSON.parse(JSON.stringify(user))}
      reviews={JSON.parse(JSON.stringify(reviews))}
    />
  );
}
