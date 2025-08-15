FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production=false
COPY tsconfig.json ./src ./src
EXPOSE 4000
CMD ["npm","run","dev"]
