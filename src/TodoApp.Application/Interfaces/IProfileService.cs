using TodoApp.Application.DTOs.Profile;

namespace TodoApp.Application.Interfaces;

public interface IProfileService
{
    Task<UserProfileDto> GetProfileAsync(string userId);
    Task<UserProfileDto> UpdateProfileAsync(string userId, UpdateProfileRequest request);
}
