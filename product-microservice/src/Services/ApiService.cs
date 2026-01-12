using System.Net.Http.Headers;
using System.IdentityModel.Tokens.Jwt;

namespace ProductMicroservice.Services
{
    public class ApiService : IApiService
    {
        private readonly IConfiguration _configuration;

        public ApiService(IConfiguration configuration)
        {

            _configuration = configuration ??
                    throw new ArgumentNullException(nameof(configuration));

        }


        public async Task<HttpResponseMessage> isAuthorized(string token)
        {
            HttpResponseMessage response;

            using (var client = new HttpClient())
            {

                string? domain = _configuration["IdentityMicroservice:domain"];
                client.BaseAddress = new Uri(domain!);
                client.DefaultRequestHeaders.Accept.Clear();
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

                response = await client.GetAsync("/api/rest/v1/validate/admin/");
            }


            return response;
        }

        public Guid getUserId(string token)
        {

            // Parse the JWT token and extract the claims
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(token);
            var claims = jwtToken.Claims;

            // Access the claims
            var Id = claims.FirstOrDefault(c => c.Type == "Id")?.Value;

            return new Guid(Id!);

        }
    }
}
