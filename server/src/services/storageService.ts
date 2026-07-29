import path from 'path';

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export class StorageService {
  
  static allowedExtensions = ['.pdf', '.png', '.jpg', '.jpeg', '.docx'];
  static maxSizeBytes = 10 * 1024 * 1024; // 10 MB limit

  static validateFile(fileName: string, fileSize: number): FileValidationResult {
    const ext = path.extname(fileName).toLowerCase();
    
    if (!this.allowedExtensions.includes(ext)) {
      return {
        valid: false,
        error: `Invalid file extension "${ext}". Allowed: ${this.allowedExtensions.join(', ')}`
      };
    }

    if (fileSize > this.maxSizeBytes) {
      return {
        valid: false,
        error: `File size exceeds limit of 10MB (${(fileSize / (1024 * 1024)).toFixed(2)}MB uploaded)`
      };
    }

    return { valid: true };
  }

  // Simulated Cloudinary / S3 upload URL generator
  static uploadFile(fileName: string, category: 'resumes' | 'certificates' | 'reports' | 'offers'): string {
    const cleanName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const timestamp = Date.now();
    return `https://res.cloudinary.com/internsphere-ai/raw/upload/v${timestamp}/${category}/${cleanName}`;
  }

}
