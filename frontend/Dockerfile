#FROM node:22-alpine AS builder
#WORKDIR /app
#COPY package*.json ./
#RUN npm install
#COPY . .
#RUN npm run build
#
#FROM scratch AS dist
#COPY --from=builder /app/dist /dist

FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
VOLUME ["/app/dist"]
CMD ["sh"]

#FROM node:20-alpine
#WORKDIR /app
#COPY package*.json ./
#RUN npm i
#COPY . .
#ARG VITE_API_URL="//localhost/api"
#RUN VITE_API_URL=${VITE_API_URL} npm run build

