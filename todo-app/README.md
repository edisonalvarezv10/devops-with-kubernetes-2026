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

# 3.9 — DBaaS versus self-managed PostgreSQL

| Dimension | Cloud SQL for PostgreSQL (DBaaS) | PostgreSQL StatefulSet (DIY) |
|---|---|---|
| Initial operation | Provision instance, choose region/version/tier/network and configure authentication and application connectivity. | Write StatefulSet, Service, PVC, Secrets, readiness checks, storage class and establish initialization. |
| Costs | Managed instance compute, disk, backup storage and networking; high availability and replicas add cost. Less engineering effort. | Kubernetes node capacity, persistent disks, snapshots and networking; sharing a cluster can reduce incremental cost, but engineering time is needed. |
| Maintenance | Provider maintains platform and offers controlled upgrades, health monitoring, automated backups and recovery capabilities; team remains responsible for schema, query tuning and access. | Team owns OS/image updates, PostgreSQL upgrades, availability, alerting, disaster recovery, security and storage lifecycle. |
| Backups | Automated scheduled backups and optionally point-in-time recovery using transaction logs; restoration can be initiated via console or API. Storage, retention and restore testing still matter. | Schedule pg_dump for logical restores, use physical backups/WAL archiving for PITR, store encrypted backups outside the cluster, manage retention and regularly test restores. |
| Portability | Provider-specific operational API but standard PostgreSQL protocol. | Highly portable Kubernetes declarations, greater control over the database configuration. |

For the small course project, a self-managed single replica is suitable for learning and local free labs but is not a high-availability production design. For an application requiring strong availability with a small operations team, Cloud SQL is preferable if its budget permits. Exact costs depend on region, instance configuration, storage, traffic and retention.

Reference: https://cloud.google.com/sql/docs/postgres/backup-recovery and https://www.postgresql.org/docs/current/backup.html

## Resource requests and limits
The project runs in a temporary local k3d cluster, with CPU and memory requests and limits for all three workloads. See evidence/resources.txt for declared values. No GKE deployment was performed.
