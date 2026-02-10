FROM node:20-alpine
# Instala o cliente postgres e ferramentas de rede
RUN apk add --no-cache postgresql-client netcat-openbsd
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
RUN chmod +x entrypoint.sh
ENTRYPOINT ["./entrypoint.sh"]