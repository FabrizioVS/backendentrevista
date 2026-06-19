import { Router } from "express";
import { orderService } from "../service/order.service.js";
const orderRoute = Router();

orderRoute.get("/", async (req, res) => {
  const result = await orderService.getAllOrders();
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

orderRoute.post("/", async (req, res) => {
  const result = await orderService.createOrder(req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

orderRoute.patch("/:id/state", async (req, res) => {
  const result = await orderService.updateOrderState(
    req.params.id,
    req.body.state,
  );
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

export default orderRoute;
