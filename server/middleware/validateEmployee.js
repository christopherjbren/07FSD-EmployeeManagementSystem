const allowedDepartments = [
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
  "Operations",
  "Sales"
];

const allowedStatuses = [
  "Active",
  "Inactive",
  "On Leave"
];

export function validateEmployee(req, res, next) {
  const {
    firstName,
    lastName,
    email,
    department,
    jobTitle,
    employmentStatus,
    hireDate,
    salary
  } = req.body;

  const errors = [];

  if (!firstName?.trim()) {
    errors.push("First name is required.");
  }

  if (!lastName?.trim()) {
    errors.push("Last name is required.");
  }

  if (!email?.trim()) {
    errors.push("Email is required.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Enter a valid email address.");
  }

  if (!allowedDepartments.includes(department)) {
    errors.push("Select a valid department.");
  }

  if (!jobTitle?.trim()) {
    errors.push("Job title is required.");
  }

  if (!allowedStatuses.includes(employmentStatus)) {
    errors.push("Select a valid employment status.");
  }

  if (!hireDate || Number.isNaN(Date.parse(hireDate))) {
    errors.push("Enter a valid hire date.");
  }

  const numericSalary = Number(salary);

  if (!Number.isFinite(numericSalary) || numericSalary < 0) {
    errors.push("Salary must be zero or greater.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Employee validation failed.",
      errors
    });
  }

  req.body = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim().toLowerCase(),
    department,
    jobTitle: jobTitle.trim(),
    employmentStatus,
    hireDate,
    salary: numericSalary
  };

  next();
}