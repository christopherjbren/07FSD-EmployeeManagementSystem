const departments = [
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
  "Operations",
  "Sales"
];

const statuses = ["Active", "Inactive", "On Leave"];

export const emptyEmployee = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
  jobTitle: "",
  employmentStatus: "Active",
  hireDate: "",
  salary: ""
};

function FormField({
  label,
  name,
  error,
  children
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>

      {children}

      {error && (
        <span
          className="mt-1 block text-sm text-red-600"
          data-cy={`${name}-error`}
        >
          {error}
        </span>
      )}
    </label>
  );
}

export default function EmployeeForm({
  employee,
  setEmployee,
  errors,
  onSubmit,
  onCancel,
  isEditing,
  isSaving
}) {
  function handleChange(event) {
    const { name, value } = event.target;

    setEmployee((currentEmployee) => ({
      ...currentEmployee,
      [name]: value
    }));
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      data-cy="employee-form"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">
          {isEditing ? "Update employee" : "Add employee"}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Enter the employee’s employment information.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField
          label="First name"
          name="firstName"
          error={errors.firstName}
        >
          <input
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            data-cy="first-name-input"
          />
        </FormField>

        <FormField
          label="Last name"
          name="lastName"
          error={errors.lastName}
        >
          <input
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            data-cy="last-name-input"
          />
        </FormField>

        <FormField
          label="Email"
          name="email"
          error={errors.email}
        >
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            data-cy="email-input"
          />
        </FormField>

        <FormField
          label="Department"
          name="department"
          error={errors.department}
        >
          <select
            name="department"
            value={employee.department}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            data-cy="department-select"
          >
            <option value="">Select department</option>

            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Job title"
          name="jobTitle"
          error={errors.jobTitle}
        >
          <input
            name="jobTitle"
            value={employee.jobTitle}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            data-cy="job-title-input"
          />
        </FormField>

        <FormField
          label="Employment status"
          name="employmentStatus"
          error={errors.employmentStatus}
        >
          <select
            name="employmentStatus"
            value={employee.employmentStatus}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            data-cy="status-select"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Hire date"
          name="hireDate"
          error={errors.hireDate}
        >
          <input
            type="date"
            name="hireDate"
            value={employee.hireDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            data-cy="hire-date-input"
          />
        </FormField>

        <FormField
          label="Annual salary"
          name="salary"
          error={errors.salary}
        >
          <input
            type="number"
            min="0"
            step="1"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
            data-cy="salary-input"
          />
        </FormField>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          data-cy="save-employee-button"
        >
          {isSaving
            ? "Saving..."
            : isEditing
              ? "Update employee"
              : "Add employee"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
            data-cy="cancel-edit-button"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}