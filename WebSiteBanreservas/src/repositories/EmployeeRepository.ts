import httpClient from '@shared/utils/httpClient';
import { Employee } from '@shared/interfaces/Employee';
import { EmployeeContract } from 'contracts/EmployeeContract';

const route = '/api/employee';

export class EmployeeRepository implements EmployeeContract {
  async getAll(): Promise<Employee[]> {
    const { data } = await httpClient.get(`${route}/get`);
    return data;
  }

  async getById(id: number): Promise<Employee> {
    const { data } = await httpClient.get(`${route}/get-by-id`, {
      params: { id },
    });
    return data;
  }

  async create(employee: Employee): Promise<void> {
    await httpClient.post(`${route}/create`, employee);
  }

  async update(employee: Employee): Promise<void> {
    await httpClient.put(`${route}/update`, employee);
  }

  async delete(id: number): Promise<void> {
    await httpClient.delete(`${route}/delete`, {
      params: { id },
    });
  }
}
