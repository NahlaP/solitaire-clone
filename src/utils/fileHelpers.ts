// File validation and formatting utilities for document upload

// Get file size in bytes
export const getFileSize = (file: File) => file.size;

// Convert bytes to readable format
export const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Validate file size (100MB limit)
export const isValidFileSize = (file: File) => {
  const maxSize = 100 * 1024 * 1024; // 100MB in bytes
  return file.size <= maxSize;
};

// Validate file type
export const isValidFileType = (file: File) => {
  const allowedTypes = [
    'application/pdf',
    'message/rfc822', // .eml
    'application/vnd.ms-outlook', // .msg
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/svg+xml',
    'image/bmp',
    'image/tiff',
    'image/webp',
  ];

  const allowedExtensions = [
    '.pdf',
    '.eml',
    '.msg',
    '.jpg',
    '.jpeg',
    '.png',
    '.gif',
    '.svg',
    '.bmp',
    '.tiff',
    '.webp',
  ];

  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

  return allowedTypes.includes(file.type) || allowedExtensions.includes(fileExtension);
};

// Get supported file types for input accept attribute
export const getSupportedFileTypes = () => {
  return '.pdf,.eml,.msg,.jpg,.jpeg,.png,.gif,.svg,.bmp,.tiff,.webp';
};

// Validate multiple files
export const validateFiles = (files: File[]) => {
  const validFiles: File[] = [];
  const invalidFiles: { file: File; error: string }[] = [];

  files.forEach((file) => {
    if (!isValidFileType(file)) {
      invalidFiles.push({
        file,
        error:
          'Unsupported file type. Supported types: pdf, eml, msg, jpg, jpeg, png, gif, svg, bmp, tiff, webp',
      });
    } else if (!isValidFileSize(file)) {
      invalidFiles.push({
        file,
        error: 'File size exceeds 100MB limit',
      });
    } else {
      validFiles.push(file);
    }
  });

  return { validFiles, invalidFiles };
};
