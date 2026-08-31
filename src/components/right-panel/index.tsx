import { useState } from "react";
import { Field, FieldOption } from "@/features/form/form.type";
import {
  updateFieldProps,
  deleteField,
  addFieldOption,
  removeFieldOption,
  updateFieldOption,
  reorderFieldOptions,
} from "../../features/form/form.slice";
import styles from "./style.module.css";
import {
  Button,
  TextField,
  IconButton,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  RadioGroup,
  Radio,
  FormControl,
  FormHelperText,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";
import { Grade } from "@mui/icons-material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function RightPanel() {
  const dispatch = useAppDispatch();
  const { fields = [], title = "" } = useAppSelector(
    (state) => state.form || {},
  );
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (fieldId: string, value: string, field: Field) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));

    if (formErrors[fieldId]) {
      validateSingleField(field, value);
    }
  };

  const validateSingleField = (
    field: Field,
    value: string | undefined,
  ): string => {
    const trimmed = (value ?? field.defaultValue ?? "").trim();

    if (field.required && !trimmed) {
      const errorMsg = `${field.label || "This field"} is required.`;
      setFormErrors((prev) => ({ ...prev, [field.id]: errorMsg }));
      return errorMsg;
    }

    if (field.type === "email" && trimmed) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) {
        const errorMsg = "Please enter a valid email address.";
        setFormErrors((prev) => ({ ...prev, [field.id]: errorMsg }));
        return errorMsg;
      }
    }

    setFormErrors((prev) => {
      const updated = { ...prev };
      delete updated[field.id];
      return updated;
    });
    return "";
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    fields.forEach((field) => {
      const val = formValues[field.id] ?? field.defaultValue ?? "";
      const error = validateSingleField(field, val);
      if (error) errors[field.id] = error;
    });

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      alert("Form submitted successfully!");
    }
  };

  const handleMoveOption = (
    field: Field,
    index: number,
    direction: "up" | "down",
  ) => {
    const currentOptions = field.options || [];
    if (currentOptions.length === 0) return;

    const newOptions = [...currentOptions];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newOptions.length) return;

    [newOptions[index], newOptions[targetIndex]] = [
      newOptions[targetIndex],
      newOptions[index],
    ];
    dispatch(reorderFieldOptions({ fieldId: field.id, options: newOptions }));
  };

  const handleAddOption = (fieldId: string) => {
    const newId = crypto.randomUUID();
    const newOption: FieldOption = {
      id: newId,
      value: `option_${newId.slice(0, 4)}`,
      label: "New Option",
    };
    dispatch(addFieldOption({ fieldId, option: newOption }));
  };

  const handleDownloadPDF = async () => {
    const element: HTMLElement | null = document.getElementById("pdf-content");

    if (!element) {
      throw new Error("Element not found");
    }
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      scrollY: -window.scrollY,
      scrollX: 0,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgData = canvas.toDataURL("image/jpeg", 1.0);
    const imgWidthPx = canvas.width;
    const imgHeightPx = canvas.height;
    const imgWidthMm = imgWidthPx * 0.264583;
    const imgHeightMm = imgHeightPx * 0.264583;
    const pdf = new jsPDF({
      orientation: imgWidthMm > imgHeightMm ? "l" : "p",
      unit: "mm",
      format: [imgWidthMm, imgHeightMm],
    });

    pdf.addImage(imgData, "JPEG", 0, 0, imgWidthMm, imgHeightMm);

    pdf.save("full-content.pdf");
  };

  return (
    <Box
      className={`${styles.panel} ${isPreviewMode ? styles.printPreviewMode : ""}`}
    >
      <Box className={styles.header}>
        <h3 className={styles.title}>Live Form Preview</h3>
        <Box className={styles.actions}>
          <Button
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={styles.button}
          >
            {isPreviewMode ? "Edit Layout" : "PDF View"}
          </Button>

          <Button onClick={handleDownloadPDF}>DOWNLOAD PDF</Button>
        </Box>
      </Box>
      <Box id="pdf-content">
        {title && <h2 style={{ color: "black" }}>{title}</h2>}
        {fields.length === 0 ? (
          <p className={styles.emptyMessage}>
            Your form is empty. Click elements on the left to add them.
          </p>
        ) : (
          <form onSubmit={handleFormSubmit} className={styles.form} noValidate>
            {fields.map((field) => {
              const options = field.options || [];
              const currentValue =
                formValues[field.id] ?? field.defaultValue ?? "";
              const fieldError = isPreviewMode ? formErrors[field.id] : "";

              return (
                <Box
                  key={field.id}
                  className={styles.fieldGroup}
                  style={{
                    border: fieldError ? "1px solid red" : "1px solid #ffffff",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  {!isPreviewMode && (
                    <small style={{ color: "#bdbdbd" }}>ID: {field.id}</small>
                  )}

                  <Box
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      marginBottom: "10px",
                    }}
                  >
                    {isPreviewMode ? (
                      <label className={styles.label}>
                        {field.label}{" "}
                        {field.required && (
                          <span style={{ color: "red" }}>
                            <Grade />
                          </span>
                        )}
                      </label>
                    ) : (
                      <TextField
                        label="Field Label"
                        variant="standard"
                        size="small"
                        value={field.label || ""}
                        onChange={(e) =>
                          dispatch(
                            updateFieldProps({
                              id: field.id,
                              updates: { label: e.target.value },
                            }),
                          )
                        }
                        fullWidth
                      />
                    )}
                    {!isPreviewMode && (
                      <IconButton
                        onClick={() => dispatch(deleteField(field.id))}
                        color="error"
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </Box>

                  {!isPreviewMode && (
                    <Box
                      style={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "center",
                        marginBottom: "15px",
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Switch
                            checked={Boolean(field.required)}
                            onChange={(e) =>
                              dispatch(
                                updateFieldProps({
                                  id: field.id,
                                  updates: { required: e.target.checked },
                                }),
                              )
                            }
                            size="small"
                          />
                        }
                        label="Required"
                      />
                      <TextField
                        label="Default Value"
                        variant="outlined"
                        size="small"
                        value={field.defaultValue || ""}
                        onChange={(e) =>
                          dispatch(
                            updateFieldProps({
                              id: field.id,
                              updates: { defaultValue: e.target.value },
                            }),
                          )
                        }
                      />
                    </Box>
                  )}

                  <Box style={{ marginTop: "10px" }}>
                    {field.type === "textarea" ? (
                      <Box>
                        <textarea
                          placeholder={field.placeholder || ""}
                          value={currentValue}
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value, field)
                          }
                          className={styles.textarea}
                          disabled={!isPreviewMode}
                          style={{
                            width: "100%",
                            padding: "8px",
                            borderColor: fieldError ? "red" : "#757575",
                            borderRadius: "4px",
                          }}
                        />
                        {fieldError && (
                          <FormHelperText error style={{ margin: "3px 0 0 0" }}>
                            {fieldError}
                          </FormHelperText>
                        )}
                      </Box>
                    ) : field.type === "select" ? (
                      <FormControl
                        fullWidth
                        size="small"
                        error={Boolean(fieldError)}
                      >
                        <Select
                          value={currentValue}
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value, field)
                          }
                          disabled={!isPreviewMode}
                          displayEmpty
                        >
                          <MenuItem value="" disabled>
                            Select option
                          </MenuItem>
                          {options.map((opt) => (
                            <MenuItem key={opt.id} value={opt.value}>
                              {opt.label}
                            </MenuItem>
                          ))}
                        </Select>
                        {fieldError && (
                          <FormHelperText>{fieldError}</FormHelperText>
                        )}
                      </FormControl>
                    ) : field.type === "radio" ? (
                      <FormControl
                        component="fieldset"
                        error={Boolean(fieldError)}
                      >
                        <RadioGroup
                          value={currentValue}
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value, field)
                          }
                        >
                          {options.map((opt) => (
                            <FormControlLabel
                              key={opt.id}
                              value={opt.value}
                              control={<Radio disabled={!isPreviewMode} />}
                              label={opt.label}
                            />
                          ))}
                        </RadioGroup>
                        {fieldError && (
                          <FormHelperText>{fieldError}</FormHelperText>
                        )}
                      </FormControl>
                    ) : (
                      <Box>
                        <input
                          type={field.type}
                          placeholder={field.placeholder || ""}
                          value={currentValue}
                          onChange={(e) =>
                            handleInputChange(field.id, e.target.value, field)
                          }
                          className={styles.input}
                          disabled={!isPreviewMode}
                          style={{
                            width: "100%",
                            padding: "8px",
                            borderColor: fieldError ? "red" : "#757575",
                            borderRadius: "4px",
                            borderWidth: "1px",
                            borderStyle: "solid",
                          }}
                        />
                        {fieldError && (
                          <FormHelperText error style={{ margin: "3px 0 0 0" }}>
                            {fieldError}
                          </FormHelperText>
                        )}
                      </Box>
                    )}
                  </Box>

                  {!isPreviewMode &&
                    (field.type === "select" || field.type === "radio") && (
                      <Box
                        style={{
                          marginTop: "15px",
                          paddingLeft: "15px",
                          borderLeft: "2px solid #757575",
                        }}
                      >
                        <span style={{ fontSize: "12px", fontWeight: "bold" }}>
                          Manage Options
                        </span>
                        {options.map((opt, idx) => (
                          <Box
                            key={opt.id}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                              marginTop: "5px",
                            }}
                          >
                            <TextField
                              size="small"
                              placeholder="Label"
                              value={opt.label || ""}
                              onChange={(e) =>
                                dispatch(
                                  updateFieldOption({
                                    fieldId: field.id,
                                    optionId: opt.id,
                                    updates: { label: e.target.value },
                                  }),
                                )
                              }
                            />
                            <TextField
                              size="small"
                              placeholder="Value"
                              value={opt.value || ""}
                              onChange={(e) =>
                                dispatch(
                                  updateFieldOption({
                                    fieldId: field.id,
                                    optionId: opt.id,
                                    updates: { value: e.target.value },
                                  }),
                                )
                              }
                            />
                            <IconButton
                              size="small"
                              onClick={() => handleMoveOption(field, idx, "up")}
                              disabled={idx === 0}
                            >
                              <ArrowUpwardIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleMoveOption(field, idx, "down")
                              }
                              disabled={idx === options.length - 1}
                            >
                              <ArrowDownwardIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() =>
                                dispatch(
                                  removeFieldOption({
                                    fieldId: field.id,
                                    optionId: opt.id,
                                  }),
                                )
                              }
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        ))}
                        <Button
                          startIcon={<AddIcon />}
                          size="small"
                          onClick={() => handleAddOption(field.id)}
                          style={{ marginTop: "5px" }}
                        >
                          Add Option
                        </Button>
                      </Box>
                    )}
                </Box>
              );
            })}
          </form>
        )}
      </Box>
    </Box>
  );
}
