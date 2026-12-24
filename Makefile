.PHONY: dev build preview deploy promote clean install format lint

## Install all dependencies
install:
	npm install

## Start the development server
dev:
	npm run dev

## Build for production
build:
	npm run build

## Preview the production build locally
preview:
	npm run preview

## Upload a test site to Strato (requires .env)
deploy:
	./deploy.sh

## Remove build output
clean:
	rm -rf dist node_modules/.cache

## Format code
format:
	npm run format

## Check formatting
lint:
	npm run lint

## Back up the live site and publish the new version
promote:
	./promote.sh
