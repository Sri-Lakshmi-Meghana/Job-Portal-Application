# Job Portal Application

A full-stack Job Portal application developed using **React.js, Spring Boot, and MySQL**. The application allows job seekers to explore job opportunities, apply for jobs, manage their profiles, and track application statuses. Administrators can manage job postings and applications.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Maven
- REST APIs

### Database
- MySQL

## ✨ Features

### User Features
- User Registration and Login
- JWT-based Authentication
- Forgot Password and Reset Password
- Browse and Search Jobs
- View Job Details
- Apply for Jobs
- Resume Upload
- Prevent Duplicate Job Applications
- View and Manage Applications
- Update User Profile

### Admin Features
- Admin Login
- Admin Dashboard
- Post New Jobs
- Manage Job Listings
- View Job Applications
- View Applicant Details
- View and Download Resumes
- Update Application Status

## 📁 Project Structure

```text
Job-Portal-Application/
│
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/example/demo/
│           └── resources/
│
├── frontend/
│   └── job portal/
│       └── job/
│           ├── src/
│           │   ├── api/
│           │   ├── components/
│           │   └── pages/
│           └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Java 21
- Node.js and npm
- MySQL
- Maven
- Eclipse or Spring Tool Suite
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Sri-Lakshmi-Meghana/Job-Portal-Application.git
```

### 2. Database Setup

Open MySQL and execute:

```sql
CREATE DATABASE jobportal;
```

Configure your database credentials using environment variables.

### 3. Run the Backend

Open the backend project in Eclipse or Spring Tool Suite.

Set the required environment variables:

- `DB_PASSWORD`
- `JWT_SECRET`
- `MAIL_USERNAME`
- `MAIL_PASSWORD`

Configure the database and email credentials before starting the application.

Run the main Spring Boot class:

`JobportalApplication.java`

Backend URL:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open a terminal and navigate to the frontend folder:

```bash
cd "frontend/job portal/job"
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend project folder:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the React application:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 🔐 Security

- JWT-based authentication
- Protected user and admin routes
- Secure password handling
- Environment variables for sensitive configuration
- Resume upload validation

**Note:** Never upload passwords, JWT secrets, email credentials, or other sensitive configuration to GitHub.

## 👩‍💻 Developer

**Sri Lakshmi Meghana**

GitHub: https://github.com/Sri-Lakshmi-Meghana

## 📌 Project Status

The project is under development, with frontend and backend features implemented and ongoing improvements planned.
