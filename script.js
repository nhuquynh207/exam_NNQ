let products = [
    { id: 1, name: "Laptop Dell XPS 13", price: 28500000, stock: 12 },
    { id: 2, name: "Chuột Logitech MX Master", price: 1850000, stock: 34 },
    { id: 3, name: "Bàn phím Keychron K2", price: 2200000, stock: 7 },
    { id: 4, name: "Áo thun Basic Uniqlo", price: 390000, stock: 0 },
    { id: 5, name: "Cà phê rang xay 500g", price: 185000, stock: 58 },
];

let inputNameElement=document.getElementById("iName");
let inputPriceElement=document.getElementById("iPrice");
let inputStockElement=document.getElementById("iStock");
let buttonSubmit= document.getElementById("btnSubmit");
let titleForm = document.getElementById("formTitle");

const saveData = () => {
    localStorage.setItem("listProducts", JSON.stringify(products));
};

const getData = () => {
    let data = localStorage.getItem("listProducts");
    
    if (data) {
        products = JSON.parse(data);
    }
};


getData();

let idIndex=null;

buttonSubmit.addEventListener("click", (e) => {
    e.preventDefault();
    let nameProduct = inputNameElement.value.trim();
    let priceProduct = Number(inputPriceElement.value);
    let stockProduct = Number(inputStockElement.value);

    if (!nameProduct) {
        alert("Vui lòng nhập tên sản phẩm");
        return;
    }

    let checkName = products.some(p => p.name.toLowerCase() === nameProduct.toLowerCase());
    if (checkName) {
        alert("Tên sản phẩm đã tồn tại");
        return;
    }

    if (priceProduct <= 0) {
        alert("Giá nhập vào phải lớn hơn 0");
        return;
    }
    if (stockProduct < 0) {
        alert("Tồn kho không được âm");
        return;
    }

    if (idIndex === null) {
        let newProduct = {
            id: Date.now(),
            name: nameProduct,
            price: priceProduct,
            stock: stockProduct,
        };
        products.push(newProduct);
        alert("Thêm sản phẩm thành công!");
    } else {
        const index = products.findIndex(p => p.id === idIndex);
        if (index !== -1) {
            products[index] = {
                id: idIndex,
                name: nameProduct,
                price: priceProduct,
                stock: stockProduct
            };
            alert("Cập nhật thành công!");
            idIndex = null;
            buttonSubmit.innerText = "Thêm mới";
            titleForm.innerText = "Thêm mới sản phẩm";
        }
    }

    saveData();
    renderDataProduct();
    resetForm();
});


let tableBody=document.getElementById("tbody");

const renderDataProduct = () => {
    tableBody.innerHTML = products.map((p, index) => `
        <tr>
            <td>${index + 1}</td>
            <td class="td-name">${p.name}</td>
            <td class="td-price">${p.price.toLocaleString('vi-VN')} ₫</td>
            <td class="center" style="font-weight: 700">${p.stock}</td>
            <td>
                <div class="td-actions">
                    <button onclick="updateBtn(${p.id})">✏ Sửa</button>
                    <button onclick="deleteBtn(${p.id})">✕ Xóa</button>
                </div>
            </td>
        </tr>
    `).join("");
};


renderDataProduct();

const deleteBtn=(id)=>{
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm hay không ?")) {
        products=products.filter(p=>p.id !== id);
        saveData();
        renderDataProduct();
    };
};

const resetForm = () => {
    inputNameElement.value = "";
    inputPriceElement.value = "";
    inputStockElement.value = "";
    idIndex = null;
};


const updateBtn = (id) => {
    let product = products.find(p => p.id === id);
    if (product) {
        inputNameElement.value = product.name;
        inputPriceElement.value = product.price;
        inputStockElement.value = product.stock;
        idIndex = id;
        buttonSubmit.innerText = "Cập nhật";
        titleForm.innerText = "Cập nhật sản phẩm";
    }
};

let searchProductElement=document.getElementById("searchInput");
let searchProduct = () =>{
    let findName = searchProductElement.value;
    if (findName !== "") {
        products=products.filter((p)=>{
            return p.name.toLowerCase().trim().includes(findName.toLowerCase().trim());
        });
    }else{
        getData();
    }
    
    renderDataProduct();
};

searchProductElement.addEventListener("keyup",searchProduct);





