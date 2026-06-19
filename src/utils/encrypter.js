import crypto from "crypto";

// Su función encriptadora simple
export const encriptar = (contrasena) => {
  return crypto.createHash("sha256").update(contrasena).digest("hex");
};
