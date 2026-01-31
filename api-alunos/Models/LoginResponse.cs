namespace ApiAlunos.Models;

public class LoginResponse
{
    public bool bSucesso { get; set; }
    public string sToken { get; set; } = string.Empty;
    public string sMensagem { get; set; } = string.Empty;
}
