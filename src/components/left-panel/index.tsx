import { Box, Button, TextField } from "@mui/material";
import { FieldType } from "@/features/form/form.type";
import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";
import { addField, setTitle } from "@/features/form/form.slice";
import styles from "./style.module.css";

interface LeftPanelProps {
  onClearDraft: () => void;
}

const FieldTypes: FieldType[] = [
  "text",
  "number",
  "textarea",
  "select",
  "radio",
];

export default function LeftPanel({ onClearDraft }: LeftPanelProps) {
  const dispatch = useAppDispatch();
  const title = useAppSelector((state) => state.form.title);

  return (
    <Box className={styles.container}>
      <h3 style={{ margin: 0, color: "black" }}>Add Components</h3>

      <TextField
        value={title}
        placeholder="Write form title"
        onChange={(e) => dispatch(setTitle(e.target.value))}
        fullWidth
        variant="outlined"
        size="small"
      />

      <Box style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {FieldTypes.map((type) => (
          <Button
            variant="contained"
            key={type}
            onClick={() => dispatch(addField(type))}
            className={styles.addFieldButton}
          >
            ADD {type.charAt(0).toUpperCase() + type.slice(1)} FIELD
          </Button>
        ))}
      </Box>

      <Button
        variant="outlined"
        onClick={onClearDraft}
        className={styles.clearDraft}
      >
        Clear Draft
      </Button>
    </Box>
  );
}
