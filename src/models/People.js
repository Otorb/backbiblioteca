import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";

export const People = sequelize.define(
  "people",
  {
    id: {
  type: DataTypes.UUID,
  defaultValue: DataTypes.UUIDV4,
  primaryKey: true,
},
      name: {
      type: DataTypes.STRING,
        allowNull: false,
    },
    document: {
      type: DataTypes.STRING,
      unique: true,  // Evita duplicados
      allowNull: false,
    },
    grade: {
      type: DataTypes.ENUM(
    'infantil', 'primaria', 'secundaria', 
    'bachiller', 'teologia', 'musica', 
    'deporte', 'voluntario', "docente"
  )
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  
  },
  {
    timestamps: false,
  }
);
