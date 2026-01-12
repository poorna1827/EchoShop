using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using MongoDB.Driver.Linq;
using ProductMicroservice.Dto;
using ProductMicroservice.Extensions;
using ProductMicroservice.Models;
using ProductMicroservice.Pagination;
using System.Collections;

namespace ProductMicroservice.Controllers
{
    [Route("api/rest/v1/")]
    [ApiController]
    public class ProductDetailsController : ControllerBase
    {
        private readonly IMongoCollection<Product> _productsCollection;

        public ProductDetailsController(IMongoClient mongoClient, IConfiguration configuration)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = "Products";
            var database = mongoClient.GetDatabase(databaseName);

            _productsCollection = database.GetCollection<Product>(collectionName);
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAllItems()
        {
            var records = await _productsCollection.Find(_ => true).ToListAsync();
            return Ok(records);
        }

        [HttpGet("products")]
        public async Task<IActionResult> GetItems([FromQuery] ProductParamsDto productParams)
        {
            var query = _productsCollection.AsQueryable();

            // Apply search
            if (!string.IsNullOrEmpty(productParams.SearchTerm))
            {
                query = query.Search(productParams.SearchTerm);
            }

            // Apply filter
            if (productParams.Brands?.Any() == true || productParams.Types?.Any() == true)
            {
                query = query.Filter(productParams.Brands!, productParams.Types!);
            }

            // Apply sort
            if (!string.IsNullOrEmpty(productParams.OrderBy))
            {
                query = query.Sort(productParams.OrderBy);
            }

            // Pagination
            var pagedProducts = await PagedList<Product>.ToPagedList(query,
                                                                     productParams.PageNumber,
                                                                     productParams.PageSize);

            Response.AddPaginationHeader(pagedProducts.MetaData);

            return Ok(pagedProducts);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetItem([FromRoute] Guid id)
        {
            var record = await _productsCollection.Find(x => x.PId == id.ToString()).FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound();
            }

            return Ok(record);
        }

        [HttpGet("filters")]
        public async Task<IActionResult> GetFilters()
        {
            var brands = await _productsCollection.Distinct<string>("Brand", Builders<Product>.Filter.Empty).ToListAsync();
            var types = await _productsCollection.Distinct<string>("Category", Builders<Product>.Filter.Empty).ToListAsync();

            return Ok(new { brands, types });
        }

        [HttpPost("cartitems")]
        public async Task<IActionResult> GetItemsForCart([FromBody] ProductIdList obj)
        {
            ArrayList list = new ArrayList();

            foreach (var id in obj.array!)
            {
                var record = await _productsCollection.Find(x => x.PId == id.ToString()).FirstOrDefaultAsync();
                if (record == null)
                {
                    return NotFound();
                }

                list.Add(new { PId = id, Name = record.Name, Price = record.Price, Image = record.Image });
            }

            return Ok(list);
        }
    }
}
