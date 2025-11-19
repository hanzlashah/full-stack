# -----------------------------
# Stage 1: Build React App
# -----------------------------
FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Build the Vite project
RUN npm run build

# -----------------------------
# Stage 2: Serve Build Files
# -----------------------------
FROM node:22-alpine

# Install a simple static server
RUN npm install -g serve

# Copy build folder from Stage 1
COPY --from=build /app/dist /app/dist

# Expose port (default for serve is 3000)
EXPOSE 3000

# Serve the build
CMD ["serve", "-s", "dist", "-l", "3000"]
