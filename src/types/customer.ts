export interface Customer {
    id: number;
    customerName: string;
    projectId: number;
    projectName?: string;
    isActive: boolean;
    createdBy: number | null;
    updatedBy: number | null;
}

export interface CustomerFormData {
    id?: number;
    customerName: string;
    projectId: number;
    isActive: boolean;
}
