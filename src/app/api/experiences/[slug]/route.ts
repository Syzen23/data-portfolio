import { NextRequest } from "next/server";
import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Experience } from "@/types";

/**
 * @swagger
 * /api/experiences/{slug}:
 *   get:
 *     summary: Get experience details
 *     description: Returns detailed data for one experience by its slug.
 *     tags:
 *       - Experiences
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique experience slug (for example, protek-as-a-member)
 *     responses:
 *       200:
 *         description: Experience details retrieved successfully
 *       404:
 *         description: Experience not found
 *       500:
 *         description: A server error occurred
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
