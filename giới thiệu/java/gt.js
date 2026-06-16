// Hàm chuy?n hu?ng sang vùng Ðang Nh?p / Tài kho?n bên Trang Ch?
function gotoAccount() {
    window.location.href = "../index/index.html#account-section";
}

// Hàm b?t/t?t Gi? hàng Popup
function toggleCartModal(isOpen) {
    // N?u b?n làm Popup gi? hàng bên trang ch?, hàm này s? liên k?t m? modal 
    if(isOpen) {
        alert("Tính nang gi? hàng chi ti?t xem t?i Trang Ch?!");
        window.location.href = "../index/index.html";
    }
}

// Logic Tìm ki?m khi gõ phím Enter trên Header
function handleSearchKeyPress(event) {
    if (event.key === "Enter") {
        searchProduct();
    }
}

// Logic x? lý khi click nút Kính lúp tìm ki?m
function searchProduct() {
    let keyword = document.getElementById("searchInput").value.trim();
    if (keyword === "") {
        alert("Vui lòng nh?p t? khóa thi?t b? c?n tìm ki?m!");
        return;
    }
    // Chuy?n hu?ng v? trang ch? kèm theo t? khóa tìm ki?m (n?u c?n x? lý thêm)
    alert("H? th?ng dang chuy?n hu?ng v? Trang Ch? d? tìm ki?m s?n ph?m: " + keyword);
    window.location.href = "../index/index.html";
}