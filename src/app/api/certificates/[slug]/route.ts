import { NextRequest } from "next/server";
import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Certificate } from "@/types";

/**
 * @swagger
 * /api/certificates/{slug}:
 *   get:
 *     summary: Mendapatkan detail sertifikat spesifik
 *     description: Mengembalikan data detail dari satu sertifikat berdasarkan slug-nya.
 *     tags:
 *       - Certificates
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Slug unik dari sertifikat (contoh aws-cloud-practitioner)
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan detail sertifikat
 *       404:
 *         description: Sertifikat tidak ditemukan
 *       500:
 *         description: Terjadi kesalahan pada server
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const certificates = loadData<Certificate>(DATA_FILES.CERTIFICATES);
    const certificate = certificates.find((c) => c.slug === slug);

    if (!certificate) {
      return errorResponse(ERROR_MESSAGES.NOT_FOUND, 404);
    }

    return successResponse(certificate);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
