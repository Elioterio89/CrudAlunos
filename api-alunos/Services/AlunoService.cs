using ApiAlunos.Models;

namespace ApiAlunos.Services;

public interface IAlunoService
{
    List<Aluno> GetAll();
    Aluno? GetById(int id);
    Aluno Add(Aluno aluno);
    Aluno Update(Aluno aluno);
    bool Delete(int id);
    List<Aluno> Search(string searchTerm);
}

public class AlunoService : IAlunoService
{
    private static List<Aluno> _alunos = new();
    private static int _nextId = 1;

    public AlunoService()
    {
        if (_alunos.Count == 0)
        {
            _alunos = new()
            {
                new Aluno 
                { 
                    iCodAluno = _nextId++, 
                    sNome = "João Silva", 
                    dNascimento = new DateTime(2005, 3, 15),
                    sCPF = "123.456.789-00",
                    sEndereco = "Rua A, 123",
                    sCelular = "(11) 98765-4321",
                    iCodEscola = 1
                },
                new Aluno 
                { 
                    iCodAluno = _nextId++, 
                    sNome = "Maria Santos", 
                    dNascimento = new DateTime(2004, 7, 22),
                    sCPF = "987.654.321-00",
                    sEndereco = "Av. B, 456",
                    sCelular = "(11) 91234-5678",
                    iCodEscola = 1
                }
            };
        }
    }

    public List<Aluno> GetAll()
    {
        return _alunos.OrderBy(x => x.sNome).ToList();
    }

    public Aluno? GetById(int id)
    {
        return _alunos.FirstOrDefault(x => x.iCodAluno == id);
    }

    public Aluno Add(Aluno aluno)
    {
        aluno.iCodAluno = _nextId++;
        _alunos.Add(aluno);
        return aluno;
    }

    public Aluno Update(Aluno aluno)
    {
        var index = _alunos.FindIndex(x => x.iCodAluno == aluno.iCodAluno);
        if (index >= 0)
        {
            _alunos[index] = aluno;
        }
        return aluno;
    }

    public bool Delete(int id)
    {
        var aluno = _alunos.FirstOrDefault(x => x.iCodAluno == id);
        if (aluno != null)
        {
            _alunos.Remove(aluno);
            return true;
        }
        return false;
    }

    public List<Aluno> Search(string searchTerm)
    {
        if (string.IsNullOrWhiteSpace(searchTerm))
            return GetAll();

        searchTerm = searchTerm.ToLower();
        return _alunos
            .Where(x => x.sNome.ToLower().Contains(searchTerm) || 
                       x.sCPF.Contains(searchTerm))
            .OrderBy(x => x.sNome)
            .ToList();
    }
}
