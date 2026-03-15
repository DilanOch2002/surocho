import axios from "axios";

const API = "http://localhost:3000/api/materiales";

const getToken = () => {
  return localStorage.getItem("token");
};

export const getMateriales = async () => {
  const res = await axios.get(API, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  return res.data;
};

export const crearMaterial = async (data) => {
  const res = await axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "multipart/form-data"
    }
  });
  return res.data;
};

export const actualizarMaterial = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "multipart/form-data"
    }
  });
  return res.data;
};

export const eliminarMaterial = async (id) => {
  const res = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  return res.data;
};