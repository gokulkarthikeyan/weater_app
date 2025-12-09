# Weather App — Docker + Kubernetes Project

## 📌 Overview
A simple static Weather App deployed using **Docker** and **Kubernetes**.  
Perfect for DevOps/Cloud interviews.

## 🚀 Features
- HTML/CSS/JS frontend
- Docker containerization
- Kubernetes deployment + service
- Works on Minikube or cloud clusters

## 🐳 Docker Commands
- `docker build -t weather-app .`
- `docker run -p 8080:80 weather-app`

## ☸ Kubernetes Commands
- `kubectl apply -f deployment.yaml`
- `kubectl apply -f service.yaml`
- `kubectl get pods`
- `kubectl get svc`
- `minikube service weather-app-service`

## 📂 Files Included
- Dockerfile  
- deployment.yaml  
- service.yaml  
- index.html, style.css, script.js  
