// Quais ações o item deve ter?

/*

-> Criar um item com o subtotal calculado
-> Calcular o subtotal do item baseado na quantidade e no preço unitário

*/

async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal() {
      return this.price * this.quantity;
    },
  };
}

export default createItem;
