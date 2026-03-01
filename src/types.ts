export interface RequestCard {
  request_type: string;
  time_window: string;
  dropoff_ok: boolean;
  address_notes: string;
  missing_questions: string[];
  priority: 'low' | 'medium' | 'high';
  raw_transcript: string;
}

export interface TwilioConfig {
  accountSid: string;
  authToken: string;
  phoneNumber: string;
  driverPhone: string;
  publicBaseUrl: string;
}
