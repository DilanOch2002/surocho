import { useEffect, useState } from "react";
import {
  getMateriales,
  crearMaterial,
  eliminarMaterial
} from "../services/materialService";

export default function Materiales() {

  const [materiales, setMateriales] = useState([]);
  const [form, setForm] = useState({
    codigo_herramienta: "",
    descripcion: "",
    modelo: "",
    marca: "",
    unidad: "",
    observaciones: "",
    foto: null
  });

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await getMateriales();

        // seguridad para evitar error map
        if (Array.isArray(data)) {
          setMateriales(data);
        } else if (Array.isArray(data?.data)) {
          setMateriales(data.data);
        } else {
          setMateriales([]);
        }

      } catch (error) {
        console.error("Error cargando materiales:", error);
        setMateriales([]);
      }
    };

    cargar();
  }, []);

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

      await crearMaterial(formData);

      setForm({
        codigo_herramienta: "",
        descripcion: "",
        modelo: "",
        marca: "",
        unidad: "",
        observaciones: "",
        foto: null
      });

      // recargar lista
      const data = await getMateriales();
      setMateriales(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Error guardando material:", error);
    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("¿Eliminar material?")) return;

    try {

      await eliminarMaterial(id);

      const data = await getMateriales();
      setMateriales(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Error eliminando material:", error);
    }

  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Materiales / Refacciones</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>

        <input
          name="codigo_herramienta"
          placeholder="Código"
          value={form.codigo_herramienta}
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

          {Array.isArray(materiales) && materiales.map((m) => (

            <tr key={m.id}>

              <td>{m.codigo_herramienta}</td>
              <td>{m.descripcion}</td>
              <td>{m.modelo}</td>
              <td>{m.marca}</td>
              <td>{m.unidad}</td>
              <td>{m.observaciones}</td>

              <td>
                {m.foto && (
                  <img
                    src={`/uploads/materiales/${m.foto}`}
                    width="60"
                    alt="foto"
                  />
                )}
              </td>

              <td>
                <button onClick={() => handleDelete(m.id)}>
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