import { Router } from "express";
import { productService } from "../service/product.service.js";
const productRoute = Router();
productRoute.get("/", async (req, res) => {
  const result = await productService.getAllProducts();
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

productRoute.get("/:id", async (req, res) => {
  const result = await productService.getProductById(req.params.id);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

productRoute.post("/", async (req, res) => {
  const result = await productService.createProduct(req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

productRoute.put("/:id", async (req, res) => {
  const result = await productService.updateProduct(req.params.id, req.body);
  return res
    .status(result.status)
    .json(result.data ? result.data : { message: result.message });
});

productRoute.delete("/:id", async (req, res) => {
  const result = await productService.deleteProduct(req.params.id);
  return res.status(result.status).json({ message: result.message });
});

export default productRoute;
