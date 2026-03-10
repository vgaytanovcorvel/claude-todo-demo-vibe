using TodoApp.Domain.Interfaces;
using TodoApp.Infrastructure.Data;

namespace TodoApp.Infrastructure.Repositories;

public class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly ApplicationDbContext _context;
    private ITodoRepository? _todoRepository;

    public UnitOfWork(ApplicationDbContext context)
    {
        _context = context;
    }

    public ITodoRepository Todos =>
        _todoRepository ??= new TodoRepository(_context);

    public async Task<int> SaveChangesAsync()
    {
        return await _context.SaveChangesAsync();
    }

    public void Dispose()
    {
        _context.Dispose();
    }
}
