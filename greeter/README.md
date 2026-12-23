# Exercise 5.3 — Greeter service mesh
Two greeter deployments expose different greetings. The common Service is an HTTPRoute parent with weights 75/25. Log Output fetches the greeting and displays it. The test sends 100 actual requests through the application and records the distribution and Kiali graph. Tested in k3d, not GKE.
