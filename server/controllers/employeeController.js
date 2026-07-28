import crypto from "node:crypto";
import * as employeeRepository from "../repositories/employeeRepository.js";
import AppError from "../utils/AppError.js";

export async function getEmployees(req, res, next) {
  try {
    let employees = await employeeRepository.findAll();

    const search = req.query.search?.trim().toLowerCase();
    const department = req.query.department?.trim();

    if (search) {
      employees = employees.filter((employee) => {
        const searchableText = [
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.jobTitle,
          employee.department
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    if (department) {
      employees = employees.filter(
        (employee) => employee.department === department
      );
    }

    res.json({
      success: true,
      count: employees.length,
      data: employees
    });
  } catch (error) {
    next(error);
  }
}

export async function getEmployeeById(req, res, next) {
  try {
    const employee = await employeeRepository.findById(req.params.id);

    if (!employee) {
      throw new AppError("Employee not found.", 404);
    }

    res.json({
      success: true,
      data: employee
    });
  } catch (error) {
    next(error);
  }
}

export async function createEmployee(req, res, next) {
  try {
    const existingEmployee = await employeeRepository.findByEmail(
      req.body.email
    );

    if (existingEmployee) {
      throw new AppError(
        "An employee with this email already exists.",
        409
      );
    }

    const employee = {
      id: `emp-${crypto.randomUUID()}`,
      ...req.body
    };

    await employeeRepository.create(employee);

    res.status(201).json({
      success: true,
      message: "Employee created successfully.",
      data: employee
    });
  } catch (error) {
    next(error);
  }
}

export async function updateEmployee(req, res, next) {
  try {
    const currentEmployee = await employeeRepository.findById(
      req.params.id
    );

    if (!currentEmployee) {
      throw new AppError("Employee not found.", 404);
    }

    const emailOwner = await employeeRepository.findByEmail(
      req.body.email
    );

    if (emailOwner && emailOwner.id !== req.params.id) {
      throw new AppError(
        "Another employee already uses this email.",
        409
      );
    }

    const updatedEmployee = await employeeRepository.update(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Employee updated successfully.",
      data: updatedEmployee
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteEmployee(req, res, next) {
  try {
    const deletedEmployee = await employeeRepository.remove(
      req.params.id
    );

    if (!deletedEmployee) {
      throw new AppError("Employee not found.", 404);
    }

    res.json({
      success: true,
      message: "Employee deleted successfully.",
      data: deletedEmployee
    });
  } catch (error) {
    next(error);
  }
}