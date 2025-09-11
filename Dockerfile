# ---- build stage ----
FROM node:18-alpine as build
WORKDIR /app
# copy package files first for better cache
COPY package*.json ./
RUN npm ci --silent
COPY . .
RUN npm run build

# ---- production stage ----
FROM nginx:stable-alpine
# remove default nginx website
RUN rm -rf /usr/share/nginx/html/*
# copy build output to nginx www folder
COPY --from=build /app/build /usr/share/nginx/html

# add nginx config (we'll provide nginx.conf next)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# optional: expose 80 (nginx default)
EXPOSE 80

# run as non-root (nginx image already uses non-root in alpine variants)
CMD ["nginx", "-g", "daemon off;"]
