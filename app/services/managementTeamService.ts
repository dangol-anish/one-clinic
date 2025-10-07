import axios from "axios";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Api-Key": process.env.NEXT_PUBLIC_API_KEY || "",
    Authorization: `Bearer ${token}`,
  };
};

export const onboardManagementTeam = async (payload: any) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/management-team/onboard`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to onboard management team member"
    );
  }
};

export const getManagementTeam = async (clinicId: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/management-team/${clinicId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        "Failed to fetch management team members"
    );
  }
};

export const updateManagementTeam = async (
  clinicId: string,
  memberId: string,
  payload: Partial<any>
) => {
  try {
    const response = await axios.put(
      `${process.env.NEXT_PUBLIC_BASE_URL}/management-team/${clinicId}/member/${memberId}`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to update management team member with ID ${memberId}`
    );
  }
};

export const deleteManagementTeam = async (
  clinicId: string,
  memberId: string
) => {
  try {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/management-team/${clinicId}/member/${memberId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to delete management team member with ID ${memberId}`
    );
  }
};

export const getManagementTeamMemberById = async (
  clinicId: string,
  memberId: string
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/management-team/${clinicId}/member/${memberId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (err: any) {
    throw new Error(
      err.response?.data?.message ||
        err.message ||
        `Failed to fetch management team member with ID ${memberId}`
    );
  }
};
