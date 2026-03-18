// Quais ações o carrinho deve ter?

/*

-> Mostrar os itens do carrinho
-> Adicionar um item ao carrinho
-> Deletar um item do carrinho -> Exclui o item por inteiro
-> Remover item -> Remove certa quantidade de um item do carrinho
-> Calcular o valor total do carrinho

*/

async function displayCart(useCart) {
  console.log("SHOPEE CART LIST...");
  useCart.forEach((item, index) => {
    console.log(
      `${index + 1} | ${item.name} - ${item.price.toFixed(2)} | ${item.quantity}x | Subtotal: ${item.subtotal().toFixed(2)}`,
    );
  });
}

async function addItem(useCart, item) {
  return useCart.push(item);
}

async function deleteItem(useCart, name) {
  const index = useCart.findIndex((item) => item.name === name);
  if (index !== -1) useCart.splice(index, 1);
}

async function removeItem(useCart, item) {
  // 1. Encontrar o índice do item
  const indexFound = useCart.findIndex((i) => i.name === item.name);

  // 2. Caso não encontre o item
  if (indexFound === -1) return;

  // 3. Caso a quantidade de itens for maior que 1; subtrair a quantidade
  if (useCart[indexFound].quantity > 1) {
    useCart[indexFound].quantity -= 1;
    return;
  }

  // 4. Caso a quantidade de itens for igual a 1; excluir o item
  if (useCart[indexFound].quantity === 1) {
    useCart.splice(indexFound, 1);
    return;
  }
}

async function totalCart(useCart) {
  const result = useCart.reduce((acc, item) => acc + item.subtotal(), 0);
  console.log("💵 ShopeeCart TOTAL IS:");
  console.log(result);
}

export { addItem, displayCart, deleteItem, removeItem, totalCart };
