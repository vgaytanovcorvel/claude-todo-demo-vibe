# Prompt History

## 1. Initial Project Scaffolding
**Date:** 2026-03-09

**Prompt:**
> I want to generate a C# TODO solution implementing app using clean architecture principles. It should contain .NET 9 backend driven by EF repository working with SQL Server, users should be able to register, maintain profile and manage their list of todos. Make front end React.

**Result:**
- Created .NET 9 solution with 4 projects following clean architecture (Domain, Application, Infrastructure, Api)
- Domain: Entities (ApplicationUser, TodoItem, BaseEntity), enums (TodoPriority), repository interfaces (IRepository, ITodoRepository, IUnitOfWork)
- Application: DTOs (Auth, Profile, Todos), service interfaces (IAuthService, IProfileService, ITodoService), service implementations (TodoService, ProfileService)
- Infrastructure: EF Core DbContext with SQL Server, repository implementations, UnitOfWork, AuthService with JWT, DI registration
- Api: Controllers (Auth, Profile, Todos), JWT authentication config, CORS, Swagger
- React + TypeScript frontend (Vite): Auth context, API client with Axios, pages (Login, Register, Todos, Profile), components (Navbar, Layout)

---

## 2. Git Setup & Push
**Date:** 2026-03-09

**Prompt:**
> Configure remote to https://github.com/vgaytanovcorvel/claude-todo-demo-vibe, rename branch to main, push

**Result:**
- Added git remote origin
- Renamed branch from master to main
- Created .gitignore (bin, obj, node_modules, dist, .env, IDE files)
- Initial commit (68 files, 6817 insertions)
- Pushed to origin/main

---

## 3. Prompt History Tracking
**Date:** 2026-03-09

**Prompt:**
> Create prompt-history.md file to track prompt history, populate and push

**Result:**
- Created this prompt-history.md file documenting all prompts and outcomes
