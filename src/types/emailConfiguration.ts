export interface EmailConfiguration {
  id: number;
  customerId: number;
  displayName: string;
  configTypeId: number;
  from: string;
  userName: string;
  password: string;
  host: string;
  port: number;
  useSSL: boolean;
  useStartTls: boolean;
  createdBy: number;
  updatedBy: number | null;
  toEmail: string | null;
}

export interface EmailConfigurationFormData {
  id?: number;
  customerId: number;
  displayName: string;
  configTypeId: number;
  from: string;
  userName: string;
  password: string;
  host: string;
  port: number;
  useSSL: boolean;
  useStartTls: boolean;
  createdBy: number;
  updatedBy: number;
}
