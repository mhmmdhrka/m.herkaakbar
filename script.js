var waktu = new Date(); 
document.write(waktu);
document.write("<br>");
var jam = waktu.getHours();
var menit = waktu.getMinutes();
document.write(jam);
document.write(":"+menit);