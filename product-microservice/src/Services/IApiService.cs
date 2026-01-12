namespace ProductMicroservice.Services
{
    public interface IApiService
    {

        public Task<HttpResponseMessage> isAuthorized(string token);
        public Guid getUserId(string token);
    }
}
