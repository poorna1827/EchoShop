using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using ProductMicroservice.Dto;
using ProductMicroservice.Models;

namespace ProductMicroservice.Controllers
{
    [Route("api/rest/v1/verify")]
    [ApiController]
    public class DataVerifyController : ControllerBase
    {
        private readonly IMongoCollection<Product> _productsCollection;

        public DataVerifyController(IMongoClient mongoClient, IConfiguration configuration)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = "Products";
            var database = mongoClient.GetDatabase(databaseName);

            _productsCollection = database.GetCollection<Product>(collectionName);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> CheckIfProductExist([FromRoute] Guid id)
        {
            // Check if the product exists
            var record = await _productsCollection.Find(x => x.PId == id.ToString()).FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound();
            }

            return Ok();
        }

        [HttpPost("products")]
        public async Task<IActionResult> CheckIfProductsExist([FromBody] ProductIdList obj)
        {
            foreach (var i in obj.array!)
            {
                // Check if each product exists
                var record = await _productsCollection.Find(x => x.PId == i.ToString()).FirstOrDefaultAsync();
                if (record == null)
                {
                    return NotFound();
                }
            }

            return Ok();
        }
    }
}
