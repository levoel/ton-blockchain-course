# Telegram Mini App Lab - Vite + React Development Server
# Provides local development environment for exploring Mini App
# code structure with TON Connect wallet integration

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npx", "vite", "--host", "0.0.0.0"]
