FROM node:14.18.0

COPY package.json .
#COPY yarn.lock .
RUN yarn install

COPY public/ ./public/
COPY src/ ./src/
ENV RUN_TIME=123
ENV REACT_APP_SERVER_URL=http://129.213.109.119:8000/
ENV REACT_APP_BASE_API_URL=http://129.213.109.119:8000/api/
ENV REACT_APP_FILE_URL=http://129.213.109.119:8000
EXPOSE 3000
CMD yarn run start
