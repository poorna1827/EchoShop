using IdentityMicroservice.Dto;
using IdentityMicroservice.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Driver;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace IdentityMicroservice.Controllers
{
    [Route("api/rest/v1/admin")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly IMongoCollection<Admin> _adminsCollection;
        private readonly IConfiguration _configuration;

        public AdminController(IMongoClient mongoClient, IConfiguration configuration)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = configuration.GetSection("MongoDBSettings:AdminCollectionName").Value!;
            var database = mongoClient.GetDatabase(databaseName);
            _adminsCollection = database.GetCollection<Admin>(collectionName);

            _configuration = configuration ?? throw new ArgumentNullException(nameof(configuration));
        }

        [HttpPost("register")]
        public async Task<IActionResult> AdminRegister(AdminRegisterDto data)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if the email already exists
            var hasConflict = await _adminsCollection.Find(x => x.Email == data.Email).AnyAsync();
            if (hasConflict)
            {
                return Conflict("An admin with this email already exists.");
            }

            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(data.Password);

            // Create a new admin record
            var newRecord = new Admin
            {
                AId = Guid.NewGuid().ToString(),
                Email = data.Email,
                Password = hashedPassword,
                Name = data.Name,
            };

            await _adminsCollection.InsertOneAsync(newRecord);

            return Ok();
        }

        [HttpPost("login")]
        public async Task<IActionResult> AdminLogin(LoginDto data)
        {
            // Validate the username/password
            var record = await _adminsCollection.Find(x => x.Email == data.Email).FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound("Admin not found.");
            }

            if (!BCrypt.Net.BCrypt.Verify(data.Password, record.Password))
            {
                return Unauthorized("Invalid credentials.");
            }

            // Create a token
            var securityKey = new SymmetricSecurityKey(
                Encoding.ASCII.GetBytes(_configuration["Authentication:SecretKey"]!));
            var signingCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

            var claimsForToken = new List<Claim>
            {
                new Claim("Id", record.AId),
                new Claim("given_name", record.Name!),
                new Claim("UserType", "Admin")
            };

            var jwtSecurityToken = new JwtSecurityToken(
                _configuration["Authentication:Issuer"],
                _configuration["Authentication:Audience"],
                claimsForToken,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: signingCredentials);

            var tokenToReturn = new JwtSecurityTokenHandler().WriteToken(jwtSecurityToken);

            return Ok(new { name = record.Name,token = tokenToReturn });
        }
    }
}
