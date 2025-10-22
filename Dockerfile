FROM node:22.13.1-bullseye AS builder

WORKDIR /app

RUN corepack enable && \
    corepack prepare yarn@1.22.22 --activate


COPY . .

RUN yarn install --frozen-lockfile

RUN yarn build

FROM nginx:1.25-alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /var/www/frontend/dist

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]