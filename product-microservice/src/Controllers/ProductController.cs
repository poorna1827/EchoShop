using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using ProductMicroservice.Dto;
using ProductMicroservice.Models;
using ProductMicroservice.Services;

namespace ProductMicroservice.Controllers
{
    [Route("api/rest/v1/product")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly IMongoCollection<Product> _productsCollection;
        public readonly IApiService _api;

        public ProductController(IMongoClient mongoClient, IConfiguration configuration, IApiService api)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = "Products";
            var database = mongoClient.GetDatabase(databaseName);

            _productsCollection = database.GetCollection<Product>(collectionName);
            _api = api ?? throw new ArgumentNullException(nameof(api));
        }

        [HttpPost("register")]
        public async Task<IActionResult> RegisterProduct(ProductDto data)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authresponse = await _api.isAuthorized(token);

            if (!authresponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid AId_id = _api.getUserId(token);

            // Check for name conflict
            var hasConflictName = await _productsCollection
                .Find(x => x.Name == data.Name)
                .AnyAsync();

            if (hasConflictName)
            {
                return Conflict();
            }

            var newRecord = new Product
            {
                PId = Guid.NewGuid().ToString(),
                Name = data.Name,
                Brand = data.Brand,
                Category = data.Category,
                Price = data.Price,
                Description = data.Description,
                Image = data.Image,
                Stock = data.Stock,
                AId = AId_id.ToString()
            };

            await _productsCollection.InsertOneAsync(newRecord);

            return Ok();
        }

        [HttpPut("update/{id:guid}")]
        public async Task<IActionResult> UpdateProduct([FromRoute] Guid id, [FromBody] ProductDto data)
        {
            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authresponse = await _api.isAuthorized(token);

            if (!authresponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            // Find the record by id
            var record = await _productsCollection.Find(x => x.PId == id.ToString()).FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound();
            }

            // Check for name conflict excluding the current record
            var hasConflictName = await _productsCollection
                .Find(x => x.Name == data.Name && x.PId != id.ToString())
                .AnyAsync();

            if (hasConflictName)
            {
                return Conflict();
            }

            Guid AId_id = _api.getUserId(token);

            // Update the record
            var updatedProduct = Builders<Product>.Update
                .Set(x => x.Name, data.Name)
                .Set(x => x.Brand, data.Brand)
                .Set(x => x.Category, data.Category)
                .Set(x => x.Price, data.Price)
                .Set(x => x.Stock, data.Stock)
                .Set(x => x.Description, data.Description)
                .Set(x => x.Image, data.Image)
                .Set(x => x.AId, AId_id.ToString());

            await _productsCollection.UpdateOneAsync(
                x => x.PId == id.ToString(),
                updatedProduct
            );

            var new_record = await _productsCollection.Find(x => x.PId == id.ToString()).FirstOrDefaultAsync();

            return Ok(new_record);
        }

        [HttpDelete("delete/{id:guid}")]
        public async Task<IActionResult> DeleteProduct([FromRoute] Guid id)
        {
            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authresponse = await _api.isAuthorized(token);

            if (!authresponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            // Find and delete the record
            var result = await _productsCollection.DeleteOneAsync(x => x.PId == id.ToString());

            if (result.DeletedCount == 0)
            {
                return NotFound();
            }

            return Ok();
        }
    }
}
