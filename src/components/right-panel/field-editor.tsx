import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";

import { Field } from "@/features/form/form.type";
import {
  deleteField,
  updateFieldProps,
} from "@/features/form/form.slice";

import FieldOptions from "./field-options";
import FieldInput from "./field-input";
import FieldSettings from "./field-settings";

interface FieldEditorProps {
  field: Field;
  isEditable: boolean;

  value: string;
  error?: string;

  onValueChange: (fieldId: string, value: string) => void;
}

const FieldEditor = ({
  field,
  isEditable,
  value,
  error,
  onValueChange,
}: FieldEditorProps) => {
  const dispatch = useAppDispatch();

  const handleLabelChange = (value: string) => {
    if (!isEditable) return;

    dispatch(
      updateFieldProps({
        id: field.id,
        updates: {
          label: value,
        },
      }),
    );
  };

  const handleDelete = () => {
    if (!isEditable) return;

    dispatch(deleteField(field.id));
  };

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        p: 2,
        mb: 2,
      }}
    >
      {/* Field Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        {isEditable ? (
          <input
            value={field.label}
            onChange={(event) =>
              handleLabelChange(event.target.value)
            }
            placeholder="Field label"
            style={{
              fontSize: "16px",
              padding: "8px",
              flex: 1,
            }}
          />
        ) : (
          <Typography variant="h6">
            {field.label}
          </Typography>
        )}

        {isEditable && (
          <IconButton
            color="error"
            onClick={handleDelete}
          >
            <DeleteIcon />
          </IconButton>
        )}
      </Box>

      {/* Settings */}
      {isEditable && (
        <FieldSettings field={field} />
      )}

      {/* Input */}
      <FieldInput
        field={field}
        value={value}
        error={error}
        isEditable={isEditable}
        onValueChange={onValueChange}
      />

      {/* Options */}
      {isEditable &&
        ["select", "radio", "checkbox"].includes(field.type) && (
          <FieldOptions field={field} />
        )}
    </Box>
  );
};

export default FieldEditor;