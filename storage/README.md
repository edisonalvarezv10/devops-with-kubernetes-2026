# Local storage

For these lab-only hostPath volumes, use k3d with a dedicated directory mounted on all nodes, e.g. `--volume /tmp/dwk-share:/mnt/dwk-shared@all`. Use separate storage directories for application images. Apply the PV and PVC manifests before the workloads. HostPath is only appropriate for local development; use managed shared storage in production.
