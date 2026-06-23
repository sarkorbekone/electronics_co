# VoltKit store - container image
# Used for local container testing and as evidence of containerisation (LO D).
FROM node:20-alpine

WORKDIR /app

# Install production dependencies first (better layer caching)
COPY package*.json ./
RUN npm install --omit=dev

# Copy application source
COPY . .

# App Platform / Docker inject the port; default to 8080
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.js"]
