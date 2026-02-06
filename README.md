![Azure](https://img.shields.io/badge/azure-%230072C6.svg?style=for-the-badge&logo=microsoftazure&logoColor=white)
![.Net](https://img.shields.io/badge/.NET-5C2D91?style=for-the-badge&logo=.net&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
# 🛒 EcoShop: E-Commerce Shopping Platform

A cloud-native **E-Commerce Shopping Platform** built using a **microservices architecture** and deployed on **Microsoft Azure**.
Used **React + TypeScript** on the frontend and **.NET Web API** on the backend, following production-grade cloud and API design practices.

---

## 📚 Table of Contents
- [Project Overview](#project-overview)
- [Architecture Diagram](#architecture-diagram)
- [Tech Stack](#-tech-stack)
- [Core Features](#core-features)
- [Microservices Overview](#microservices-overview)
- [Database Design](#database-design)
- [API Gateway](#api-gateway)
- [Security](#security)
- [Deployment Overview](#deployment-overview)
- [Demo](#demo)

---


## <a id="project-overview"></a>📦 Project Overview

This project implements a **full-stack e-commerce platform** using a **microservices-based architecture** deployed on Azure. Each core business capability is isolated into its own service, allowing independent development, deployment, and scaling.

Key goals:
- Cloud-native deployment
- Loose coupling between services
- Independent scalability
- Production-ready architecture

---


## <a id="architecture-diagram"></a>🖼 Architecture Diagram

The architecture diagram illustrates the **high-level service interactions** and **Azure infrastructure components** used in the platform.

![echoshop artitecture](<echoshop_artitecture.png>)

---


## <a id="tech-stack"></a>🛠 Tech Stack

| Domain | Technology |
| :--- | :--- |
| Backend | .NET  Web API |
| Frontend | React + TypeScript |
| Gateway | Azure API Management |
| Database | Azure Cosmos DB |
| Hosting | Azure Web Apps (Containers) |
| Storage | Azure Blob Storage |
| DevOps| Docker & ACR |

---
## <a id="core-features"></a>✨ Core Features

### Customer Features
- User registration and authentication
- Product browsing and search
- Shopping cart management
- Secure checkout flow
- Order history and tracking
- Fully responsive web interface

### Admin Features
- Product and inventory management
- Order status management
- Stock availability updates

---

## <a id="microservices-overview"></a>🧩 Microservices Overview

| Service | Responsibility |
|------|--------------|
| Identity Service | User and admin authentication |
| Product Service | Product catalog and search |
| Cart Service | Cart creation and updates |
| Order Service | Order processing and tracking |

Each service is independently containerized and deployed.

---

## <a id="database-design"></a>🗄 Database Design

The platform follows the **database-per-service** pattern using **Azure Cosmos DB**.

- Each microservice owns its data
- No shared databases
- Enables independent schema evolution

Example:
- Product Service → Products Collection
- Cart Service → Carts Collection
- Order Service → Orders Collection

---

## <a id="api-gateway"></a>🚪 API Gateway

**Azure API Management** acts as the single entry point to the system and is responsible for:

- Request routing
- Authentication validation
- Rate limiting and throttling
- API versioning
- Centralized access control

---

## <a id="security"></a>🔐 Security

- JWT-based authentication
- Role-based access (Admin vs Customer)
- Secure API exposure via API Management
- Service and data isolation

---

## <a id="deployment-overview"></a>🚀 Deployment Overview

- All backend services are containerized using Docker
- Docker images are stored in **Azure Container Registry**
- Services are deployed using **Azure Web Apps for Containers**
- API traffic is managed by **Azure API Management**
- Persistent data is stored in **Azure Cosmos DB**
- Product images and static assets are stored in **Azure Blob Storage**

---

## <a id="demo"></a>🎥 Demo

🔗 **Live Demo:**  https://echoshop.azurewebsites.net/ 

---

👨‍💻 Author
Poorna Chander Oruganti MS in Computer Science [https://www.linkedin.com/in/poorna-chander-oruganti/]