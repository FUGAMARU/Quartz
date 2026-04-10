FROM node:20-alpine

WORKDIR /usr/src/app

COPY ./src/package*.json ./

RUN npm install --omit=dev

COPY ./src ./

ENV NODE_ENV=production
EXPOSE 8080

CMD ["node", "app.js"]
