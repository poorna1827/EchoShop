
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using OrderMicroservice.Dto;
using OrderMicroservice.Models;
using OrderMicroservice.Services;

namespace OrderMicroservice.Controllers
{
    [Route("api/rest/v1/order")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly IMongoCollection<Order> _orderCollection;
        private readonly IMongoCollection<Payment> _paymentCollection;
        public readonly IApiService _api;

        public OrderController(IMongoClient mongoClient, IConfiguration configuration, IApiService api)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = "Orders";
            var paymentCollectionName = "Payment";
            var database = mongoClient.GetDatabase(databaseName);
            _orderCollection = database.GetCollection<Order>(collectionName);
            _paymentCollection = database.GetCollection<Payment>(paymentCollectionName);

            _api = api ?? throw new ArgumentNullException(nameof(api));
        }

        [HttpPost("product")]
        public async Task<IActionResult> PlaceOrder(OrderDto data)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);
            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid CId = _api.getUserId(token);

            // Check if products are valid
            var productIdList = data.Orders!.Select(o => o.pId).ToList();
            HttpResponseMessage productResponse = await _api.areValidProducts(productIdList);

            if (!productResponse.IsSuccessStatusCode)
            {
                return BadRequest(new { error = "Invalid products" });
            }

            // Generate a single OrderId for the entire order
            var orderId = Guid.NewGuid().ToString();

            // Calculate the total order amount
            var totalOrderAmount = data.Orders!.Sum(order => order.quantity * order.price);

            // Add order details to the database
            var ordersToInsert = new Order
            {
                OrderId = orderId,
                CId = CId,
                Products = data.Orders!.Select(order => new ProductDetails
                {
                    PId = order.pId,
                    ProductName = order.name,
                    Quantity = order.quantity,
                    Price = order.price
                }).ToList(),
                TotalAmount = totalOrderAmount,
                OrderDate = DateTime.UtcNow,
                Address = data.Address,
                AId = null,
                Status = "Order Received"
            };

            await _orderCollection.InsertOneAsync(ordersToInsert);

            // Add payment details to the database
            var paymentToInsert = new Payment
            {
                PaymentId = Guid.NewGuid().ToString(),
                CId = CId,
                OId = Guid.Parse(orderId),
                creditCardNumber = data.Payment?.creditCardNumber,
                cvv = data.Payment?.cvv,
                expiryYear = data.Payment?.expiryYear,
                nameOnCard = data.Payment?.nameOnCard
            };

            await _paymentCollection.InsertOneAsync(paymentToInsert);

            return Ok(new { orderId });
        }

        [HttpPut("status/{orderId}")]
        public async Task<IActionResult> UpdateOrderStatus([FromRoute]string orderId, [FromBody] StatusDto newStatus)
        {
            if (string.IsNullOrEmpty(orderId) || string.IsNullOrEmpty(newStatus.Status))
            {
                return BadRequest(new { error = "OrderId and new status are required." });
            }

            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorizedAdmin(token);

            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid AId = _api.getUserId(token);

            // Find the order by OrderId
            var filter = Builders<Order>.Filter.And(
                Builders<Order>.Filter.Eq(o => o.OrderId, orderId)
            );

            var update = Builders<Order>.Update
                .Set(o => o.Status, newStatus.Status)
                .Set(o => o.AId, AId);

            var updateResult = await _orderCollection.UpdateOneAsync(filter, update);

            if (updateResult.ModifiedCount == 0)
            {
                return NotFound(new { error = "Order not found or no updates made." });
            }

            return Ok(new { message = "Order status updated successfully." });
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAllOrders()
        {


            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorizedAdmin(token);
            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }
            // Fetch all orders from the collection

            var orders = await _orderCollection
           .Find(_ => true)
           .SortByDescending(order => order.OrderDate)
           .ToListAsync();

            // Check if there are any orders
            if (orders == null || !orders.Any())
            {
                return Ok(new { message = "No orders found" });
            }

            return Ok(new { array = orders });
        }

        [HttpGet("products/{orderId}")]
        public async Task<IActionResult> GetProductsByOrderId([FromRoute] string orderId)
        {
            if (string.IsNullOrEmpty(orderId))
            {
                return BadRequest(new { error = "OrderId is required." });
            }

            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);
            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            // Find the order by OrderId
            var filter = Builders<Order>.Filter.Eq(o => o.OrderId, orderId);
            var order = await _orderCollection.Find(filter).FirstOrDefaultAsync();

            if (order == null)
            {
                return NotFound(new { error = "Order not found." });
            }

            // Return the products in the order
            return Ok(new { array = order.Products });
        }

        [HttpGet("items")]
        public async Task<IActionResult> GetOrders()
        {
            // Retrieve the JWT token from the Authorization header
            var authorizationHeader = Request.Headers["Authorization"].ToString();
            var token = authorizationHeader.Replace("Bearer ", "");

            HttpResponseMessage authResponse = await _api.isAuthorized(token);
            if (!authResponse.IsSuccessStatusCode)
            {
                return Unauthorized();
            }

            Guid CId = _api.getUserId(token);

            var records = await _orderCollection
                .Find(order => order.CId == CId)
                .SortByDescending(order => order.OrderDate)
                .ToListAsync();

            if (!records.Any())
            {
                return Ok(new { array = records });
            }

            return Ok(new { array = records });
        }
    }
}
