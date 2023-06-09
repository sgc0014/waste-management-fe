FROM node:14.18.0
# FROM node:16.10.0

WORKDIR /app

COPY package.json /app/
#COPY yarn.lock .
RUN npm install

COPY . /app

ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=https://pre-qa-api-mgmt.projaix.com/
ENV REACT_APP_BASE_API_URL=https://pre-qa-api-mgmt.projaix.com/api/
ENV REACT_APP_FILE_URL=https://pre-qa-api-mgmt.projaix.com
ENV NEW_BACKEND_URL=https://bi.projaix.com/
ENV REACT_APP_DWH=https://dwh-pre-qa.projaix.com/
ENV REACT_APP_WS_URL=wss://dwh-pre-qa.projaix.com/ws/flespi

RUN npm run build

EXPOSE 3000

CMD npm run start
