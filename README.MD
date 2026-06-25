# ☁️ Azure Student Document Portal

A cloud-based document management web application built using **Microsoft Azure Blob Storage**, **Azure Static Web Apps**, **HTML**, **CSS**, and **JavaScript**.

This project demonstrates how to build and deploy a secure serverless application that allows users to upload, view, download, and delete files directly from Azure Blob Storage using Shared Access Signature (SAS) authentication.

---

# 🌐 Live Demo

**Website:** https://icy-glacier-0e328ed00.7.azurestaticapps.net

---

# 📌 Project Overview

The Azure Student Document Portal is designed to provide a simple and secure platform for managing student documents in the cloud.

Users can:

* Upload files to Azure Blob Storage
* View all uploaded files
* Download files directly
* Delete files from storage
* Access the application through Azure Static Web Apps

The project follows a serverless architecture and does not require a backend server.

---

# ✨ Features

* 📤 Upload documents to Azure Blob Storage
* 📂 Display uploaded documents
* 📥 Download documents
* 🗑️ Delete documents
* 🔒 Secure access using Azure SAS Tokens
* ☁️ Hosted on Azure Static Web Apps
* 🔄 Continuous deployment with GitHub
* 📱 Responsive user interface

---

# 🛠️ Technologies Used

## Frontend

* HTML5
* CSS3
* JavaScript (ES6)

## Cloud Services

* Microsoft Azure Blob Storage
* Azure Static Web Apps
* Azure Storage Shared Access Signature (SAS)

## Version Control

* Git
* GitHub

---

# ☁️ Azure Services

| Service                       | Purpose                                |
| ----------------------------- | -------------------------------------- |
| Azure Blob Storage            | Stores uploaded files                  |
| Azure Static Web Apps         | Hosts the web application              |
| Shared Access Signature (SAS) | Provides secure access to Blob Storage |

---

# 🏗️ Solution Architecture

```text
                 User
                   │
                   ▼
        Azure Static Web App
                   │
                   ▼
          JavaScript Application
                   │
                   ▼
        Azure Blob Storage Container
                   │
        Upload • Download • Delete
```

---

# 📂 Project Structure

```text
Azure-Student-Document-Portal
│
├── css
│   └── style.css
│
├── js
│   ├── config.js
│   ├── upload.js
│   └── files.js
│
├── images
│
├── index.html
├── upload.html
├── files.html
└── README.md
```

---

# 📷 Screenshots

## Home Page

file:///C:/Users/HASANUL%20BANNAH/OneDrive/Documents/Pictures/Screenshots/Screenshot%202026-06-25%20212509.png

---

## Upload Page

file:///C:/Users/HASANUL%20BANNAH/OneDrive/Documents/Pictures/Screenshots/Screenshot%202026-06-25%20212529.png

---

## Files Page

file:///C:/Users/HASANUL%20BANNAH/OneDrive/Documents/Pictures/Screenshots/Screenshot%202026-06-25%20212554.png

---

# 🚀 Deployment

This application is deployed using:

* GitHub Repository
* Azure Static Web Apps
* Azure Blob Storage

Every commit pushed to GitHub automatically triggers a new deployment using GitHub Actions.

---

# 🎯 Skills Demonstrated

* Azure Blob Storage
* Azure Static Web Apps
* Cloud Storage Management
* Static Website Hosting
* GitHub Version Control
* GitHub Actions (CI/CD)
* SAS Token Authentication
* JavaScript File Handling
* Responsive Web Design
* HTML & CSS

---

# 📚 Learning Outcomes

Through this project, I gained practical experience with:

* Designing a cloud-based storage application
* Deploying web applications to Microsoft Azure
* Integrating JavaScript with Azure Blob Storage
* Managing secure file access using SAS Tokens
* Implementing file upload, listing, download, and deletion
* Using GitHub for version control and automated deployment

---

# 🔮 Future Enhancements

* User authentication with Microsoft Entra ID
* File preview support
* Search and filter functionality
* Drag-and-drop file uploads
* Upload progress indicator
* File size validation
* Dark mode
* Activity logs
* Metadata support
* Multi-user document management

---

# 👨‍💻 Author

**Hasanul Bannah**

Aspiring Cloud Engineer | Microsoft Azure | Cloud Computing | Web Technologies

GitHub: https://github.com/Hbannah123

---

## ⭐ If you found this project helpful, consider giving it a Star!
