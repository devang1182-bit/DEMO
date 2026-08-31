import { useEffect } from "react";
import LeftPanel from "../left-panel";
import RightPanel from "../right-panel";
import { Box, Button, CircularProgress } from "@mui/material";
import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";
import { clearForm } from "@/features/form/form.slice";
import { currentUserSelector } from "@/features/users/user.slice";
import { fetchUserForm } from "@/features/form/fetch-user-form/fetch-user-form.action";
import { saveUserForm } from "@/features/form/save-user-form/save-user-form.action";
import styles from "./style.module.css";

export default function FormBuilder() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(currentUserSelector);
  const {
    fields = [],
    title = "",
    status = "Draft",
    loading,
  } = useAppSelector((state) => state.form || {});

  const userId = currentUser?.uid;

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserForm(userId));
    } else {
      dispatch(clearForm());
    }
  }, [userId, dispatch]);

  const handleSaveForm = async () => {
    if (!userId) {
      alert("Please log in to save your form.");
      return;
    }
    if (!title.trim()) {
      alert("Please provide a Form Title before saving.");
      return;
    }
    const resultAction = await dispatch(
      saveUserForm({ userId, title, fields }),
    );

    if (saveUserForm.fulfilled.match(resultAction)) {
      alert("Form structure saved successfully!");
    } else {
      alert(`Save failed: ${resultAction.payload}`);
    }
  };

  const handleClearDraft = () => {
    dispatch(clearForm());
  };



  return (
    <Box className={styles.container}>
      <Box className={styles.underBar}>
        <Box style={{ display: "flex", alignItems: "center", gap: "15px" , width:"100%" , marginLeft:"85vw"}}>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "bold",
              background: status === "Saved" ? "#d8d8d8" : "#ffffff",
              color: status === "Saved" ? "green" : "orange",
              border: `1px solid ${status === "Saved" ? "#c1ccc1" : "#ffd494"}`,
            }}
          >
            Status: {status}
          </span>
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={handleSaveForm}
            disabled={loading}
            startIcon={
              loading ? <CircularProgress size={16} color="inherit" /> : null
            }
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </Box>
      </Box>

      <Box style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
        <LeftPanel onClearDraft={handleClearDraft} />
        <RightPanel />
      </Box>
    </Box>
  );
}
