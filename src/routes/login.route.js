import { Router } from "express";

import { userService } from "../service/user.service.js";
const loginRoute = Router();

loginRoute.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await userService.login(email, password);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});
export default loginRoute;
