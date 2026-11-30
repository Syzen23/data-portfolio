import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Experience } from "@/types";

/**
 * @swagger
 * /api/experiences:
 *   get:
 *     summary: Get all experiences
 *     description: Returns all portfolio experiences, such as scholarship programs or organizations, sorted by the newest year.
 *     tags:
 *       - Experiences
 *     responses:
 *       200:
 *         description: Experiences retrieved successfully
 *       500:
 *         description: A server error occurred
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
