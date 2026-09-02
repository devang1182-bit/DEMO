import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";

import { Field } from "@/features/form/form.type";

interface FieldInputProps {
  field: Field;
  value: string;
  error?: string;

  isEditable: boolean;

  onValueChange: (fieldId: string, value: string) => void;
}

const FieldInput = ({
  field,
  value,
  error,
  isEditable,
  onValueChange,
}: FieldInputProps) => {
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    onValueChange(field.id, event.target.value);
  };

  switch (field.type) {
    case "textarea":
      return (
        <TextField
          fullWidth
          multiline
          minRows={4}
          placeholder={field.placeholder}
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isEditable}
        />
      );

    case "number":
      return (
        <TextField
          fullWidth
          type="number"
          placeholder={field.placeholder}
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isEditable}
        />
      );

    case "email":
      return (
        <TextField
          fullWidth
          type="email"
          placeholder={field.placeholder}
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isEditable}
        />
      );

    case "date":
      return (
        <TextField
          fullWidth
          type="date"
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isEditable}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      );

    case "select":
      return (
        <FormControl fullWidth error={Boolean(error)}>
          <Select
            value={value}
            onChange={(event) => onValueChange(field.id, event.target.value)}
            disabled={!isEditable}
            displayEmpty
          >
            <MenuItem value="">Select an option</MenuItem>

            {(field.options ?? []).map((option) => (
              <MenuItem key={option.id} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case "radio":
      return (
        <FormControl error={Boolean(error)}>
          <FormLabel>{field.label}</FormLabel>

          <RadioGroup
            value={value}
            onChange={(event) => onValueChange(field.id, event.target.value)}
          >
            {(field.options ?? []).map((option) => (
              <FormControlLabel
                key={option.id}
                value={option.value}
                control={<Radio disabled={!isEditable} />}
                label={option.label}
              />
            ))}
          </RadioGroup>
        </FormControl>
      );

    case "checkbox":
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={value === "true"}
              onChange={(event) =>
                onValueChange(field.id, String(event.target.checked))
              }
              disabled={!isEditable}
            />
          }
          label={field.label}
        />
      );

    case "text":
    default:
      return (
        <TextField
          fullWidth
          placeholder={field.placeholder}
          value={value}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isEditable}
        />
      );
  }
};

export default FieldInput;
