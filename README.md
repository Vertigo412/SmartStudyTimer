# SmartStudyTimer

A full-stack study timer application built with Java, Spring Boot, MySQL, and JavaScript. The project is designed to help users manage study sessions and track their study activity.

## Project Overview

SmartStudyTimer is a web application consisting of a frontend and two independent Spring Boot backend services:

- **UserManager** – handles user registration, authentication, and profile-related functionality.
- **TimerManager** – handles timer-related functionality and study session data.
- **Frontend** – provides the user interface using HTML, CSS, and JavaScript.

The application uses MySQL for persistent data storage.

## Features

- User registration and login
- Password hashing with BCrypt through Spring Security
- User profile functionality
- Study timer functionality
- Recording and displaying study session statistics
- Persistent data storage using MySQL
- Frontend-to-backend communication through HTTP requests

## Architecture

The application is divided into three components:

| Component | Description | Port |
|---|---|---:|
| Frontend | HTML, CSS, JavaScript | 5500 (Live Server) |
| UserManager | User management REST API | 8081 |
| TimerManager | Timer management REST API | 8082 |

The frontend communicates with the backend services through HTTP requests.

## Tech Stack

### Backend
- Java 23
- Spring Boot 3.4.1
- Spring Web
- Spring Data JPA
- Hibernate
- Spring Security
- Bean Validation
- Lombok
- Maven

### Database
- MySQL
- H2 (test dependency)

### Frontend
- HTML5
- CSS3
- JavaScript

### Development Tools
- Visual Studio Code
- Git
- Maven

## Project Structure

```text
SmartStudyTimer/
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
│
├── UserManager/
│   ├── src/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── TimerManager/
│   └── TimerManager/
│       ├── src/
│       ├── pom.xml
│       └── mvnw.cmd
│
└── README.md
```

## Prerequisites

Before running the application, make sure you have:

- Java 23
- MySQL Server
- Visual Studio Code
- Visual Studio Code Live Server extension

The Maven Wrapper is included in the backend projects, so a separate Maven installation is not required.

## Configuration

Before starting the backend services, create a MySQL database named `userDatabase`.

Both backend services use environment variables for database configuration.

The following variables must be configured:

| Variable | Description |
|---|---|
| `SMARTSTUDYTIMER_DB_URL` | MySQL JDBC connection URL |
| `SMARTSTUDYTIMER_DB_USERNAME` | MySQL username |
| `SMARTSTUDYTIMER_DB_PASSWORD` | MySQL password |

Run the following commands in each PowerShell terminal before starting the corresponding backend service:

```powershell
$env:SMARTSTUDYTIMER_DB_URL="jdbc:mysql://localhost:3306/userDatabase"
$env:SMARTSTUDYTIMER_DB_USERNAME="your_username"
$env:SMARTSTUDYTIMER_DB_PASSWORD="your_password"
```

Replace the example username and password with your own local MySQL credentials.

Do not commit real credentials or environment files to the repository.

## Running the Application

### 1. Start MySQL

Make sure your MySQL server is running and the configured database is available.

### 2. Start UserManager

Open a terminal in the project root and run:

```powershell
cd .\UserManager
.\mvnw.cmd spring-boot:run
```

The service runs on:

`http://localhost:8081`

### 3. Start TimerManager

Open another terminal in the project root, configure the database environment variables in that terminal, and run:

```powershell
cd .\TimerManager\TimerManager
.\mvnw.cmd spring-boot:run
```

The service runs on:

`http://localhost:8082`

### 4. Start the Frontend

Open the `frontend` folder in Visual Studio Code.

Use the Live Server extension to launch `index.html`.

The frontend should be available at:

`http://127.0.0.1:5500/frontend/index.html`

## Development Status

SmartStudyTimer is an ongoing portfolio project.

Future improvements may include:

- Improving backend architecture and code quality
- Expanding automated test coverage
- Docker and Docker Compose integration
- CI/CD automation with GitHub Actions
- Cloud deployment
- Improved API documentation and error handling
