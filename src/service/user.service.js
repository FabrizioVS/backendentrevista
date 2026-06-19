import prisma from "../database.js";
import { encriptar } from "../utils/encrypter.js";

export class UserService {
  constructor() {
    this.model = prisma.user;
  }

  // 1. LEER TODOS LOS USUARIOS (Con sus roles incluidos)
  getAllUsers = async () => {
    try {
      const users = await this.model.findMany({
        include: { role: true }, // Trae la data del Rol asociado
      });
      if (users.length === 0)
        return { status: 404, message: "No hay usuarios" };
      return { status: 200, data: users };
    } catch (error) {
      return {
        status: 500,
        message: `Error al obtener usuarios: ${error.message}`,
      };
    }
  };

  // 2. LEER UN USUARIO POR ID (Con su Rol y Órdenes de inventario)
  getUserById = async (id) => {
    try {
      const user = await this.model.findUnique({
        where: { id: parseInt(id) },
        include: { role: true, orders: true },
      });

      if (!user) return { status: 404, message: "Usuario no encontrado" };
      return { status: 200, data: user };
    } catch (error) {
      return {
        status: 500,
        message: `Error al buscar el usuario: ${error.message}`,
      };
    }
  };

  // 3. CREAR UN USUARIO (Con contraseña encriptada y rol)
  createUser = async (userData) => {
    try {
      const { email, name, password, roleId } = userData;

      if (!email || !name || !password || !roleId) {
        return {
          status: 400,
          message: "El email, nombre, contraseña y rol son obligatorios",
        };
      }

      const newUser = await this.model.create({
        data: {
          email,
          name,
          password: encriptar(password), // <-- Encriptada al vuelo
          roleId: parseInt(roleId),
          state: true,
        },
      });
      return { status: 201, data: newUser };
    } catch (error) {
      return {
        status: 500,
        message: `Error al crear el usuario: ${error.message}`,
      };
    }
  };

  // 4. ACTUALIZAR UN USUARIO
  updateUser = async (id, userData) => {
    try {
      const userExist = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!userExist)
        return {
          status: 404,
          message: "Usuario no encontrado para actualizar",
        };

      const { email, name, password, roleId, state } = userData;

      const updatedUser = await this.model.update({
        where: { id: parseInt(id) },
        data: {
          email: email !== undefined ? email : userExist.email,
          name: name !== undefined ? name : userExist.name,
          roleId: roleId !== undefined ? parseInt(roleId) : userExist.roleId,
          state: state !== undefined ? state : userExist.state,
          password: password ? encriptar(password) : userExist.password,
        },
      });

      return { status: 200, data: updatedUser };
    } catch (error) {
      return {
        status: 500,
        message: `Error al actualizar el usuario: ${error.message}`,
      };
    }
  };

  // 5. ELIMINAR UN USUARIO
  deleteUser = async (id) => {
    try {
      const userExist = await this.model.findUnique({
        where: { id: parseInt(id) },
      });
      if (!userExist)
        return { status: 404, message: "Usuario no encontrado para eliminar" };

      await this.model.delete({
        where: { id: parseInt(id) },
      });

      return { status: 200, message: "Usuario eliminado exitosamente" };
    } catch (error) {
      return {
        status: 500,
        message: `Error al eliminar el usuario: ${error.message}`,
      };
    }
  };

  login = async (email, password) => {
    try {
      // 1. Buscamos al usuario por su email
      const user = await this.model.findUnique({
        where: { email },
      });

      // 2. Mensaje genérico para evitar enumeración de usuarios
      if (!user) {
        return { status: 401, message: "Correo o contraseña incorrectos" };
      }

      // 3. Verificación de la contraseña (Si usa bcrypt, use compare)
      // const esValida = await bcrypt.compare(password, user.password);
      const passwordEncriptada = encriptar(password);
      if (user.password !== passwordEncriptada) {
        return { status: 401, message: "Correo o contraseña incorrectos" };
      }

      // 4. Limpieza de datos sensibles antes de responder
      const { password: _, ...userSinPassword } = user;

      return {
        status: 200,
        data: userSinPassword,
      };
    } catch (error) {
      return {
        status: 500,
        message: `Error al iniciar sesión: ${error.message}`,
      };
    }
  };
}

//LOGIN

export const userService = new UserService();
