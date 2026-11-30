import express from "express";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

const router = express.Router();

router.post("/upload", async (req, res) => {
  try {
    const { buffer, public_id } = req.body;

    if (!buffer) {
      return res.status(400).json({ message: "File buffer is required" });
    }

    if (public_id) {
      await cloudinary.uploader.destroy(public_id);
    }

    const base64Data = buffer.includes(",") ? buffer.split(",")[1] : buffer;
    const fileBinary = Buffer.from(base64Data, "base64");

    const cloud = await new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "auto" },
        (error, result) => {
          if (error || !result) {
            return reject(error || new Error("Cloudinary upload failed"));
          }
          resolve(result);
        }
      );
      stream.end(fileBinary);
    });

    return res.status(200).json({
      url: cloud.secure_url,
      public_id: cloud.public_id,
    });
  } catch (error: any) {
    console.error("Cloudinary Error:", error);
    return res.status(500).json({
      message: error?.message || "Cloudinary upload failed",
    });
  }
});

export default router;