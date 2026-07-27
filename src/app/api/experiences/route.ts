import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Experience } from "@/types";

/**
 * @swagger
 * /api/experiences:
 *   get:
 *     summary: Mendapatkan daftar semua pengalaman
 *     description: Mengembalikan daftar pengalaman portofolio (seperti program beasiswa atau organisasi), diurutkan berdasarkan tahun terbaru.
 *     tags:
 *       - Experiences
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan daftar pengalaman
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET() {
  try {
    const experiences = loadData<Experience>(DATA_FILES.EXPERIENCES);

    // Sort by year descending (newest first)
    const sorted = experiences.sort((a, b) => b.year - a.year);

    return successResponse(sorted);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
