
import { createAsyncThunk } from "@reduxjs/toolkit";
import { FormDocument } from "../form.type";
import axios from "axios";
import FetchAllFormsService from "./fetch-all-form.service";

export const FetchAllFormAction = createAsyncThunk(
  "form/fetchAllForms",
  async (_, thunkAPI) => {
    try {
      console.log("Fetch all forms Ran");
      const data = await FetchAllFormsService();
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
