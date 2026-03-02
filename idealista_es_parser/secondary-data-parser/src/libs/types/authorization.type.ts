export interface IdealistaAuthorizationData {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  scope?: string;
  jti?: string;
}

export interface IdealistaAuthorizationFormData {
  grant_type: string;
  scope: string;
}
