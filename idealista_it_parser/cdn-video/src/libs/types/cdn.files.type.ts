export interface CdnFiles {
  base64: string;
  path: string;
}

export interface CdnUploadError {
  error: {
    statusCode: number;
    timestamp: string;
    message: any;
  };
}

export interface CdnUpload {
  isSuccess: boolean;
  cdnUrl: string;
}
