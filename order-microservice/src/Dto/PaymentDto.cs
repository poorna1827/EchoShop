using System.ComponentModel.DataAnnotations;

namespace OrderMicroservice.Dto
{
    public class PaymentDto
    {
        [Required]
        [RegularExpression(@"^[1-9][0-9]{11}$")]
        public string? creditCardNumber { get; set; }

        [Required]
        [RegularExpression(@"^[1-9][0-9]{2}$")]
        public string? cvv { get; set; }


        [Required]
        [RegularExpression(@"^(0[1-9]|1[0-2])\/(2[4-9]|[3-9][0-9])$")]
        public string? expiryYear { get; set; }



        [Required]
        public string? nameOnCard { get; set; }


    }
}
