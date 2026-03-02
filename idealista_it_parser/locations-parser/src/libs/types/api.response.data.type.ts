export interface ApiLocation {
  name?: string;
  divisible?: boolean;
  type?: string;
  locationId?: string;
  subType?: string;
  suggestedLocationId?: number;
  zoiId?: string;
  subTypeText?: string;
  total?: number;
}

export interface ApiLocationsResponse {
  locations?: ApiLocation[];
  total?: number;
}

export interface ApiError {
  httpStatus?: number;
  message?: string;
}
