import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";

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
}

const FieldOptions = ({ field }: FieldOptionsProps) => {
  const dispatch = useAppDispatch();

  const options = field.options ?? [];

  const handleAddOption = () => {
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


  const handleRemoveOption = (optionId: string) => {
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
  const options = [...(field.options ?? [])];

  const currentIndex = options.findIndex(
    (option) => option.id === optionId,
  );

  if (currentIndex === -1) return;

  const newIndex =
    direction === "up"
      ? currentIndex - 1
      : currentIndex + 1;

  if (
    newIndex < 0 ||
    newIndex >= options.length
  ) {
    return;
  }

  [options[currentIndex], options[newIndex]] = [
    options[newIndex],
    options[currentIndex],
  ];

  dispatch(
    reorderFieldOptions({
      fieldId: field.id,
      options,
    }),
  );
};

  return (
    <Box sx={{ mt: 2 }}>
      {options.map((option, index) => (
        <Box
          key={option.id}
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
            mb: 1,
          }}
        >
          <TextField
            size="small"
            label="Label"
            value={option.label}
            onChange={(event) =>
              handleUpdateOption(option.id, "label", event.target.value)
            }
          />

          <TextField
            size="small"
            label="Value"
            value={option.value}
            onChange={(event) =>
              handleUpdateOption(option.id, "value", event.target.value)
            }
          />

          <IconButton
            disabled={index === 0}
            onClick={() => handleMove(option.id, "up")}
          >
            <ArrowUpwardIcon />
          </IconButton>

          <IconButton
            disabled={index === options.length - 1}
            onClick={() => handleMove(option.id, "down")}
          >
            <ArrowDownwardIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => handleRemoveOption(option.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}

      <Button variant="outlined" size="small" onClick={handleAddOption}>
        Add Option
      </Button>
    </Box>
  );
};

export default FieldOptions;
