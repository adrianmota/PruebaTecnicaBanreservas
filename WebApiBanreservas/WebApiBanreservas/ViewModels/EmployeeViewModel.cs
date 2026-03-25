namespace WebApiBanreservas.ViewModels
{
    public class EmployeeViewModel
    {
        public int Id { get; set; }

        public string FirstName { get; set; } = null!;

        public string LastName { get; set; } = null!;

        public DateOnly Birthdate { get; set; }

        public string Position { get; set; } = null!;

        public decimal Salary { get; set; }

        public string Gender { get; set; } = null!;
    }
}
