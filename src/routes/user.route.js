import { Router } from "express";
import { userService } from "../service/user.service.js";
const userRoute = Router();

userRoute.get("/", async (req, res) => {
  const result = await userService.getAllUsers();
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

userRoute.get("/:id", async (req, res) => {
  const result = await userService.getUserById(req.params.id);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

userRoute.post("/", async (req, res) => {
  const result = await userService.createUser(req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

userRoute.put("/:id", async (req, res) => {
  const result = await userService.updateUser(req.params.id, req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

userRoute.delete("/:id", async (req, res) => {
  const result = await userService.deleteUser(req.params.id);
  return res.status(result.status).json({ message: result.message });
});

export default userRoute;
