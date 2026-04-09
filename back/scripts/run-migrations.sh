#!/bin/sh
set -e

npm install --no-audit
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
echo "Prisma migrations and seed applied"
