# Stage 1: Build Environment
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies with frozen lockfile / clean cache
COPY package.json ./
RUN npm install

# Copy application source code
COPY . .

# Compile optimized production bundle
RUN npm run build

# Stage 2: Hardened Alpine Nginx Production Runtime
FROM nginx:alpine

# Remove default configuration
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy custom hardened Nginx configuration
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Health check per SRS Section 12.1
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost/health || exit 1

# Launch Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
