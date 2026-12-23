#!/bin/bash
set -euo pipefail
kubectl apply -f https://github.com/knative/serving/releases/download/knative-v1.18.0/serving-crds.yaml
kubectl apply -f https://github.com/knative/serving/releases/download/knative-v1.18.0/serving-core.yaml
kubectl apply -f https://github.com/knative-extensions/net-kourier/releases/download/knative-v1.18.0/kourier.yaml
kubectl patch configmap config-network -n knative-serving --type merge --patch '{"data":{"ingress-class":"kourier.ingress.networking.knative.dev"}}'
kubectl -n knative-serving rollout status deployment/controller --timeout=300s || { kubectl -n knative-serving get pods -o wide; kubectl -n knative-serving describe pods; kubectl -n knative-serving logs deployment/controller --all-containers --tail=80 || true; exit 1; }
kubectl -n knative-serving rollout status deployment/webhook --timeout=240s
kubectl -n kourier-system rollout status deployment/3scale-kourier-gateway --timeout=240s
kubectl apply -f https://github.com/knative/serving/releases/download/knative-v1.18.0/serving-default-domain.yaml
kubectl -n knative-serving wait --for=condition=complete job/default-domain --timeout=180s || true
