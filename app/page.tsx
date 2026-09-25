import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { workspacesCol } from "@/lib/db/collections";
import { headers } from "next/headers";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const col = await workspacesCol();
  const userEmail = session.user.email?.toLowerCase().trim();

  // Find workspace by user ID or invited email
  const workspace = await col.findOne({
    $or: [
      { "members.userId": session.user.id },
      ...(userEmail
        ? [{ "members.userId": userEmail }, { "members.email": userEmail }]
        : []),
    ],
  });

  if (workspace) {
    const isAlreadyActive = (workspace.members as any[])?.some(
      (m) => m.userId === session.user.id
    );

    // If not already active by ID but has an invited email slot, activate via arrayFilters
    if (!isAlreadyActive && userEmail) {
      await col.updateOne(
        { _id: workspace._id },
        {
          $set: {
            "members.$[elem].userId": session.user.id,
            "members.$[elem].email": userEmail,
            "members.$[elem].status": "active",
            "members.$[elem].joinedAt": new Date(),
          },
          $unset: {
            "members.$[elem].inviteToken": "",
            "members.$[elem].inviteExpiresAt": "",
          },
        },
        {
          arrayFilters: [
            {
              $or: [{ "elem.userId": userEmail }, { "elem.email": userEmail }],
            },
          ],
        }
      );
    }
    redirect(`/${workspace._id}`);
  }

  redirect("/onboarding/create-workspace");
}
