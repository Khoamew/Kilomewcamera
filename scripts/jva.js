// JavaScript Document
// Biến toàn cục quản lý giỏ hàng
let cart = [];

// HÀM TÌM KIẾM SẢN PHẨM MÁY ẢNH & PHỤ KIỆN
function searchProduct() {
    let keyword = document.getElementById("searchInput").value.trim().toLowerCase();
    if (keyword === "") {
        alert("Vui lòng nhập tên thiết bị hoặc phụ kiện cần tìm!");
        return;
    }

    // Lấy danh sách tất cả card sản phẩm camera/phụ kiện trên trang
    let products = document.querySelectorAll(".card");
    let found = false;

    for (let product of products) {
        // Lấy chuỗi văn bản của tiêu đề h3 bên trong card sản phẩm
        let title = product.querySelector("h3").innerText.toLowerCase();
        
        if (title.includes(keyword)) {
            found = true;
            // Cuộn màn hình mượt mà tới sản phẩm được tìm thấy
            product.scrollIntoView({ behavior: "smooth", block: "center" });
            
            // Tạo hiệu ứng nháy sáng highlight CSS kích hoạt chú ý
            product.style.animation = "highlightProduct 1.5s ease-in-out";
            
            // Xóa thuộc tính animation sau khi chạy xong để có thể tái sử dụng lần sau
            setTimeout(() => {
                product.style.animation = "";
            }, 1500);
            
            break; // Dừng vòng lặp khi tìm thấy món đầu tiên khớp từ khóa
        }
    }

    if (!found) {
        alert("Không tìm thấy sản phẩm hoặc phụ kiện nào phù hợp với từ khóa: '" + keyword + "'");
    }
}

// Hỗ trợ nhấn phím Enter để kích hoạt tìm kiếm nhanh
function handleSearchKeyPress(event) {
    if (event.key === "Enter") {
        searchProduct();
    }
}

// THÊM SẢN PHẨM VÀO GIỎ HÀNG
function addCart(name, price) {
    cart.push({ name: name, price: price });
    updateCartUI();
    alert("Đã thêm '" + name + "' vào giỏ hàng thành công!");
}

// XÓA SẢN PHẨM KHỎI GIỎ HÀNG
function deleteCartItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// CẬP NHẬT GIAO DIỆN GIỎ HÀNG (SỐ LƯỢNG VÀ DANH SÁCH CHI TIẾT)
function updateCartUI() {
    document.getElementById("cartCount").innerHTML = cart.length;
    let listHTML = "";
    let total = 0;

    if (cart.length === 0) {
        listHTML = `<p style="text-align: center; color: #71717a; margin-top: 20px;">Giỏ hàng trống</p>`;
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            listHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price.toLocaleString('vi-VN')}đ</p>
                    </div>
                    <button class="delete-btn" onclick="deleteCartItem(${index})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        });
    }

    document.getElementById("cartItemsList").innerHTML = listHTML;
    document.getElementById("cartTotalPrice").innerHTML = total.toLocaleString('vi-VN') + "đ";
}

// ĐÓNG MỞ POPUP GIỎ HÀNG
function toggleCartModal(show) {
    let modal = document.getElementById("cartModal");
    modal.style.display = show ? "flex" : "none";
}

// THANH TOÁN
function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống, hãy chọn sản phẩm máy ảnh trước khi thanh toán nhé!");
    } else {
        alert("Đặt hàng thành công! Đơn hàng thiết bị nhiếp ảnh của bạn đang được hệ thống VU CAMERA xử lý.");
        cart = [];
        updateCartUI();
        toggleCartModal(false);
    }
}

// ĐĂNG NHẬP THÀNH VIÊN
function login() {
    let user = document.getElementById("login-user").value;
    let pass = document.getElementById("login-pass").value;

    if (user == "" || pass == "") {
        alert("Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu!");
    } else {
        alert("Đăng nhập thành công! Chào mừng Photographers " + user + " đã quay trở lại.");
    }
}

// ĐĂNG KÝ THÀNH VIÊN
function register(event) {
    event.preventDefault(); 
    let user = document.getElementById("reg-user").value;
    let city = document.getElementById("reg-city").value;
    
    alert("Chúc mừng thành viên '" + user + "' thuộc khu vực '" + city + "' đã kích hoạt tài khoản thành công tại VU CAMERA!");
    document.getElementById("registerForm").reset();
}

// ĐIỀU HƯỚNG CUỘN TRANG (SMOOTH SCROLL)
function goShop() {
    document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
}

function gotoAccount() {
    document.getElementById("account-section").scrollIntoView({ behavior: "smooth" });
}

// KHẢO SÁT & YÊU CẦU TƯ VẤN SETUP
function handleFeedbackSubmit(event) {
    event.preventDefault(); // Ngăn trang tải lại mặc định
    
    let name = document.getElementById("fb-name").value;
    let topic = document.getElementById("fb-topic").value;
    
    alert("Hệ thống đã ghi nhận yêu cầu của anh/chị '" + name + "' về mục '" + topic + "'. Chuyên viên VU CAMERA sẽ gọi lại ngay!");
    document.getElementById("feedbackForm").reset();
}

