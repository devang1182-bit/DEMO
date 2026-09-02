"use client";

import { Box, Button, CircularProgress } from "@mui/material";

import LeftPanel from "../left-panel";
import RightPanel from "../right-panel";

import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";

import { saveUserForm } from "@/features/form/save-user-form/save-user-form.action";

import { currentUserSelector } from "@/features/users/user.slice";

import styles from "./style.module.css";

export default function FormBuilder() {
  const dispatch = useAppDispatch();

  const currentUser = useAppSelector(currentUserSelector);

  const {
    currentFormId,
    fields,
    title,
    description,
    status,
    loading,
  } = useAppSelector((state) => state.form);

  const userId = currentUser?.uid;

  const handleSaveForm = async () => {
    if (!userId) {
      alert("Please log in to save your form.");
      return;
    }

    if (!title.trim()) {
      alert("Please provide a Form Title before saving.");
      return;
    }

    if (status === "Saved") {
      alert("Saved forms cannot be edited.");
      return;
    }

    const resultAction = await dispatch(
      saveUserForm({
        userId,
        formId: currentFormId ?? undefined,
        title,
        description,
        fields,
        status: "Draft",
      }),
    );

    if (saveUserForm.fulfilled.match(resultAction)) {
      alert("Form draft saved successfully!");
    } else {
      alert(
        `Save failed: ${
          resultAction.payload ?? "Something went wrong"
        }`,
      );
    }
  };

  const handleClearDraft = () => {
    // Start a completely new form
    // The parent/page can also handle this if preferred.
    dispatch({
      type: "form/clearForm",
    });
  };

  const isSaved = status === "Saved";

  return (
    <Box className={styles.container}>
      {/* Top bar */}

      <Box className={styles.underBar}>
        <Box
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            width: "100%",
            justifyContent: "flex-end",
          }}
        >
          {/* Status */}

          <span
            style={{
              padding: "4px 12px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "bold",

              background:
                status === "Saved"
                  ? "#d8d8d8"
                  : "#ffffff",

              color:
                status === "Saved"
                  ? "green"
                  : "orange",

              border:
                status === "Saved"
                  ? "1px solid #c1ccc1"
                  : "1px solid #ffd494",
            }}
          >
            Status: {status}
          </span>

          {/* Save Draft */}

          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={handleSaveForm}
            disabled={loading || isSaved}
            startIcon={
              loading ? (
                <CircularProgress
                  size={16}
                  color="inherit"
                />
              ) : null
            }
          >
            {loading ? "Saving..." : "Save Draft"}
          </Button>
        </Box>
      </Box>

      {/* Builder */}

      <Box
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        <LeftPanel
          onClearDraft={handleClearDraft}
          disabled={isSaved}
        />

        <RightPanel />
      </Box>
    </Box>
  );
}