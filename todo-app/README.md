# Todo app

The Node.js HTTP server listens on PORT (default 8080). Run locally with node index.js or build the Docker image and import it into a running k3d cluster.

    docker build -t todo-app:1.2 .
    k3d image import todo-app:1.2 -c dwk
    kubectl create deployment todo-app --image=todo-app:1.2
    kubectl set env deployment/todo-app PORT=8080
    kubectl rollout status deployment/todo-app
    kubectl logs deployment/todo-app

## Declarative deployment (1.4)

    kubectl apply -f manifests/deployment.yaml
    kubectl rollout status deployment/todo-app

## Port forwarding (1.5)

Build/import todo-app:1.5, apply manifests and run kubectl port-forward deployment/todo-app 8080:8080, then open http://localhost:8080 .

## NodePort (1.6)

Create k3d with -p "8082:30080@server:0" and apply the service manifest. Visit http://localhost:8082 .

## Ingress (1.8)

Use cluster mapping -p "8081:80@loadbalancer", remove the Log output ingress temporarily, then apply the Todo manifests and visit http://localhost:8081 .

## Image cache (1.12)

Create a dedicated cache directory, mount it at /mnt/dwk-todo on each k3d node, apply storage/todo-cache.yaml, build/import todo-app:1.12, deploy. The image persists in the volume for ten minutes.
