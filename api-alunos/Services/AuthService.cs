using ApiAlunos.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace ApiAlunos.Services;

public interface IAuthService
{
    LoginResponse Login(LoginRequest request);
    string GenerateToken(Usuario usuario);
}

public class AuthService : IAuthService
{
    private readonly IConfiguration _configuration;
    private static List<Usuario> _usuarios = new();

    public AuthService(IConfiguration configuration)    
    {
        _configuration = configuration;
        InitializeUsers();
    }

    private void InitializeUsers()
    {
        _usuarios = new()
        {
            new Usuario { iCodUsuario = 1, sNome = "admin", sSenha = "admin123" },
            new Usuario { iCodUsuario = 2, sNome = "TESTE", sSenha = "123" },
            new Usuario { iCodUsuario = 3, sNome = "usuario", sSenha = "senha123" }
        };
    }

    public LoginResponse Login(LoginRequest request)
    {
        var usuario = _usuarios.FirstOrDefault(u => u.sNome == request.sNome && u.sSenha == request.sSenha);
        
        if (usuario == null)
        {
            return new LoginResponse 
            { 
                bSucesso = false, 
                sMensagem = "Usuário ou senha inválidos" 
            };
        }

        var token = GenerateToken(usuario);
        return new LoginResponse 
        { 
            bSucesso = true, 
            sToken = token,
            sMensagem = "Login realizado com sucesso"
        };
    }

    public string GenerateToken(Usuario usuario)
    {
        var key = _configuration["JwtSettings:Key"];
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key!));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, usuario.iCodUsuario.ToString()),
            new Claim(ClaimTypes.Name, usuario.sNome)
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["JwtSettings:Issuer"],
            audience: _configuration["JwtSettings:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddHours(24),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
