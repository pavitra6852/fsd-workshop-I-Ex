const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");
const STUDENTS_URL = `${API_BASE_URL}/api/students`;

// Helper to parse JSON response and throw clear errors
async function handleResponse(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function getStudents() {
  const response = await fetch(STUDENTS_URL);
  return handleResponse(response);
}

export async function addStudent(student) {
  const response = await fetch(STUDENTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return handleResponse(response);
}

export async function updateStudent(id, student) {
  const response = await fetch(`${STUDENTS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return handleResponse(response);
}

export async function deleteStudent(id) {
  const response = await fetch(`${STUDENTS_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
