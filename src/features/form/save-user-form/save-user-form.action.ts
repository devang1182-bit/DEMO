import { createAsyncThunk } from "@reduxjs/toolkit";
import { Field, FormDocument } from "../form.type";
import SaveFormService from "./save-user-form.service";
import axios from "axios";

export const saveUserForm = createAsyncThunk<
  FormDocument,
  { userId: string; title: string; fields: Field[] }
>(
  "form/saveUserForm",
  async (
    formData: { userId: string; title: string; fields: Field[] },
    thunkAPI,
  ) => {
    try {
      const data = await SaveFormService(formData);
      return data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.message || error.message;

        return thunkAPI.rejectWithValue(errorMessage);
      }

      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      console.error("An unexpected error occurred");

      return thunkAPI.rejectWithValue("Something went wrong");
    }
  },
);
