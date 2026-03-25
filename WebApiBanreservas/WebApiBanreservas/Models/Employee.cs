using System;
using System.Collections.Generic;

namespace WebApiBanreservas.Models;

/// <summary>
/// Tabla que almacena empleados.
/// </summary>
public partial class Employee
{
    /// <summary>
    /// Identificador único de empleado.
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// Nombre del empleado.
    /// </summary>
    public string FirstName { get; set; } = null!;

    /// <summary>
    /// Apellido del empleado.
    /// </summary>
    public string LastName { get; set; } = null!;

    /// <summary>
    /// Fecha de nacimiento del empleado.
    /// </summary>
    public DateOnly Birthdate { get; set; }

    /// <summary>
    /// Puesto del empleado.
    /// </summary>
    public string Position { get; set; } = null!;

    /// <summary>
    /// Salario del empleado.
    /// </summary>
    public decimal Salary { get; set; }

    /// <summary>
    /// Sexo del empleado.
    /// </summary>
    public string Gender { get; set; } = null!;

    /// <summary>
    /// Fecha de registro.
    /// </summary>
    public DateTime RegistrationDate { get; set; }

    /// <summary>
    /// Estado de borrado.
    /// </summary>
    public bool Deleted { get; set; }
}
