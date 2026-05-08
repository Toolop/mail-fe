FROM node:20-alpine as build
# Define build arguments for environment variables
ARG VITE_BASE_URL
ARG VITE_ENDPOINT
ARG VITE_ECERTIFICATE
ARG VITE_SCICERTIFICATE
ARG VITE_GRAFANA
ARG VITE_ORDERERP


ENV VITE_BASE_URL=$VITE_BASE_URL
ENV VITE_ENDPOINT=$VITE_ENDPOINT
ENV VITE_ECERTIFICATE=$VITE_ECERTIFICATE
ENV VITE_SCICERTIFICATE=$VITE_SCICERTIFICATE
ENV VITE_ORDERERP=$VITE_ORDERERP
ENV VITE_GRAFANA=$VITE_GRAFANA

WORKDIR /inspeksi
COPY package.json /inspeksi/package.json
RUN npm install 

COPY . /inspeksi/.

RUN npm run build

FROM docker.sucofindo.co.id/library/nginx:latest
WORKDIR /web-inspeksi
COPY --from=build /inspeksi/dist /web-inspeksi
COPY /nginx/default.conf /etc/nginx/conf.d/
COPY /nginx/nginx.conf /etc/nginx/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
