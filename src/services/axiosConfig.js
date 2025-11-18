import axios from "axios";

const axiosConfig = async (method, url, reqBody) => {
  const config = {
    method,
    url,
    data: reqBody,
  };

  try {
    const response = await axios(config);
    return response;
  } catch (error) {
    return error;
  }
};

export default axiosConfig;