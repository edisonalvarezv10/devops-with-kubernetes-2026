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
