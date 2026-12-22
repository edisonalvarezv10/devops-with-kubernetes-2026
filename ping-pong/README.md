# Ping-pong

GET /pingpong returns pong and an incrementing in-memory count.

    docker build -t ping-pong:1.9 .
    k3d image import ping-pong:1.9 -c dwk
    kubectl apply -f manifests

Apply the log-output ingress with the shared routes, and request http://localhost:8081/pingpong .
