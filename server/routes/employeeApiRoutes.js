import { Router } from "express";
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee
} from "../controllers/employeeController.js";
import { validateEmployee } from "../middleware/validateEmployee.js";

const router = Router();

router
  .route("/")
  .get(getEmployees)
  .post(validateEmployee, createEmployee);

router
  .route("/:id")
  .get(getEmployeeById)
  .put(validateEmployee, updateEmployee)
  .delete(deleteEmployee);

export default router;