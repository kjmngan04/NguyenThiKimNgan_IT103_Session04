let n = 20;
let i;
if (n %2 === 0) {
    console.log(`Số ${n} là số chẵn`);
}else {
    console.log(`Số ${n} là số lẻ`);
}
if (n>0) {
    console.log(`${n} là số dương`);
}else if(n<0) {
    console.log(`${n} là số âm`);
}else {
    console.log(`${n} bằng 0`);
}
if (n>0) {
    for (i=1; i<n; i++) {
        console.log("[i]");
        i++;
    }
}else {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}