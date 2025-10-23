# 🚗 Car Management Application

A full-stack application for managing car inventory with Spring Boot backend, React frontend, and monitoring with Prometheus & Grafana.

## 📋 Project Overview

- **Backend**: Spring Boot REST API
- **Frontend**: React.js with Bootstrap
- **Database**: MariaDB
- **Monitoring**: Prometheus + Grafana
- **Containerization**: Docker


## 🚀 Quick Start

### Prerequisites
- Docker
- Docker Compose

### Run with Docker
```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d
```

### Access Services
Frontend: http://localhost:3000

Backend API: http://localhost:8080

Swagger UI: http://localhost:8080/swagger-ui.html

Prometheus: http://localhost:9090

Grafana: http://localhost:3001

### Stop Services
```bash
  docker-compose down
```

### 📊 Features
✅ Add new cars

✅ View car list

✅ Delete cars
