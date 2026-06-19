import prisma from "../database.js";
export class OrderService {
  constructor() {
    this.model = prisma.order;
  }

  getAllOrders = async () => {
    try {
      const orders = await this.model.findMany({
        include: { user: true, product: true },
      });
      if (orders.length === 0)
        return { status: 404, message: "No hay ordenes" };
      return { status: 200, data: orders };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  createOrder = async (orderData) => {
    try {
      // AJUSTE: Cambiado 'productId' por 'idProduct' para coincidir con el front y el modelo
      const { userId, idProduct, total } = orderData;

      const producto = await prisma.product.findUnique({
        where: { id: parseInt(idProduct) }, // AJUSTE: también aquí
      });

      if (!producto) return { status: 404, message: "Producto no encontrado" };

      if (parseFloat(total) !== producto.price) {
        return {
          status: 400,
          message:
            "El total enviado no coincide con el precio real del producto",
        };
      }

      const newOrder = await this.model.create({
        data: {
          total: parseFloat(total),
          state: true,
          user: { connect: { id: parseInt(userId) } },
          product: { connect: { id: parseInt(idProduct) } }, // AJUSTE: también aquí
        },
      });

      return { status: 201, data: newOrder };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  updateOrderState = async (id, state) => {
    try {
      const exist = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!exist) return { status: 404, message: "Orden no encontrada" };

      const updated = await this.model.update({
        where: { id: parseInt(id) },
        data: { state: state },
      });
      return { status: 200, data: updated };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };
}
export const orderService = new OrderService();
