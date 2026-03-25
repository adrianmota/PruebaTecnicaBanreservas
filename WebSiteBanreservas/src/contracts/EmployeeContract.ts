import { Employee } from "@shared/interfaces/Employee";

export interface EmployeeContract {
  getAll(): Promise<Employee[]>;
  getById(id: number): Promise<Employee>;
  create(employee: Employee): Promise<void>;
  update(employee: Employee): Promise<void>;
  delete(id: number): Promise<void>;
}
