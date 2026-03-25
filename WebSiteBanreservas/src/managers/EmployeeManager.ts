import { Employee } from '@shared/interfaces/Employee.ts';
import { EmployeeContract } from '../contracts/EmployeeContract.ts';

export class EmployeeManager {
  private static instance: EmployeeManager;

  private constructor(private employeeRepository: EmployeeContract) {
    this.employeeRepository = employeeRepository;
  }

  static getInstance(): EmployeeManager {
    return EmployeeManager.instance;
  }

  static build(employeeRepository: EmployeeContract): EmployeeManager {
    EmployeeManager.instance = new EmployeeManager(employeeRepository);
    return this.getInstance();
  }

  async getAll(): Promise<Employee[]> {
    return this.employeeRepository.getAll();
  }

  async getById(id: number): Promise<Employee> {
    return this.employeeRepository.getById(id);
  }

  async create(employee: Employee): Promise<void> {
    return this.employeeRepository.create(employee);
  }

  async update(employee: Employee): Promise<void> {
    return this.employeeRepository.update(employee);
  }

  async delete(id: number): Promise<void> {
    return this.employeeRepository.delete(id);
  }
}
