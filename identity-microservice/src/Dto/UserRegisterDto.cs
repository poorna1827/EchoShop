using System;
using System.ComponentModel.DataAnnotations;

namespace IdentityMicroservice.Dto
{
    public class UserRegisterDto
    {
        [Required]
        [EmailAddress]
        public string? Email { get; set; }

        [Required]
        public string? Password { get; set; }

        [Required]
        [MaxLength(50)]
        public string? Name { get; set; }

        [Required]
        [MaxLength(50)]
        public string? LastName { get; set; }

        [Required]
        [DataType(DataType.Date)]
        public DateTime? DOB { get; set; }

        [Required]
        [Phone]
        [RegularExpression(@"^[0-9]{10}$", ErrorMessage = "Mobile Number must be 10 digits")]
        public string? Mobile { get; set; }

        [Required]
        [MaxLength(100)]
        public string? City { get; set; }

        [Required]
        [MaxLength(100)]
        public string? State { get; set; }

        [Required]
        [RegularExpression(@"^[0-9]{5}$", ErrorMessage = "Zip Code must be 5 digits")]
        public string? ZipCode { get; set; }
    }
}
