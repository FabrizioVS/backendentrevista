import cors from "cors";
import express, { Router } from "express";
import morgan from "morgan";
import userRoute from "../src/routes/user.route.js";
import orderRoute from "./routes/order.route.js";
import productRoute from "./routes/product.route.js";
import roleRoute from "./routes/role.route.js";
const app = express();
const apiRouter = Router();
app.set("PORT", 3000);

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(morgan("dev"));
app.use(express.json());
apiRouter.use("/users", userRoute);
apiRouter.use("/products", productRoute);
apiRouter.use("/orders", orderRoute);
apiRouter.use("/roles", roleRoute);

app.use("/api", apiRouter);

app.listen(app.get("PORT"), () => {
  console.log(`Server on port ${app.get("PORT")}`);
});
