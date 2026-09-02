import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { FormDocument } from "../form.type";
import FetchFormService from "./fetch-single.form.service";

interface FetchFormPayload {
  userId: string;
  formId: string;
}

export const fetchForm = createAsyncThunk<
  FormDocument,
  FetchFormPayload,
  { rejectValue: string }
>(
  "form/fetchForm",
  async ({ userId, formId }, thunkAPI) => {
    try {
      const form = await FetchFormService(
        userId,
        formId,
      );

      return form;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message ||
            error.response?.data?.error ||
            error.message,
        );
      }

      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(
          error.message,
        );
      }

      return thunkAPI.rejectWithValue(
        "Something went wrong",
      );
    }
  },
);