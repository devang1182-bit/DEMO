"use client";

import { Box, Button, TextField } from "@mui/material";

import { FieldType } from "@/features/form/form.type";
import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";

import {
  addField,
  setTitle,
} from "@/features/form/form.slice";

import styles from "./style.module.css";

interface LeftPanelProps {
  onClearDraft: () => void;
  disabled?: boolean;
}

const FieldTypes: FieldType[] = [
  "text",
  "number",
  "textarea",
  "select",
  "radio",
  "email",
  "date",
  "checkbox",
];

export default function LeftPanel({
  onClearDraft,
  disabled = false,
}: LeftPanelProps) {
  const dispatch = useAppDispatch();

  const title = useAppSelector(
    (state) => state.form.title,
  );

  return (
    <Box className={styles.container}>
      <h3
        style={{
          margin: 0,
          color: "black",
        }}
      >
        Add Components
      </h3>

      {/* Form title */}
      <TextField
        value={title}
        placeholder="Write form title"
        onChange={(event) =>
          dispatch(setTitle(event.target.value))
        }
        fullWidth
        variant="outlined"
        size="small"
        disabled={disabled}
      />

      {/* Field types */}
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {FieldTypes.map((type) => (
          <Button
            variant="contained"
            key={type}
            onClick={() => dispatch(addField(type))}
            className={styles.addFieldButton}
            disabled={disabled}
          >
            ADD{" "}
            {type.charAt(0).toUpperCase() +
              type.slice(1)}{" "}
            FIELD
          </Button>
        ))}
      </Box>

      {/* New form */}
      <Button
        variant="outlined"
        onClick={onClearDraft}
        className={styles.clearDraft}
      >
        New Form
      </Button>
    </Box>
  );
}