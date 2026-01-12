using IdentityMicroservice.Dto;
using IdentityMicroservice.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Driver;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace IdentityMicroservice.Controllers
{
    [Route("api/rest/v1/user")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IMongoCollection<User> _usersCollection;
        private readonly IMongoCollection<Admin> _adminsCollection;
        private readonly IConfiguration _configuration;

        public UserController(IMongoClient mongoClient, IConfiguration configuration)
        {
            var databaseName = configuration.GetSection("MongoDBSettings:DatabaseName").Value!;
            var collectionName = configuration.GetSection("MongoDBSettings:UserCollectionName").Value!;
            var collectionName1 = configuration.GetSection("MongoDBSettings:AdminCollectionName").Value!;
            var database = mongoClient.GetDatabase(databaseName);
            _usersCollection = database.GetCollection<User>(collectionName);
            _adminsCollection = database.GetCollection<Admin>(collectionName1);

            _configuration = configuration ?? throw new ArgumentNullException(nameof(configuration));
        }

        [HttpPost("register")]
        public async Task<IActionResult> UserRegister(UserRegisterDto data)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if email already exists
            var hasConflict = await _usersCollection.Find(x => x.Email == data.Email).AnyAsync();
            if (hasConflict)
            {
                return Conflict("A user with this email already exists.");
            }

            // Hash the password before storing
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(data.Password);

            // Create a new user record
            var newRecord = new User
            {
                CId = Guid.NewGuid().ToString(),
                Email = data.Email,
                Password = hashedPassword,
                Name = data.Name,
                LastName = data.LastName,
                DOB = data.DOB,
                Mobile = data.Mobile,
                City = data.City,
                State = data.State,
                ZipCode = data.ZipCode
            };

            await _usersCollection.InsertOneAsync(newRecord);

            return Ok(new { message = "User registered successfully." });
        }

        [HttpPost("login")]
        public async Task<IActionResult> UserLogin(LoginDto data)
        {
            // Validate the username/password
            var record = await _usersCollection.Find(x => x.Email == data.Email).FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound("User not found.");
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
                new Claim("Id", record.CId),
                new Claim("given_name", record.Name!),
                new Claim("UserType", "Customer")
            };

            var jwtSecurityToken = new JwtSecurityToken(
                _configuration["Authentication:Issuer"],
                _configuration["Authentication:Audience"],
                claimsForToken,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: signingCredentials);

            var tokenToReturn = new JwtSecurityTokenHandler().WriteToken(jwtSecurityToken);

            return Ok(new { name = record.Name, token = tokenToReturn });
        }

        [HttpGet("currentuser")]
        [Authorize(Policy = "MustBeCustomer")]
        public async Task<IActionResult> CurrentUser()
        {
            var id = User.FindFirst("Id")?.Value;
            var userType = User.FindFirst("UserType")?.Value;

            if (string.IsNullOrEmpty(id) || string.IsNullOrEmpty(userType))
            {
                return Unauthorized("Invalid user ID or type in token.");
            }

            // Determine which collection to query based on UserType
       
            if (userType == "Admin")
            {
                var record = await _adminsCollection.Find(x => x.AId == id).FirstOrDefaultAsync();
                // Create a token for the current user
                var securityKey = new SymmetricSecurityKey(
                    Encoding.ASCII.GetBytes(_configuration["Authentication:SecretKey"]!));
                var signingCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

                var claimsForToken = new List<Claim>
                                {
                            new Claim("Id", record.AId),
                            new Claim("given_name", record.Name!),
                            new Claim("UserType", userType) // Use the same UserType from the token
                                };

                var jwtSecurityToken = new JwtSecurityToken(
                    _configuration["Authentication:Issuer"],
                    _configuration["Authentication:Audience"],
                    claimsForToken,
                    expires: DateTime.UtcNow.AddHours(1),
                    signingCredentials: signingCredentials);

                var tokenToReturn = new JwtSecurityTokenHandler().WriteToken(jwtSecurityToken);

                return Ok(new { name = record.Name, token = tokenToReturn });
            }
            else
            {
                var record = await _usersCollection.Find(x => x.CId == id).FirstOrDefaultAsync();
                // Create a token for the current user
                var securityKey = new SymmetricSecurityKey(
                    Encoding.ASCII.GetBytes(_configuration["Authentication:SecretKey"]!));
                var signingCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

                var claimsForToken = new List<Claim>
                                {
                            new Claim("Id", record.CId),
                            new Claim("given_name", record.Name!),
                            new Claim("UserType", userType) // Use the same UserType from the token
                                };

                var jwtSecurityToken = new JwtSecurityToken(
                    _configuration["Authentication:Issuer"],
                    _configuration["Authentication:Audience"],
                    claimsForToken,
                    expires: DateTime.UtcNow.AddHours(1),
                    signingCredentials: signingCredentials);

                var tokenToReturn = new JwtSecurityTokenHandler().WriteToken(jwtSecurityToken);

                return Ok(new { name = record.Name, token = tokenToReturn });
            }


        }
    }
}
