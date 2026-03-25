using WebApiBanreservas.ViewModels;

namespace WebApiBanreservas.Interfaces.Services
{
    public interface IEmployeeService
    {
        Task<List<EmployeeViewModel>> GetAll();
        Task<EmployeeViewModel> GetById(int id);
        Task Create(EmployeeViewModel viewModel);
        Task Update(EmployeeViewModel viewModel);
        Task Delete(int id);
    }
}
