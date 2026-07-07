using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EmployeeAPI.DTOs;
using EmployeeAPI.Models;
using EmployeeAPI.Repositories;

namespace EmployeeAPI.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _repository;

        public EmployeeService(IEmployeeRepository repository)
        {
            _repository = repository;
        }

        public async Task<(IEnumerable<EmployeeDTO> Items, int TotalCount)> GetAllAsync(string? search, int page, int pageSize)
        {
            var employees = await _repository.GetAllAsync(search, page, pageSize);
            var totalCount = await _repository.GetTotalCountAsync(search);

            var dtos = employees.Select(e => new EmployeeDTO
            {
                Id = e.Id,
                Name = e.Name,
                Email = e.Email,
                Phone = e.Phone,
                Department = e.Department,
                Role = e.Role
            });

            return (dtos, totalCount);
        }

        public async Task<EmployeeDTO?> GetByIdAsync(Guid id)
        {
            var employee = await _repository.GetByIdAsync(id);
            if (employee == null) return null;

            return new EmployeeDTO
            {
                Id = employee.Id,
                Name = employee.Name,
                Email = employee.Email,
                Phone = employee.Phone,
                Department = employee.Department,
                Role = employee.Role
            };
        }

        public async Task<EmployeeDTO> AddAsync(CreateEmployeeDTO dto)
        {
            var employee = new Employee
            {
                Name = dto.Name,
                Email = dto.Email,
                Phone = dto.Phone,
                Department = dto.Department,
                Role = dto.Role
            };

            var result = await _repository.AddAsync(employee);

            return new EmployeeDTO
            {
                Id = result.Id,
                Name = result.Name,
                Email = result.Email,
                Phone = result.Phone,
                Department = result.Department,
                Role = result.Role
            };
        }

        public async Task<EmployeeDTO?> UpdateAsync(Guid id, UpdateEmployeeDTO dto)
        {
            var employee = await _repository.GetByIdAsync(id);
            if (employee == null) return null;

            employee.Name = dto.Name;
            employee.Email = dto.Email;
            employee.Phone = dto.Phone;
            employee.Department = dto.Department;
            employee.Role = dto.Role;

            var result = await _repository.UpdateAsync(employee);

            return new EmployeeDTO
            {
                Id = result.Id,
                Name = result.Name,
                Email = result.Email,
                Phone = result.Phone,
                Department = result.Department,
                Role = result.Role
            };
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            return await _repository.DeleteAsync(id);
        }
    }
}
