const Token = localStorage.getItem("token");
export const configToken = {
  headers: { Authorization: `Bearer ${Token}` },
};
