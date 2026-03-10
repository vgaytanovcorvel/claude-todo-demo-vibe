using TodoApp.Domain.Entities;

namespace TodoApp.Domain.Interfaces;

public interface ITodoRepository : IRepository<TodoItem>
{
    Task<IEnumerable<TodoItem>> GetByUserIdAsync(string userId);
    Task<IEnumerable<TodoItem>> GetByUserIdAndStatusAsync(string userId, bool isCompleted);
}
