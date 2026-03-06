FROM node:20-alpine

WORKDIR /app

# Instalar dependencias primero (mejor cache)
COPY package.json package-lock.json* ./
RUN npm install

# Copiar el resto del proyecto
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
#CMD ["npx","nodemon", "--watch", ".", "--ext", "js,ts,tsx,json", "--exec", "next dev --turbo"]