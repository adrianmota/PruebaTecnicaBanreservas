using Microsoft.AspNetCore.Mvc;
using WebApiBanreservas.Interfaces.Services;
using WebApiBanreservas.ViewModels;

namespace WebApiBanreservas.Controllers
{
    [ApiController]
    [Route("api/employee")]
    public class EmployeeController : Controller
    {
        private readonly IEmployeeService _employeeService;

        public EmployeeController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        [HttpGet("get")]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _employeeService.GetAll());
        }

        [HttpGet("get-by-id")]
        public async Task<IActionResult> GetById(int id)
        {
            return Ok(await _employeeService.GetById(id));
        }

        [HttpPost("create")]
        public async Task<IActionResult> Create(EmployeeViewModel viewModel)
        {
            await _employeeService.Create(viewModel);
            return Created();
        }

        [HttpPut("update")]
        public async Task<IActionResult> Update(EmployeeViewModel viewModel)
        {
            await _employeeService.Update(viewModel);
            return Ok();
        }

        [HttpDelete("delete")]
        public async Task<IActionResult> Delete(int id)
        {
            await _employeeService.Delete(id);
            return Ok();
        }
    }
}
