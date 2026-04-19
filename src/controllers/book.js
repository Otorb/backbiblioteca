import { Book, Loan  } from '../models/Index.js'
// import { Loan} from '../models/Loan.js'



export const  createBook = async (req, res) => {
  try {
    const bookCreated = await Book.create({ ...req.body });
    if (!bookCreated)
      return res.status(401).send({ message: "No podemos crear el Libro." });
    console.log(bookCreated);
    res.status(200).send({
      message: "Libro creado exitosamente.",
      bookCreated,
    });
  } catch (error) {
    console.log(error, "error creando Libro");
  }
};

export const  getBook = async (req, res) => {
  try {
    const book = await Book.findAll({ include: { model: Loan } });
    if (!book)
      return res
        .status(404)
        .send({ message: "No hay libros en la base de datos." });
    res.status(200).send({ message: "Listado de libros.", book });
  } catch (error) {
    console.log(error, "error obteniendo libros");
  }
};

export const getBookId = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: { model: Loan },
    });

    if (!book) {
      return res
        .status(404)
        .send({ message: "No hay libro con ese id en la base de datos." });
    }

    res.status(200).send({
      message: "Libro encontrado.",
      book,
    });
  } catch (error) {
    console.error(error, "error obteniendo este libro");
    res.status(500).send({
      message: "Error al obtener el libro",
    });
  }
};

export const updateBook = async (req, res) => {
  const { id } = req.params;
  try {
    const bookUpdated = await Book.update(req.body, {
      where: {
        id,
      },
    });
    if (!bookUpdated)
      return res.status(404).send({ message: "No hay libros con ese id." });
    res.status(200).send({
      message: "Libro actualizado exitosamente.",
      bookUpdated,
    });
  } catch (error) {
    console.log(error, "error actualizando libro");
  }
};

export const deleteBook = async (req, res) => {
  const { id } = req.params;
  try {
    const bookDeleted = await Book.destroy({
      where: {
        id,
      },
    });
    if (!bookDeleted)
      return res.status(404).send({ message: "No hay libros con ese id." });
    res.status(200).send({
      message: "Libro eliminado exitosamente.",
      bookDeleted,
    });
  } catch (error) {
    console.log(error, "error eliminando libro");
  }
};

