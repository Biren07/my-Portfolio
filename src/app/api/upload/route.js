import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
  try {
    const auth = verifyToken(req);
    if (!auth.valid) {
      return NextResponse.json({ message: "Unauthorized: " + auth.error }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Convert to Data URI for Cloudinary upload
    const base64Data = buffer.toString("base64");
    const mimeType = file.type || "application/octet-stream";
    const dataUri = `data:${mimeType};base64,${base64Data}`;

    // Upload to Cloudinary (resource_type: "auto" supports images and PDFs)
    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      folder: "portfolio_uploads",
      resource_type: "auto",
    });

    return NextResponse.json({
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
      format: uploadResult.format,
      name: file.name,
      message: "Uploaded to Cloudinary successfully",
    });
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    return NextResponse.json(
      { message: error.message || "Cloudinary upload failed" },
      { status: 500 }
    );
  }
}
