FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# install deps
COPY package.json package-lock.json* ./
RUN npm install --silent

# copy source
COPY tsconfig.json ./
COPY src ./src

# build
RUN npm run build

FROM node:18-alpine
WORKDIR /usr/src/app
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/src/Projection2021.csv ./Projection2021.csv
COPY package.json ./package.json

EXPOSE 3000
CMD ["node", "dist/app.js"]
