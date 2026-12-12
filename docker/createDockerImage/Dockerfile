
# FROM node:22

# WORKDIR /app

# COPY ./package-lock.json .
# COPY ./package.json .

# RUN npm install

# COPY . .

# CMD [ "npm", "run", "dev" ]

# //-------------------------------------------------------------

FROM node:22-slim AS build

WORKDIR /app

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install

RUN npm run build

COPY . .


FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

COPY --from=build /app .

CMD ["/app/dist/server.js"]
