export interface EmailMarkup {
  id: number;
  projectId: number;
  markupName: string;
  markup: string;
  isActive: boolean;
  createdOrUpdatedBy: number;
}

export interface EmailMarkupFormData {
  id?: number;
  projectId: number;
  markupName: string;
  markup: string;
  isActive: boolean;
  createdOrUpdatedBy: number;
}
