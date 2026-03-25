using Microsoft.EntityFrameworkCore;
using WebApiBanreservas.Models;

namespace WebApiBanreservas.Contexts;

public partial class TechnicalTestDbContext : DbContext
{
    public TechnicalTestDbContext()
    {
    }

    public TechnicalTestDbContext(DbContextOptions<TechnicalTestDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Employee> Employees { get; set; }

//    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
//#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
//        => optionsBuilder.UseSqlServer("Server=LENOVO-IDEAPAD;Database=TechnicalTestDB;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Employee>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Employee__3214EC07E7A0F3E4");

            entity.ToTable(tb => tb.HasComment("Tabla que almacena empleados."));

            entity.Property(e => e.Id).HasComment("Identificador único de empleado.");
            entity.Property(e => e.Birthdate).HasComment("Fecha de nacimiento del empleado.");
            entity.Property(e => e.Deleted).HasComment("Estado de borrado.");
            entity.Property(e => e.FirstName)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasComment("Nombre del empleado.");
            entity.Property(e => e.Gender)
                .HasMaxLength(1)
                .IsUnicode(false)
                .IsFixedLength()
                .HasComment("Sexo del empleado.");
            entity.Property(e => e.LastName)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasComment("Apellido del empleado.");
            entity.Property(e => e.Position)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasComment("Puesto del empleado.");
            entity.Property(e => e.RegistrationDate)
                .HasComment("Fecha de registro.")
                .HasColumnType("datetime");
            entity.Property(e => e.Salary)
                .HasComment("Salario del empleado.")
                .HasColumnType("decimal(10, 2)");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
