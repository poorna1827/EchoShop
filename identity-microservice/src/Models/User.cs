using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System;

namespace IdentityMicroservice.Models
{
    public class User
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = null!;

        [BsonElement("CId")]
        public string CId { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("Email")]
        [BsonRequired]
        public string? Email { get; set; }

        [BsonElement("Password")]
        [BsonRequired]
        public string? Password { get; set; }

        [BsonElement("Name")]
        [BsonRequired]
        public string? Name { get; set; }

        [BsonElement("LastName")]
        [BsonRequired]
        public string? LastName { get; set; }

        [BsonElement("DOB")]
        [BsonDateTimeOptions(Kind = DateTimeKind.Utc)] // Ensures proper date handling
        public DateTime? DOB { get; set; }

        [BsonElement("Mobile")]
        [BsonRequired]
        public string? Mobile { get; set; }

        [BsonElement("City")]
        [BsonRequired]
        public string? City { get; set; }

        [BsonElement("State")]
        [BsonRequired]
        public string? State { get; set; }

        [BsonElement("ZipCode")]
        [BsonRequired]
        public string? ZipCode { get; set; }
    }
}
