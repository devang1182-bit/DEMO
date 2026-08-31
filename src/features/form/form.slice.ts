import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  Field,
  fieldArray,
  FieldOption,
  FieldType,
} from "@/features/form/form.type";
import { fetchUserForm } from "./fetch-user-form/fetch-user-form.action";
import { saveUserForm } from "./save-user-form/save-user-form.action";
import { FetchAllFormAction } from "./fetch-all-form/fetch-all-form.action";

export type FormStatus = "Draft" | "Saved";

interface FormState {
  forms: fieldArray[];
  userId: string | null;
  title: string;
  fields: Field[];
  status: FormStatus;
  loading: boolean;
  error: string | null;
}

const initialState: FormState = {
  forms: [],
  userId: null,
  title: "My Form",
  fields: [],
  status: "Draft",
  loading: false,
  error: null,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
      state.status = "Draft";
    },
    setStatus: (state, action: PayloadAction<FormStatus>) => {
      state.status = action.payload;
    },
    addField: (state, action: PayloadAction<FieldType>) => {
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
      state.fields = (state.fields || []).filter(
        (f) => f.id !== action.payload,
      );
      state.status = "Draft";
    },
    updateFieldProps: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<Field> }>,
    ) => {
      const field = (state.fields || []).find(
        (f) => f.id === action.payload.id,
      );
      if (field) {
        Object.assign(field, action.payload.updates);
        state.status = "Draft";
      }
    },
    addFieldOption: (
      state,
      action: PayloadAction<{ fieldId: string; option: FieldOption }>,
    ) => {
      const field = (state.fields || []).find(
        (f) => f.id === action.payload.fieldId,
      );
      if (field && (field.type === "select" || field.type === "radio")) {
        field.options = [...(field.options || []), action.payload.option];
        state.status = "Draft";
      }
    },
    removeFieldOption: (
      state,
      action: PayloadAction<{ fieldId: string; optionId: string }>,
    ) => {
      const field = (state.fields || []).find(
        (f) => f.id === action.payload.fieldId,
      );
      if (field && field.options) {
        field.options = field.options.filter(
          (opt) => opt.id !== action.payload.optionId,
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
      const field = (state.fields || []).find(
        (f) => f.id === action.payload.fieldId,
      );
      const option = field?.options?.find(
        (opt) => opt.id === action.payload.optionId,
      );
      if (option) {
        Object.assign(option, action.payload.updates);
        state.status = "Draft";
      }
    },
    reorderFieldOptions: (
      state,
      action: PayloadAction<{ fieldId: string; options: FieldOption[] }>,
    ) => {
      const field = (state.fields || []).find(
        (f) => f.id === action.payload.fieldId,
      );
      if (field) {
        field.options = action.payload.options;
        state.status = "Draft";
      }
    },
    clearForm: (state) => {
      state.fields = [];
      state.title = "";
      state.status = "Draft";
      state.userId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserForm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserForm.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.title = action.payload.title;
          state.fields = Array.isArray(action.payload.fields)
            ? action.payload.fields
            : [];
          console.log("state.fields ==> ", state.fields);
          state.status = action.payload.status;
          state.userId = action.payload.userId;
        } else {
          state.title = "My Form";
          state.fields = [];
          state.status = "Draft";
        }
      })
      .addCase(fetchUserForm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(saveUserForm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveUserForm.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "Saved";
      })
      .addCase(saveUserForm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(FetchAllFormAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(FetchAllFormAction.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload);
        state.forms = action.payload
      })
      .addCase(FetchAllFormAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setTitle,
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
