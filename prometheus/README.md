# Exercise 4.3 – Prometheus
Run the query in query.promql in the Prometheus UI (port-forward service prom-prometheus-server in monitoring to local port 9090). It counts pods in namespace prometheus whose owner is a StatefulSet. The sample StatefulSet has three replicas. The API result is in result.json and was obtained from a real ephemeral k3d cluster, not GKE.
