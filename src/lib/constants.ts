/**
 * Application-wide constants.
 */

// Data file names
export const DATA_FILES = {
  PROJECTS: "projects.json",
  CERTIFICATES: "certificates.json",
  GALLERY: "gallery.json",
  EXPERIENCES: "experiences.json",
  ACTIVITIES: "activities.json",
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NOT_FOUND: "Resource not found",
  INVALID_QUERY: "Invalid query parameter",
  INTERNAL_ERROR: "Internal server error",
} as const;
