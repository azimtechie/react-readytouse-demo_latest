export interface EmailTemplate {
  id: number;
  customerId: number;
  customerName?: string;
  templateName: string;
  templateSubject: string;
  templateBody: string;
  priority: number;
  createdBy: number;
  updatedBy: number | null;
}

export interface EmailTemplateFormData {
  id?: number;
  customerId: number;
  templateName: string;
  templateSubject: string;
  templateBody: string;
  priority: number;
  createdBy: number;
  updatedBy?: number;
}

export const EMAIL_TEMPLATE_CATEGORIES = [
  { label: 'Leave Apply', value: 'leave_apply' },
  { label: 'Misspunch', value: 'misspunch' },
  { label: 'Welcome Email', value: 'welcome' },
  { label: 'Resignation', value: 'resignation' },
  { label: 'Approval Notification', value: 'approval' },
  { label: 'Rejection Notification', value: 'rejection' },
  { label: 'Reminder', value: 'reminder' },
  { label: 'General', value: 'general' },
] as const;
