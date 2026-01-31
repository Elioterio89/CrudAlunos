using ApiAlunos.Models;
using ApiAlunos.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ApiAlunos.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AlunosController : ControllerBase
{
    private readonly IAlunoService _alunoService;

    public AlunosController(IAlunoService alunoService)
    {
        _alunoService = alunoService;
    }

    [HttpGet]
    public ActionResult<List<Aluno>> GetAll()
    {
        return Ok(_alunoService.GetAll());
    }

    [HttpGet("{id}")]
    public ActionResult<Aluno> GetById(int id)
    {
        var aluno = _alunoService.GetById(id);
        if (aluno == null)
            return NotFound();
        return Ok(aluno);
    }

    [HttpPost]
    public ActionResult<Aluno> Create([FromBody] Aluno aluno)
    {
        if (string.IsNullOrWhiteSpace(aluno.sNome))
            return BadRequest("Nome é obrigatório");

        var novoAluno = _alunoService.Add(aluno);
        return CreatedAtAction(nameof(GetById), new { id = novoAluno.iCodAluno }, novoAluno);
    }

    [HttpPut("{id}")]
    public ActionResult<Aluno> Update(int id, [FromBody] Aluno aluno)
    {
        if (id != aluno.iCodAluno)
            return BadRequest("ID não corresponde");

        var alunoExistente = _alunoService.GetById(id);
        if (alunoExistente == null)
            return NotFound();

        if (string.IsNullOrWhiteSpace(aluno.sNome))
            return BadRequest("Nome é obrigatório");

        var atualizadoAluno = _alunoService.Update(aluno);
        return Ok(atualizadoAluno);
    }

    [HttpDelete("{id}")]
    public ActionResult Delete(int id)
    {
        var aluno = _alunoService.GetById(id);
        if (aluno == null)
            return NotFound();

        _alunoService.Delete(id);
        return NoContent();
    }

    [HttpGet("search/{searchTerm}")]
    public ActionResult<List<Aluno>> Search(string searchTerm)
    {
        var resultados = _alunoService.Search(searchTerm);
        return Ok(resultados);
    }
}
