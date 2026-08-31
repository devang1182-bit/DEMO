import axios from "axios";
import { Field } from "../form.type";

const SaveFormService = async ({
  userId,
  title,
  fields,
}: {
  userId: string;
  title: string;
  fields: Field[];
}) => {
  const response = await axios.post(`/api/post-form`, {
    userId,
    title,
    fields,
  });

  return response.data;
};

export default SaveFormService;
