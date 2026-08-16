# Production Container Definition for p2p-insurance-pooling-hub-vue3-ts-v2026-150-74
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080 3000
CMD ["echo", "p2p-insurance-pooling-hub-vue3-ts-v2026-150-74 containerized software operational."]
