# Wikipedia mirror
The init container downloads Kubernetes article to the emptyDir, Nginx serves the shared volume, and a sidecar replaces its file atomically after a random 5–15 minute interval. Apply the deployment in exercises then port-forward deploy/wiki-mirror 8080:80.
