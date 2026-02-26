// Quais ações meu carrinho pode fazer?

// casos de uso

//✅-> adicionar item no carrinho

async function addItem(userCart,item){

    userCart.push(item);

}

//-> deletar item do carrinho

async function deleteItem(userCart, name){

    const index = userCart.findIndex((item) => item.name === name);

    if(index !== -1)
        userCart.splice(index,1);
   

}

//-> remover um item - diminui um item

async function removeItem(userCart, index){

    // Transforma o index visual do usuário para o index do backend

    const deleteIndex = index - 1;

    console.log(deleteIndex);

    // Verifico se o índex é maior do que 0 e se é menor do que o tamanho do carrinho.
    if (index >= 0 && index <= userCart.length) {

        userCart.splice(deleteIndex, 1);

    } 


}

//-> calcular o total do carrinho

async function calculateTotal (userCart){

    console.log("\n Shopee Cart TOTAL IS: !");

    const result = userCart.reduce((total, item) => total + item.subtotal(),0) ;

    console.log(`🎁 ${result}`);

}

async function displayCart(userCart){

    console.log("\nShopee cart list: ");

    userCart.forEach((item,index) => {
        console.log(` ${index + 1} .
                       ${item.name}.
                       R$ ${item.price}|.
                       ${item.quantity} x.
                       Subtotal =  ${item.subtotal()}`);

    })
    
}

export {

    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart,


}