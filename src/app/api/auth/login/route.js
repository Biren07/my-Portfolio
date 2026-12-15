import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { signToken } from "@/lib/auth";
import User from "@/models/User";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Certificate from "@/models/Certificate";
import { defaultProfile, defaultProjects, defaultSkills, defaultCertificates } from "@/lib/seedData";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400 }
      );
    }

    try {
      await connectDB();
    } catch (dbErr) {
      // If DB fails to connect, allow emergency login with default credentials for offline testing
      if (username === "admin" && password === "admin123") {
        const token = signToken({ username: "admin", id: "default-admin" });
        return NextResponse.json({
          token,
          username: "admin",
          name: "Birendra Singh Dhami",
          message: "Logged in (Offline / Fallback Mode)",
        });
      }
      return NextResponse.json(
        { message: "Database connection failed. Please check MONGODB_URI in .env." },
        { status: 500 }
      );
    }

    // Check if any admin exists
    let admin = await User.findOne({ username });

    // Auto-seed if first time running
    const totalUsers = await User.countDocuments();
    if (totalUsers === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      admin = await User.create({
        ...defaultProfile,
        username: "admin",
        password: hashedPassword,
      });

      // Also seed projects, skills, and certificates if empty
      const projectCount = await Project.countDocuments();
      if (projectCount === 0) {
        await Project.insertMany(defaultProjects);
      }
      const skillCount = await Skill.countDocuments();
      if (skillCount === 0) {
        await Skill.insertMany(defaultSkills);
      }
      const certCount = await Certificate.countDocuments();
      if (certCount === 0) {
        await Certificate.insertMany(defaultCertificates);
      }
    }

    if (!admin) {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401 }
      );
    }

    const token = signToken({ id: admin._id, username: admin.username });

    return NextResponse.json({
      token,
      username: admin.username,
      name: admin.name,
      message: "Logged in successfully",
    });
  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
