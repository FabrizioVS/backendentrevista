import prisma from "../database.js";

export class RoleService {
  constructor() {
    this.model = prisma.role;
  }

  getAllRoles = async () => {
    try {
      const roles = await this.model.findMany();
      if (roles.length === 0) return { status: 404, message: "No hay roles" };
      return { status: 200, data: roles };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };

  createRole = async (roleData) => {
    try {
      const { name } = roleData;
      if (!name) return { status: 400, message: "El nombre es obligatorio" };

      const newRole = await this.model.create({ data: { name } });
      return { status: 201, data: newRole };
    } catch (error) {
      return { status: 500, message: error.message };
    }
  };
}
export const roleService = new RoleService();
