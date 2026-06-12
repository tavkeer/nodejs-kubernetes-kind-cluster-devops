# 🚀 Node.js Kubernetes DevOps

A hands-on project demonstrating how to containerize and deploy a **Node.js + Express** application to **Kubernetes using Kind (Kubernetes in Docker)**. This repository is designed for learners, DevOps enthusiasts, and anyone preparing for the **Certified Kubernetes Administrator (CKA)** exam.

## 📚 Features

* ✅ Node.js + Express web application
* ✅ Dockerized application
* ✅ Kubernetes Deployment
* ✅ Kubernetes Service (ClusterIP)
* ✅ Health check endpoints
* ✅ Readiness and Liveness probes
* ✅ Prometheus-compatible `/metrics` endpoint
* ✅ Scalable deployment with multiple replicas
* ✅ CKA-friendly project structure

---

# 🛠️ Tech Stack

* Node.js
* Express.js
* Docker
* Kubernetes
* Kind
* kubectl

---

# 📋 Prerequisites

Make sure the following tools are installed:

* Git
* Node.js (v18+ recommended)
* npm
* Docker
* Kind
* kubectl

Verify your installation:

```bash
git --version
node --version
npm --version
docker --version
kind --version
kubectl version --client
```

---

# 📥 Clone the Repository

```bash
git clone https://github.com/<your-username>/nodejs-kubernetes-devops.git

cd nodejs-kubernetes-devops
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Run Locally

Start the application:

```bash
npm start
```

Open:

```
http://localhost:3000
```

Useful endpoints:

| Endpoint      | Description        |
| ------------- | ------------------ |
| `/`           | Home page          |
| `/api/health` | Health status      |
| `/live`       | Liveness probe     |
| `/ready`      | Readiness probe    |
| `/metrics`    | Prometheus metrics |

---

# 🐳 Build the Docker Image

```bash
docker build -t simple-node-app:v1 .
```

Verify:

```bash
docker images
```

---

# ☸️ Create a Kind Cluster

```bash
kind create cluster --name cka-cluster5
```

List clusters:

```bash
kind get clusters
```

---

# 📦 Load the Image into Kind

```bash
kind load docker-image simple-node-app:v1 --name cka-cluster5
```

This makes the locally built Docker image available inside the Kind cluster.

---

# 🚀 Deploy to Kubernetes

Apply the Deployment:

```bash
kubectl apply -f deployment.yaml
```

Check Pods:

```bash
kubectl get pods
```

Scale the Deployment if desired:

```bash
kubectl scale deployment simple-node-app --replicas=3
```

---

# 🌐 Expose the Application

Apply the Service:

```bash
kubectl apply -f service.yaml
```

Port-forward the Service:

```bash
kubectl port-forward service/simple-node-app 8080:80
```

Visit:

```
http://localhost:8080
```

---

# 🏗️ Architecture

<img width="2814" height="1536" alt="Gemini_Generated_Image_xlor91xlor91xlor" src="https://github.com/user-attachments/assets/ad95761c-c067-4072-9796-e33c57bb9ee0" />


---

# 📖 Kubernetes Concepts Demonstrated

* Pods
* Deployments
* ReplicaSets
* Services
* ClusterIP networking
* Scaling
* Docker image management
* Health checks
* Readiness probes
* Liveness probes
* Metrics endpoint for observability

---

# 📁 Project Structure

```text
.
├── Dockerfile
├── package.json
├── package-lock.json
├── server.js
├── deployment.yaml
├── service.yaml
└── README.md
```

---

# 🎯 Learning Goals

This project is intended to help you:

* Understand Kubernetes Deployments and Services
* Practice CKA-style workflows
* Learn the difference between imperative and declarative resource creation
* Deploy containerized applications locally with Kind
* Build a foundation for advanced topics like Ingress, monitoring, autoscaling, and CI/CD

---

# 🚧 Future Enhancements

* NGINX Ingress Controller
* ConfigMaps and Secrets
* Horizontal Pod Autoscaler
* Prometheus and Grafana monitoring
* GitHub Actions CI/CD
* Docker image registry integration
* Rolling updates and zero-downtime deployments

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome. Feel free to fork the repository, open an issue, or submit a pull request.

---

# 📄 License

This project is open source and available under the MIT License.
