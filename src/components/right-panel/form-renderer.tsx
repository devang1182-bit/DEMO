import { FormEvent } from "react";

import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import { Field } from "@/features/form/form.type";

import FieldEditor from "./field-editor";

interface FormRendererProps {
  title: string;
  description: string;
  fields: Field[];

  isEditable: boolean;

  formValues: Record<string, string>;
  formErrors: Record<string, string>;

  onValueChange: (fieldId: string, value: string) => void;

  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const FormRenderer = ({
  title,
  description,
  fields,
  isEditable,
  formValues,
  formErrors,
  onValueChange,
  onSubmit,
}: FormRendererProps) => {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      sx={{
        maxWidth: 800,
        mx: "auto",
      }}
    >
      <Typography variant="h4" sx={{ mb: 1 }}>
        {title || "Untitled Form"}
      </Typography>

      {description && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          {description}
        </Typography>
      )}

      {fields.length === 0 ? (
        <Typography color="text.secondary">
          No fields added yet.
        </Typography>
      ) : (
        fields.map((field) => (
          <FieldEditor
            key={field.id}
            field={field}
            isEditable={isEditable}
            value={formValues[field.id] ?? ""}
            error={formErrors[field.id]}
            onValueChange={onValueChange}
          />
        ))
      )}
    </Box>
  );
};

export default FormRenderer;