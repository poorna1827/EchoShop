using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace CartMicroservice.Models
{
    public class Cart
    {

        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = null!;

        [BsonElement("CartId")]
        public string CartId { get; set; } = Guid.NewGuid().ToString();

        [BsonElement("CId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid CId { get; set; }

        [BsonElement("PId")]
        [BsonRepresentation(BsonType.String)] // Store Guid as string
        public Guid PId { get; set; }

        [BsonElement("Quantity")]
        public int Quantity { get; set; }
    }
}
