export interface EmailServiceMonitoringRequest {
  startDateTime: string;
  endDateTime: string;
  projectId: number | null;
  customerId: number | null;
  userId: number;
}

export interface EmailServiceMonitoringResponse {
  id: number;
  projectName: string;
  customerName: string;
  from: string;
  to: string;
  subject: string;
  priority: number;
  scheduledTime: string | null;
  emailBody: string;
  lastSentOn: string | null;
  status: string;
}
