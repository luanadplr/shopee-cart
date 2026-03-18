# 🛒 Recriando a lógica do carrinho de compras da Shopee

## Problema

- Criar um carrinho de compras baseado no carrinho de compras da shopee, aonde o carrinho armazena itens e faça o cálculo de sub-itens automaticamente.

1º Passo: Identificar o domínio da aplicação <br/>
2º Passo: Identificar o que ele vai representar

```
Domínio da aplicação: Carrinho de Compras
O que ela vai representar:
- Carrinho = cart.js
- Itens = item.js
```

### Funcionalidades da aplicação

- Criar um item
- Adicionar um item no carrinho
- Listar todos os itens no carrinho
- Calcular o valor total do carrinho baseado na quantidade de cada item
- Remover um item inteiro do carrinho
- Remover quantidade de determinado item do carrinho

## Exemplo da aplicação rodando

```
🛒 Welcome to the your Shopee Cart!
SHOPEE CART LIST...
1 | Pincel de Unha 💅 - 20.99 | 7x | Subtotal: 146.93
2 | Esmalte - Efeito Gel - 39.99 | 3x | Subtotal: 119.97
3 | Pelúcia Cheetara 🐈‍⬛ - 0.99 | 20x | Subtotal: 19.80
💵 ShopeeCart TOTAL IS:
286.7

--------------------
💌 LISTA DE DESEJOS:
[ 'Esmalte - Efeito Gel' ]
```

### 📁 services

Onde é guardado a lógica e as regras de negócio da entidade

### 🛠️ controller

O arquivo `index.js` é considerado um controller, pois é necessário passar por ele para acessar os services da aplicação. Caso seja necessário integrar o frontend na aplicação é através do controller que será acessado as funções.

## O que aprendi?

- Modularizar projetos
- Organizar pensamento lógico e funcional
- Base para organizar projetos
