import prisma from "../database.js";
export class ProductService {
  constructor() {
    this.model = prisma.product;
  }

  getAllProducts = async () => {
    try {
      const products = await this.model.findMany();
      if (products.length === 0)
        return { status: 404, message: "No hay productos" };
      return { status: 200, data: products };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  getProductById = async (id) => {
    try {
      const product = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!product) return { status: 404, message: "Producto no encontrado" };
      return { status: 200, data: product };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  createProduct = async (productData) => {
    try {
      const { name, description, price } = productData;
      if (!name || !description || price === undefined) {
        return { status: 400, message: "Todos los campos son obligatorios" };
      }

      const newProduct = await this.model.create({
        data: { name, description, price: parseFloat(price), state: true },
      });
      return { status: 201, data: newProduct };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  updateProduct = async (id, productData) => {
    try {
      const exist = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!exist) return { status: 404, message: "Producto no encontrado" };

      const { name, description, price, state } = productData;
      const updated = await this.model.update({
        where: { id: parseInt(id) },
        data: {
          name: name ?? exist.name,
          description: description ?? exist.description,
          price: price !== undefined ? parseFloat(price) : exist.price,
          state: state ?? exist.state,
        },
      });
      return { status: 200, data: updated };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  deleteProduct = async (id) => {
    try {
      const exist = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!exist) return { status: 404, message: "Producto no encontrado" };

      await this.model.delete({ where: { id: parseInt(id) } });
      return { status: 200, message: "Producto eliminado" };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };
}
export const productService = new ProductService();
