import { User } from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


console.log(await bcrypt.hash("123456", 10));
export const createPassword = async (req, res) => {
  try {
    const { password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const userCreated = await User.create({
      password: hashedPassword,
    });

    res.status(200).send({
      message: "Usuario creado",
      userCreated,
    });
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
}

export const updatePassword = async (req, res) => {
  const { id } = req.params;
  try {
    const userUpdated = await User.update(req.body, {
      where: {
        id,
      },
    });
    if (!userUpdated)
      return res.status(404).send({ message: "User not found." });
    res.status(200).send({
      message: "User updated successfully.",
      userUpdated,
    });
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
}




export const login = async (req, res) => {
  try {
    const { id, password } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
      { id: user.id },
      "secret_key", // ⚠️ usa .env en producción
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login correcto",
      token,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};