import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import {
  Field,
  FieldOption,
  FieldType,
  FormDocument,
  FormState,
  FormStatus,
} from "@/features/form/form.type";

import { saveUserForm } from "./save-user-form/save-user-form.action";
import { fetchAllForms } from "./fetch-all-forms/fetch-all-forms.action";

const initialState: FormState = {
  forms: [],
  currentFormId: null,
  userId: null,
  title: "",
  description: "",
  fields: [],
  status: "Draft",
  loading: false,
  error: null,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    createNewForm: (state) => {
      state.currentFormId = null;
      state.title = "";
      state.description = "";
      state.fields = [];
      state.status = "Draft";
      state.error = null;
    },

    setCurrentForm: (state, action: PayloadAction<FormDocument>) => {
      const form = action.payload;
      state.currentFormId = form.id;
      state.title = form.title;
      state.description = form.description || "";
      state.fields = Array.isArray(form.fields) ? form.fields : [];
      state.status = form.status;
      state.userId = form.userId;
      state.error = null;
    },

    setTitle: (state, action: PayloadAction<string>) => {
      if (state.status === "Saved") {
        return;
      }
      state.title = action.payload;
      state.status = "Draft";
    },

    setDescription: (state, action: PayloadAction<string>) => {
      if (state.status === "Saved") {
        return;
      }
      state.description = action.payload;
      state.status = "Draft";
    },

    setStatus: (state, action: PayloadAction<FormStatus>) => {
      state.status = action.payload;
    },

    addField: (state, action: PayloadAction<FieldType>) => {
      if (state.status === "Saved") {
        return;
      }

      const type = action.payload;
      const newField: Field = {
        id: crypto.randomUUID(),
        type,
        label: `New ${type.toUpperCase()} Field`,
        placeholder: "",
        required: false,
        defaultValue: "",
        options: type === "select" || type === "radio" ? [] : undefined,
      };

      if (!Array.isArray(state.fields)) {
        state.fields = [];
      }

      state.fields.push(newField);

      state.status = "Draft";
    },

    deleteField: (state, action: PayloadAction<string>) => {
      if (state.status === "Saved") {
        return;
      }

      state.fields = (state.fields || []).filter(
        (field) => field.id !== action.payload,
      );

      state.status = "Draft";
    },

    updateFieldProps: (
      state,
      action: PayloadAction<{
        id: string;
        updates: Partial<Field>;
      }>,
    ) => {
      if (state.status === "Saved") {
        return;
      }

      const field = (state.fields || []).find(
        (field) => field.id === action.payload.id,
      );

      if (field) {
        Object.assign(field, action.payload.updates);

        state.status = "Draft";
      }
    },

    addFieldOption: (
      state,
      action: PayloadAction<{
        fieldId: string;
        option: FieldOption;
      }>,
    ) => {
      if (state.status === "Saved") {
        return;
      }

      const field = (state.fields || []).find(
        (field) => field.id === action.payload.fieldId,
      );

      if (field && (field.type === "select" || field.type === "radio")) {
        field.options = [...(field.options || []), action.payload.option];

        state.status = "Draft";
      }
    },

    removeFieldOption: (
      state,
      action: PayloadAction<{
        fieldId: string;
        optionId: string;
      }>,
    ) => {
      if (state.status === "Saved") {
        return;
      }

      const field = (state.fields || []).find(
        (field) => field.id === action.payload.fieldId,
      );

      if (field?.options) {
        field.options = field.options.filter(
          (option) => option.id !== action.payload.optionId,
        );

        state.status = "Draft";
      }
    },

    updateFieldOption: (
      state,
      action: PayloadAction<{
        fieldId: string;
        optionId: string;
        updates: Partial<FieldOption>;
      }>,
    ) => {
      if (state.status === "Saved") {
        return;
      }

      const field = (state.fields || []).find(
        (field) => field.id === action.payload.fieldId,
      );

      const option = field?.options?.find(
        (option) => option.id === action.payload.optionId,
      );

      if (option) {
        Object.assign(option, action.payload.updates);

        state.status = "Draft";
      }
    },

    reorderFieldOptions: (
      state,
      action: PayloadAction<{
        fieldId: string;
        options: FieldOption[];
      }>,
    ) => {
      if (state.status === "Saved") {
        return;
      }

      const field = (state.fields || []).find(
        (field) => field.id === action.payload.fieldId,
      );

      if (field) {
        field.options = action.payload.options;

        state.status = "Draft";
      }
    },

    clearForm: (state) => {
      state.currentFormId = null;

      state.fields = [];

      state.title = "";

      state.description = "";

      state.status = "Draft";

      state.userId = null;

      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchAllForms.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchAllForms.fulfilled, (state, action) => {
        state.loading = false;

        state.forms = action.payload;

        state.error = null;
      })

      .addCase(fetchAllForms.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload ?? "Failed to fetch forms";
      })

      .addCase(saveUserForm.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(saveUserForm.fulfilled, (state, action) => {
        state.loading = false;

        const savedForm = action.payload;

        state.currentFormId = savedForm.id;

        state.userId = savedForm.userId;

        state.title = savedForm.title;

        state.description = savedForm.description || "";

        state.fields = savedForm.fields || [];

        state.status = savedForm.status;

        const existingIndex = state.forms.findIndex(
          (form) => form.id === savedForm.id,
        );

        if (existingIndex !== -1) {
          state.forms[existingIndex] = savedForm;
        } else {
          state.forms.push(savedForm);
        }
      })

      .addCase(saveUserForm.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload ?? "Failed to save form";
      });
  },
});

export const {
  createNewForm,
  setCurrentForm,
  setTitle,
  setDescription,
  setStatus,
  addField,
  deleteField,
  updateFieldProps,
  addFieldOption,
  removeFieldOption,
  updateFieldOption,
  reorderFieldOptions,
  clearForm,
} = formSlice.actions;

export default formSlice.reducer;
