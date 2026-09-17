import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/db/mongodb";
import { headers } from "next/headers";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clientPromise;
  const db = client.db();
  const workspaces = await db
    .collection("workspaces")
    .find({ ownerId: session.user.id })
    .toArray();

  return NextResponse.json(workspaces);
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, logo } = body;

  if (!name?.trim()) {
    return NextResponse.json({ error: "Workspace name is required" }, { status: 400 });
  }

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const client = await clientPromise;
  const db = client.db();

  const workspace = {
    name: name.trim(),
    slug: `${slug}-${Date.now()}`,
    logo: logo || "🏢",
    ownerId: session.user.id,
    memberIds: [session.user.id],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await db.collection("workspaces").insertOne(workspace);

  // Set as current workspace on user
  await db.collection("user").updateOne(
    { id: session.user.id },
    { $set: { currentWorkspaceId: result.insertedId.toString() } }
  );

  return NextResponse.json({ ...workspace, _id: result.insertedId }, { status: 201 });
}
