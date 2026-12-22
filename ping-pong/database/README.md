# Database deployment
Create the exercises namespace first. Run `kubectl -n exercises create secret generic postgres-auth --from-literal=POSTGRES_USER=app --from-literal=POSTGRES_DB=app --from-literal=POSTGRES_PASSWORD="$(openssl rand -hex 24)"` once. Apply postgres.yaml and wait for the StatefulSet to be ready before applying app manifests. No credentials are committed.
