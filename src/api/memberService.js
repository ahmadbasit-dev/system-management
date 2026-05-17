import api from "./axios";

/* GET MEMBERS */

export const getMembers = async () => {
  const response = await api.get("/members");

  return response.data;
};

/* ADD MEMBER */

export const addMember = async (memberData) => {
  const response = await api.post("/members", memberData);

  return response.data;
};

/* DELETE MEMBER */

export const deleteMember = async (id) => {
  await api.delete(`/members/${id}`);
};

export const updateMember = async (id, updatedData) => {
  const response = await api.put(`/members/${id}`, updatedData);

  return response.data;
};
