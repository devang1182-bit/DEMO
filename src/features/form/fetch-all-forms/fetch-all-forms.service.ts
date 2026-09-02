import axios from "axios";

import { FormDocument } from "../form.type";

const FetchAllFormService = async (
  userId: string,
): Promise<FormDocument[]> => {
  const response = await axios.get(
    `/api/get-forms?userId=${userId}`,
  );

  return response.data.data;
};

export default FetchAllFormService;