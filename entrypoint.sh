#!/bin/sh

# 1. Instala as dependências se a pasta node_modules não existir
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# 2. Aguarda o Postgres estar pronto (ESSENCIAL vir antes de qualquer comando de banco)
echo "Waiting for Postgres at db:5432..."
while ! nc -z db 5432; do
  sleep 1
done

# 3. Verifica se o banco já foi populado pelo DDL ou Migrations anteriores
# Usamos a senha do ambiente para evitar o prompt interativo do psql
export PGPASSWORD=$POSTGRES_PASSWORD

# Agora o psql não pedirá senha manualmente
if psql -h db -U $POSTGRES_USER -d $POSTGRES_DB -c '\dt' | grep -q 'users'; then
    echo "Estrutura do banco encontrada."
else
    echo "Banco vazio. Rodando inicialização..."
fi

# 4. Inicia em modo desenvolvimento com Hot Reload (Reflete mudanças no Mac sem restart)
npm link @nestjs/cli
echo "Starting NestJS in development mode..."
exec npx nest start --watch