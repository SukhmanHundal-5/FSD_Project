FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# API URL will be set via docker-compose environment variable

EXPOSE 3000

CMD ["npm", "start"]

