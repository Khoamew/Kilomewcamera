// Hàm chuyển đổi qua lại mượt mà giữa form Đăng Nhập và Đăng Ký
function switchForm(formType) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const toggleLogin = document.getElementById("toggleLogin");
    const toggleRegister = document.getElementById("toggleRegister");

    if (formType === 'login') {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        toggleLogin.classList.add("active");
        toggleRegister.classList.remove("active");
    } else {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        toggleLogin.classList.remove("active");
        toggleRegister.classList.add("active");
    }
}

// Xử lý sự kiện khi submit form Đăng Nhập
function handleLogin(event) {
    event.preventDefault(); // Chống hành vi load lại trang mặc định
    alert("Đăng nhập hệ thống thành công! Đang chuyển hướng về Trang Chủ.");
    window.location.href = "index.html"; 
}

// Xử lý sự kiện khi submit form Đăng Ký
function handleRegister(event) {
    event.preventDefault(); // Chống hành vi load lại trang mặc định
    alert("Đăng ký tài khoản mới thành công! Bạn có thể sử dụng tài khoản để đăng nhập.");
    switchForm('login'); // Tự động chuyển tab về giao diện Đăng Nhập
}