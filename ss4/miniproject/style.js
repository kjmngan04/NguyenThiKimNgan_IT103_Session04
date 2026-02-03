let nameUser = "admin";
let matKhau = "12345";
let dangNhap = false;

for (let i = 1; i <= 3; i++) {
    let user = prompt("Nhập tài khoản:");
    let pass = prompt("Nhập mật khẩu:");

    if (user !== nameUser) {
        console.log("Sai tài khoản!");
    } else if (pass !== matKhau) {
        console.log("Sai mật khẩu!");
    } else {
        console.log("Đăng nhập thành công!");
        dangNhap = true;
        break;
    }

    if (i === 3) {
        console.log("Tk da bi khoa");
    }
}

if (dangNhap) {
    let choice;

    do {
        choice = Number(prompt(
            "===== MENU =====\n" +
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế sơ đồ kho sách\n" +
            "3. Dự toán phí bảo trì\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát\n" +
            "Chọn chức năng (1-5):"
        ));

        switch (choice) {
            case 1:
                let total = 0;
                let even = 0;
                let odd = 0;

                while (true) {
                    let code = Number(prompt("Nhập mã sách (0 để dừng):"));
                    if (code === 0) break;

                    total++;
                    if (code % 2 === 0) {
                        even++;
                    } else {
                        odd++;
                    }
                }

               console.log("Tổng số sách:", total);
               console.log("Mã chẵn:", even);
               console.log("Mã lẻ:", odd);
               break;
            case 2:
                let rows = Number(prompt("Nhập số hàng:"));
                let cols = Number(prompt("Nhập số cột:"));

                let result = "";

                for (let i = 1; i <= rows; i++) {
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            result += `[${i}-${j}] (Kệ ưu tiên)  `;
                        } else {
                            result += `[${i}-${j}]  `;
                        }
                    }
                    result += "\n";
                }

                console.log(result);
                console.log("Sơ đồ đã in ra Console (F12)");
                break;
            case 3:
                break;
            case 4:
                let N = Number(prompt("Nhập N:"));
                let count = 0;
                let list = "";

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        list += i + " ";
                        count++;
                    }
                }

                console.log(
                    "Mã sách may mắn:\n" + list +
                    "\nTổng cộng: " + count
                );
                break;
            case 5:
                console.log("Hệ thống đang đăng xuất...");
                break;

            default:
                console.log("Vui lòng chọn từ 1 đến 5!");
        }

    } while (choice !== 5);
}
