"use client";

import { FetchAllFormAction } from "@/features/form/fetch-all-form/fetch-all-form.action";
import { useAppDispatch } from "@/hooks/dispatch";
import React, { useEffect } from "react";

const FormsList = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchForms = async () => {
      await dispatch(FetchAllFormAction());
    };

    fetchForms();
  }, []);

  return <div>Forms List</div>;
};

export default FormsList;
