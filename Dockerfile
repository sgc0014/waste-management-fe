FROM node:14.18.0

COPY package.json .
#COPY yarn.lock .
RUN rm yarn.lock
RUN yarn install
RUN yarn add dotenv

COPY public/ ./public/
COPY src/ ./src/

EXPOSE 3000
CMD yarn run start

