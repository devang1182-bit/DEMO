"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
} from "@mui/material";

import { useAppDispatch } from "@/hooks/dispatch";
import { useAppSelector } from "@/hooks/selector";

import { currentUserSelector } from "@/features/users/user.slice";

import { fetchAllForms } from "@/features/form/fetch-all-forms/fetch-all-forms.action";

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const currentUser = useAppSelector(
    currentUserSelector,
  );

  const {
    forms,
    loading,
    error,
  } = useAppSelector(
    (state) => state.form,
  );

  const userId = currentUser?.uid;

  // Fetch all forms
  useEffect(() => {
    if (!userId) return;

    dispatch(fetchAllForms(userId));
  }, [userId, dispatch]);

  // Create new form
  const handleCreateForm = () => {
    router.push("/dashboard/forms/new");
  };

  // Open existing form
  const handleOpenForm = (formId: string) => {
    router.push(
      `/dashboard/forms/${formId}`,
    );
  };

  // Loading
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "300px",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4">
            My Forms
          </Typography>

          <Typography color="text.secondary">
            Create, edit and manage your forms
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={handleCreateForm}
        >
          Create New Form
        </Button>
      </Box>

      {/* Error */}

      {error && (
        <Typography
          color="error"
          sx={{ mb: 3 }}
        >
          {error}
        </Typography>
      )}

      {/* Empty state */}

      {!error && forms.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
          }}
        >
          <Typography
            variant="h6"
            color="text.secondary"
          >
            You have not created any forms yet.
          </Typography>

          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={handleCreateForm}
          >
            Create Your First Form
          </Button>
        </Box>
      )}

      {/* Forms */}

      {forms.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 3,
          }}
        >
          {forms.map((form) => {
            const isSaved =
              form.status === "Saved";

            return (
              <Card
                key={form.id}
                onClick={() =>
                  handleOpenForm(form.id)
                }
                sx={{
                  cursor: "pointer",
                  transition: "0.2s",

                  "&:hover": {
                    transform:
                      "translateY(-3px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent>
                  {/* Title + Status */}

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems:
                        "flex-start",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        wordBreak:
                          "break-word",
                      }}
                    >
                      {form.title ||
                        "Untitled Form"}
                    </Typography>

                    <Chip
                      label={form.status}
                      size="small"
                      color={
                        isSaved
                          ? "success"
                          : "warning"
                      }
                    />
                  </Box>

                  {/* Description */}

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {form.description ||
                      "No description"}
                  </Typography>

                  {/* Fields */}

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {form.fields?.length ?? 0}{" "}
                    fields
                  </Typography>

                  {/* Updated */}

                  {form.updatedAt && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        mt: 1,
                        display: "block",
                      }}
                    >
                      Updated:{" "}
                      {new Date(
                        form.updatedAt,
                      ).toLocaleDateString()}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default Dashboard;