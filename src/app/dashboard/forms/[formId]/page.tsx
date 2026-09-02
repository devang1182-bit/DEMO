"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  Box,
  Button,
  Typography,
} from "@mui/material";

import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";

import {
  setCurrentForm,
  clearForm,
} from "@/features/form/form.slice";

import FormBuilder from "@/components/form-builder";

const FormPage = () => {
  const params = useParams();
  const router = useRouter();

  const dispatch = useAppDispatch();

  const { forms } = useAppSelector(
    (state) => state.form,
  );

  const formId = params.formId as string;

  // Find selected form from already fetched forms
  const selectedForm = forms.find(
    (form) => form.id === formId,
  );

  useEffect(() => {
    // New form
    if (formId === "new") {
      dispatch(clearForm());
      return;
    }

    // Existing form
    if (selectedForm) {
      dispatch(setCurrentForm(selectedForm));
    }
  }, [formId, selectedForm, dispatch]);

  // -----------------------------
  // New form
  // -----------------------------

  if (formId === "new") {
    return (
      <Box>
        <Button
          sx={{ m: 2 }}
          onClick={() =>
            router.push("/dashboard")
          }
        >
          ← Back to Forms
        </Button>

        <FormBuilder />
      </Box>
    );
  }

  // -----------------------------
  // Form not found
  // -----------------------------

  if (!selectedForm) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h5">
          Form not found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          The form you are looking for does not
          exist or has not been loaded.
        </Typography>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={() =>
            router.push("/dashboard")
          }
        >
          ← Back to Forms
        </Button>
      </Box>
    );
  }

  // -----------------------------
  // Existing form
  // -----------------------------

  return (
    <Box>
      <Button
        sx={{ m: 2 }}
        onClick={() =>
          router.push("/dashboard")
        }
      >
        ← Back to Forms
      </Button>

      <FormBuilder />
    </Box>
  );
};

export default FormPage;