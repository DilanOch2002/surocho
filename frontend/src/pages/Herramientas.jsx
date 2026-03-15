import { useEffect, useState } from "react";

import {
  getHerramientas,
  crearHerramienta,
  eliminarHerramienta
} from "../services/herramientaService";

export default function Herramientas() {

  const [herramientas, setHerramientas] = useState([]);

  const [form, setForm] = useState({
    codigo: "",
    descripcion: "",
    modelo: "",
    marca: "",
    unidad: "",
    observaciones: "",
    foto: null
  });

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {

    try {

      const data = await getHerramientas();

      if (Array.isArray(data)) {
        setHerramientas(data);
      } else {
        setHerramientas([]);
      }

    } catch (error) {

      console.error("Error cargando herramientas:", error);

    }

  };

  const handleChange = (e) => {

    if (e.target.name === "foto") {

      setForm({
        ...form,
        foto: e.target.files[0]
      });

    } else {

      setForm({
        ...form,
        [e.target.name]: e.target.value
      });

    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await crearHerramienta(formData);

      setForm({
        codigo: "",
        descripcion: "",
        modelo: "",
        marca: "",
        unidad: "",
        observaciones: "",
        foto: null
      });

      cargar();

    } catch (error) {

      console.error("Error guardando herramienta:", error);

    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("¿Eliminar herramienta?")) return;

    try {

      await eliminarHerramienta(id);

      cargar();

    } catch (error) {

      console.error("Error eliminando herramienta:", error);

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Herramientas</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>

        <input
          name="codigo"
          placeholder="Código"
          value={form.codigo}
          onChange={handleChange}
        />

        <input
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
        />

        <input
          name="modelo"
          placeholder="Modelo"
          value={form.modelo}
          onChange={handleChange}
        />

        <input
          name="marca"
          placeholder="Marca"
          value={form.marca}
          onChange={handleChange}
        />

        <input
          name="unidad"
          placeholder="Unidad"
          value={form.unidad}
          onChange={handleChange}
        />

        <input
          name="observaciones"
          placeholder="Observaciones"
          value={form.observaciones}
          onChange={handleChange}
        />

        <input
          type="file"
          name="foto"
          onChange={handleChange}
        />

        <button type="submit">
          Guardar
        </button>

      </form>


      <table border="1" cellPadding="6">

        <thead>

          <tr>
            <th>Código</th>
            <th>Descripción</th>
            <th>Modelo</th>
            <th>Marca</th>
            <th>Unidad</th>
            <th>Observaciones</th>
            <th>Foto</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          {herramientas.map((h) => (

            <tr key={h.id}>

              <td>{h.codigo}</td>
              <td>{h.descripcion}</td>
              <td>{h.modelo}</td>
              <td>{h.marca}</td>
              <td>{h.unidad}</td>
              <td>{h.observaciones}</td>

              <td>

                {h.foto && (
                  <img
                    src={`http://localhost:3000/uploads/herramientas/${h.foto}`}
                    width="60"
                    alt="foto"
                  />
                )}

              </td>

              <td>

                <button
                  onClick={() => handleDelete(h.id)}
                >
                  Eliminar
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}