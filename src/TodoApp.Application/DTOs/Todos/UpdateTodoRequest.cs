using TodoApp.Domain.Enums;

namespace TodoApp.Application.DTOs.Todos;

public record UpdateTodoRequest(
    string Title,
    string? Description,
    bool IsCompleted,
    DateTime? DueDate,
    TodoPriority Priority);
