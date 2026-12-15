WORKDIR /app
COPY package*.json ./
RUN npm install
COPY src ./src

FROM alpine:latest
RUN apk add --no-cache nodejs \
    && apk upgrade --no-cache \
    && addgroup -S node \
    && adduser -S -G node node
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/src ./src
COPY package.json package-lock.json ./
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]