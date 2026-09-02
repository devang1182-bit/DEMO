"use client";

import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

import DeleteIcon from "@mui/icons-material/Delete";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

import { Field } from "@/features/form/form.type";

import {
  addFieldOption,
  removeFieldOption,
  updateFieldOption,
  reorderFieldOptions,
} from "@/features/form/form.slice";

interface FieldOptionsProps {
  field: Field;
  isEditable: boolean;
}

const FieldOptions = ({
  field,
  isEditable,
}: FieldOptionsProps) => {
  const dispatch = useAppDispatch();

  /*
   * Options are only valid for these field types.
   */
  const supportsOptions =
    field.type === "select" ||
    field.type === "radio" ||
    field.type === "checkbox";

  if (!supportsOptions) {
    return null;
  }

  const options = field.options ?? [];

  const handleAddOption = () => {
    if (!isEditable) return;

    const newOption = {
      id: crypto.randomUUID(),
      value: "",
      label: "",
    };

    dispatch(
      addFieldOption({
        fieldId: field.id,
        option: newOption,
      }),
    );
  };

  const handleRemoveOption = (
    optionId: string,
  ) => {
    if (!isEditable) return;

    dispatch(
      removeFieldOption({
        fieldId: field.id,
        optionId,
      }),
    );
  };

  const handleUpdateOption = (
    optionId: string,
    key: "label" | "value",
    value: string,
  ) => {
    if (!isEditable) return;

    dispatch(
      updateFieldOption({
        fieldId: field.id,
        optionId,
        updates: {
          [key]: value,
        },
      }),
    );
  };

  const handleMove = (
    optionId: string,
    direction: "up" | "down",
  ) => {
    if (!isEditable) return;

    const updatedOptions = [
      ...(field.options ?? []),
    ];

    const currentIndex =
      updatedOptions.findIndex(
        (option) => option.id === optionId,
      );

    if (currentIndex === -1) return;

    const newIndex =
      direction === "up"
        ? currentIndex - 1
        : currentIndex + 1;

    if (
      newIndex < 0 ||
      newIndex >= updatedOptions.length
    ) {
      return;
    }

    [
      updatedOptions[currentIndex],
      updatedOptions[newIndex],
    ] = [
      updatedOptions[newIndex],
      updatedOptions[currentIndex],
    ];

    dispatch(
      reorderFieldOptions({
        fieldId: field.id,
        options: updatedOptions,
      }),
    );
  };

  return (
    <Box
      sx={{
        mt: 2.5,
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        backgroundColor: "background.paper",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1.5,
        }}
      >
        <Box>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
            }}
          >
            Field Options
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Add and arrange the available choices
          </Typography>
        </Box>

        <Typography
          variant="caption"
          sx={{
            px: 1,
            py: 0.5,
            borderRadius: 1,
            backgroundColor: "action.hover",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {field.type}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Options */}
      {options.length === 0 ? (
        <Box
          sx={{
            py: 2,
            textAlign: "center",
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: 2,
            mb: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            No options added yet.
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            mb: 2,
          }}
        >
          {options.map((option, index) => (
            <Box
              key={option.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                backgroundColor: "background.default",

                transition: "0.2s",

                "&:hover": {
                  borderColor: "text.secondary",
                },
              }}
            >
              {/* Option number */}
              <Typography
                variant="caption"
                sx={{
                  minWidth: 24,
                  fontWeight: 700,
                  color: "text.secondary",
                  textAlign: "center",
                }}
              >
                {index + 1}
              </Typography>

              {/* Label */}
              <TextField
                size="small"
                fullWidth
                label="Label"
                value={option.label}
                disabled={!isEditable}
                onChange={(event) =>
                  handleUpdateOption(
                    option.id,
                    "label",
                    event.target.value,
                  )
                }
              />

              {/* Value */}
              <TextField
                size="small"
                fullWidth
                label="Value"
                value={option.value}
                disabled={!isEditable}
                onChange={(event) =>
                  handleUpdateOption(
                    option.id,
                    "value",
                    event.target.value,
                  )
                }
              />

              {/* Move up */}
              <IconButton
                size="small"
                disabled={
                  !isEditable || index === 0
                }
                onClick={() =>
                  handleMove(
                    option.id,
                    "up",
                  )
                }
              >
                <ArrowUpwardIcon fontSize="small" />
              </IconButton>

              {/* Move down */}
              <IconButton
                size="small"
                disabled={
                  !isEditable ||
                  index ===
                    options.length - 1
                }
                onClick={() =>
                  handleMove(
                    option.id,
                    "down",
                  )
                }
              >
                <ArrowDownwardIcon fontSize="small" />
              </IconButton>

              {/* Delete */}
              <IconButton
                size="small"
                color="error"
                disabled={!isEditable}
                onClick={() =>
                  handleRemoveOption(
                    option.id,
                  )
                }
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}

      {/* Add option */}
      <Button
        variant="outlined"
        size="small"
        onClick={handleAddOption}
        disabled={!isEditable}
        sx={{
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        + Add Option
      </Button>
    </Box>
  );
};

export default FieldOptions;