import { NextRequest } from "next/server";
import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Project } from "@/types";

/**
 * @swagger
 * /api/projects/{slug}:
 *   get:
 *     summary: Mendapatkan detail proyek spesifik
 *     description: Mengembalikan data detail dari satu proyek berdasarkan slug-nya. Termasuk daftar screenshot dan link eksternal.
 *     tags:
 *       - Projects
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug unik dari proyek (contoh v1-pos-system)
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan detail proyek
 *       404:
 *         description: Proyek tidak ditemukan
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const projects = loadData<Project>(DATA_FILES.PROJECTS);
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
      return errorResponse(ERROR_MESSAGES.NOT_FOUND, 404);
    }

    return successResponse(project);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
