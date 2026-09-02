import { useAppDispatch } from "@/hooks/dispatch";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { Field } from "@/features/form/form.type";
import { updateFieldProps } from "@/features/form/form.slice";

interface FieldSettingsProps {
  field: Field;
  isEditable: boolean;
}

const FieldSettings = ({
  field,
  isEditable,
}: FieldSettingsProps) => {
  const dispatch = useAppDispatch();

  const handleRequiredChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (!isEditable) return;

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
    if (!isEditable) return;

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
    <Box
      sx={{
        mb: 2.5,
        p: 2,
        borderRadius: 2,
        backgroundColor: "action.hover",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Settings heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Field Settings
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            textTransform: "uppercase",
          }}
        >
          {field.type}
        </Typography>
      </Box>

      {/* Required */}
      <FormControlLabel
        control={
          <Checkbox
            checked={field.required}
            onChange={handleRequiredChange}
            disabled={!isEditable}
          />
        }
        label="Required"
      />

      {/* Default Value */}
      <TextField
        fullWidth
        size="small"
        label="Default Value"
        value={field.defaultValue ?? ""}
        onChange={handleDefaultValueChange}
        disabled={!isEditable}
        sx={{
          mt: 1,
        }}
      />
    </Box>
  );
};

export default FieldSettings;