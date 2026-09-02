import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { Field, FormDocument, FormStatus } from "../form.type";
import SaveFormService from "./save-user-form.service";

interface SaveFormPayload {
  userId: string;
  formId?: string;
  title: string;
  description?: string;
  fields: Field[];
  status: FormStatus;
}

export const saveUserForm = createAsyncThunk<
  FormDocument,
  SaveFormPayload,
  {
    rejectValue: string;
  }
>(
  "form/saveUserForm",

  async (formData, thunkAPI) => {
    try {
      const data = await SaveFormService(formData);

      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message;

        return thunkAPI.rejectWithValue(errorMessage);
      }

      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Something went wrong");
    }
  },
);