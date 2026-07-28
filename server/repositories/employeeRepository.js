import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const dataFile = path.join(
  currentDirectory,
  "..",
  "data",
  "employees.json"
);

async function readEmployees() {
  try {
    const fileContents = await readFile(dataFile, "utf-8");
    const employees = JSON.parse(fileContents);

    return Array.isArray(employees) ? employees : [];
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeEmployees([]);
      return [];
    }

    throw error;
  }
}

async function writeEmployees(employees) {
  const formattedData = JSON.stringify(employees, null, 2);
  await writeFile(dataFile, formattedData, "utf-8");
}

export async function findAll() {
  return readEmployees();
}

export async function findById(id) {
  const employees = await readEmployees();
  return employees.find((employee) => employee.id === id) ?? null;
}

export async function findByEmail(email) {
  const employees = await readEmployees();

  return (
    employees.find(
      (employee) =>
        employee.email.toLowerCase() === email.trim().toLowerCase()
    ) ?? null
  );
}

export async function create(employee) {
  const employees = await readEmployees();
  employees.push(employee);
  await writeEmployees(employees);

  return employee;
}

export async function update(id, updates) {
  const employees = await readEmployees();
  const employeeIndex = employees.findIndex(
    (employee) => employee.id === id
  );

  if (employeeIndex === -1) {
    return null;
  }

  employees[employeeIndex] = {
    ...employees[employeeIndex],
    ...updates,
    id
  };

  await writeEmployees(employees);
  return employees[employeeIndex];
}

export async function remove(id) {
  const employees = await readEmployees();
  const employeeIndex = employees.findIndex(
    (employee) => employee.id === id
  );

  if (employeeIndex === -1) {
    return null;
  }

  const [deletedEmployee] = employees.splice(employeeIndex, 1);
  await writeEmployees(employees);

  return deletedEmployee;
}