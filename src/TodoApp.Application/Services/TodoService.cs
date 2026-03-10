using TodoApp.Application.DTOs.Todos;
using TodoApp.Application.Interfaces;
using TodoApp.Domain.Entities;
using TodoApp.Domain.Interfaces;

namespace TodoApp.Application.Services;

public class TodoService : ITodoService
{
    private readonly IUnitOfWork _unitOfWork;

    public TodoService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<TodoItemDto>> GetTodosAsync(string userId)
    {
        var todos = await _unitOfWork.Todos.GetByUserIdAsync(userId);
        return todos.Select(MapToDto);
    }

    public async Task<TodoItemDto> GetTodoByIdAsync(string userId, Guid id)
    {
        var todo = await _unitOfWork.Todos.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Todo item with id '{id}' was not found.");

        if (todo.UserId != userId)
            throw new UnauthorizedAccessException("You do not have access to this todo item.");

        return MapToDto(todo);
    }

    public async Task<TodoItemDto> CreateTodoAsync(string userId, CreateTodoRequest request)
    {
        var todo = new TodoItem
        {
            Title = request.Title,
            Description = request.Description,
            DueDate = request.DueDate,
            Priority = request.Priority,
            UserId = userId
        };

        await _unitOfWork.Todos.AddAsync(todo);
        await _unitOfWork.SaveChangesAsync();

        return MapToDto(todo);
    }

    public async Task<TodoItemDto> UpdateTodoAsync(string userId, Guid id, UpdateTodoRequest request)
    {
        var todo = await _unitOfWork.Todos.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Todo item with id '{id}' was not found.");

        if (todo.UserId != userId)
            throw new UnauthorizedAccessException("You do not have access to this todo item.");

        todo.Title = request.Title;
        todo.Description = request.Description;
        todo.IsCompleted = request.IsCompleted;
        todo.DueDate = request.DueDate;
        todo.Priority = request.Priority;
        todo.UpdatedAt = DateTime.UtcNow;

        _unitOfWork.Todos.Update(todo);
        await _unitOfWork.SaveChangesAsync();

        return MapToDto(todo);
    }

    public async Task DeleteTodoAsync(string userId, Guid id)
    {
        var todo = await _unitOfWork.Todos.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Todo item with id '{id}' was not found.");

        if (todo.UserId != userId)
            throw new UnauthorizedAccessException("You do not have access to this todo item.");

        _unitOfWork.Todos.Delete(todo);
        await _unitOfWork.SaveChangesAsync();
    }

    private static TodoItemDto MapToDto(TodoItem todo)
    {
        return new TodoItemDto(
            todo.Id,
            todo.Title,
            todo.Description,
            todo.IsCompleted,
            todo.DueDate,
            todo.Priority,
            todo.CreatedAt,
            todo.UpdatedAt);
    }
}
