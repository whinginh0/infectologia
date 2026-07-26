FROM nginx:alpine

# Copy static files into nginx standard web root
COPY . /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