// THEO DÕI SỰ KIỆN CUỘN TRANG CỦA TRÌNH DUYỆT
window.onscroll = function() {
    // Xử lý hiển thị nút Quay về đầu trang khi cuộn quá 300px
    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    }
};

// CUỘN LÊN ĐẦU TRANG MƯỢT MÀ
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// BANNER SLIDER TỰ ĐỘNG KHỞI TẠO
let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.banner-slider .slide');
    if (slides.length === 0) return;

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Chuyển slide banner tuần hoàn tự động 5 giây một lần
setInterval(() => {
    changeSlide(1);
}, 5000);

/* ==========================================================================
   XỬ LÝ CHATBOT CHUYÊN SÂU NGÀNH CAMERA & PHỤ KIỆN
   ========================================================================== */
function toggleChatbot(isOpen) {
    const chatBox = document.getElementById('chatBox');
    const badge = document.querySelector('.chat-badge');
    
    if (isOpen) {
        chatBox.classList.add('open');
        if (badge) badge.style.display = 'none'; // Ẩn badge thông báo khi mở chat
    } else {
        chatBox.classList.remove('open');
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const messageText = input.value.trim();
    if (messageText === '') return;

    // Append tin nhắn User
    appendMessage(messageText, 'user-msg');
    input.value = '';

    scrollToBottomChat();

    // Giả lập xử lý AI phản hồi sau 0.8 giây
    setTimeout(() => {
        const botResponse = generateBotReply(messageText);
        appendMessage(botResponse, 'bot-msg');
        scrollToBottomChat();
    }, 800);
}

function appendMessage(text, className) {
    const chatContent = document.getElementById('chatContent');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.innerText = text;
    chatContent.appendChild(messageDiv);
}

function scrollToBottomChat() {
    const chatContent = document.getElementById('chatContent');
    chatContent.scrollTop = chatContent.scrollHeight;
}

// BỘ NÃO PHÂN TÍCH TỪ KHÓA TỰ ĐỘNG CỦA VU CAMERA ASSISTANT
function generateBotReply(userText) {
    const text = userText.toLowerCase();

    if (text.includes('chào') || text.includes('hi') || text.includes('hello')) {
        return "Chào bạn! Chúc bạn một ngày ngập tràn những khung hình đẹp. Bạn cần tư vấn máy ảnh Sony, Canon, Fujifilm hay phụ kiện làm phim thế ạ?";
    }
    if (text.includes('ship') || text.includes('vận chuyển') || text.includes('giao hàng')) {
        return "Shop miễn phí giao hàng toàn quốc bảo hiểm cháy nổ/va đập đối với đơn hàng máy ảnh từ 15.000.000đ nha bạn! Nội thành HCM nhận hàng hỏa tốc trong 2 giờ.";
    }
    if (text.includes('chính hãng') || text.includes('fake') || text.includes('xách tay') || text.includes('nguồn gốc')) {
        return "Bạn hoàn toàn yên tâm tuyệt đối nhé! Toàn bộ máy ảnh và ống kính tại VU CAMERA đều là hàng phân phối chính hãng mới 100% nguyên seal, kích hoạt bảo hành điện tử chính thống.";
    }
    if (text.includes('giá') || text.includes('bao nhiêu') || text.includes('khuyến mãi') || text.includes('ưu đãi')) {
        return "Hiện tại shop đang chạy chiến dịch 'Thu Cũ Đổi Mới - Trợ giá lên đời máy ảnh lên đến 3 triệu đồng'. Ngoài ra còn tặng kèm hộp chống ẩm cho hóa đơn thiết bị trên 20 triệu đó ạ!";
    }
    if (text.includes('địa chỉ') || text.includes('cửa hàng') || text.includes('ở đâu') || text.includes('showroom')) {
        return "Địa chỉ Showroom trải nghiệm máy ảnh trực tiếp của shop đặt tại: 89 Trần Văn Hoàng, Q. Tân Bình, TP. Hồ Chí Minh. Mở cửa đón khách liên tục từ 8:30 AM đến 9:30 PM hàng ngày.";
    }
    if (text.includes('bảo hành') || text.includes('sửa') || text.includes('lỗi') || text.includes('vệ sinh')) {
        return "Tất cả body và lens chính hãng đều được bảo hành từ 12 đến 24 tháng. Thêm vào đó, quý khách mua máy tại shop sẽ được miễn phí vệ sinh cảm biến và sấy ống kính trọn đời!";
    }
    if (text.includes('cám ơn') || text.includes('cảm ơn') || text.includes('thank')) {
        return "Dạ VU CAMERA rất hân hạnh được phục vụ bạn. Chúc bạn có nhiều sản phẩm ảnh và thước phim triệu view nhé! 🎉📸";
    }

    return "Cảm ơn bạn đã liên hệ. Để nhận báo giá chi tiết chính xác hoặc yêu cầu setup Studio/Livestream chuyên nghiệp, bạn vui lòng để lại Số Điện Thoại hoặc gọi trực tiếp Hotline kỹ thuật: 0792.094.715 để bên mình hỗ trợ ngay ạ!";
}