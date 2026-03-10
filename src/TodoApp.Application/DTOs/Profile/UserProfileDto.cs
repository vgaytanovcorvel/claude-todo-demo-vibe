namespace TodoApp.Application.DTOs.Profile;

public record UserProfileDto(
    string Email,
    string FirstName,
    string LastName,
    DateTime CreatedAt);
