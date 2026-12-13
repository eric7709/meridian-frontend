// Media: every type this feature exposes, plus the enums it owns.

/** ImagePurpose */
export type ImagePurpose =
  "STUDENT_PHOTO" | "STAFF_PHOTO" | "USER_AVATAR" | "SCHOOL_LOGO" | "OTHER";
export const ImagePurpose_VALUES = [
  "STUDENT_PHOTO",
  "STAFF_PHOTO",
  "USER_AVATAR",
  "SCHOOL_LOGO",
  "OTHER",
] as const;

/** UploadJobStatus */
export type UploadJobStatus = "QUEUED" | "COMPLETED" | "FAILED";
export const UploadJobStatus_VALUES = ["QUEUED", "COMPLETED", "FAILED"] as const;

/** ImageUploadResponse: Response shape — treat fields as possibly absent */
export interface ImageUploadResponse {
  jobId?: string;
  status?: UploadJobStatus;
  purpose?: ImagePurpose;
  url?: string;
  publicId?: string;
  width?: number;
  height?: number;
  bytes?: number;
  format?: string;
  error?: string;
}
