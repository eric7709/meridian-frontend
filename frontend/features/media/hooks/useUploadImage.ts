import { useMutation } from "@tanstack/react-query";

export type UploadFolder = "students" | "staff" | "logo";

/**
 * Sends a photo to this app's own /api/upload route (which stores it on Cloudinary) and resolves
 * with the link. That link is the only thing the Spring Boot API ever receives.
 */
export const useUploadImage = () =>
  useMutation({
    mutationFn: async (vars: { file: File; folder: UploadFolder }): Promise<{ url: string; publicId?: string }> => {
      const form = new FormData();
      form.append("file", vars.file);
      form.append("folder", vars.folder);
      const token = typeof window === "undefined" ? null : localStorage.getItem("token");
      const response = await fetch("/api/upload", {
        method: "POST",
        body: form,
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string; publicId?: string; message?: string };
      if (!response.ok || !data.url) throw new Error(data.message || "The photo could not be uploaded.");
      return { url: data.url, publicId: data.publicId };
    },
  });
