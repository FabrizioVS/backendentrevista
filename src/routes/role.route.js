import { Router } from "express";
import { roleService } from "../service/role.service.js";
const roleRoute = Router();

roleRoute.get("/", async (req, res) => {
  const result = await roleService.getAllRoles();
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

roleRoute.post("/", async (req, res) => {
  const result = await roleService.createRole(req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

export default roleRoute;
