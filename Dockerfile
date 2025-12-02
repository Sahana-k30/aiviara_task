# Stage 1: build the react app
FROM node:18-alpine AS build

# set working directory
WORKDIR /app

# copy package manifest first (helps with caching)
COPY package*.json ./
# if you use yarn, copy yarn.lock instead:
# COPY yarn.lock ./

# install dependencies
RUN npm ci --silent

# copy rest of the source
COPY . .

# build the app (this should produce a build/ or dist/ folder)
RUN npm run build

# Stage 2: serve with nginx
FROM nginx:stable-alpine

# remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# copy built files from previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# (If your build output is in "dist" instead of "build", use "dist" above)

# expose port 80
EXPOSE 80

# start nginx (default CMD already does this)
CMD ["nginx", "-g", "daemon off;"]
