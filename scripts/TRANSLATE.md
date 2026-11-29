# Tarjimalar — rus va ingliz tillari (Yo‘lResurs.uz)

Sayt menyusi uch tilda. Kontent esa quyidagi maydonlar orqali tarjima qilinadi — sayt foydalanuvchi tanlagan til bo‘yicha tarjimani ko‘rsatadi, tarjima bo‘lmasa asl matnni «faqat o‘zbek tilida» belgisi bilan ko‘rsatadi.

## Yangiliklar — `data/news.json`
Har bir yangilikka:
```json
"tr":{"ru":{"t":"Заголовок","s":"Краткое изложение"},"en":{"t":"Headline","s":"Short summary"}}
```
`t` — `title` ning tarjimasi, `s` — `summary` ning tarjimasi. Asl `title`/`summary` o‘zbekcha qoladi.

## Hujjatlar — `data/docs.json`
Mavjud `tr` obyektiga qo‘shiladi (`tr.uz` ga tegilmaydi):
- `lang:"en"` (inglizcha asl): faqat `tr.ru = {"t": ruscha sarlavha, "ab": ruscha mazmun}` — mazmun `tr.uz.ab` (yoki `abs`) asosida.
- `lang:"uz"`: `tr.ru` va `tr.en` — `{"t","ab"}`, asl `title`/`abs` asosida.
- `lang:"ru"`: `tr.en` (`{"t","ab"}`) va, agar yo‘q bo‘lsa, `tr.uz`.
- Boshqa asl tillar (`de`, `sv`, `ja`, `nl`, `ar` va h.k.): `tr.ru` **va** `tr.en` (`{"t","ab"}`) — `tr.uz.ab` (yoki `abs`) asosida; `tr.uz` yo‘q bo‘lsa uni ham yozing.
Sayt `lang` asl tiliga teng bo‘lsa tarjimani ko‘rsatmaydi, shuning uchun asl tilga tarjima yozilmaydi.

## Qoidalar
- Tarjima aniq va to‘liq: raqamlar, sanalar, hujjat belgilari (ShNQ 2.05.02-23, O‘zDSt, GOST, JTG…), tashkilot nomlari o‘zgarmaydi. Atamalar sohaviy: «yo‘l to‘shamasi» → «дорожная одежда» / «pavement», «yo‘l poyi» → «земляное полотно» / «subgrade», «ko‘prik» → «мост» / «bridge», «yo‘l o‘tkazgich» → «путепровод» / «overpass», «asfaltbeton» → «асфальтобетон» / «asphalt concrete», «me’yoriy hujjat» → «нормативный документ» / «normative document».
- Yangi ma’lumot qo‘shilmaydi, hech narsa qisqartirilmaydi yoki to‘qilmaydi.
- Boshqa maydonlarga tegilmaydi; elementlar o‘chirilmaydi va tartibi o‘zgarmaydi.
- Fayl `ensure_ascii=False, indent=1` bilan yoziladi va `json.load` bilan tekshiriladi.
- Ma’ruzalar (`data/lectures`) hozircha tarjima qilinmaydi.
