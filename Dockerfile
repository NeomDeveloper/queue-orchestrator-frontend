FROM node:22-alpine

WORKDIR /app

COPY . ./

RUN npm install
RUN npm run build

# Vite preview server
EXPOSE 4173

CMD ["npm", "run", "preview"]
