using ApiAlunos.Models;

namespace ApiAlunos.Services;

public interface IEscolaService
{
    List<Escola> GetAll();
    Escola? GetById(int id);
    Escola Add(Escola escola);
    Escola Update(Escola escola);
    bool Delete(int id);
    List<Escola> Search(string searchTerm);
}

public class EscolaService : IEscolaService
{
    private static List<Escola> _escolas = new();
    private static int _nextId = 1;

    public EscolaService()
    {
        // Dados de exemplo
        if (_escolas.Count == 0)
        {
            _escolas = new()
            {
                new Escola { iCodEscola = _nextId++, sDescricao = "Escola Municipal Básica" },
                new Escola { iCodEscola = _nextId++, sDescricao = "Colégio Estadual Avançado" },
                new Escola { iCodEscola = _nextId++, sDescricao = "Instituto Privado de Ensino" }
            };
        }
    }

    public List<Escola> GetAll()
    {
        return _escolas.OrderBy(x => x.sDescricao).ToList();
    }

    public Escola? GetById(int id)
    {
        return _escolas.FirstOrDefault(x => x.iCodEscola == id);
    }

    public Escola Add(Escola escola)
    {
        escola.iCodEscola = _nextId++;
        _escolas.Add(escola);
        return escola;
    }

    public Escola Update(Escola escola)
    {
        var index = _escolas.FindIndex(x => x.iCodEscola == escola.iCodEscola);
        if (index >= 0)
        {
            _escolas[index] = escola;
        }
        return escola;
    }

    public bool Delete(int id)
    {
        var escola = _escolas.FirstOrDefault(x => x.iCodEscola == id);
        if (escola != null)
        {
            _escolas.Remove(escola);
            return true;
        }
        return false;
    }

    public List<Escola> Search(string searchTerm)
    {
        if (string.IsNullOrWhiteSpace(searchTerm))
            return GetAll();

        searchTerm = searchTerm.ToLower();
        return _escolas
            .Where(x => x.sDescricao.ToLower().Contains(searchTerm))
            .OrderBy(x => x.sDescricao)
            .ToList();
    }
}
