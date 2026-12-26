# Stacklind

Stacklind is a personal portfolio and blog. Visitors can browse projects and read posts at individual URLs. The site owner can sign in and publish posts in Markdown.

The [React client](stacklind.client/src) uses Vite and React Router. The [ASP.NET Core API](stacklind.Server/Controllers) stores projects and posts in PostgreSQL through Entity Framework Core.

## Run locally

You'll need the .NET 8 SDK, Node.js 24 with npm, and a running PostgreSQL instance. The commands below use PowerShell 7 from the repository root.

### 1. Install dependencies

```powershell
npm ci --prefix stacklind.client
dotnet restore stacklind.Server
dotnet dev-certs https --trust
```

If you don't already have the EF Core 8 CLI, install it with `dotnet tool install --global dotnet-ef --version "8.*"`.

### 2. Configure .NET User Secrets

Create a PostgreSQL database named `stacklind` and give your local database user permission to create tables in it.

The server already has a `UserSecretsId`. Run the following once per developer account on each machine. When prompted, enter your full connection string using this format with your own credentials:

```text
Host=localhost;Port=5432;Database=stacklind;Username=YOUR_USER;Password=YOUR_PASSWORD
```

```powershell
$key = [byte[]]::new(32)
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($key)
$rng.Dispose()

@{
    'ConnectionStrings:DefaultConnection' = Read-Host 'PostgreSQL connection string' -MaskInput
    'Auth:AdminUser' = 'admin'
    'Auth:AdminPassword' = Read-Host 'Choose a local admin password' -MaskInput
    'Jwt:Key' = [Convert]::ToBase64String($key)
} | ConvertTo-Json | dotnet user-secrets set --project stacklind.Server
```

User Secrets persist outside the repository. To edit them in Visual Studio, right-click **stacklind.Server** and select **Manage User Secrets**. Rerunning the script replaces the signing key and invalidates existing login tokens.

In Development, ASP.NET Core loads these secrets automatically. The JWT issuer and audience come from [appsettings.Development.json](stacklind.Server/appsettings.Development.json). If you previously set environment variables for the same keys, clear them first because they override User Secrets.

### 3. Apply migrations and start the site

```powershell
dotnet ef database update --project stacklind.Server -- --environment Development
dotnet run --project stacklind.Server --launch-profile https
```

The HTTPS launch profile starts Vite through the ASP.NET Core SPA proxy. Open [Stacklind](https://localhost:51383) once Vite is ready. Vite forwards requests under `/api` to the server on port 7087.

## Add your first content

- **Blog** — [Sign in](https://localhost:51383/login) with the admin credentials you set above. Open [New post](https://localhost:51383/blog/new), publish a Markdown post, then check the [blog](https://localhost:51383/blog).
- **Projects** — Open [Swagger UI](https://localhost:7087/swagger) in development and use `POST /api/projects` to add a project. Check the [portfolio](https://localhost:51383/projects) to see it.

> [!WARNING]
> Anyone can currently create a project with `POST /api/projects`. Before exposing the API publicly, add `using Microsoft.AspNetCore.Authorization;` to [ProjectsController.cs](stacklind.Server/Controllers/ProjectsController.cs) and place `[Authorize]` on `CreateProject` only. Both `GET` endpoints will remain public.
>
> After that change, sign in through `POST /api/auth/login` and send the returned JWT in the `Authorization: Bearer <token>` header when creating a project. Verify that requests without a token return `401 Unauthorized`.

## Client development

Run these commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm run lint --prefix stacklind.client` | Check the client with ESLint |
| `npm run build --prefix stacklind.client` | Build the production client |
| `npm run preview --prefix stacklind.client` | Preview the built client locally |
