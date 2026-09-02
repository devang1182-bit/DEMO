"use client";

import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";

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

  /*
   * Can the form definition be modified?
   */
  isEditable: boolean;

  /*
   * Can the actual form input be interacted with?
   */
  isPreview: boolean;

  value: string;

  error?: string;

  onValueChange: (
    fieldId: string,
    value: string,
  ) => void;
}

const FieldEditor = ({
  field,
  isEditable,
  isPreview,
  value,
  error,
  onValueChange,
}: FieldEditorProps) => {
  const dispatch = useAppDispatch();

  const handleLabelChange = (
    value: string,
  ) => {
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

    dispatch(
      deleteField(field.id),
    );
  };

  const supportsOptions =
    field.type === "select" ||
    field.type === "radio" ||
    field.type === "checkbox";

  return (
    <Box
      sx={{
        mb: 3,

        border: "1px solid",
        borderColor: isEditable
          ? "primary.light"
          : "divider",

        borderRadius: 3,

        backgroundColor:
          "background.paper",

        overflow: "hidden",

        transition:
          "border-color 0.2s, box-shadow 0.2s",

        "&:hover": {
          borderColor: isEditable
            ? "primary.main"
            : "divider",

          boxShadow: isEditable
            ? 2
            : 0,
        },
      }}
    >
      {/* ================================================= */}
      {/* FIELD HEADER */}
      {/* ================================================= */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent:
            "space-between",

          gap: 2,

          px: 2,
          py: 1.5,

          backgroundColor:
            "action.hover",
        }}
      >
        {/* Label */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          {isEditable ? (
            <input
              value={field.label}
              onChange={(event) =>
                handleLabelChange(
                  event.target.value,
                )
              }
              placeholder="Field label"
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                background: "transparent",

                fontSize: "16px",
                fontWeight: 600,

                padding: "6px 0",
              }}
            />
          ) : (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                wordBreak:
                  "break-word",
              }}
            >
              {field.label ||
                "Untitled Field"}
            </Typography>
          )}
        </Box>

        {/* Field type */}
        <Chip
          label={field.type}
          size="small"
          variant="outlined"
          sx={{
            textTransform:
              "uppercase",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing:
              "0.04em",
          }}
        />

        {/* Delete */}
        {isEditable && (
          <IconButton
            color="error"
            size="small"
            onClick={handleDelete}
            sx={{
              "&:hover": {
                backgroundColor:
                  "error.lighter",
              },
            }}
          >
            <DeleteIcon
              fontSize="small"
            />
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* ================================================= */}
      {/* FIELD BODY */}
      {/* ================================================= */}

      <Box
        sx={{
          p: 2.5,
        }}
      >
        {/* =============================================== */}
        {/* SETTINGS */}
        {/* =============================================== */}

        {isEditable && (
          <FieldSettings
            field={field}
            isEditable={isEditable}
          />
        )}

        {/* =============================================== */}
        {/* ACTUAL FIELD PREVIEW */}
        {/* =============================================== */}

        <Box
          sx={{
            mt: isEditable ? 2 : 0,
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              mb: 1,
              fontWeight: 600,
              textTransform:
                "uppercase",
              letterSpacing:
                "0.05em",
            }}
          >
            {isPreview
              ? "Form Preview"
              : "Field Preview"}
          </Typography>

          <Box
            sx={{
              p: isEditable ? 1.5 : 0,

              borderRadius: 2,

              backgroundColor:
                isEditable
                  ? "action.hover"
                  : "transparent",

              border: isEditable
                ? "1px dashed"
                : "none",

              borderColor:
                "divider",
            }}
          >
            <FieldInput
              field={field}
              value={value}
              error={error}
              isPreview={isPreview}
              onValueChange={
                onValueChange
              }
            />
          </Box>
        </Box>

        {/* =============================================== */}
        {/* OPTIONS */}
        {/* =============================================== */}

        {isEditable &&
          supportsOptions && (
            <FieldOptions
              field={field}
              isEditable={isEditable}
            />
          )}
      </Box>
    </Box>
  );
};

export default FieldEditor;