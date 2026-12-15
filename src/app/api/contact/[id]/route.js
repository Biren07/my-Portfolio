import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Contact from "@/models/Contact";

export async function PATCH(req, { params }) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();

    const updated = await Contact.findByIdAndUpdate(
      params.id,
      { read: body.read },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ message: "Message not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const deleted = await Contact.findByIdAndDelete(params.id);
    if (!deleted) {
      return NextResponse.json({ message: "Message not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Message deleted" });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
