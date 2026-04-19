import { Loan } from '../models/Loan.js';
import { Book } from '../models/Book.js';
import { People } from '../models/People.js';
import { sequelize } from "../database.js";

// Crear nuevo préstamo
export const createLoan = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { bookId, userId } = req.body;

    // 🔴 1. límite de préstamos activos por usuario
    const activeLoans = await Loan.count({
      where: {
        userId,
        returned: false,
      },
      transaction,
    });

    if (activeLoans >= 3) {
      await transaction.rollback();
      return res.status(400).send({
        message: "Este usuario ya tiene el máximo de préstamos activos (3)",
      });
    }

    // 🔴 2. verificar libro
    const book = await Book.findByPk(bookId, { transaction });

    if (!book) {
      await transaction.rollback();
      return res.status(404).send({ message: "Libro no encontrado" });
    }

    if (book.available <= 0) {
      await transaction.rollback();
      return res.status(400).send({ message: "Libro no disponible" });
    }

    // 🔴 3. calcular vencimiento (14 días)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // 🔴 4. crear préstamo
    const newLoan = await Loan.create(
      {
        bookId,
        userId,
        checkoutDate: new Date(),
        dueDate, // 👈 NUEVO
        returned: false,
      },
      { transaction }
    );

    // 🔴 5. actualizar stock
    await Book.decrement("available", {
      where: { id: bookId },
      transaction,
    });

    await transaction.commit();

    res.status(201).send({
      message: "Préstamo creado",
      loan: newLoan,
    });
  } catch (error) {
    await transaction.rollback();
    console.error(error);
    res.status(500).send({ message: "Error al crear préstamo" });
  }
};

// Devolver libro
export const returnLoan = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;

    const loan = await Loan.findByPk(id, { transaction });

    if (!loan) {
      await transaction.rollback();
      return res.status(404).send({ message: "Préstamo no encontrado" });
    }

    // evitar devolver 2 veces
    if (loan.returned) {
      await transaction.rollback();
      return res.status(400).send({ message: "Este libro ya fue devuelto" });
    }

    // actualizar préstamo
    await loan.update(
      {
        returned: true,
        returnDate: new Date(),
      },
      { transaction }
    );

    // devolver stock
    await Book.increment("available", {
      where: { id: loan.bookId },
      transaction,
    });

    await transaction.commit();

    res.status(200).send({
      message: "Libro devuelto correctamente",
      loan,
    });
  } catch (error) {
    await transaction.rollback();
    console.error(error);
    res.status(500).send({ message: "Error al devolver libro" });
  }
};
// Obtener préstamos del libro

export const getLoansByBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    const loans = await Loan.findAll({
      where: { bookId },
      include: [
        {
          model: People,
          attributes: ["id", "name", "document"],
        },
      ],
      order: [["checkoutDate", "DESC"]],
    });

    res.status(200).send({ loans });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error al obtener préstamos del libro" });
  }
};
// Obtener historial de préstamos
export const getLoanHistory = async (req, res) => {
  try {
    const loans = await Loan.findAll({
      include: [
        { model: Book, attributes: ['title', 'author'] },
        { model: People, attributes: ['name', 'document'] }
      ],
      order: [['checkoutDate', 'DESC']]
    });

    res.status(200).send({ loans });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error al obtener historial" });
  }
};

// Obtener préstamos activos
export const getActiveLoans = async (req, res) => {
  try {
    const activeLoans = await Loan.findAll({
      where: { returned: false },
      include: [
        { model: Book, attributes: ['title', 'reference'] },
        { model: People, attributes: ['name', 'document'] }
      ]
    });
    
    res.status(200).send({ activeLoans });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error al obtener préstamos activos" });
  }
};


export const getLoansByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const loans = await Loan.findAll({
      where: { userId },
      include: [
        {
          model: Book,
          attributes: ["title", "author"],
        },
      ],
      order: [["checkoutDate", "DESC"]],
    });

    res.status(200).send({ loans });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      message: "Error al obtener préstamos del usuario",
    });
  }
};

// Obtener libro por id

// export const getBookById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const book = await Book.findByPk(id, {
//       include: [
//         {
//           model: Loan,
//           include: [People],
//         },
//       ],
//     });

//     res.status(200).send({ book });
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ message: "Error al obtener libro" });
//   }
// };