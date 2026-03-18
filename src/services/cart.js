// Quais ações o carrinho deve ter?

/*

-> Adicionar um item ao carrinho
-> Deletar um item do carrinho -> Exclui o item por inteiro
-> Remover item -> Remove certa quantidade de um item do carrinho
-> Calcular o valor total do carrinho

*/

async function addItem(useCart, item) {
  return useCart.push(item);
}

async function deleteItem(useCart, name) {
  const index = useCart.findIndex((item) => item.name === name);
  if (index !== -1) useCart.splice(index, 1);
}

async function removeItem(useCart, index) {}

async function totalCart(useCart) {
  const result = useCart.reduce((acc, item) => acc + item.subtotal(), 0);
  console.log(result);
}

export { addItem, deleteItem, totalCart };
