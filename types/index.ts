export interface TrackingStatus {
  status: string;
  details: string;
  location: string;
}

export interface TrackingResponse {
  success: boolean;
  data: TrackingStatus | null;
  message: string;
}
