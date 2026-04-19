import { People } from "../models/People.js";
import { Loan } from "../models/Loan.js";

export const createPeople = async (req, res) => {
  try {
    const createPeople = await People.create({ ...req.body });
    if (!createPeople)
      return res.status(401).send({ message: "No podemos crear el Usuario." });
    console.log(createPeople);
    res.status(200).send({
      message: "Usuario creado exitosamente.",
      createPeople,
    });
  } catch (error) {
    console.log(error, "error creando Usuario");
  }
};

export const getPeople = async (req, res) => {
  try {
    const people = await People.findAll({ include: { model: Loan } });
    if (people.length === 0)
      return res
        .status(404)
        .send({ message: "No hay usuarios en la base de datos." });
    res.status(200).send({ message: "Listado de usuarios.", people });
  } catch (error) {
    console.log(error, "error obteniendo usuarios");
  }
};

export const getPeopleId = async (req, res) => {
  try {
    const peopleId = await People.findByPk(req.params.id, {
      include: { model: Loan },
    });
    if (!peopleId)
      return res
        .status(404)
        .send({ message: "No hay usuarios con ese id en la base de datos." });
    res.status(200).send({ message: "Listado de usuarios.", peopleId });
  } catch (error) {
    console.log(error, "error obteniendo este usuario");
  }
};

export const updatePeople = async (req, res) => {
  const { id } = req.params;
  try {
    const peopleUpdated = await People.update(req.body, {
      where: {
        id,
      },
    });
    if (!peopleUpdated)
      return res.status(404).send({ message: "No hay usuarios con ese id." });
    res.status(200).send({
      message: "Usuario actualizado exitosamente.",
      peopleUpdated,
    });
  } catch (error) {
    console.log(error, "error actualizando usuario");
  }
};
