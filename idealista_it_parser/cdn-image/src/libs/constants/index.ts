export enum DatabaseConnectionNames {
  ALL_REAL_ESTATE_ADS = 'all_real_estate_ads',
  CDN = 'cdn',
}

export const storage = {
  url: 'https://cdn01.parsoft.io',
  auth: '/api/auth',
  uploadBase64: '/api/file/upload-base64',
  filePath: 'https://cdn3.datacdn11.com/files',
  storage_id: 3,
};

export const country = 'Italy';

export const parSoftServicesUserAgent = `[PAR Soft] Idealista ${country} cdn image uploader`;
