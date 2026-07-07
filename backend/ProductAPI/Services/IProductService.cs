using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ProductAPI.DTOs;

namespace ProductAPI.Services
{
    public interface IProductService
    {
        Task<(IEnumerable<ProductDTO> Items, int TotalCount)> GetAllAsync(string? search, int page, int pageSize);
        Task<ProductDTO?> GetByIdAsync(Guid id);
        Task<ProductDTO> AddAsync(CreateProductDTO dto);
        Task<ProductDTO?> UpdateAsync(Guid id, UpdateProductDTO dto);
        Task<bool> DeleteAsync(Guid id);
    }
}
