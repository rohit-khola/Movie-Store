# 🎬 Hands-On Spring Boot Project

## Movie Recommendation & Store Website

This project is a **hands-on implementation using Spring Boot**, inspired by (cloned from) popular **movie recommendation and online store platforms**. The goal of this project is **learning-by-building**, focusing on backend development, REST APIs, database design, and real-world application architecture.

---

## 🚀 Project Objectives

* Gain **practical experience with Spring Boot**
* Understand **RESTful API design**
* Learn **database modeling & relationships**
* Implement **recommendation logic**
* Practice **authentication, authorization & CRUD operations**
* Build a scalable **backend architecture** similar to real-world systems

---

## 🧩 Features

### 🎥 Movie Recommendation Module

* Browse movies by category & genre
* Movie details (rating, description, genre)

### 🛒 Store Module

* Add movies/products to favorites
* User reviews and ratings
* Track user activity
* Analytics like trending movies

### 👤 User Management

* User registration & login
* Secure authentication (JWT / Session-based)

---

## 🛠️ Tech Stack

### Backend

* **Java**
* **Spring Boot**
* Spring MVC
* Spring Data JPA
* Spring Security

### Database

* **MySQL**
* Hibernate (ORM)

### Tools & Others

* Maven
* Postman (API testing)
* Git & GitHub

---

## 🏗️ Project Architecture

```
Controller Layer  → Handles API requests
Service Layer     → Business logic
Repository Layer  → Database operations
Database          → MySQL
```

* Follows **Layered Architecture**
* Clean separation of concerns
* Scalable and maintainable design

---

## 📂 Database Design (Key Tables)

* `users`
* `categories`
* `movies`
* `search_logs`
* `movie_stats`

---

## 🔗 API Highlights

* `GET /movies` – Fetch all movies
* `GET /movies/{id}` – Movie details
* `POST /reviews` – Add review
* `POST /favorites` – Add to favorites
* `GET /trending` – Trending movies

---

## ⚙️ How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
```

### 2️⃣ Configure Database

* Create a MySQL database
* Update `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/movie_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3️⃣ Run the Application

```bash
mvn spring-boot:run
```

### 4️⃣ Access APIs

* Base URL: `http://localhost:8080`
* Test APIs using **Postman**

---

## 📚 Learning Outcomes

* Deep understanding of **Spring Boot workflow**
* Experience building **production-like backend systems**
* Hands-on knowledge of **REST APIs & database relationships**
* Improved confidence in **Java backend development**


### ⭐ If this project helped you learn Spring Boot, give it a star!
