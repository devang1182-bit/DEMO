import axios from "axios";

const FetchAllFormsService = async () => {
  const response = await axios.get(
    `/api/get-all-forms`,
  );

  return response.data;
};

export default FetchAllFormsService;