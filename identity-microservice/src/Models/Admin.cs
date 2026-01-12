using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace IdentityMicroservice.Models
{
    public class Admin
    {

        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = null!;


        [BsonElement("AId")]
        public string AId { get; set; } = ObjectId.GenerateNewId().ToString();

        [BsonElement("Email")]
        [BsonRequired] // Ensures the field is required
        public string? Email { get; set; }

        [BsonElement("Password")]
        [BsonRequired]
        public string? Password { get; set; }

        [BsonElement("Name")]
        [BsonRequired]
        public string? Name { get; set; }
    }
}
