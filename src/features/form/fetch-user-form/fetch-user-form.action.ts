
import { createAsyncThunk } from "@reduxjs/toolkit";
import { FormDocument } from "../form.type";
import FetchFormService from "./fetch-user-form.service";
import axios from "axios";

export const fetchUserForm = createAsyncThunk<FormDocument | null, string>(
  "form/fetchUserForm",
  async (userId, thunkAPI) => {
    try {
      const data = await FetchFormService(userId);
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
