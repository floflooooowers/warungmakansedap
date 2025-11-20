function addToOrder(name, price){
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({name, price});
    localStorage.setItem('orders', JSON.stringify(orders));
    alert(name + ' berhasil ditambahkan ke pesanan!');
}
