using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.Collections.Generic;

namespace OrderMicroservice.Models
{
    public class Payment
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)] // MongoDB ObjectId as string
        public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("PaymentId")]
        public string PaymentId { get; set; } = Guid.NewGuid().ToString();

        [BsonElement("CId")]
 
       [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid CId { get; set; }

        [BsonElement("OId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid? OId { get; set; }

        [BsonElement("creditCardNumber")]
        public string? creditCardNumber { get; set; }

        [BsonElement("cvv")]
        public string? cvv { get; set; }

        [BsonElement("expiryYear")]
        public string? expiryYear { get; set; }

        [BsonElement("nameOnCard")]
        public string? nameOnCard { get; set; }

 
    }
}