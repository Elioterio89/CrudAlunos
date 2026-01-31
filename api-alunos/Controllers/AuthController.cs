using ApiAlunos.Models;
using ApiAlunos.Services;
using Microsoft.AspNetCore.Mvc;

namespace ApiAlunos.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
    {
        var response = _authService.Login(request);
        
        if (!response.bSucesso)
            return Unauthorized(response);
        
        return Ok(response);
    }
}
