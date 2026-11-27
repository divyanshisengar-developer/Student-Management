# Student Management System — Docker Starter

A beginner-friendly full-stack starter using React + Vite, Node.js + Express, MySQL, Dockerfiles and Docker Compose.

## Requirements
- Docker Desktop installed and running
- PowerShell / terminal

You do **not** need to install Node.js or MySQL on your computer to run the complete app with Docker.

## Run the project

1. Extract this ZIP.
2. Open PowerShell in the extracted `docker-student-management` folder.
3. Open `.env` and change `MYSQL_ROOT_PASSWORD` if desired.
4. Start all services:

```powershell
docker compose up --build
```

5. Open:
   - Frontend: http://localhost:5173
   - Backend health: http://localhost:5000/api/health
   - Students API: http://localhost:5000/api/students

MySQL is published on host port **3307** (container port 3306). This avoids the common Windows conflict on port 3306. The backend connects to MySQL using the Compose service name `mysql` and internal port `3306`.

## Useful commands

```powershell
# See running containers
docker compose ps

# Follow logs
docker compose logs -f

# Stop containers (keeps database data)
docker compose down

# Stop and DELETE database data (destructive!)
docker compose down -v

# Rebuild after changing Dockerfiles or dependencies
docker compose up --build
```

## Project structure

```text
docker-student-management/
├── frontend/       React + Vite app and Dockerfile
├── backend/        Express API and Dockerfile
├── database/       MySQL initialization SQL
├── docker-compose.yml
├── .env
└── README.md
```

## Notes
- MySQL data persists in the named Docker volume `mysql_data`.
- `database/init.sql` runs only when MySQL initializes a fresh data directory. If you change that file after the volume has already been created, the changes will not automatically rerun.
- The `.env` file is for local learning only. Do not commit real production secrets.
- This is a learning starter, not a production-secured deployment. Add authentication, validation, migrations, backups and production secret management before real-world use.
