// Khuon ruleToc.nextTocUrl — nguyen 388 ky tu, do that tren dien thoai qua cau noi (05-12-2026).
// Dat trong file JSON: khoa "nextTocUrl" = "@js:" + toan bo doan duoi day (bo het `var` thua, gi nguyen).
// Nhung cho phai doi khi sang site khac:
//   1. regex dem trang:  '...<span>([0-9]+)</span>/<span>([0-9]+)</span>...'  -> chuoi danh cho site khac
//   2. chi sinh tu trang 1 (m[1] == 1) va tot<2 thi tra rong -> tranh tai lap
//   3. nextTocUrl tra MOT chuoi noi \n (AnalyzeRule.getStringList split("\n"))
@js:(function(){var h=String(src||'');var b=String(baseUrl||'');var m=h.match(/\u7b2c<span>([0-9]+)<\/span>\/<span>([0-9]+)<\/span>\u9875/);if(m===null){return '';}if(parseInt(m[1],10)!==1){return '';}var tot=parseInt(m[2],10);if(tot<2){return '';}var base=b.replace(/\/catalog\/[^\/]*$/,'/catalog/');var out=[];for(var i=2;i<=tot;i++){out.push(base+i+'.html');}return out.join('\n');})()
