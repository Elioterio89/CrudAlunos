using ApiAlunos.Models;
using ApiAlunos.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ApiAlunos.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EscolasController : ControllerBase
{
    private readonly IEscolaService _escolaService;

    public EscolasController(IEscolaService escolaService)
    {
        _escolaService = escolaService;
    }

    [HttpGet]
    public ActionResult<List<Escola>> GetAll()
    {
        return Ok(_escolaService.GetAll());
    }

    [HttpGet("{id}")]
    public ActionResult<Escola> GetById(int id)
    {
        var escola = _escolaService.GetById(id);
        if (escola == null)
            return NotFound();
        return Ok(escola);
    }

    [HttpPost]
    public ActionResult<Escola> Create([FromBody] Escola escola)
    {
        if (string.IsNullOrWhiteSpace(escola.sDescricao))
            return BadRequest("Descrição é obrigatória");

        var novaEscola = _escolaService.Add(escola);
        return CreatedAtAction(nameof(GetById), new { id = novaEscola.iCodEscola }, novaEscola);
    }

    [HttpPut("{id}")]
    public ActionResult<Escola> Update(int id, [FromBody] Escola escola)
    {
        if (id != escola.iCodEscola)
            return BadRequest("ID não corresponde");

        var escolaExistente = _escolaService.GetById(id);
        if (escolaExistente == null)
            return NotFound();

        if (string.IsNullOrWhiteSpace(escola.sDescricao))
            return BadRequest("Descrição é obrigatória");

        var atualizadaEscola = _escolaService.Update(escola);
        return Ok(atualizadaEscola);
    }

    [HttpDelete("{id}")]
    public ActionResult Delete(int id)
    {
        var escola = _escolaService.GetById(id);
        if (escola == null)
            return NotFound();

        _escolaService.Delete(id);
        return NoContent();
    }

    [HttpGet("search/{searchTerm}")]
    public ActionResult<List<Escola>> Search(string searchTerm)
    {
        var resultados = _escolaService.Search(searchTerm);
        return Ok(resultados);
    }
}
