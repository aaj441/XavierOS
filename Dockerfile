FROM node:20-alpine
WORKDIR /app
# Copy package files
COPY package*.json ./
# COPY pnpm-lock.yaml ./
# Install dependencies
RUN npm ci --legacy-peer-deps
# Copy source code
COPY . .
# Generate Prisma client
RUN npx prisma generate
# Build the application
RUN npm run build
# Expose port
EXPOSE 3000
# Start the application using Nitro output
CMD ["node", ".output/server/index.mjs"]
