import axios from "axios";

// const API_URL = "http://andrewg2a-001-site5.qtempurl.com/api";
const API_URL = "https://api.thelittlemummy.com/api";
// const API_URL = "https://localhost:7031/api";

export async function sendContact(data) {
  try {
    const res = await axios.post(`${API_URL}/contact`, data);
    return res.data;
  } catch (err) {
    console.error(err);

    const backendErrors = err.response?.data?.errors;
    if (backendErrors) {
      const messages = Object.values(backendErrors)
        .map((arr) => arr[0])
        .join("\n");

      throw new Error(messages);
    }

    if (err.response?.data?.title) {
      throw new Error(err.response.data.title);
    }

    throw new Error("Contact request failed");
  }
}
