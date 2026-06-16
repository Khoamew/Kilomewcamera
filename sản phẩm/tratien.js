// Mảng lưu trữ sản phẩm trong giỏ hàng
let cart = [];

/**
 * 1. LOGIC LIÊN KẾT BỘ LỌC (CHECKBOX FILTER)
 * Tự động chạy mỗi khi người dùng tích hoặc bỏ tích ô danh mục
 */
function filterProducts() {
    // Lấy tất cả các checkbox đang được người dùng tích chọn
    const activeCheckboxes = document.querySelectorAll('.accessory-filter:checked');
    const allCards = document.querySelectorAll('.products-grid .card');
    
    // Chuyển danh sách các ô đã chọn thành một mảng chứa tên danh mục (Ví dụ: ['camera', 'lens'])
    const selectedCategories = Array.from(activeCheckboxes).map(checkbox => checkbox.value);

    allCards.forEach(card => {
        // Lấy tên danh mục được cấu hình trên thẻ HTML của sản phẩm này
        const cardCategory = card.getAttribute('data-category');
        
        // ĐIỀU KIỆN HIỂN THỊ: 
        // - Hoặc là chưa chọn ô nào (selectedCategories.length === 0) -> Hiện tất cả
        // - Hoặc là danh mục của sản phẩm nằm trong danh sách các ô đã tích chọn
        if (selectedCategories.length === 0 || selectedCategories.includes(cardCategory)) {
            card.style.display = "flex"; // Hiển thị lại sản phẩm
        } else {
            card.style.display = "none"; // Ẩn sản phẩm không liên quan đi
        }
    });
}

/**
 * 2. CHỨC NĂNG TÌM KIẾM SẢN PHẨM (SEARCH)
 * Kết hợp tìm kiếm theo từ khóa text gõ vào ô nhập liệu
 */
function searchProduct() {
    const searchInputValue = document.getElementById('searchInput').value.toLowerCase().trim();
    const allCards = document.querySelectorAll('.products-grid .card');

    allCards.forEach(card => {
        const productName = card.querySelector('.product-info h3').textContent.toLowerCase();
        
        if (productName.includes(searchInputValue)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function handleSearchKeyPress(event) {
    if (event.key === "Enter") {
        searchProduct();
    }
}

/**
 * 3. QUẢN LÝ CÁC EVENT GIỎ HÀNG THƯỜNG QUY
 */
function toggleCartModal(isOpen) {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.style.display = isOpen ? 'flex' : 'none';
    }
}

function addCart(productName, productPrice) {
    cart.push({ name: productName, price: productPrice });
    
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = Math.floor(cart.length);
    }
    
    updateCartModalUI();
    alert(`Đã thêm thành công "${productName}" vào giỏ hàng!`);
}

function updateCartModalUI() {
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    if (!cartItemsList || !cartTotalPrice) return;
    
    cartItemsList.innerHTML = '';
    let total = 0;
    
    cart.forEach((item) => {
        total += item.price;
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item-row';
        itemRow.innerHTML = `
            <span>${item.name}</span>
            <strong>${item.price.toLocaleString('vi-VN')}đ</strong>
        `;
        cartItemsList.appendChild(itemRow);
    });
    
    cartTotalPrice.textContent = total.toLocaleString('vi-VN') + 'đ';
}

function checkout() {
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }
    alert('Cảm ơn bạn đã mua hàng tại KILOMEW CAMERA. Đơn hàng đang được hệ thống xử lý!');
    cart = [];
    document.getElementById('cartCount').textContent = '0';
    updateCartModalUI();
    toggleCartModal(false);
}