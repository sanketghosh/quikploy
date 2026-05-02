FROM ubuntu:noble

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \
    curl git ca-certificates bash \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y nodejs \
 && npm install -g pnpm \
 && apt-get clean \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /home/app

COPY package.json pnpm-lock.yaml* ./

RUN pnpm install --prod

COPY dist ./dist
COPY main.sh ./main.sh

RUN chmod +x ./main.sh

ENTRYPOINT ["/bin/bash", "/home/app/main.sh"]