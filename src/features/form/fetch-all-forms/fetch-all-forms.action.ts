import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { FormDocument } from "../form.type";
import FetchAllFormService from "./fetch-all-forms.service";

export const fetchAllForms = createAsyncThunk<
  FormDocument[],
  string,
  {
    rejectValue: string;
  }
>(
  "form/fetchAllForms",

  async (userId, thunkAPI) => {
    try {
      const data = await FetchAllFormService(userId);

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