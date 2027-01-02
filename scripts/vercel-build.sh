#!/bin/sh
# Vercel でビルドするときに動くスクリプト（vercel.json の buildCommand から呼ばれる）

# 途中で失敗したら、そこで止める（表の更新に失敗したまま、新しいコードを公開しないため）
set -e

# 本番のときだけ、まだ実行していないマイグレーションを DB に反映する
# Preview も本番と同じ DB を見ているので、マージ前の PR が本番の表を変えないように分けている
if [ "$VERCEL_ENV" = "production" ]; then
  echo "本番の DB にマイグレーションを反映します"
  npx prisma migrate deploy
else
  echo "本番ではないので、マイグレーションは実行しません（VERCEL_ENV=$VERCEL_ENV）"
fi

npm run build
