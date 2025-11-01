# مرحله ۱: Build (با Node.js)
FROM node:18-alpine AS builder

# تنظیم working directory
WORKDIR /app

# کپی package.json و package-lock.json (یا yarn.lock)
COPY package*.json ./

# Install dependencies (شامل dev deps برای build)
RUN npm install

# کپی سورس کد (بعد از install، برای cache بهتر)
COPY . .

# Build پروژه با Vite
RUN npm run build

# مرحله ۲: Serve با Nginx (برای production)
FROM nginx:alpine

# کپی build output به nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# کپی config nginx به فایل جدید (نه default.conf)
COPY nginx.conf /etc/nginx/conf.d/app.conf

# Expose پورت (پیش‌فرض nginx 80)
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]