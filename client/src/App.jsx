import { useCallback, useEffect, useState } from "react";
import EmployeeForm, {
  emptyEmployee
} from "./components/EmployeeForm.jsx";
import EmployeeTable from "./components/EmployeeTable.jsx";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee
} from "./services/employeeApi.js";

function validateEmployee(employee) {
  const errors = {};

  if (!employee.firstName.trim()) {
    errors.firstName = "First name is required.";
  }

  if (!employee.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }

  if (!employee.email.trim()) {
    errors.email = "Email is required.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)
  ) {
    errors.email = "Enter a valid email address.";
  }

  if (!employee.department) {
    errors.department = "Department is required.";
  }

  if (!employee.jobTitle.trim()) {
    errors.jobTitle = "Job title is required.";
  }

  if (!employee.hireDate) {
    errors.hireDate = "Hire date is required.";
  }

  if (
    employee.salary === "" ||
    Number(employee.salary) < 0
  ) {
    errors.salary = "Enter a valid salary.";
  }

  return errors;
}

function getApiErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.response?.data?.errors?.join(" ") ||
    "The request could not be completed."
  );
}

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState(emptyEmployee);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadEmployees = useCallback(async () => {
    setIsLoading(true);

    try {
      const records = await getEmployees({
        search: search || undefined
      });

      setEmployees(records);
    } catch (error) {
      setFeedback({
        type: "error",
        message: getApiErrorMessage(error)
      });
    } finally {
      setIsLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timeoutId = window.setTimeout(loadEmployees, 250);
    return () => window.clearTimeout(timeoutId);
  }, [loadEmployees]);

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateEmployee(employee);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      if (editingId) {
        await updateEmployee(editingId, employee);

        setFeedback({
          type: "success",
          message: "Employee updated successfully."
        });
      } else {
        await createEmployee(employee);

        setFeedback({
          type: "success",
          message: "Employee added successfully."
        });
      }

      resetForm();
      await loadEmployees();
    } catch (error) {
      setFeedback({
        type: "error",
        message: getApiErrorMessage(error)
      });
    } finally {
      setIsSaving(false);
    }
  }

  function handleEdit(selectedEmployee) {
    setEditingId(selectedEmployee.id);

    setEmployee({
      firstName: selectedEmployee.firstName,
      lastName: selectedEmployee.lastName,
      email: selectedEmployee.email,
      department: selectedEmployee.department,
      jobTitle: selectedEmployee.jobTitle,
      employmentStatus: selectedEmployee.employmentStatus,
      hireDate: selectedEmployee.hireDate,
      salary: String(selectedEmployee.salary)
    });

    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(selectedEmployee) {
    const approved = window.confirm(
      `Delete ${selectedEmployee.firstName} ${selectedEmployee.lastName}?`
    );

    if (!approved) {
      return;
    }

    try {
      await deleteEmployee(selectedEmployee.id);

      setFeedback({
        type: "success",
        message: "Employee deleted successfully."
      });

      await loadEmployees();
    } catch (error) {
      setFeedback({
        type: "error",
        message: getApiErrorMessage(error)
      });
    }
  }

  function resetForm() {
    setEmployee(emptyEmployee);
    setEditingId(null);
    setErrors({});
  }

  const reportUrl =
    import.meta.env.VITE_REPORT_URL ??
    "http://localhost:5000/reports/employees";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-300">
              Human Resources
            </p>

            <h1 className="mt-1 text-3xl font-bold">
              Employee Management System
            </h1>

            <p className="mt-2 text-sm text-slate-300">
              Manage employee information through a reliable
              Express API.
            </p>
          </div>

          <a
            href={reportUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-white px-4 py-2 text-center font-medium text-slate-900 hover:bg-slate-100"
            data-cy="ejs-report-link"
          >
            Open EJS report
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[380px_1fr]">
        <section>
          <EmployeeForm
            employee={employee}
            setEmployee={setEmployee}
            errors={errors}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            isEditing={Boolean(editingId)}
            isSaving={isSaving}
          />
        </section>

        <section>
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Employee directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {employees.length} employee record
                {employees.length === 1 ? "" : "s"}
              </p>
            </div>

            <label>
              <span className="mb-1 block text-sm font-medium text-slate-700">
                Search
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name, email, title..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 sm:w-64"
                data-cy="employee-search"
              />
            </label>
          </div>

          {feedback && (
            <div
              className={`mb-5 rounded-lg border px-4 py-3 ${
                feedback.type === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
              role="alert"
              data-cy="feedback-message"
            >
              {feedback.message}
            </div>
          )}

          <EmployeeTable
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </section>
      </main>
    </div>
  );
}