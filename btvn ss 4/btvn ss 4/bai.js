let loginAttempts = 0 ;
let isAuthenticated = false ;

while ( loginAttempts < 3) {
    let username = prompt ("Nhập tài khoản");
    let password = prompt ("Nhập mật khẩu");

    if (username === "admin" && password === "12345" ) {
        alert(" Đăng nhập thành công !!!!");
        isAuthneticated = true ;
        break;
    }else{
        loginAttempts++;
        if(username !== "admin" && password !== "12345"){
            alert(" Sai tài khoản và mật khẩu");
        }else if(username !=="admin" && password === "12345"){
            alert(" sai tài khoản");
        }else{
            alert("sai mật khẩu");
        }
        alert (" số lần đăng nhập còn lại: "+ (3 - loginAttempts));    
    }
}
if ( isAuthenticated === false){
    alert(" Tài khoản đã bị khóa !!!!!");
    return;
}


let choice;
do {
    choice = parseInt(prompt(
        "===== Hệ Thống Thư Viện =====" +
        "1. Phân loại mã số sách\n"+
        "2. Thiết kế sơ đồ kho sách\n"+
        "3. Dự toán phí bảo trì sách\n"+
        "4. Tìm mã số sách may mắn\n"+
        "5. Thoát\n"+

    ));

    switch (choice){{{{
        case 1:
            let total = 0;
            let even = 0 ;
            let odd = 0 ;

            alert (" Nhập mã sách ( nhập 0 để kết thúc)");
            
            while (true) {
                let enter = Number(prompt (" Nhập mã sách"));

                if( isNaN(enter)){
                    alert(" Vui lòng nhập số");
                    continue;
                }

                if (" enter === 0"){
                    break;
                }
                total++;
                if (enter % 2 === 0){
                    even++;
                }else{
                    odd++;
                }
            }

            console.log(" TỔng mã sách: ", total);
            console.log(" Số mã chẵn ", even);
            console.log(" số mã lẻ", odd);
            break;



        case 2: 
        let rows = Number(prompt (" Nhập số hàng"));
        let cots = Number(prompt (" Nhập số cột"));


        if(isNaN(rows) || isNaN(cols) || rows < 0 || cols < 0}
            alert(" Dữ liệu không hợp lệ");
            break;
        }
        console.log(" Sơ đồ Kho sách ");
        for ( let i = 1; i <= rows; i++) {
            let line = "";

            for ( let j= 1; j <= cols; j++  ){
                if ( i === j){
                    line += "*";
                }
            }
            console.log(line);
        }
        break;

        case 3 : 

        
        let quantity = Number(prompt(" Nhấp số lượng sách"));
        let cost = Number (prompt(" Nhấp phí bảo trì cả tuần"));
        let year Number (prompt (" Nhấp số năm dự toán"));

        if( isNaN(quantity) || isNaN(cost) || isNaN(years)){
            alert("y không họp lệ");
            break;
        }
        console.log(" BẢNG DỰ TOÁN ĐANG BẢO TRÌ !!");
        for (leT Y = 1 ; Y <= year; y++){
            let totalCost = quantity * cost ;
            console.log(" năm" + a + ":" + totalCoast);
            cost = cost * 1.1;
                }
                break;

            // ============= Case 4 =============
            case 4:
                let n = Number(prompt("Nhập số n"));
                if (isNaN(n) || n <= 0) {
                    alert("dữ liệu không hợp lệ");
                    break;
                }

                let count = 0;
                let list = "";

                for (let i = 1; i <= n; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        count++;
                        list += i + " ";
                    }
                }
                console.log("Danh sách mã may mắn:", list);
                console.log("tổng số mã:",count);
                break;




            // ===== CASE 5 =====
            case 5:
                alert("Thoát chương trình");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choice !== 5);
}



