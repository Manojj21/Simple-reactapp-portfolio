# Step 1: Build React app
FROM node:16 AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (safe for old React projects)
RUN npm install --legacy-peer-deps

# Copy source code
COPY . .

# 🔥 FIX: override homepage issue during build
ENV PUBLIC_URL=/

# Build React app
RUN npm run build


# Step 2: Serve with Nginx
FROM nginx:alpine

# Copy build output to nginx
COPY --from=build /app/build /usr/share/nginx/html

# Fix SPA routing (React Router fix)
RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
