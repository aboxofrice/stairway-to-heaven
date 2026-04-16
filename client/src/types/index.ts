export * from './auth';

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  _count?: {
    items: number;
  };
}

export interface Beneficiary {
  id: string;
  name: string;
  relationship?: string;
  contactInfo?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    items: number;
  };
}

export interface ItemPhoto {
  id: string;
  itemId: string;
  filePath: string;
  filename: string;
  uploadedAt: string;
}

export interface Item {
  id: string;
  name: string;
  description?: string;
  categoryId?: string;
  beneficiaryId?: string;
  estimatedValue?: number;
  purchaseDate?: string;
  serialNumber?: string;
  location?: string;
  condition?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  category?: Category;
  beneficiary?: Beneficiary;
  photos: ItemPhoto[];
}

export interface CreateItemRequest {
  name: string;
  description?: string;
  categoryId?: string;
  beneficiaryId?: string;
  estimatedValue?: number;
  purchaseDate?: string;
  serialNumber?: string;
  location?: string;
  condition?: string;
  notes?: string;
}

export interface UpdateItemRequest extends Partial<CreateItemRequest> {}

export interface CreateCategoryRequest {
  name: string;
}

export interface CreateBeneficiaryRequest {
  name: string;
  relationship?: string;
  contactInfo?: string;
  notes?: string;
}
