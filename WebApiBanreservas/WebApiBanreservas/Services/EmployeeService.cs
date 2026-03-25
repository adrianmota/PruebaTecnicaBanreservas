using AutoMapper;
using WebApiBanreservas.Interfaces.Repositories;
using WebApiBanreservas.Interfaces.Services;
using WebApiBanreservas.Models;
using WebApiBanreservas.ViewModels;

namespace WebApiBanreservas.Services
{
    public class EmployeeService(IMapper mapper, IEmployeeRepository employeeRepository) : IEmployeeService
    {
        private readonly IMapper _mapper = mapper;
        private readonly IEmployeeRepository _employeeRepository = employeeRepository;

        public async Task Create(EmployeeViewModel viewModel)
        {
            var employee = _mapper.Map<Employee>(viewModel);
            employee.RegistrationDate = DateTime.Now;
            employee.Deleted = false;
            await _employeeRepository.CreateAsync(employee);
        }

        public async Task Delete(int id)
        {
            var employee = await _employeeRepository.GetByIdAsync(id).ConfigureAwait(false);
            if (employee == null) throw new Exception("No existe empleado a borrar.");
            employee.Deleted = true;
            await _employeeRepository.UpdateAsync(employee);
        }

        public async Task<List<EmployeeViewModel>> GetAll()
        {
            var employees = await _employeeRepository.GetAllAsync().ConfigureAwait(false);
            return _mapper.Map<List<EmployeeViewModel>>(employees);
        }

        public async Task<EmployeeViewModel> GetById(int id)
        {
            var employee = await _employeeRepository.GetByIdAsync(id).ConfigureAwait(false);
            return _mapper.Map<EmployeeViewModel>(employee);
        }

        public async Task Update(EmployeeViewModel viewModel)
        {
            var employeeFromDb = await _employeeRepository.GetByIdAsync(viewModel.Id).ConfigureAwait(false);
            var employee = _mapper.Map<Employee>(viewModel);
            employee.RegistrationDate = employeeFromDb!.RegistrationDate;
            employee.Deleted = employeeFromDb!.Deleted;
            await _employeeRepository.UpdateAsync(employee);
        }
    }
}
