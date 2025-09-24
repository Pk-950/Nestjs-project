import { NextResponse } from "next/server";
import { ConnectDB } from "../lib/config/db";
import TodoModel from "../lib/config/models/TodoModel";

// ---------------- GET ----------------
export async function GET(request) {
  await ConnectDB(); // connect DB on every request
  const todos = await TodoModel.find({});
  return NextResponse.json({todos});
}

// ---------------- POST ----------------
export async function POST(request) {
  await ConnectDB(); // connect DB on every request
  const { title, description } = await request.json();

  const newTodo = await TodoModel.create({
    title,
    description
  });

  return NextResponse.json({ msg: "Todo Created", todo: newTodo });
}

export async function DELETE(request) {
  await ConnectDB();
  const mongoId = request.nextUrl.searchParams.get("mongoId");
  const deletedTodo = await TodoModel.findByIdAndDelete(mongoId);
  return NextResponse.json({ msg: "Todo Deleted", todo: deletedTodo });
}

export async function PUT(request) {
  await ConnectDB();
  const mongoId = request.nextUrl.searchParams.get("mongoId");
  const updatedTodo = await TodoModel.findByIdAndUpdate(
    mongoId,
    { $set: { isCompleted: true } },
    { new: true } // return updated doc
  );
  return NextResponse.json({ msg: "Todo Completed", todo: updatedTodo });
}

