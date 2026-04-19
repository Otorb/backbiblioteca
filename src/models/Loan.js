import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";


export const Loan = sequelize.define(
  "loan",
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4, // mejor que V1
    },
    bookId: {
      type: DataTypes.UUID,   // ✅ CAMBIO CLAVE
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,   // ⚠️ también debes cambiar esto
      allowNull: false,
    },
    checkoutDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    returnDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    returned: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    dueDate: {
  type: DataTypes.DATE,
  allowNull: true,
},
  },
  {
    timestamps: false,
  },
);