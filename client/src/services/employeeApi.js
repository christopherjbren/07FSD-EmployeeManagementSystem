import axios from "axios";

const employeeApi = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ??
    "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true,
  timeout: 10000
});

export async function getEmployees(params = {}) {
  const response = await employeeApi.get("/employees", { params });
  return response.data.data;
}

export async function createEmployee(employee) {
  const response = await employeeApi.post("/employees", employee);
  return response.data.data;
}

export async function updateEmployee(id, employee) {
  const response = await employeeApi.put(
    `/employees/${id}`,
    employee
  );

  return response.data.data;
}

export async function deleteEmployee(id) {
  const response = await employeeApi.delete(`/employees/${id}`);
  return response.data.data;
}