export type FieldType = "text" | "number" | "textarea" | "select" | "radio" | "email";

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

export interface fieldArray {
  fieldArray : Field[]
}

export interface FormDocument {

  id?: string;
  userId: string;
  title: string;
  fields: Field[];
  status: "Draft" | "Saved";
  createdAt?: string;
  updatedAt?: string;
}