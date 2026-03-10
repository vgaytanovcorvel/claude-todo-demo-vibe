using TodoApp.Domain.Enums;

namespace TodoApp.Application.DTOs.Todos;

public record TodoItemDto(
    Guid Id,
    string Title,
    string? Description,
    bool IsCompleted,
    DateTime? DueDate,
    TodoPriority Priority,
    DateTime CreatedAt,
    DateTime UpdatedAt);
