using TodoApp.Application.DTOs.Todos;

namespace TodoApp.Application.Interfaces;

public interface ITodoService
{
    Task<IEnumerable<TodoItemDto>> GetTodosAsync(string userId);
    Task<TodoItemDto> GetTodoByIdAsync(string userId, Guid id);
    Task<TodoItemDto> CreateTodoAsync(string userId, CreateTodoRequest request);
    Task<TodoItemDto> UpdateTodoAsync(string userId, Guid id, UpdateTodoRequest request);
    Task DeleteTodoAsync(string userId, Guid id);
}
