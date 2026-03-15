import { useState } from "react"
import axios from "axios"

export default function BitacoraChillers(){

  const token = localStorage.getItem("token")

  const [form,setForm] = useState({})

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  const generarExcel = async()=>{

    const res = await axios.post(
      "http://localhost:3000/api/documentacion/bitacora-chiller",
      form,
      {
        headers:{ Authorization:`Bearer ${token}` },
        responseType:"blob"
      }
    )

    const url = window.URL.createObjectURL(new Blob([res.data]))

    const link = document.createElement("a")
    link.href = url
    link.download = "bitacora_chiller.xlsx"
    link.click()
  }

  return(

    <div style={{padding:20}}>

      <h2>Bitacora Chillers</h2>

      <input name="chiller" placeholder="Chiller No" onChange={handleChange}/>
      <input name="serie" placeholder="Numero Serie" onChange={handleChange}/>

      <input name="c1_descarga" placeholder="C1 Descarga" onChange={handleChange}/>
      <input name="c1_succion" placeholder="C1 Succion" onChange={handleChange}/>

      <input name="c2_descarga" placeholder="C2 Descarga" onChange={handleChange}/>
      <input name="c2_succion" placeholder="C2 Succion" onChange={handleChange}/>

      <input name="temp_descarga" placeholder="Temp Descarga" onChange={handleChange}/>
      <input name="temp_succion" placeholder="Temp Succion" onChange={handleChange}/>
      <input name="temp_serpentin" placeholder="Temp Serpentin" onChange={handleChange}/>
      <input name="temp_ambiente" placeholder="Temp Ambiente" onChange={handleChange}/>
      <input name="temp_entrada" placeholder="Temp Entrada Agua" onChange={handleChange}/>
      <input name="temp_salida" placeholder="Temp Salida Agua" onChange={handleChange}/>

      <input name="exv_l12" placeholder="% EXV L1-L2" onChange={handleChange}/>
<input name="exv_l13" placeholder="% EXV L1-L3" onChange={handleChange}/>
<input name="exv_l23" placeholder="% EXV L2-L3" onChange={handleChange}/>

<input name="amp_l12" placeholder="Amp L1-L2" onChange={handleChange}/>
<input name="amp_l13" placeholder="Amp L1-L3" onChange={handleChange}/>
<input name="amp_l23" placeholder="Amp L2-L3" onChange={handleChange}/>

<input name="corriente_l1" placeholder="Corriente L1" onChange={handleChange}/>
<input name="corriente_l2" placeholder="Corriente L2" onChange={handleChange}/>
<input name="corriente_l3" placeholder="Corriente L3" onChange={handleChange}/>

<input name="aceite_c1" placeholder="Aceite Circuito 1" onChange={handleChange}/>
<input name="aceite_c2" placeholder="Aceite Circuito 2" onChange={handleChange}/>

<input name="horas_compresor" placeholder="Horas Compresor" onChange={handleChange}/>

<input name="arranques" placeholder="Arranques" onChange={handleChange}/>

<input name="caida_presion" placeholder="Caida Presion Evaporador" onChange={handleChange}/>

<input name="notas" placeholder="Notas" onChange={handleChange}/>

      <input name="fecha" type="date" onChange={handleChange}/>
      <input name="hora" type="time" onChange={handleChange}/>

      <button onClick={generarExcel}>
        Generar Excel
      </button>

    </div>
  )
}