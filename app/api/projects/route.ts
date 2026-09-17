import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/db/mongodb";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";

export async function GET(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const workspaceId = searchParams.get("workspaceId");

  const client = await clientPromise;
  const db = client.db();

  const query = workspaceId
    ? { workspaceId, memberIds: session.user.id }
    : { memberIds: session.user.id };

  const projects = await db.collection("projects").find(query).toArray();
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, color, workspaceId } = body;

  if (!name?.trim()) {
    return NextResponse.json({ error: "Project name is required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db();

  // Get the user's current workspace if workspaceId not provided
  let wsId = workspaceId;
  if (!wsId) {
    const user = await db.collection("user").findOne({ id: session.user.id });
    wsId = user?.currentWorkspaceId;
  }

  if (!wsId) {
    return NextResponse.json({ error: "No workspace found" }, { status: 400 });
  }

  const project = {
    name: name.trim(),
    color: color || "#4a7c59",
    workspaceId: wsId,
    ownerId: session.user.id,
    memberIds: [session.user.id],
    statuses: [
      { id: "todo", name: "To Do", color: "#6b7280", order: 0 },
      { id: "in-progress", name: "In Progress", color: "#3b82f6", order: 1 },
      { id: "review", name: "Review", color: "#f59e0b", order: 2 },
      { id: "done", name: "Done", color: "#10b981", order: 3 },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await db.collection("projects").insertOne(project);

  // Mark onboarding complete
  await db.collection("user").updateOne(
    { id: session.user.id },
    { $set: { onboardingCompleted: true } }
  );

  return NextResponse.json({ ...project, _id: result.insertedId }, { status: 201 });
}
