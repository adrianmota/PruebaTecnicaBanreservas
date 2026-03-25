using Microsoft.EntityFrameworkCore;
using WebApiBanreservas.Contexts;
using WebApiBanreservas.Interfaces.Repositories;
using WebApiBanreservas.Models;

namespace WebApiBanreservas.Repositories
{
    public class EmployeeRepository(TechnicalTestDbContext dbContext) : IEmployeeRepository
    {
        private readonly TechnicalTestDbContext _dbContext = dbContext;

        public async Task CreateAsync(Employee employee)
        {
            _dbContext.Employees.Add(employee);
            await _dbContext.SaveChangesAsync();
        }

        public async Task DeleteAsync(Employee employee)
        {
            _dbContext.Employees.Update(employee);
            await _dbContext.SaveChangesAsync();
        }

        public async Task<List<Employee>> GetAllAsync()
        {
            return await _dbContext.Employees.Where(employee => !employee.Deleted).ToListAsync();
        }

        public async Task<Employee?> GetByIdAsync(int id)
        {
            return await _dbContext.Employees
                .AsNoTracking()
                .Where(employee => employee.Id == id)
                .FirstOrDefaultAsync();
        }

        public async Task UpdateAsync(Employee employee)
        {
            _dbContext.Employees.Update(employee);
            await _dbContext.SaveChangesAsync();
        }
    }
}
