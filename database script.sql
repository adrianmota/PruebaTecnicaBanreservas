CREATE DATABASE TechnicalTestDB
GO
USE TechnicalTestDB
GO
CREATE TABLE [dbo].[Employees] (
	[Id] INT NOT NULL PRIMARY KEY IDENTITY(1, 1),
	[FirstName] VARCHAR(50) NOT NULL,
	[LastName] VARCHAR(50) NOT NULL,
	[Birthdate] DATE NOT NULL,
	[Position] VARCHAR(50) NOT NULL,
	[Salary] DECIMAL(10, 2) NOT NULL,
	[Gender] CHAR(1) NOT NULL CHECK([Gender] IN ('M', 'F')),
	[RegistrationDate] DATETIME NOT NULL,
	[Deleted] BIT NOT NULL
)
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Tabla que almacena empleados.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Identificador único de empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Id'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Nombre del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'FirstName'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Apellido del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'LastName'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Fecha de nacimiento del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Birthdate'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Puesto del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Position'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Salario del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Salary'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Sexo del empleado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Gender'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Fecha de registro.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'RegistrationDate'
GO
EXEC sp_addextendedproperty
@name = N'MS_Description',
@value = N'Estado de borrado.',
@level0type = N'SCHEMA', @level0name = 'dbo',
@level1type = N'TABLE', @level1name = 'Employees',
@level2type = N'COLUMN', @level2name = 'Deleted';