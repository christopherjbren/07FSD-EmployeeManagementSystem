const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export default function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  isLoading
}) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        Loading employee records...
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div
        className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"
        data-cy="empty-state"
      >
        <h2 className="font-semibold text-slate-900">
          No employees found
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Add an employee or change the current search.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table
        className="min-w-full divide-y divide-slate-200"
        data-cy="employee-table"
      >
        <thead className="bg-slate-900 text-left text-sm text-white">
          <tr>
            <th className="px-4 py-3">Employee</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Job title</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Salary</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {employees.map((employee) => (
            <tr
              key={employee.id}
              data-cy="employee-row"
              data-employee-id={employee.id}
              className="hover:bg-slate-50"
            >
              <td className="px-4 py-4">
                <p className="font-medium text-slate-900">
                  {employee.firstName} {employee.lastName}
                </p>
                <p className="text-sm text-slate-500">
                  {employee.email}
                </p>
              </td>

              <td className="px-4 py-4 text-sm">
                {employee.department}
              </td>

              <td className="px-4 py-4 text-sm">
                {employee.jobTitle}
              </td>

              <td className="px-4 py-4 text-sm">
                {employee.employmentStatus}
              </td>

              <td className="px-4 py-4 text-sm">
                {currencyFormatter.format(employee.salary)}
              </td>

              <td className="px-4 py-4">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(employee)}
                    className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100"
                    data-cy="edit-employee-button"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(employee)}
                    className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                    data-cy="delete-employee-button"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}