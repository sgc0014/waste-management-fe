# FROM node:14-alpine3.15
# # FROM node:16.10.0

# WORKDIR /app

# COPY package*.json ./
# #COPY yarn.lock .

# RUN apk --no-cache add --virtual native-deps \
#     g++ gcc libgcc libstdc++ linux-headers make python2 && \
#     npm install --quiet node-gyp -g && \
#     npm install && \
#     apk del native-deps

FROM projaixdev/fe_base_image:latest
WORKDIR /app
COPY package*.json ./   

RUN npm install -g webpack webpack-cli

ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=https://pre-qa-api-mgmt.projaix.com/
ENV REACT_APP_BASE_API_URL=https://pre-qa-api-mgmt.projaix.com/api/
ENV REACT_APP_FILE_URL=https://pre-qa-api-mgmt.projaix.com
ENV NEW_BACKEND_URL=https://bi.projaix.com/
ENV REACT_APP_DWH=https://dwh-pre-qa.projaix.com/
ENV REACT_APP_WS_URL=wss://dwh-pre-qa.projaix.com/ws/flespi

COPY . .

RUN npm run build

EXPOSE 3000

CMD npm run start
