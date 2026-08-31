import axios from "axios";

const FetchFormService = async (userId:string) => {
  const response = await axios.get(
    `/api/get-form?userId=${userId}`,
  );

  return response.data;
};

export default FetchFormService;