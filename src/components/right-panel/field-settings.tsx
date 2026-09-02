import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";

import { Field } from "@/features/form/form.type";
import { updateFieldProps } from "@/features/form/form.slice";

interface FieldSettingsProps {
  field: Field;
}

const FieldSettings = ({ field }: FieldSettingsProps) => {
  const dispatch = useAppDispatch();

  const handleRequiredChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch(
      updateFieldProps({
        id: field.id,
        updates: {
          required: event.target.checked,
        },
      }),
    );
  };

  const handleDefaultValueChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch(
      updateFieldProps({
        id: field.id,
        updates: {
          defaultValue: event.target.value,
        },
      }),
    );
  };

  return (
    <Box sx={{ mb: 2 }}>
      <FormControlLabel
        control={
          <Checkbox
            checked={field.required}
            onChange={handleRequiredChange}
          />
        }
        label="Required"
      />

      <TextField
        fullWidth
        size="small"
        label="Default Value"
        value={field.defaultValue ?? ""}
        onChange={handleDefaultValueChange}
        sx={{ mt: 1 }}
      />
    </Box>
  );
};

export default FieldSettings;