import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET() {
  try {
    const mediaList = [];
    const publicDir = path.join(process.cwd(), "public");

    // 1. Scan public/uploads if it exists
    const uploadsDir = path.join(publicDir, "uploads");
    try {
      const uploadFiles = await fs.readdir(uploadsDir);
      for (const file of uploadFiles) {
        const ext = path.extname(file).toLowerCase();
        if ([".jpg", ".jpeg", ".png", ".webp", ".svg", ".avif"].includes(ext)) {
          const stats = await fs.stat(path.join(uploadsDir, file));
          mediaList.push({
            name: file,
            url: `/uploads/${file}`,
            folder: "uploads",
            createdAt: stats.mtimeMs,
          });
        }
      }
    } catch {
      // uploads folder may not exist yet, that's fine
    }

    // 2. Scan public/images/products
    const productsDir = path.join(publicDir, "images", "products");
    try {
      const productFiles = await fs.readdir(productsDir);
      for (const file of productFiles) {
        const ext = path.extname(file).toLowerCase();
        if ([".jpg", ".jpeg", ".png", ".webp", ".svg", ".avif"].includes(ext)) {
          const stats = await fs.stat(path.join(productsDir, file));
          mediaList.push({
            name: file,
            url: `/images/products/${file}`,
            folder: "products",
            createdAt: stats.mtimeMs,
          });
        }
      }
    } catch {
      // ignore if folder missing
    }

    // 3. Scan root public/images
    const imagesDir = path.join(publicDir, "images");
    try {
      const imagesFiles = await fs.readdir(imagesDir);
      for (const file of imagesFiles) {
        const ext = path.extname(file).toLowerCase();
        if ([".jpg", ".jpeg", ".png", ".webp", ".svg", ".avif"].includes(ext)) {
          const stats = await fs.stat(path.join(imagesDir, file));
          mediaList.push({
            name: file,
            url: `/images/${file}`,
            folder: "images",
            createdAt: stats.mtimeMs,
          });
        }
      }
    } catch {
      // ignore
    }

    // Sort newest first
    mediaList.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    return NextResponse.json({
      success: true,
      media: mediaList,
      count: mediaList.length,
    });
  } catch (error) {
    console.error("Error reading media files:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const publicDir = path.join(process.cwd(), "public");
    const uploadsDir = path.join(publicDir, "uploads");

    // Ensure uploads directory exists
    await fs.mkdir(uploadsDir, { recursive: true });

    let fileName = "";
    let buffer = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");

      if (!file || typeof file === "string") {
        return NextResponse.json(
          { success: false, message: "No file provided in form data" },
          { status: 400 }
        );
      }

      const originalName = file.name || "uploaded-image.jpg";
      const sanitized = originalName.replace(/[^a-zA-Z0-9.-]/g, "-").toLowerCase();
      fileName = `${Date.now()}-${sanitized}`;

      const bytes = await file.arrayBuffer();
      buffer = Buffer.from(bytes);
    } else {
      // Fallback JSON payload with base64
      const body = await request.json();
      const { dataUrl, filename: customName } = body;

      if (!dataUrl) {
        return NextResponse.json(
          { success: false, message: "No image data or file provided" },
          { status: 400 }
        );
      }

      const match = dataUrl.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json(
          { success: false, message: "Invalid base64 data format" },
          { status: 400 }
        );
      }

      const ext = match[1] === "jpeg" ? "jpg" : match[1];
      const baseName = (customName || "upload").replace(/[^a-zA-Z0-9.-]/g, "-").toLowerCase();
      fileName = `${Date.now()}-${baseName}.${ext}`;
      buffer = Buffer.from(match[2], "base64");
    }

    const filePath = path.join(uploadsDir, fileName);
    await fs.writeFile(filePath, buffer);

    const publicUrl = `/uploads/${fileName}`;

    return NextResponse.json(
      {
        success: true,
        message: "Image uploaded successfully",
        url: publicUrl,
        name: fileName,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error uploading image:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
