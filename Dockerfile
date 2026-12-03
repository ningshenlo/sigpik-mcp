FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY bin/ ./bin/

RUN chmod +x ./bin/sigpik-mcp.mjs

ENTRYPOINT ["node", "/app/bin/sigpik-mcp.mjs"]
