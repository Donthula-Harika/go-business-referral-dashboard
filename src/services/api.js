import axios from "axios";
import Cookies from "js-cookie";

const BASE_URL =
  "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals";

export const getDashboardData = async (
  search = "",
  sort = "desc"
) => {
  const token = Cookies.get("jwt_token");

  let url = BASE_URL;

  const params = [];

  // Search query
  if (search) {
    params.push(`search=${search}`);
  }

  // Sort query
  params.push(`sort=${sort}`);

  // Add query parameters to URL
  if (params.length > 0) {
    url += "?" + params.join("&");
  }

  const response = await axios.get(
    url,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


export const getReferralDetails = async (id) => {
  const token = Cookies.get("jwt_token");

  const response = await axios.get(
    `${BASE_URL}?id=${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log(
    "Referral Details Response:",
    response.data
  );

  return response.data;
};