import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { workspacesCol, getDb } from "@/lib/db/collections";
import { headers } from "next/headers";
import { createNotification } from "@/lib/notifications/create-notification";
import { randomBytes } from "crypto";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const col = await workspacesCol();

  const workspace = await col.findOne({
    $or: [
      { "members.inviteToken": token },
      { "settings.inviteLinkToken": token },
      { "inviteLinks": { $elemMatch: { code: token, isActive: true } } },
    ],
  });

  if (!workspace) {
    return NextResponse.json({ error: "Invalid or expired invitation token" }, { status: 404 });
  }

  const invitedMember = (workspace.members as any[])?.find((m) => m.inviteToken === token);
  if (invitedMember?.inviteExpiresAt && new Date(invitedMember.inviteExpiresAt) < new Date()) {
    return NextResponse.json({ error: "Invitation has expired" }, { status: 410 });
  }

  const activeInviteLink = (workspace.inviteLinks as any[])?.find(
    (l) => l.code === token && l.isActive
  );

  const role = invitedMember?.role ?? activeInviteLink?.role ?? "member";
  const invitedEmail =
    invitedMember?.email ||
    (invitedMember?.userId && invitedMember.userId.includes("@") ? invitedMember.userId : undefined);

  return NextResponse.json({
    workspaceId: workspace._id,
    workspaceName: workspace.name,
    workspaceLogo: workspace.logoUrl,
    role,
    invitedEmail,
  });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const col = await workspacesCol();

  const workspace = await col.findOne({
    $or: [
      { "members.inviteToken": token },
      { "settings.inviteLinkToken": token },
      { "inviteLinks": { $elemMatch: { code: token, isActive: true } } },
    ],
  });

  if (!workspace) {
    return NextResponse.json({ error: "Invalid or expired invitation token" }, { status: 404 });
  }

  const invitedMember = (workspace.members as any[])?.find((m) => m.inviteToken === token);
  if (invitedMember?.inviteExpiresAt && new Date(invitedMember.inviteExpiresAt) < new Date()) {
    return NextResponse.json({ error: "Invitation has expired" }, { status: 410 });
  }

  const activeInviteLink = (workspace.inviteLinks as any[])?.find(
    (l) => l.code === token && l.isActive
  );
  const assignedRole = invitedMember?.role ?? activeInviteLink?.role ?? "member";

  // Check if caller already has an active session
  const session = await auth.api.getSession({ headers: await headers() });

  let userId: string;
  let userEmail: string;
  let userName: string;
  let needsDirectLoginRedirect = false;
  let loginVerificationToken = "";

  if (session?.user) {
    userId = session.user.id;
    userEmail = session.user.email?.toLowerCase().trim() || "";
    userName = session.user.name || userEmail.split("@")[0];
  } else {
    // Unauthenticated user: direct accept without magic link verification email
    const body = await req.json().catch(() => ({}));
    const rawEmail =
      invitedMember?.email ||
      (invitedMember?.userId && invitedMember.userId.includes("@") ? invitedMember.userId : undefined) ||
      body.email;

    if (!rawEmail || typeof rawEmail !== "string") {
      return NextResponse.json(
        { error: "Email address is required to accept this invitation" },
        { status: 400 }
      );
    }

    userEmail = rawEmail.toLowerCase().trim();
    userName = body.name || userEmail.split("@")[0];

    const db = await getDb();
    const existingUser = await db.collection("user").findOne({ email: userEmail });

    if (existingUser) {
      userId = (existingUser._id || existingUser.id).toString();
      await db.collection("user").updateOne(
        { _id: existingUser._id },
        {
          $set: {
            emailVerified: true,
            onboardingCompleted: true,
            currentWorkspaceId: String(workspace._id),
            updatedAt: new Date(),
          },
        }
      );
    } else {
      const insertResult = await db.collection("user").insertOne({
        name: userName,
        email: userEmail,
        emailVerified: true,
        onboardingCompleted: true,
        currentWorkspaceId: String(workspace._id),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      userId = insertResult.insertedId.toString();
    }

    // Generate a single-use verification token to directly establish the session in the user's browser
    loginVerificationToken = randomBytes(24).toString("hex");
    await db.collection("verification").insertOne({
      identifier: loginVerificationToken,
      value: JSON.stringify({
        email: userEmail,
        name: userName,
      }),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    needsDirectLoginRedirect = true;
  }

  // Check if already an active member
  const existingMember = (workspace.members as any[])?.find(
    (m) => m.userId === userId || (userEmail && (m.email === userEmail || m.userId === userEmail))
  );

  if (existingMember && existingMember.status === "active" && existingMember.userId === userId) {
    const redirectUrl = needsDirectLoginRedirect
      ? `/api/auth/magic-link/verify?token=${loginVerificationToken}&callbackURL=${encodeURIComponent(`/${workspace._id}`)}`
      : `/${workspace._id}`;

    return NextResponse.json({
      success: true,
      message: "Already a member of this workspace",
      workspaceId: workspace._id,
      redirectUrl,
    });
  }

  if (invitedMember) {
    // Activate existing invited member slot
    const query = invitedMember.inviteToken
      ? { _id: workspace._id, "members.inviteToken": invitedMember.inviteToken }
      : { _id: workspace._id, "members.userId": invitedMember.userId };

    await col.updateOne(
      query,
      {
        $set: {
          "members.$.userId": userId,
          "members.$.email": userEmail,
          "members.$.role": assignedRole,
          "members.$.status": "active",
          "members.$.joinedAt": new Date(),
        },
        $unset: {
          "members.$.inviteToken": "",
          "members.$.inviteExpiresAt": "",
        },
      }
    );
  } else {
    // Joined via shareable invite link
    await col.updateOne(
      { _id: workspace._id },
      {
        $push: {
          members: {
            userId,
            email: userEmail,
            role: assignedRole,
            status: "active" as const,
            joinedAt: new Date(),
          },
        } as any,
      }
    );
  }

  // Notify workspace owner & admins
  const notifyRecipients = (workspace.members as any[])
    .filter((m) => (m.role === "owner" || m.role === "admin") && m.userId && m.userId !== userId)
    .map((m) => m.userId);

  if (notifyRecipients.length > 0) {
    createNotification({
      workspaceId: workspace._id,
      actorId: userId,
      recipientIds: notifyRecipients,
      triggerType: "invite_accepted",
      entityType: "workspace",
      entityId: workspace._id,
      title: `${userName || userEmail} joined ${workspace.name}`,
    });
  }

  const redirectUrl = needsDirectLoginRedirect
    ? `/api/auth/magic-link/verify?token=${loginVerificationToken}&callbackURL=${encodeURIComponent(`/${workspace._id}`)}`
    : `/${workspace._id}`;

  return NextResponse.json({
    success: true,
    workspaceId: workspace._id,
    workspaceName: workspace.name,
    redirectUrl,
  });
}
