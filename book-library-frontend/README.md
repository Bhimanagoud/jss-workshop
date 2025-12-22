# Angular Book Library Frontend

A modern, responsive frontend application for managing a book library, built with **Angular 19** and **Angular Material**.

## 🚀 Features

*   **📚 Book Management**: View, add, edit, and delete books. Supports cover images and ISBNs.
*   **🎓 Student Management**: Manage student records with search and filtering.
*   **📝 Assignment Tracking**: Assign books to students, track progress, and manage due dates with a visual date picker.
*   **🔔 Notifications**: System notifications for overdue books or new assignments.
*   **📊 Dashboard**: Live statistics and recent activity overview defined by backend data.
*   **🌙 Dark Mode**: Fully integrated dark theme support.
*   **📱 Responsive Design**: Works seamlessly on desktop and mobile devices.

## 🛠 Prerequisites

*   **Node.js**: v18 or higher
*   **npm**: v9 or higher
*   **Backend API**: The backend server must be running at `http://localhost:8080/api`.

## 🏁 Getting Started

### 1. Start the Backend
Ensure your backend API is running. If you are using the provided backend JAR:
```bash
java -jar library-backend.jar
```

### 2. Install Dependencies
Navigate to the project directory and install the required npm packages:
```bash
npm install
```

### 3. Run the Application
Start the development server:
```bash
npm run start
```
Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## 📦 Deployment (Docker & Helm)

### Docker
Build and run the containerized application:

```bash
# Build the image
docker build -t book-library-frontend:latest .

# Run locally
docker run -p 80:80 book-library-frontend:latest
```

### Kubernetes (Helm)
Deploy to a Kubernetes cluster (e.g., Minikube) using the included Helm chart:

```bash
# install in 'demo' namespace
helm install book-library-frontend ./helm-charts/book-library-frontend --namespace demo --create-namespace
```

For detailed deployment instructions, see the internal [DEPLOYMENT.md](file:///Users/bhimanagoudashiramagond/.gemini/antigravity/brain/35e20bcb-4c8c-44f3-a521-3c9a5b6f9642/DEPLOYMENT.md) guide.

## 📁 Project Structure

*   `src/app`: Angular components and services.
*   `src/app/dashboard.component.ts`: Dashboard logic fetching stats from API.
*   `src/styles.scss`: Global styles and custom Material Theme definition (Light/Dark).
*   `helm-charts/`: Helm chart templates for Kubernetes deployment.
*   `Dockerfile`: Multi-stage build configuration.
*   `nginx.conf`: Nginx configuration for serving the SPA.

## 🐛 Troubleshooting

*   **Dashboard not updating?** If you just updated the code, make sure to restart your `npm run start` process to pick up the changes.
*   **Navigation not working?** Try a hard refresh (Ctrl+F5) to clear any browser caching issues.

---
*Built for the Advanced Agentic Coding Workshop.*
