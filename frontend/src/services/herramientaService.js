const API_URL = "http://localhost:3000/api/herramientas";

export async function getHerramientas() {

  const token = localStorage.getItem("token");

  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();

}


export async function crearHerramienta(data) {

  const token = localStorage.getItem("token");

  const res = await fetch(API_URL, {

    method: "POST",

    headers: {
      Authorization: `Bearer ${token}`
    },

    body: data

  });

  return res.json();

}


export async function eliminarHerramienta(id) {

  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/${id}`, {

    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`
    }

  });

  return res.json();

}