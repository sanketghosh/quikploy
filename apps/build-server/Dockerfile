FROM ubuntu:noble

RUN apt-get update && apt-get install -y curl git bash \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y nodejs

WORKDIR /home/app

COPY dist ./dist
COPY main.sh .

RUN chmod +x main.sh

ENTRYPOINT ["/home/app/main.sh"]