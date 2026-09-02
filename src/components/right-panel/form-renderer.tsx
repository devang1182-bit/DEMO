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
  isPreview: boolean;

  formValues: Record<string, string>;
  formErrors: Record<string, string>;

  onValueChange: (
    fieldId: string,
    value: string,
  ) => void;

  onSubmit: (
    event: FormEvent<HTMLFormElement>,
  ) => void;
}

const FormRenderer = ({
  title,
  description,
  fields,
  isEditable,
  isPreview,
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
        pb: 6,
      }}
    >
      {/* Form Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            mb: 1,
            fontWeight: 700,
          }}
        >
          {title || "Untitled Form"}
        </Typography>

        {description && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              lineHeight: 1.7,
            }}
          >
            {description}
          </Typography>
        )}
      </Box>

      {/* Fields */}
      {fields.length === 0 ? (
        <Box
          sx={{
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: 3,
            p: 5,
            textAlign: "center",
          }}
        >
          <Typography
            color="text.secondary"
            variant="body1"
          >
            No fields added yet.
          </Typography>
        </Box>
      ) : (
        fields.map((field) => (
          <FieldEditor
            key={field.id}
            field={field}
            isEditable={isEditable}
            isPreview={isPreview}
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