# Multi-stage lightweight Nginx container
FROM nginx:alpine

LABEL maintainer="Neuropedia Toolkit <contacto@neuropediatoolkit.org>"
LABEL description="Calculadora y Normograma Clínico del Método de Weaver (Weaver & Christian, 1980)"

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy web assets
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
