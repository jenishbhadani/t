import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/db/mongodb";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";

export async function GET(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");
  const status = searchParams.get("status");

  const client = await clientPromise;
  const db = client.db();

  const query: Record<string, unknown> = {};
  if (projectId) query.projectId = projectId;
  if (status) query.status = status;

  const tasks = await db
    .collection("tasks")
    .find(query)
    .sort({ order: 1, createdAt: -1 })
    .toArray();

  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, description, projectId, status, priority, assigneeId, dueDate } = body;

  if (!title?.trim()) {
    return NextResponse.json({ error: "Task title is required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db();

  // Get current max order
  const maxOrderTask = await db
    .collection("tasks")
    .find({ projectId, status: status || "todo" })
    .sort({ order: -1 })
    .limit(1)
    .toArray();

  const order = maxOrderTask.length > 0 ? (maxOrderTask[0].order as number) + 1 : 0;

  const task = {
    title: title.trim(),
    description: description || "",
    projectId,
    status: status || "todo",
    priority: priority || "medium",
    assigneeId: assigneeId || null,
    dueDate: dueDate ? new Date(dueDate) : null,
    order,
    createdBy: session.user.id,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await db.collection("tasks").insertOne(task);
  return NextResponse.json({ ...task, _id: result.insertedId }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { id, ...updates } = body;

  if (!id) return NextResponse.json({ error: "Task ID is required" }, { status: 400 });

  const client = await clientPromise;
  const db = client.db();

  const result = await db.collection("tasks").updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...updates, updatedAt: new Date() } }
  );

  if (result.matchedCount === 0) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
