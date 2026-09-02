"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Box, Button } from "@mui/material";

import { useAppDispatch } from "@/hooks/dispatch";
import { clearForm } from "@/features/form/form.slice";

import FormBuilder from "@/components/form-builder";

const NewFormPage = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(clearForm());
  }, [dispatch]);

  return (
    <Box>
      <Button
        sx={{ m: 2 }}
        onClick={() => router.push("/dashboard")}
      >
        ← Back to Forms
      </Button>

      <FormBuilder />
    </Box>
  );
};

export default NewFormPage;