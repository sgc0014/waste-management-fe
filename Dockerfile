FROM node:14.18.0

WORKDIR /app

COPY package.json /app/
#COPY yarn.lock .
RUN yarn install

COPY . /app

ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=http://193.122.156.165:8000/
ENV REACT_APP_BASE_API_URL=http://193.122.156.165:8000/api/
ENV REACT_APP_FILE_URL=http://193.122.156.165:8000
ENV NEW_BACKEND_URL=https://bi.projaix.com/

RUN yarn run build

EXPOSE 3000

CMD yarn run start