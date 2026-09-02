"use client";

import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";

import { Field } from "@/features/form/form.type";
import { Box } from "@mui/material";

interface FieldInputProps {
  field: Field;

  value: string;

  error?: string;

  /*
   * Whether the actual form input can be interacted with.
   */
  isPreview: boolean;

  onValueChange: (
    fieldId: string,
    value: string,
  ) => void;
}

const FieldInput = ({
  field,
  value,
  error,
  isPreview,
  onValueChange,
}: FieldInputProps) => {
  /*
   * During builder/edit mode, the actual input should
   * display the default value instead of the current
   * form value.
   *
   * During preview mode, use the actual form value.
   */
  const displayValue =
    isPreview
      ? value
      : field.defaultValue ?? "";

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    if (!isPreview) return;

    onValueChange(
      field.id,
      event.target.value,
    );
  };

  switch (field.type) {
    /*
     * TEXT
     */
    case "text":
      return (
        <TextField
          fullWidth
          placeholder={field.placeholder}
          value={displayValue}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isPreview}
        />
      );

    /*
     * NUMBER
     */
    case "number":
      return (
        <TextField
          fullWidth
          type="number"
          placeholder={field.placeholder}
          value={displayValue}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isPreview}
        />
      );

    /*
     * TEXTAREA
     */
    case "textarea":
      return (
        <TextField
          fullWidth
          multiline
          minRows={4}
          placeholder={field.placeholder}
          value={displayValue}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isPreview}
        />
      );

    /*
     * EMAIL
     */
    case "email":
      return (
        <TextField
          fullWidth
          type="email"
          placeholder={field.placeholder}
          value={displayValue}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isPreview}
        />
      );

    /*
     * DATE
     */
    case "date":
      return (
        <TextField
          fullWidth
          type="date"
          value={displayValue}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          disabled={!isPreview}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      );

    /*
     * SELECT
     */
    case "select":
      return (
        <FormControl
          fullWidth
          error={Boolean(error)}
        >
          <InputLabel shrink>
            {field.label}
          </InputLabel>

          <Select
            value={displayValue}
            label={field.label}
            onChange={(event) => {
              if (!isPreview) return;

              onValueChange(
                field.id,
                event.target.value,
              );
            }}
            disabled={!isPreview}
            displayEmpty
          >
            <MenuItem value="">
              Select an option
            </MenuItem>

            {(field.options ?? []).map(
              (option) => (
                <MenuItem
                  key={option.id}
                  value={option.value}
                >
                  {option.label}
                </MenuItem>
              ),
            )}
          </Select>

          {error && (
            <FormHelperText>
              {error}
            </FormHelperText>
          )}
        </FormControl>
      );

    /*
     * RADIO
     */
    case "radio":
      return (
        <FormControl
          error={Boolean(error)}
        >
          <FormLabel>
            {field.label}
          </FormLabel>

          <RadioGroup
            value={displayValue}
            onChange={(event) => {
              if (!isPreview) return;

              onValueChange(
                field.id,
                event.target.value,
              );
            }}
          >
            {(field.options ?? []).map(
              (option) => (
                <FormControlLabel
                  key={option.id}
                  value={option.value}
                  control={
                    <Radio
                      disabled={!isPreview}
                    />
                  }
                  label={option.label}
                />
              ),
            )}
          </RadioGroup>

          {error && (
            <FormHelperText>
              {error}
            </FormHelperText>
          )}
        </FormControl>
      );

    /*
     * CHECKBOX
     */
    case "checkbox":
      return (
        <FormControl
          error={Boolean(error)}
        >
          <FormLabel sx={{ mb: 1 }}>
            {field.label}
          </FormLabel>

          <Box>
            {(field.options ?? []).map(
              (option) => {
                const defaultValues =
                  (
                    field.defaultValue ?? ""
                  )
                    .split(",")
                    .map((item) =>
                      item.trim(),
                    )
                    .filter(Boolean);

                const selectedValues =
                  isPreview
                    ? value
                        .split(",")
                        .map((item) =>
                          item.trim(),
                        )
                        .filter(Boolean)
                    : defaultValues;

                const checked =
                  selectedValues.includes(
                    option.value,
                  );

                return (
                  <FormControlLabel
                    key={option.id}
                    control={
                      <Checkbox
                        checked={checked}
                        disabled={!isPreview}
                        onChange={(
                          event,
                        ) => {
                          if (!isPreview)
                            return;

                          let newValues =
                            [...selectedValues];

                          if (
                            event.target
                              .checked
                          ) {
                            if (
                              !newValues.includes(
                                option.value,
                              )
                            ) {
                              newValues.push(
                                option.value,
                              );
                            }
                          } else {
                            newValues =
                              newValues.filter(
                                (item) =>
                                  item !==
                                  option.value,
                              );
                          }

                          onValueChange(
                            field.id,
                            newValues.join(","),
                          );
                        }}
                      />
                    }
                    label={option.label}
                  />
                );
              },
            )}
          </Box>

          {error && (
            <FormHelperText>
              {error}
            </FormHelperText>
          )}
        </FormControl>
      );

    default:
      return null;
  }
};

export default FieldInput;