using System.ComponentModel.DataAnnotations;

namespace OrderMicroservice.Dto
{
    public class StatusDto
    {
        [Required]
        public string? Status { get; set; }
    }
}
