import axios from 'axios'

const API = 'http://localhost:3000/api/areas'

export const getAreas = async () => {
  const token = localStorage.getItem('token')

  const res = await axios.get(API, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  return res.data
}