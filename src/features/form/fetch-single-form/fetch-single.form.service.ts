import axios from "axios";

import { FormDocument } from "../form.type";

const FetchFormService = async (
  userId: string,
  formId: string,
): Promise<FormDocument> => {
  const response = await axios.get(
    `/api/get-form?userId=${userId}&formId=${formId}`,
  );

  return response.data.data;
};

export default FetchFormService;