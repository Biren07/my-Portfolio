import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import User from "@/models/User";
import { defaultProfile } from "@/lib/seedData";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const user = await User.findOne().select("-password");
    if (!user) {
      return NextResponse.json(defaultProfile);
    }
    return NextResponse.json(user);
  } catch (error) {
    console.error("Profile GET Error:", error);
    return NextResponse.json(defaultProfile);
  }
}

export async function PUT(req) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized: " + auth.error }, { status: 401 });
    }

    await connectDB();
    const data = await req.json();

    // Prevent direct password modification here
    delete data.password;

    let user = await User.findOne();
    if (!user) {
      user = new User({ ...defaultProfile, ...data });
    } else {
      Object.assign(user, data);
    }

    await user.save();
    return NextResponse.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Profile PUT Error:", error);
    return NextResponse.json({ message: error.message || "Update failed" }, { status: 500 });
  }
}
