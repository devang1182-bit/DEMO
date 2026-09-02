export type FieldType =
  | "text"
  | "number"
  | "textarea"
  | "select"
  | "radio"
  | "email"
  | "date"
  | "checkbox";

export interface FieldOption {
  id: string;
  value: string;
  label: string;
}

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  defaultValue?: string;
  options?: FieldOption[];
}

export type FormStatus = "Draft" | "Saved";

export interface FormDocument {
  id: string;
  userId: string;
  title: string;
  description?: string;
  fields: Field[];
  status: FormStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface FormState {
  forms: FormDocument[];
  currentFormId: string | null;
  userId: string | null;
  title: string;
  description: string;
  fields: Field[];
  status: FormStatus;
  loading: boolean;
  error: string | null;
}
