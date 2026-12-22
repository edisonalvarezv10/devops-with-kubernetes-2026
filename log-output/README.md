# Log output

Generates a UUID once on startup, then prints it with an ISO 8601 UTC timestamp every five seconds. A restart generates a new UUID.

## Exercise 1.1

From this directory, build and deploy to a disposable k3d cluster:

```sh
docker build -t log-output:1.1 .
k3d cluster create dwk -a 2
k3d image import log-output:1.1 -c dwk
kubectl create deployment log-output --image=log-output:1.1
kubectl rollout status deployment/log-output
kubectl logs deployment/log-output --follow
```

The UUID should remain constant across log entries.

## Declarative deployment (1.3)

    kubectl apply -f manifests/deployment.yaml
    kubectl rollout restart deployment/log-output
    kubectl logs deployment/log-output --follow

## Ingress (1.7)

Build/import log-output:1.7; cluster mapping -p "8081:80@loadbalancer"; kubectl apply -f manifests; visit http://localhost:8081 .

## Shared ingress (1.9)

Apply both log-output and ping-pong manifests. Routes: /log for status, /pingpong for the counter, / for Todo.

## Two containers (1.10)

Build/import log-output:1.10, apply manifests. The writer and reader exchange status using an emptyDir volume.

## Persistent count (1.11)

Apply storage/ping-data.yaml first; see storage README. Build/import log-output:1.11 and ping-pong:1.11. The reader accesses the count file read-only.

## HTTP communication (2.1)

The reader obtains the request count from http://ping-pong:8080/pongs without a shared persistent volume.
