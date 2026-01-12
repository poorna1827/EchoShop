using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.Collections.Generic;

namespace OrderMicroservice.Models
{
    public class Order
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)] // MongoDB ObjectId as string
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("OrderId")]
        public string OrderId { get; set; } = Guid.NewGuid().ToString();

        [BsonElement("CId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid CId { get; set; }

        [BsonElement("AId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid? AId { get; set; }

        [BsonElement("Products")]
        public List<ProductDetails> Products { get; set; } = new List<ProductDetails>();

        [BsonElement("TotalAmount")]
        public int TotalAmount { get; set; }

        [BsonElement("OrderDate")]
        public DateTime OrderDate { get; set; }

        [BsonElement("Address")]
        public string? Address { get; set; }

        [BsonElement("Status")]
        public string? Status { get; set; }
    }

    public class ProductDetails
    {
        [BsonElement("PId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid PId { get; set; }

        [BsonElement("ProductName")]
        public string? ProductName { get; set; }

        [BsonElement("Quantity")]
        public int Quantity { get; set; }

        [BsonElement("Price")]
        public int Price { get; set; }
    }
}
