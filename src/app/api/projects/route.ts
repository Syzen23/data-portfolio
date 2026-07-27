import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Project } from "@/types";

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Mendapatkan daftar semua proyek
 *     description: Mengembalikan daftar semua proyek portofolio, diurutkan berdasarkan prioritas (featured project tampil pertama).
 *     tags:
 *       - Projects
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan daftar proyek
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET() {
  try {
    const projects = loadData<Project>(DATA_FILES.PROJECTS);

    // Sort by priority ascending (1 = highest priority)
    const sorted = projects.sort((a, b) => a.priority - b.priority);

    return successResponse(sorted);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
