using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace ProductMicroservice.Models
{
    public class Product
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = null!;

        [BsonElement("PId")]
        public string PId { get; set; } = Guid.NewGuid().ToString();

        [BsonElement("AId")]
        [BsonRepresentation(BsonType.String)]
        public string AId { get; set; }

        [BsonElement("Name")]
        [BsonRequired]
        public string? Name { get; set; }

        [BsonElement("Brand")]
        [BsonRequired]
        public string? Brand { get; set; }

        [BsonElement("Category")]
        [BsonRequired]
        public string? Category { get; set; }

        [BsonElement("Price")]
        [BsonRequired]
        public int? Price { get; set; }

        [BsonElement("Stock")]
        [BsonRequired]
        public int? Stock { get; set; }

        [BsonElement("Description")]
        [BsonRequired]
        public string? Description { get; set; }

        [BsonElement("Image")]
        [BsonRequired]
        public string? Image { get; set; }
    }
}
