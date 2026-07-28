import { Router } from "express";
import * as employeeRepository from "../repositories/employeeRepository.js";

const router = Router();

router.get("/employees", async (req, res, next) => {
  try {
    const employees = await employeeRepository.findAll();

    res.cookie("lastReportVisit", new Date().toISOString(), {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    });

    res.render("employees", {
      title: "Employee Directory Report",
      employees,
      lastVisit: req.cookies.lastReportVisit ?? null
    });
  } catch (error) {
    next(error);
  }
});

export default router;