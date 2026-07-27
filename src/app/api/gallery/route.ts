import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { GalleryItem } from "@/types";

/**
 * @swagger
 * /api/gallery:
 *   get:
 *     summary: Mendapatkan daftar semua item galeri
 *     description: Mengembalikan daftar semua item galeri portofolio, diurutkan berdasarkan tanggal pembuatan terbaru (newest first).
 *     tags:
 *       - Gallery
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan daftar item galeri
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET() {
  try {
    const gallery = loadData<GalleryItem>(DATA_FILES.GALLERY);

    // Sort by createdAt descending (newest first)
    const sorted = gallery.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return successResponse(sorted);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
