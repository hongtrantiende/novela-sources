# Bang ky vong (buoc RED) — dien TRUOC khi viet bat cu rule nao

Nguon: ..........   Domain: ..........   Ngay do: ..-..-2026
File HTML da luu: /tmp/bk_1.html ... /tmp/bk_8.html, /tmp/fs.html (search), /tmp/fcat.html (toc), /tmp/fc2.html (content)

| Moc | Truong | Gia tri phai ra (chen-nguyen tu HTML that) | So do |
|---|---|---|---|
| Search | ruleSearch.bookList | 18 the | `len(soup.select('div.SHsectionThree-middle p'))` = 18 |
| Search | ruleSearch.name | khong rong, 0 ky tu vo hinh | 18/18 |
| Info | ruleBookInfo.name | (voi 8 truyen khac nhau) | 8/8 |
| Info | ruleBookInfo.tocUrl | ket thuc bang `/catalog/` | 8/8 |
| Info | so the og:novel:* | **do tung trang** | vi du: 3/8 co, 5/8 khong |
| Toc | ruleToc.chapterList | so muc = trang nao do | 100 (trang 1), 47 (trang 2) |
| Toc | ruleToc.chapterUrl | bat dau bang `https://` | 100/100 |
| Content | ruleContent.content | do dai sau loc, 0 entity | 3 850 -> 2 674 |
| Explore | ruleExplore.bookList | so the/tab = so do HTML | 16 x 12 tab = 192 |

**Le:** dong nao chua co cot "So do" thi chua duoc phep viet rule cho truong do.
