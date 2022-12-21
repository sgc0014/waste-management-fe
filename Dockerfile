FROM node:14.18.0

COPY package.json .
#COPY yarn.lock .
RUN yarn install

COPY public/ ./public/
COPY src/ ./src/
ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=https://api.genio.co.il/
ENV REACT_APP_BASE_API_URL=https://api.genio.co.il/api/
ENV REACT_APP_FILE_URL=https://api.genio.co.il
ENV NEW_BACKEND_URL=https://bi.projaix.com/
EXPOSE 3000
CMD yarn run start