import { useState } from "react";

interface UseS3UploadReturn {
  isUploading: boolean;
  uploadProgress: number;
  error: string | null;
  uploadFile: (file: File, presignedUrl: string) => Promise<Response>;
}

const useS3Upload = (): UseS3UploadReturn => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File, presignedUrl: string): Promise<Response> => {
    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      const response = await fetch(presignedUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status ${response.status}`);
      }

      setUploadProgress(100);
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    uploadProgress,
    error,
    uploadFile,
  };
};

export default useS3Upload;