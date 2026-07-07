using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ProductAPI.DTOs;
using ProductAPI.Models;
using ProductAPI.Repositories;

namespace ProductAPI.Services
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _repository;

        public ProductService(IProductRepository repository)
        {
            _repository = repository;
        }

        public async Task<(IEnumerable<ProductDTO> Items, int TotalCount)> GetAllAsync(string? search, int page, int pageSize)
        {
            var products = await _repository.GetAllAsync(search, page, pageSize);
            var totalCount = await _repository.GetTotalCountAsync(search);

            var dtos = products.Select(p => new ProductDTO
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                SKU = p.SKU
            });

            return (dtos, totalCount);
        }

        public async Task<ProductDTO?> GetByIdAsync(Guid id)
        {
            var product = await _repository.GetByIdAsync(id);
            if (product == null) return null;

            return new ProductDTO
            {
                Id = product.Id,
                Name = product.Name,
                Description = product.Description,
                Price = product.Price,
                SKU = product.SKU
            };
        }

        public async Task<ProductDTO> AddAsync(CreateProductDTO dto)
        {
            var product = new Product
            {
                Name = dto.Name,
                Description = dto.Description,
                Price = dto.Price,
                SKU = dto.SKU
            };

            var result = await _repository.AddAsync(product);

            return new ProductDTO
            {
                Id = result.Id,
                Name = result.Name,
                Description = result.Description,
                Price = result.Price,
                SKU = result.SKU
            };
        }

        public async Task<ProductDTO?> UpdateAsync(Guid id, UpdateProductDTO dto)
        {
            var product = await _repository.GetByIdAsync(id);
            if (product == null) return null;

            product.Name = dto.Name;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.SKU = dto.SKU;

            var result = await _repository.UpdateAsync(product);

            return new ProductDTO
            {
                Id = result.Id,
                Name = result.Name,
                Description = result.Description,
                Price = result.Price,
                SKU = result.SKU
            };
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            return await _repository.DeleteAsync(id);
        }
    }
}
