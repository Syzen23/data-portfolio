import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Activity } from "@/types";

/**
 * @swagger
 * /api/activities:
 *   get:
 *     summary: Mendapatkan daftar semua aktivitas (What I Do)
 *     description: Mengembalikan daftar semua aktivitas untuk ditampilkan pada komponen Marquee.
 *     tags:
 *       - Activities
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan daftar aktivitas
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET() {
  try {
    const activities = loadData<Activity>(DATA_FILES.ACTIVITIES);
    return successResponse(activities);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
