import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  // Check if onboarding is complete
  const user = session.user as typeof session.user & { onboardingCompleted?: boolean };
  if (!user.onboardingCompleted) {
    redirect("/onboarding/create-workspace");
  }

  redirect("/dashboard");
}
