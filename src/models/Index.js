import { sequelize } from "../database.js";
import { Book } from "./Book.js";
import { Loan } from "./Loan.js";
import { People } from "./People.js";


// Relaciones

People.hasMany(Loan, { foreignKey: 'userId' })
Loan.belongsTo(People, { foreignKey: 'userId' })

Book.hasMany(Loan, { foreignKey: 'bookId' })
Loan.belongsTo(Book, { foreignKey: 'bookId' })




export {
  sequelize,
  Book,
  Loan,
  People,
  
};