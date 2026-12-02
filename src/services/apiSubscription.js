import axios from "axios";

// const API_URL = "http://andrewg2a-001-site5.qtempurl.com/api";
const API_URL = "https://api.thelittlemummy.com/api";
// const API_URL = "https://localhost:7031/api";

export async function createSubscription(newSub) {
  try {
    const res = await axios.post(`${API_URL}/subscription`, newSub);
    return res.data;
  } catch (err) {
    console.log(err);

    const backendError =
      err.response?.data?.errors?.Email?.[0] ||
      err.response?.data?.title ||
      "Subscription failed";

    throw new Error(backendError);
  }
}
