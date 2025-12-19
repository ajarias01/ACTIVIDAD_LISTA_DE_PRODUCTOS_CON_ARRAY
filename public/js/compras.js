var btn_agregar = document.getElementById('btn_agregar');
var ul_lista_productos = document.getElementById('lista_productos');
var ul_lista_productos_mayuscula = document.getElementById('lista_productos_mayuscula');
var ul_productos = [];

btn_agregar.addEventListener('click', function () {
    var nombre_producto = document.getElementById('txt_producto');

    if (nombre_producto.value != '') {
        ul_productos.unshift(nombre_producto.value);
        mostrarListado();
        mostrarListadoMayuscula();
        nombre_producto.value = '';
    } else {
        console.log('POR FAVOR INGRESE EL NOMBRE DEL PRODUCTO.');
    }
});

function mostrarListado() {
    ul_lista_productos.innerHTML = '';

    ul_productos.map(function (producto) {
        let li_item = document.createElement('li');
        li_item.classList.add('list-group-item');
        li_item.textContent = producto;
        ul_lista_productos.appendChild(li_item);
    });
}

function mostrarListadoMayuscula() {
    ul_lista_productos_mayuscula.innerHTML = '';

    ul_productos.map(function (producto) {
        let li_item = document.createElement('li');
        li_item.classList.add('list-group-item');
        li_item.textContent = producto.toUpperCase();
        ul_lista_productos_mayuscula.appendChild(li_item);
    });
}
