export const FILEAPI = "/documents" as const;
export const FILEAPITYPE = "/documents/types" as const;

export interface IFile {
    id?: string; // e.g., "abc123"
    documentType: string; // e.g., "premisesMepMatrix"
    fileName: string; // e.g., "premises_matrix_v1.pdf"
    fileKey: string; // e.g., "documents/premisesMepMatrix/abc123.pdf"
    description: string; // e.g., "Latest premises matrix"
    uploadedBy: string; // e.g., "user123"
    uploadedByName: string; // e.g., "John Doe"
    uploadedAt: string; // e.g., "2024-03-20T10:30:00Z"
    downloadUrl: string; // e.g., "https://s3-presigned-url..."
}

export interface IFileRequest {
    documentType: string; // e.g., "premisesMepMatrix"
    fileName: string; // e.g., "new_matrix.pdf"
    uploadedBy: string; // e.g., "user123"
    uploadedByName: string; // e.g., "John Doe"
    description: string; // e.g., "Updated premises matrix for 2024"
}

export interface IFileResponse {
    documentType: string; // e.g., "premisesMepMatrix"
    fileName: string; // e.g., "new_matrix.pdf"
    fileKey: string; // e.g., "documents/premisesMepMatrix/xyz789.pdf"
    uploadUrl: string; // e.g., "https://s3-presigned-url"
}