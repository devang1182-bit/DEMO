import axios from "axios";

import { Field, FormDocument, FormStatus } from "../form.type";

interface SaveFormPayload {
  userId: string;
  formId?: string;
  title: string;
  description?: string;
  fields: Field[];
  status: FormStatus;
}

const SaveFormService = async ({
  userId,
  formId,
  title,
  description,
  fields,
  status,
}: SaveFormPayload): Promise<FormDocument> => {
  const response = await axios.post("/api/post-form", {
    userId,
    formId,
    title,
    description,
    fields,
    status,
  });

  return response.data;
};

export default SaveFormService;