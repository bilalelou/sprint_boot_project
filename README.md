# Spring Boot Project

A full-stack application with Spring Boot backend and React frontend.

## Project Structure

```
sprint_boot_project/
├── backend/          # Spring Boot API
└── frontend/         # React application
```

## Prerequisites

- Java 11 or higher
- Node.js 14 or higher
- Maven
- Docker (optional)

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:3000`

### Docker Setup

You can run the entire application using Docker Compose:

```bash
docker-compose up
```

## API Documentation

API documentation is available at `http://localhost:8080/swagger-ui.html` when the backend is running.

## License

This project is licensed under the MIT License.
