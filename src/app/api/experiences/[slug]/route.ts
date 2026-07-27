import { NextRequest } from "next/server";
import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Experience } from "@/types";

/**
 * @swagger
 * /api/experiences/{slug}:
 *   get:
 *     summary: Mendapatkan detail pengalaman spesifik
 *     description: Mengembalikan data detail dari satu pengalaman berdasarkan slug-nya.
 *     tags:
 *       - Experiences
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug unik dari pengalaman (contoh protek-sebagai-member)
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan detail pengalaman
 *       404:
 *         description: Pengalaman tidak ditemukan
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const experiences = loadData<Experience>(DATA_FILES.EXPERIENCES);
    const experience = experiences.find((e) => e.slug === slug);

    if (!experience) {
      return errorResponse(ERROR_MESSAGES.NOT_FOUND, 404);
    }

    return successResponse(experience);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
