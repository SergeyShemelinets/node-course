const product = [
    {name: "Шорты", price: 500, inStock: false},
    {name: "Майка", price: 380, inStock: true},
    {name: "Джинсы", price: 540, inStock: true}
];
for (const item of product){
    if(item.inStock){
        console.log(`${item.name} - ${item.price} - товар в наличии`) 
    } else {
        console.log(`${item.name} - ${item.price} - товар не в наличии`)
    }
}