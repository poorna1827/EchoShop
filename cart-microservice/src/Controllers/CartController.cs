using CartMicroservice.Dto;
using CartMicroservice.Models;
using CartMicroservice.Services;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using System.Text.Json;

namespace CartMicroservice.Controllers
{
    [Route("api/rest/v1/cart")]
    [ApiController]
    public class CartController : ControllerBase
    {
        private readonly IMongoCollection<Cart> _cartCollection;
        private readonly IApiService _api;

        public CartController(IMongoClient mongoClient, IConfiguration configuration, IApiService api)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = "Carts";
            var database = mongoClient.GetDatabase(databaseName);
            _cartCollection = database.GetCollection<Cart>(collectionName);

            _api = api ?? throw new ArgumentNullException(nameof(api));
        }

        [HttpGet("items")]
        public async Task<IActionResult> GetItems()
        {
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid customerId = _api.getUserId(token);

            var records = await _cartCollection.Find(x => x.CId == customerId).ToListAsync();

            if (!records.Any())
            {
                return Ok(new { items = records });
            }

            var productIds = records.Select(y => y.PId).ToList();
            HttpResponseMessage response = await _api.getProductDetails(productIds);

            if (response.IsSuccessStatusCode)
            {
                string content = await response.Content.ReadAsStringAsync();
                var cartItems = JsonSerializer.Deserialize<List<GetCartItemsDto>>(content);

                foreach (var item in cartItems!)
                {
                    var cartRecord = records.FirstOrDefault(x => x.PId == item.pId);
                    item.quantity = cartRecord!.Quantity;
                    item.cartId = Guid.Parse(cartRecord.CartId);
                }

                return Ok(new { items = cartItems });
            }

            return StatusCode(503, "Product Service is currently unavailable");
        }

        [HttpPost("add")]
        public async Task<IActionResult> AddToCart(AddToCartDto data)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            data.CId = _api.getUserId(token);

            var productResponse = await _api.isValidProduct(data.PId);

            if (!productResponse.IsSuccessStatusCode)
            {
                return NotFound();
            }

            var existingCart = await _cartCollection.Find(x => x.CId == data.CId && x.PId == data.PId).FirstOrDefaultAsync();
            if (existingCart != null)
            {
                existingCart.Quantity += 1;
                await _cartCollection.ReplaceOneAsync(x => x.CartId == existingCart.CartId, existingCart);
                return Ok();
            }

            var newCart = new Cart
            {
                CartId = Guid.NewGuid().ToString(),
                CId = data.CId,
                PId = data.PId,
                Quantity = 1
            };

            await _cartCollection.InsertOneAsync(newCart);
            return Ok();
        }

        [HttpDelete("clearAll")]
        public async Task<IActionResult> ClearCustomerCart()
        {
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid customerId = _api.getUserId(token);
            await _cartCollection.DeleteManyAsync(x => x.CId == customerId);

            return Ok();
        }

        [HttpDelete("delete/{cartId}")]
        public async Task<IActionResult> DeleteCartItem([FromRoute] string cartId)
        {
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            var deleteResult = await _cartCollection.DeleteOneAsync(x => x.CartId == cartId);

            if (deleteResult.DeletedCount == 0)
            {
                return NotFound();
            }

            return Ok();
        }

        [HttpDelete("reduce/{cartId}")]
        public async Task<IActionResult> ReduceQuantity([FromRoute] string cartId)
        {
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            var cartRecord = await _cartCollection.Find(x => x.CartId == cartId).FirstOrDefaultAsync();

            if (cartRecord == null)
            {
                return NotFound();
            }

            if (cartRecord.Quantity == 1)
            {
                await _cartCollection.DeleteOneAsync(x => x.CartId == cartId);
                return Ok();
            }

            cartRecord.Quantity -= 1;
            await _cartCollection.ReplaceOneAsync(x => x.CartId == cartRecord.CartId, cartRecord);

            return Ok();
        }
    }
}
