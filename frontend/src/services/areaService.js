const API_URL = 'http://localhost:3000';

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`
});

export async function getAreas() {
  const res = await fetch(`${API_URL}/api/areas`, {
    headers: authHeaders()
  });
  return res.json();
}

export async function createArea(data) {
  const res = await fetch(`${API_URL}/api/areas`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateArea(id, data) {
  await fetch(`${API_URL}/api/areas/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data)
  });
}

export async function toggleArea(id, activo) {
  await fetch(`${API_URL}/api/areas/${id}/estado`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ activo })
  });
}