import { loadData } from "@/lib/data-loader";
import { successResponse, errorResponse } from "@/lib/api-response";
import { DATA_FILES, ERROR_MESSAGES } from "@/lib/constants";
import type { Activity } from "@/types";

/**
 * @swagger
 * /api/activities:
 *   get:
 *     summary: Get all activities (What I Do)
 *     description: Returns all activities to be displayed in the Marquee component.
 *     tags:
 *       - Activities
 *     responses:
 *       200:
 *         description: Activities retrieved successfully
 *       500:
 *         description: A server error occurred
 */
export async function GET() {
  try {
    const activities = loadData<Activity>(DATA_FILES.ACTIVITIES);
    return successResponse(activities);
  } catch {
    return errorResponse(ERROR_MESSAGES.INTERNAL_ERROR, 500);
  }
}
