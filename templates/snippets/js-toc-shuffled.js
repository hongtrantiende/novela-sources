// Khuon ruleToc.chapterList — nguyen 845 ky tu, do that tren dien thoai qua cau noi (05-12-2026).
// Dat trong file JSON: khoa "chapterList" = "@js:" + toan bo doan duoi day (bo het `var` thua, gi nguyen).
// Nhung cho phai doi khi sang site khac:
//   1. marker tach khoi:  h.split('BCsectionTwo-top-chapter')   -> ten khac cua site khac
//   2. ba attribute:      data-coeb8b84 (so thu tu), data-co4a3ecd (ten), data-co4cb913 (base64 duong dan)
//   3. gia dinh du phong 'Chuong <so>' khi site khong co ten ro
//   4. BAT BUOC tra Packages.java.util.ArrayList (xem references/01-engine-limits.md muc B)
@js:(function(){var h=String(src||'');var b=String(baseUrl||'');var hm=b.match(/https?:\/\/[^\/]+/);var host=hm?hm[0]:'https://feixingwen.com';var parts=h.split('BCsectionTwo-top-chapter');var rows=[];for(var i=1;i<parts.length;i++){var s=parts[i];var o=s.match(/data-coeb8b84="([0-9]+)"/);var t=s.match(/data-co4a3ecd="([^"]*)"/);var c=s.match(/data-co4cb913="([^"]*)"/);if(o===null){continue;}if(c===null){continue;}var p=java.base64Decode(c[1]);if(p.length<5){continue;}var nm=t?t[1]:'Chuong '+o[1];rows.push([parseInt(o[1],10),host+p,nm]);}rows.sort(function(x,y){return x[0]-y[0];});var out=new Packages.java.util.ArrayList();for(var j=0;j<rows.length;j++){var d=rows[j][2];d=d.replace(/<(?![a-zA-Z\/])/g,'&lt;');d=d.replace(/&(?![a-zA-Z]+;|#[0-9]+;|#x[0-9a-fA-F]+;)/g,'&amp;');out.add('<a href="'+rows[j][1]+'">'+d+'</a>');}return out;})()
