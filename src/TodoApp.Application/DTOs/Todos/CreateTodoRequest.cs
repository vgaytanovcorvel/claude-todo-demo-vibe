using TodoApp.Domain.Enums;

namespace TodoApp.Application.DTOs.Todos;

public record CreateTodoRequest(
    string Title,
    string? Description,
    DateTime? DueDate,
    TodoPriority Priority = TodoPriority.Medium);
