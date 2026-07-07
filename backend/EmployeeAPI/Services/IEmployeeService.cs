using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using EmployeeAPI.DTOs;

namespace EmployeeAPI.Services
{
    public interface IEmployeeService
    {
        Task<(IEnumerable<EmployeeDTO> Items, int TotalCount)> GetAllAsync(string? search, int page, int pageSize);
        Task<EmployeeDTO?> GetByIdAsync(Guid id);
        Task<EmployeeDTO> AddAsync(CreateEmployeeDTO dto);
        Task<EmployeeDTO?> UpdateAsync(Guid id, UpdateEmployeeDTO dto);
        Task<bool> DeleteAsync(Guid id);
    }
}
