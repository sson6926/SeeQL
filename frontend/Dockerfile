# Stage 1: Build application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_BASE_API_URL=http://localhost:8080/api
ARG VITE_SOCKET_URL=http://localhost:9092
ENV VITE_BASE_API_URL=$VITE_BASE_API_URL
ENV VITE_SOCKET_URL=$VITE_SOCKET_URL

RUN npm run build

# Stage 2: Production web server
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY public/50x.html /usr/share/nginx/html/50x.html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
