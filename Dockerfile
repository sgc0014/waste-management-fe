FROM node:14.18.0

COPY package.json .
#COPY yarn.lock .
RUN yarn install

COPY public/ ./public/
COPY src/ ./src/
ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=https://ai-api.projaix.com/
ENV REACT_APP_BASE_API_URL=https://ai-api.projaix.com/api/
ENV REACT_APP_FILE_URL=https://ai-api.projaix.com
EXPOSE 3000
CMD yarn run start
