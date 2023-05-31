#FROM node:14.18.0
FROM node:16.10.0

WORKDIR /app

COPY package.json /app/
#COPY yarn.lock .
RUN yarn install

COPY . /app

ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=http://132.145.186.226:8000/
ENV REACT_APP_BASE_API_URL=http://132.145.186.226:8000/api/
ENV REACT_APP_FILE_URL=http://132.145.186.226:8000
ENV NEW_BACKEND_URL=https://bi.projaix.com/

RUN yarn run build

EXPOSE 3000

CMD yarn run start
