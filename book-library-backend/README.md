# Book Library Backend

A Spring Boot REST API for managing a book library with PostgreSQL database.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Docker and Docker Compose (for local PostgreSQL)

## Database Setup

### Option 1: Using Docker (Recommended for Development)

Start PostgreSQL using Docker Compose:

```bash
docker-compose up -d
```

Stop PostgreSQL:

```bash
docker-compose down
```

Stop and remove data:

```bash
docker-compose down -v
```

### Option 2: Using Local PostgreSQL

If you have PostgreSQL installed locally, create the database:

```sql
CREATE DATABASE librarydb;
```

Update `src/main/resources/application.properties` with your PostgreSQL credentials if different from defaults.

## Running the Application

Build the application:

```bash
mvn clean install
```

Run the application:

```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## Database Configuration

Default configuration (can be modified in `application.properties`):

- **Host**: localhost
- **Port**: 5432
- **Database**: librarydb
- **Username**: postgres
- **Password**: postgres

## API Endpoints

The application provides REST endpoints for managing books in the library.
