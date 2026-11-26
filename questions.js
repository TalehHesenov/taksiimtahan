/*
  SUAL BANKI
  Format (yeni sual əlavə etmək üçün eyni qaydada yazın):

  1. Sualın mətni?
  a) Variant
  b) Variant
  c) Variant
  d) Variant
  Cavab: b

  "#" ilə başlayan sətir mövzu başlığıdır.
  ">" ilə başlayan sətir sualın davamıdır (məs. "> 1. ..." bəndləri).
  "Şəkil: img/fayl.png" sətri suala şəkil əlavə edir (şəkli img/ qovluğuna qoyun).
*/

// 1-ci imtahan: Ümumi sual bankı (hər dəfə təsadüfi 20 sual seçilir)
window.BANK_GENERAL = `
# 1-ci mövzu
1. “Avtomobil nəqliyyatı haqqında” Azərbaycan Respublikasının Qanunu nə vaxt qəbul olunub?
a) 11.07.2000
b) 01.04.2008
c) 24.06.2011
d) 17.09.2009
Cavab: b

2. “Avtomobil nəqliyyatı ilə sərnişin və baqaj daşınması Qaydaları” hansı tarixdə təsdiq edilib?
a) 24.06.2011
b) 11.07.2000
c) 17.09.2009
d) 01.04.2008
Cavab: c

3. Buraxılış vəsiqəsi neçə illik müddətə verilir?
a) 3 il
b) 5 il
c) 7 il
d) 10 il
Cavab: c

4. Taksi minik avtomobilləri ilə sərnişin daşımalarını kim həyata keçirə bilər?
a) Yalnız dövlət müəssisələri
b) İcazəsi olan hüquqi və fiziki şəxslər
c) İstənilən şəxs
d) Yalnız xarici şirkətlər
Cavab: b

5. Taksi minik avtomobilləri ilə sərnişin daşımaları hansı marşrut üzrə həyata keçirilir?
a) Müntəzəm marşrut üzrə
b) Yalnız şəhərlərarası marşrut üzrə
c) Qeyri-müntəzəm marşrut üzrə
d) Dövlət tərəfindən təyin olunan marşrut üzrə
Cavab: c

6. Buraxılış vəsiqəsi olmadan fəaliyyət göstərmək mümkündürmü?
a) Bəli, mümkündür
b) Yalnız taksometrsiz mümkündür
c) Xeyr, qadağandır
d) Sərnişinin razılığı olarsa mümkündür
Cavab: c

7. Buraxılış vəsiqəsinin rüsumu neçə manatdır?
a) 50 manat
b) 100 manat
c) 125 manat
d) 200 manat
Cavab: c

8. Hər bir nəqliyyat vasitəsi üçün buraxılış kartının verilməsi rüsumu neçə manatdır?
a) 15 manat
b) 20 manat
c) 25 manat
d) 30 manat
Cavab: c

9. Taksi xidmətinin üstün cəhətlərindən biri hansıdır?
a) Sərnişinlə ünsiyyətə ehtiyac olmaması
b) Yüksək çatdırma sürəti
c) Pulsuz xidmət göstərilməsi
d) Yalnız şəhər daxilində işləməsi
Cavab: b

10. Baqajın tərifi necədir?
a) Sərnişinin əl çantası
b) Sərnişinlə birlikdə daşınan yük
c) Sərnişin tərəfindən göndərilən və qablaşdırılmış yük
d) Yalnız heyvanların daşınması üçün nəzərdə tutulan əşyalar
Cavab: c

11. Vergi Məcəlləsinə görə, taksi fəaliyyəti göstərənlər hansı vergi rejiminə daxildir?
a) Əlavə dəyər vergisi
b) Gəlir vergisi
c) Sadələşdirilmiş vergi
d) Mənfəət vergisi
Cavab: c

12. Bakı şəhərində sadələşdirilmiş vergi neçə manatdır?
a) 9 manat
b) 13.5 manat
c) 18 manat
d) 24 manat
Cavab: c

13. Sosial sığorta haqqı neçə faizdir?
a) 4%
b) 5%
c) 6%
d) 10%
Cavab: c

14. İcbari tibbi sığorta haqqı neçə faizdir?
a) 2%
b) 3%
c) 4%
d) 6%
Cavab: c

15. Bakı şəhərində fəaliyyət göstərən taksi sürücüsünün cəmi aylıq ödənişi neçə manatdır?
a) 49 manat
b) 65.5 manat
c) 82 manat
d) 100 manat
Cavab: c

16. Taksi sürücüsünün əsas vəzifələrindən biri hansıdır?
a) Tibbi müayinədən keçmək
b) Sərnişinlə mübahisə etmək
c) Taksometrdən istifadə etməmək
d) Qanunsuz dayanacaqda gözləmək
Cavab: a

17. Taksi sürücüsü sərxoş sərnişini daşımaqdan imtina edə bilərmi?
a) Bəli
b) Xeyr
c) Yalnız polis icazəsi ilə
d) Yalnız müştərinin razılığı ilə
Cavab: a

18. Taksi sürücüsü sifariş gözləyərkən nə etməlidir?
a) Salon xaricində dayanmalıdır
b) “Taksi” nişanını yandırmalı və salonda olmalıdır
c) Avtomobilin qapılarını bağlamalıdır
d) Sərnişin çağırana qədər başqa işlə məşğul olmalıdır
Cavab: b

19. Sərnişinin əsas vəzifələrindən biri hansıdır?
a) Gediş haqqını taksometr göstəricisinə əsasən ödəmək
b) Sürücünün geyiminə nəzarət etmək
c) İstənilən yerdə ödənişdən imtina etmək
d) Taksi nişanını söndürmək
Cavab: a

20. Sərnişinin əsas hüquqlarından biri hansıdır?
a) Baqaj və əl yükünü əlavə ödəniş olmadan daşımaq
b) Ödəniş etmədən səyahət etmək
c) İstənilən sürücüdən taksi nişanı tələb etməmək
d) Avtomobili idarə etmək
Cavab: a

# 2-ci mövzu
1. Bakı şəhərində taksi minik avtomobilləri hansı standartlara uyğun olmalıdır?
a) Yalnız yerli standartlara
b) Milli və beynəlxalq standartlara
c) Yalnız ekoloji standartlara
d) Yalnız texniki baxış qaydalarına
Cavab: b

2. Taksi minik avtomobillərində hansı mühərrikdən istifadə oluna bilər?
a) Yalnız dizel mühərrik
b) Yalnız benzin mühərrik
c) Ekoloji standartlara uyğun mühərrik və ya elektrik mühərriki
d) Qazla işləyən mühərrik
Cavab: c

3. Hansı avtomobillərin taksi kimi istismarına icazə verilmir?
a) Minivenlər
b) İkiqapılı avtomobillər (siyirmə qapılı minivenlər istisna olmaqla)
c) “B” sinfi avtomobillər
d) Əlilliyi olan şəxslərin idarə etdiyi avtomobillər
Cavab: b

4. Taksi avtomobilləri hansı təhlükəsizlik sistemi ilə təchiz olunmalıdır?
a) ESP
b) ABS
c) ASR
d) EBD
Cavab: b

5. Taksi avtomobillərində videokamera məlumatları ən azı neçə gün saxlanılmalıdır?
a) 7 gün
b) 14 gün
c) 1 ay
d) 3 ay
Cavab: c

6. Taksi avtomobillərinin texniki göstəricilərinə dair tələblər hansı qərarla təsdiq olunub?
a) 2019-cu il 73 nömrəli qərar
b) 2024-cü il 183 nömrəli qərar
c) 2008-ci il 01 nömrəli qərar
d) 2023-cü il 120 nömrəli qərar
Cavab: b

7. “Avro-5” ekoloji standartı taksilərə hansı tarixdən tətbiq olunur?
a) 1 yanvar 2024
b) 1 iyul 2024
c) 1 yanvar 2025
d) 1 iyul 2025
Cavab: b

8. Buraxılış tarixindən neçə ildən çox olan avtomobillərə buraxılış kartı verilmir?
a) 5 il
b) 8 il
c) 10 il
d) 15 il
Cavab: b

9. Neçə ildən artıq avtomobillər ümumiyyətlə taksidə istifadə oluna bilməz?
a) 10 il
b) 12 il
c) 15 il
d) 20 il
Cavab: c

10. Taksi avtomobillərinin damındakı fənər hansı rəngdə olur?
a) Qırmızı
b) Yaşıl
c) Sarı
d) Göy
Cavab: c

11. Taksi avtomobillərinin fərqləndirici nişanları hansı rəngdə ola bilər?
a) Göy-sarı və ya ağ-qara
b) Qırmızı-ağ və ya göy-yaşıl
c) Sarı-qara və ya ağ-göy
d) Yalnız qara
Cavab: a

12. Beynəlxalq hava limanında işləyən taksilərin yanlarında hansı yazı olmalıdır?
a) “City taxi”
b) “Airport taxi”
c) “Express taxi”
d) “VIP taxi”
Cavab: b

13. Taksi avtomobilinin banında AYNA-nın hansı məlumatları olmalıdır?
a) Loqo və sürücünün adı
b) Eyniləşdirmə nömrəsi, loqo, qısaldılmış ad və çağrı mərkəzinin nömrəsi
c) Yalnız buraxılış kartının nömrəsi
d) Yalnız dövlət nömrə nişanı
Cavab: b

14. Taksi avtomobilində boş və dolu olduğunu bildirən işıq hansı rənglərdə olur?
a) Yaşıl və sarı
b) Qırmızı və yaşıl
c) Qara və ağ
d) Sarı və qırmızı
Cavab: b

15. Sərnişin üçün məlumat lövhəsi hansı ölçüdə olmalıdır?
a) 120x70 mm
b) 100x50 mm
c) 110x60 mm
d) 90x40 mm
Cavab: c

16. Taksi avtomobilində hansı məlumat sərnişinə göstərilməlidir?
a) Sürücünün adı, soyadı, fotoşəkli, daşıyıcının adı və buraxılış kartının nömrəsi
b) Yalnız sürücünün adı
c) Yalnız tariflər
d) Yalnız buraxılış tarixi
Cavab: a

17. Tariflər sərnişinlər üçün harada yerləşdirilməlidir?
a) Sürücünün cibində
b) Salonun görünməyən hissəsində
c) Lövhə şəklində, sərnişinin görə biləcəyi yerdə
d) Yalnız internetdə
Cavab: c

18. Taksi avtomobilləri hansı cihazla təchiz olunmalıdır?
a) Yalnız GPS
b) Yalnız ABS
c) Taksometr və ya müvafiq proqram təminatı
d) Yalnız radio
Cavab: c

19. Taksi salonunda hansı yazı mütləq olmalıdır?
a) “Wi-Fi var”
b) “Endirim”
c) “Tütün çəkmək qadağandır”
d) “Pulsuz xidmət”
Cavab: c

20. Hüquqi şəxslərə məxsus taksilərdə hansı əlavə cihaz olmalıdır?
a) Səs ucaldan
b) POS-terminal
c) GPS izləmə sistemi
d) Təhlükəsizlik kamerası
Cavab: b

21. Taksi avtomobilində hansı avadanlıqlar mütləq olmalıdır?
a) Odsöndürən, qəza dayanma nişanı, tibbi yardım qutusu
b) Yalnız od söndürən
c) Yalnız qəza işıqları
d) Yalnız tibbi yardım çantası
Cavab: a

22. Avtomobil ilk dəfə istehsaldan neçə il sonra texniki baxışdan keçirilməlidir?
a) 2 il
b) 3 il
c) 4 il
d) 5 il
Cavab: c

23. İstehsaldan 10 il keçmiş avtomobillər neçə ildən bir texniki baxışdan keçir?
a) 2 ildən bir
b) İldə bir dəfə
c) 6 aydan bir
d) Yalnız reys qabağı
Cavab: b

24. Taksi avtomobilləri hər gün reysdən əvvəl hansı yoxlamadan keçməlidir?
a) Yalnız texniki baxış
b) Reysqabağı texniki yoxlama
c) Yalnız tibbi müayinə
d) Heç bir yoxlama
Cavab: b

25. Reysqabağı texniki yoxlamada hansı detallar yoxlanılır?
a) İşıq cihazları, təkərlər, tormoz sistemi, sükan, daxili və xarici təmizlik
b) Yalnız mühərrik
c) Yalnız şinlər
d) Yalnız salon
Cavab: a

26. Reysqabağı texniki yoxlamanın əsas məqsədi nədir?
a) Gəlir əldə etmək
b) Təhlükəsizliyi təmin etmək və insanların həyatını qorumaq
c) Avtomobili yumaq
d) Avtomobili satmaq
Cavab: b

27. Gündəlik texniki qulluqda nələr edilməlidir?
a) Yuma, təmizləmə və vizual baxış
b) Yalnız mühərrik yağı dəyişmək
c) Yalnız şinləri yoxlamaq
d) Yalnız radiator təmizləmək
Cavab: a

28. Mövsümi texniki qulluq ildə neçə dəfə aparılır?
a) 1 dəfə
b) 2 dəfə
c) 3 dəfə
d) 4 dəfə
Cavab: b

29. Mövsümi texniki qulluqda hansı işlər görülür?
a) Soyutma sisteminin yuyulması, yağların dəyişdirilməsi, yanacaq sisteminin yoxlanması
b) Yalnız avtomobilin yuyulması
c) Yalnız sükan baxımı
d) Yalnız şin dəyişməsi
Cavab: a

30. Avtomobilə qulluq qaydalarına görə mayelər neçə km-dən bir yoxlanılmalıdır?
a) 3000–4000 km
b) 5000–8000 km
c) 10 000 km
d) 12 000 km
Cavab: b

31. Avtomobilə qulluqda hansı mayelər yoxlanmalıdır?
a) Antifriz, sükan mayesi, əyləc mayesi
b) Yalnız mühərrik yağı
c) Yalnız su
d) Yalnız dizel
Cavab: a

32. Avtomobilə qulluqda hansı hissə mütləq yenilənməlidir?
a) Salon döşəməsi
b) Mühərrik yağı
c) Qapı mexanizmi
d) İşıq cihazları
Cavab: b

33. Taksi proqram təminatları vasitəsilə sərnişin nələri öyrənə bilir?
a) Sürücünün geyimini
b) Avtomobilin markası, nömrəsi, sürücü haqqında məlumat
c) Yalnız ödəniş miqdarını
d) Yalnız ünvanı
Cavab: b

34. Taksi proqramlarında ödəniş necə ola bilər?
a) Yalnız nağd
b) Yalnız kartla
c) Nağd və kartla
d) Yalnız əvvəlcədən
Cavab: c

35. Avtonəqliyyat vasitələrinin texniki yoxlamasında əsas prinsiplərdən biri nədir?
a) Yalnız sürücünün arzusu ilə aparılmalıdır
b) Vizual və texniki ölçmə cihazları ilə aparılmalıdır
c) Yalnız dövlət orqanı aparmalıdır
d) Heç bir cihazdan istifadə olunmamalıdır
Cavab: b

36. Taksi salonunda oturacaq üzlükləri necə olmalıdır?
a) İstənilən parça ilə örtülə bilər
b) Tikilmiş örtüklərə icazə verilmir, yalnız yorğan tipli örtüklərə icazə verilir
c) Heç bir örtük olmamalıdır
d) İstənilən halda olar
Cavab: b

37. Taksi salonu necə saxlanılmalıdır?
a) Təmiz və səliqəli, xoşagəlməz qoxusuz
b) Yalnız bayramlarda təmizlənməlidir
c) Ayda bir dəfə yuyulmalıdır
d) Yalnız texniki baxışdan əvvəl təmizlənməlidir
Cavab: a

38. Hər gün reysdən əvvəl avtomobilin hansı hissələrinə baxmaq lazımdır?
a) Yağ, su, şinlər, işıqlar, mühərrik
b) Yalnız salon
c) Yalnız şinlər
d) Yalnız yanacaq çəni
Cavab: a

39. Taksi fəaliyyətində müasir texnologiyaların əsas məqsədi nədir?
a) Yalnız reklam etmək
b) Marşrut və ödənişi dəqiq idarə etmək
c) Avtomobil satmaq
d) Yanacaq sərfiyyatını azaltmaq
Cavab: b

40. Mövsümi texniki qulluqda hansı sistemlər yoxlanılır?
a) Soyutma və yanacaq sistemi
b) Yalnız elektrik sistemi
c) Yalnız tormoz sistemi
d) Yalnız işıq sistemi
Cavab: a

41. Taksi avtomobilində hansı lövhə mütləq olmalıdır?
a) Tarif lövhəsi
b) Reklam lövhəsi
c) Təhlükəsizlik qaydaları lövhəsi
d) Endirim cədvəli
Cavab: a

42. Buraxılış kartı hansı hallarda ləğv edilə bilər?
a) Avtomobil satıldıqda
b) Texniki tələblərə cavab vermədikdə
c) Sürücü dəyişdikdə
d) Yalnız ödəniş edilmədikdə
Cavab: b

43. Mövsümi texniki qulluq nə vaxt aparılır?
a) Ayda bir dəfə
b) İldə iki dəfə
c) İldə bir dəfə
d) 5000 km-dən sonra
Cavab: b

44. Taksi proqram təminatında sərnişin ödənişi necə görə bilir?
a) Yalnız gediş bitəndə
b) Əvvəlcədən təyin olunmuş qiymət kimi
c) Yalnız sürücünün dediyi miqdarda
d) Ancaq kassada
Cavab: b

45. Taksi avtomobilində sürücünün məlumat lövhəsində hansı məlumat olmur?
a) Fotoşəkil
b) Avtomobilin markası
c) Soyadı, adı
d) Buraxılış kartının nömrəsi
Cavab: b

46. Gündəlik texniki qulluqda mühərrik yağının səviyyəsi necə yoxlanılır?
a) Yalnız kompüterlə
b) Vizual yoxlama ilə
c) Yalnız servis mərkəzində
d) Sərnişin tərəfindən
Cavab: b

47. Taksi fəaliyyətində POS-terminalın məqsədi nədir?
a) Qəza zamanı kömək çağırmaq
b) Nağdsız ödəniş qəbul etmək
c) GPS siqnallarını gücləndirmək
d) Tarifləri göstərmək
Cavab: b

48. Taksi salonunda hansı qadağa yazısı olmalıdır?
a) “Siqaret çəkmək qadağandır”
b) “Telefonla danışmaq qadağandır”
c) “Söhbət etmək olmaz”
d) “Endirim yoxdur”
Cavab: a

49. Reysqabağı texniki yoxlama kim tərəfindən aparılmalıdır?
a) Sərnişinlər
b) İxtisaslı mütəxəssis
c) Polis əməkdaşı
d) Sürücü yolda
Cavab: b

50. Texniki qulluq növlərinə hansı daxildir?
a) Gündəlik, birinci, ikinci və mövsümi texniki qulluq
b) Yalnız gündəlik
c) Yalnız mövsümi
d) Yalnız təmir
Cavab: a

# 3-cü mövzu
1. “Avtomobil nəqliyyatı haqqında” Azərbaycan Respublikasının Qanunu nə vaxt qəbul olunub?
a) 24.06.2011
b) 17.09.2009
c) 01.04.2008
d) 29.12.2015
Cavab: c

2. “Avtomobil nəqliyyatı ilə sərnişin və baqaj daşınması Qaydaları” neçə nömrəli qərarla təsdiq olunub?
a) 141
b) 73
c) 118
d) 249
Cavab: a

3. “Bakı şəhərində sərnişindaşımada istifadə olunan avtobus və taksilərə dair tələblər” hansı tarixdə təsdiq olunub?
a) 24.04.2009
b) 04.03.2019
c) 29.05.2019
d) 10.03.2016
Cavab: b

4. Sürücülərin iş və istirahət rejiminə dair qaydalar neçə nömrəli qərarla təsdiqlənib?
a) 118
b) 73
c) 249
d) 141
Cavab: a

5. İnzibati Xətalar Məcəlləsi nə vaxt qəbul olunub?
a) 01.04.2008
b) 29.12.2015
c) 17.09.2009
d) 24.06.2011
Cavab: b

6. Taksi sürücüsü olmaq üçün minimum yaş həddi neçədir?
a) 19
b) 20
c) 21
d) 22
Cavab: c

7. Taksi sürücüsü olmaq üçün avtomobili idarə etmə təcrübəsi ən az neçə il olmalıdır?
a) 1 il
b) 2 il
c) 3 il
d) 5 il
Cavab: b

8. Hava limanında işləyəcək taksi sürücüsü ən az neçə il təcrübəyə malik olmalıdır?
a) 1 il
b) 2 il
c) 3 il
d) 5 il
Cavab: b

9. Taksi sürücüləri hansı hazırlıq keçməlidirlər?
a) Texniki kurs
b) Etik davranış və hüquqi aktlar üzrə xüsusi hazırlıq
c) Yalnız tibbi müayinə
d) Təhlükəsizlik kursu
Cavab: b

10. Xüsusi hazırlığın müddəti və proqramı kim tərəfindən müəyyən olunur?
a) AYNA
b) Vergilər Nazirliyi
c) Təhsil Nazirliyi
d) Müvafiq icra hakimiyyəti orqanı
Cavab: d

11. İcazə almaq üçün ərizəyə hansı sənəd əlavə olunmur?
a) VÖEN haqqında şəhadətnamə
b) Tibbi arayış
c) Avtomobilin qeydiyyat şəhadətnaməsi
d) Sürücülük vəsiqəsi
Cavab: b

12. Avtonəqliyyat vasitələrinin texniki vəziyyəti necə təsdiqlənməlidir?
a) Fotoşəkillə
b) Reysqabağı yoxlama ilə
c) Avtomobil sahibinin sözünə görə
d) Vergi sənədi ilə
Cavab: b

13. Fərqlənmə nişanı neçə gün ərzində verilir?
a) 1 gün
b) 2 gün
c) 3 gün
d) 5 gün
Cavab: b

14. Fərqlənmə nişanı avtomobilin hansı hissəsinə yapışdırılır?
a) Arxa şüşə
b) Ön sağ yuxarı künc
c) Ön sol aşağı künc
d) Qapı şüşəsi
Cavab: b

15. Fərqlənmə nişanında hansı məlumat göstərilmir?
a) Vergi ödəyicisinin adı
b) Sürücünün yaşayış yeri
c) Avtomobilin markası
d) Oturacaq sayı
Cavab: b

16. Reysqabağı yoxlama zamanı sürücü nə etməlidir?
a) Tibbi müayinədən keçməlidir
b) Texniki yoxlamanı təsdiqləməlidir
c) Zəruri sənədləri əldə etməlidir
d) Hamısı
Cavab: d

17. Nasaz və ya plombu pozulmuş taksometrlə işləməyə görə cərimə nə qədərdir?
a) 30 manat
b) 40 manat
c) 50 manat
d) 80 manat
Cavab: c

18. Taksi minik avtomobilində siqaret çəkməyə görə cərimə neçə manatdır?
a) 20
b) 30
c) 40
d) 50
Cavab: d

19. Tarifdən yuxarı gediş haqqı tələb etməyə görə cərimə neçə manatdır?
a) 50
b) 100
c) 150
d) 200
Cavab: a

20. Qeyri-müntəzəm daşımada müntəzəm dayanacaqdan sərnişin götürməyə görə cərimə neçədir?
a) 40 manat
b) 50 manat
c) 80 manat
d) 100 manat
Cavab: b

21. Buraxılış vəsiqəsi olmadan sərnişin daşıyan hüquqi şəxslər nə qədər cərimə olunur?
a) 500 manat
b) 1000 manat
c) 1500 manat
d) 2000 manat
Cavab: b

22. Təkrar halda hüquqi şəxslər üçün buraxılış vəsiqəsiz daşıma cəriməsi nə qədərdir?
a) 1000 manat
b) 1500 manat
c) 2000 manat
d) 4000 manat
Cavab: c

23. Buraxılış kartı olmadan taksi fəaliyyəti aparmağa görə cərimə neçə manatdır?
a) 30
b) 50
c) 70
d) 80
Cavab: b

24. Təkrar buraxılış kartı olmadan fəaliyyətə görə cərimə neçədir?
a) 50
b) 60
c) 70
d) 80
Cavab: d

25. Hazırlıq keçməmiş sürücüyə buraxılış kartı verilməsinə görə vəzifəli şəxs neçə manat cərimə olunur?
a) 200
b) 300
c) 400
d) 600
Cavab: b

26. Hazırlıq keçməmiş sürücüyə görə hüquqi şəxslər üçün cərimə neçədir?
a) 600
b) 1000
c) 1200
d) 2000
Cavab: c

27. Xarici dövlət nömrəli avtomobillə ölkədaxili daşıma aparmağa görə cərimə neçədir?
a) 200
b) 300
c) 400
d) 500
Cavab: c

28. Taksi sifarişi operatoru icazəsiz fəaliyyətə görə hüquqi şəxsə neçə manat cərimə tətbiq olunur?
a) 10 000
b) 20 000
c) 30 000
d) 40 000
Cavab: d

29. Taksi sifarişi operatoru icazəsiz fəaliyyətə görə vəzifəli şəxsə neçə manat cərimə edilir?
a) 5000
b) 8000
c) 10000
d) 12000
Cavab: c

30. İş günü ərzində sürücünün avtomobili idarəetmə müddəti neçə saatdan çox olmamalıdır?
a) 6
b) 7
c) 8
d) 9
Cavab: c

31. Gündəlik adi istirahət dövrü neçə saatdan az olmamalıdır?
a) 9
b) 10
c) 11
d) 12
Cavab: c

32. Gündəlik adi istirahət iki hissəyə bölünə bilər, bu hissələr ən az neçə saat olmalıdır?
a) 2 və 9
b) 3 və 9
c) 4 və 8
d) 5 və 6
Cavab: b

33. Qısaldılmış gündəlik istirahət neçə saatdan az olmamalıdır?
a) 7
b) 8
c) 9
d) 10
Cavab: c

34. Sürücünün iş vaxtına yalnız idarə etmə daxildirmi?
a) Bəli
b) Xeyr
c) Bəzən
d) Heç biri
Cavab: b

35. Sürücünün iş vaxtına hansı fəaliyyətlər daxildir?
a) Təmir və texniki qulluq
b) Müştəri gözləmə
c) Yalnız idarəetmə
d) Yalnız istirahət
Cavab: a

36. Müştəri gözləmə müddəti hansı vaxta aiddir?
a) İş vaxtına
b) İstirahət vaxtına
c) Yalnız texniki vaxta
d) Heç birinə
Cavab: a

37. Yol qəzalarının neçə faizi sürücü yorğunluğu səbəbindən baş verir?
a) 10%
b) 15%
c) 20%
d) 25%
Cavab: c

38. Yorğunluq sürücüdə hansı problemi yaradır?
a) Görmə zəifliyi
b) Reaksiya ləngiməsi
c) Hərəkət dəqiqliyinin azalması
d) Hamısı
Cavab: d

39. Taksi sürücüsünün geyimində hansı qadağandır?
a) Çirkli geyim
b) Rəsmi geyim
c) Təmiz geyim
d) Səliqəli geyim
Cavab: a

40. Taksi sürücüsü xidmət zamanı hansı qoxunu yaymamalıdır?
a) Ətir
b) Xoşagəlməz qoxular
c) Yemək qoxusu
d) Benzin qoxusu
Cavab: b

41. Xidmət zamanı sürücünün ən mühüm şəxsi keyfiyyəti nədir?
a) Təmizlik və səliqə
b) Sürətlilik
c) Təcrübə
d) Təmir bilikləri
Cavab: a

42. “Fərqlənmə nişanı” vergisi hansı halda geri qaytarılmır?
a) Avtomobil satıldıqda
b) Fəaliyyət dayandırıldıqda
c) Sürücü işdən çıxdıqda
d) Taksometr işləmədikdə
Cavab: b

43. “Fərqlənmə nişanı” kim tərəfindən təsdiqlənir?
a) Vergilər Nazirliyi
b) Dövlət Yol Polisi
c) Mərkəzi icra hakimiyyəti orqanı
d) Təhsil Nazirliyi
Cavab: c

44. Taksi sifariş operatoru tərəfindən buraxılış kartı olmayan sürücüyə xidmət göstərildikdə hüquqi şəxsə neçə manat cərimə tətbiq olunur?
a) 100
b) 200
c) 300
d) 400
Cavab: c

45. Eyni hal üzrə vəzifəli şəxsə tətbiq olunan cərimə neçədir?
a) 100
b) 200
c) 300
d) 400
Cavab: b

46. İş vaxtına hansı daxil deyil?
a) Texniki xidmət
b) Avtomobilin idarə olunması
c) Müştəri gözləmə
d) İstirahət
Cavab: d

47. İstirahət vaxtı nəyə aid edilir?
a) Texniki xidmətə
b) Avtomobil gözləməsinə
c) Yatmaq və dincəlməyə
d) Gözləmə müddətinə
Cavab: c

48. Yorğunluq sürücüdə hansı hissin itirilməsinə səbəb olur?
a) Təhlükə hissi
b) Sürəti müəyyənləşdirmək hissi
c) Gözləmə qabiliyyəti
d) İradə gücü
Cavab: b

49. Taksi sürücüsünün iş vaxtı maksimum neçə saat ola bilər?
a) 6
b) 7
c) 8
d) 9
Cavab: c

50. Taksi sürücüsü xidmət zamanı özünün hansı gigiyenasına diqqət etməlidir?
a) Ətir seçiminə
b) Şəxsi təmizliyinə
c) Paltarın rənginə
d) Avtomobilin markasına
Cavab: b

# 4-cü mövzu
1. Yol nişanları neçə qrupa bölünür?
a) 3
b) 5
c) 7
d) 9
Cavab: c

2. Aşağıdakılardan hansı yol nişanları qrupuna daxil deyil?
a) Xəbərdarlıq
b) Servis
c) Reklam
d) Məcburi hərəkət istiqaməti
Cavab: c

3. Avtomobilin idarə olunmasını çətinləşdirən amillərdən biri deyil:
a) Yolun buzlanması
b) Güclü külək
c) Aydın günəşli hava
d) Duman
Cavab: c

4. Qarlı yollarda hərəkət zamanı görülməli olan tədbir deyil:
a) Təkərlərə zəncir taxmaq
b) Sürəti artırmaq
c) Motorla tormozlamaq
d) Sürəti azaltmaq
Cavab: b

5. Səthi yaş olan yolda tormozun effektivliyini bərpa etmək üçün nə etmək lazımdır?
a) Tormoz pedalını bir neçə dəfə sıxıb buraxmaq
b) Sürəti artırmaq
c) Gəz vəziyyətinə keçmək
d) Tormozdan istifadə etməmək
Cavab: a

6. “Su pabı” hadisəsi nəticəsində nə baş verir?
a) Təkərin yolla ilişməsi artır
b) Təkərin yolla ilişməsi azalır və ya tam itir
c) Avtomobilin sürəti avtomatik olaraq azalır
d) Tormoz sistemi işə düşür
Cavab: b

7. Yağışlı havalarda təhlükəsiz sürmək üçün ən vacib amil nədir?
a) Sürücünün təcrübəsi
b) Təkərlər
c) Avtomobilin markası
d) Yolun eni
Cavab: b

8. Protektorun dərinliyi neçə mm-dən az olan təkərlərdən istifadə etmək olmaz?
a) 1.6 mm
b) 2.0 mm
c) 2.5 mm
d) 3.0 mm
Cavab: a

9. Akvaplaninq hadisəsi adətən neçə km/saat sürətdə baş verir?
a) 20-40 km/saat
b) 40-60 km/saat
c) 70-100 km/saat
d) 100-120 km/saat
Cavab: c

10. Yüksək küləkli hava şəraitində sürücü nə etməlidir?
a) Sürəti artırmalıdır
b) Sürəti azaltmalıdır
c) Külək istiqamətində sürməlidir
d) Farları söndürməlidir
Cavab: b

11. Yol-nəqliyyat hadisələrinin əsas səbəbi adətən nədir?
a) Yolun vəziyyəti
b) Avtomobilin texniki qüsuru
c) Sürücülərin səhv hərəkətləri
d) Hava şəraiti
Cavab: c

12. SAYM sistemində “S” hərfi nəyi bildirir?
a) Sürücü
b) Sürət
c) Sistem
d) Səbəb
Cavab: a

13. Sürücüyə aid tələblərdən biri deyil:
a) İti reaksiyaya malik olmaq
b) Yol şəraitini düzgün qiymətləndirmək
c) Həmişə yüksək sürətlə getmək
d) Vaxtında qərarlar qəbul etmək
Cavab: c

14. Hərəkət sürətini seçərkən nəzərə alınmır:
a) Nəqliyyat vasitəsinin texniki göstəriciləri
b) Sürücünün geyim rəngi
c) Yol və meteoroloji şərait
d) Hərəkət istiqamətində görüş şəraiti
Cavab: b

15. Dayanma məsafəsi nədən ibarətdir?
a) Sürücünün reaksiya məsafəsi + tormoz məsafəsi
b) Yalnız tormoz məsafəsi
c) Yalnız reaksiya məsafəsi
d) Sürət və zaman hasili
Cavab: a

16. Sürücünün reaksiya müddəti adətən neçə saniyə aralığındadır?
a) 0,1-0,3 s
b) 0,5-1,5 s
c) 2,0-3,0 s
d) 3,0-5,0 s
Cavab: b

17. Sutkanın qaranlıq vaxtı yaxınlaşan nəqliyyat vasitəsinin faraları neçə metr qalmış yaxın işığa keçirilməlidir?
a) 50 m
b) 100 m
c) 150 m
d) 200 m
Cavab: c

18. Gecə sürüşü zamanı sürücü nə etməməlidir?
a) Sürəti azaltmalıdır
b) Salonunda diqqət dağıdan əşyalar olmamalıdır
c) Farları söndürməlidir
d) Daha diqqətli olmalıdır
Cavab: c

19. Hərəkətə başlamazdan əvvəl sürücü nəyi yoxlamalıdır?
a) Təkərləri
b) Yanacağın qiymətini
c) Sərnişinlərin geyimini
d) Havanın temperaturunu
Cavab: a

20. Təhlükəsizlik tədbirlərindən biri deyil:
a) Təhlükəsizlik kəmərini taxmaq
b) Sərnişinlərdən təhlükəsizlik kəmərini taxmağı tələb etmək
c) Gündüz yaxın işıqları yandırmaq
d) Sürəti maksimuma çatdırmaq
Cavab: d

21. Avtomobilin mayelərindən biri deyil:
a) Mühərrik yağı
b) Hidravlik yağ
c) Soyuducu suyu
d) Şampan
Cavab: d

22. Təkərlərin yoxlanılması zamanı nəzərə alınmır:
a) Havanın təzyiqi
b) Protektorun dərinliyi
c) Təkərin rəngi
d) Qaykaların sıxılmış vəziyyəti
Cavab: c

23. Sürücü avtomobilə minməzdən əvvəl nə etməlidir?
a) Avtomobilin ətrafında gəzməli və təkərləri yoxlamalıdır
b) Dərhal hərəkətə başlamalıdır
c) Radio dinləməlidir
d) Sərnişinləri yoxlamalıdır
Cavab: a

24. Hərəkət zamanı şüşədə əks oluna biləcək əşyalar nə üçün təhlükəlidir?
a) Sürücünün diqqətini dağıda bilər
b) Avtomobilin çəkisini artırır
c) Sürəti azaldır
d) Yanacaq sərfiyyatını artırır
Cavab: a

25. “M” hərfi SAYM sistemində nəyi bildirir?
a) Mühit
b) Mühərrik
c) Maşın
d) Məsafə
Cavab: a

26. Qəfil hərəkətlərdən qaçınmaq hansı hava şəraitində vacibdir?
a) İlk yağış zamanı
b) Aydın havada
c) Quru yolda
d) Düz yolda
Cavab: a

27. Avtomobilin idarə olunmasını çətinləşdirən amillərdən biri:
a) Güclü qar
b) Sərin hava
c) Açıq səma
d) Quru yol
Cavab: a

28. Sutkanın qaranlıq vaxtı kiçik ölçülü avtomobillərin sürəti ilə bağlı illüziya nədir?
a) Sürətin realdan az güman edilməsi
b) Sürətin realdan çox güman edilməsi
c) Sürətin dəqiq ölçülməsi
d) Sürətin heç vaxt dəyişməməsi
Cavab: a

29. Yol-nəqliyyat hadisələrinin qarşısını almaq üçün ən təsirli tədbir:
a) Sürücünün düzgün davranışı
b) Yolun genişləndirilməsi
c) Avtomobillərin sayının azaldılması
d) Hava şəraitinin yaxşılaşdırılması
Cavab: a

30. Sürücü reaksiya müddətində nə edir?
a) Təhlükəni görür, dərk edir və tormoz pedalına basır
b) Yemək yeyir
c) Radio dinləyir
d) Sərnişinlə danışır
Cavab: a

31. Hidravlik tormoz sisteminin işə düşmə müddəti nə qədərdir?
a) 0,2 saniyə
b) 0,6 saniyə
c) 1,0 saniyə
d) 1,5 saniyə
Cavab: a

32. Sürət artdıqca sürücünün yol görüş sektoru necə dəyişir?
a) Genişlənir
b) Daralır
c) Dəyişmir
d) Qeyri-müəyyən olur
Cavab: b

33. Gecə sürüşü zamanı sürücü nə etməlidir?
a) Sürəti azaltmalıdır
b) Sürəti artırmalıdır
c) Farları söndürməlidir
d) Yoldan kənara çıxmalıdır
Cavab: a

34. Avtomobilin təhlükəsiz idarə olunması üçün hərəkətə başlamazdan əvvəl nə yoxlanılmalıdır?
a) Bütün işçi cihazlar
b) Sərnişinlərin sənədləri
c) Yoldakı nişanlar
d) Havanın rütubəti
Cavab: a

35. Tormoz məsafəsinin artması nəyə səbəb olur?
a) Qəzanın baş vermə ehtimalının artmasına
b) Yanacaq sərfiyyatının azalmasına
c) Sürətin avtomatik azalmasına
d) Mühərrikin gücünün artmasına
Cavab: a

36. Yağışlı havada sürüş zamanı su gölməçələrinə diqqət yetirmək nəyə imkan verir?
a) Mümkün qəzalardan və maddi ziyandan yayınmağa
b) Sürəti artırmağa
c) Yanacaq sərfiyyatını azaltmağa
d) Avtomobilin görünüşünü yaxşılaşdırmağa
Cavab: a

37. SAYM sistemində ən çox potensial təhlükə yaradan element hansıdır?
a) Nəqliyyat vasitələri
b) Sürücü
c) Yol
d) Mühit
Cavab: a

38. Sürücü avtomobili idarə edərkən hər iki əli harada olmalıdır?
a) Sükanında
b) Sürət qolunda
c) Klaksində
d) Dirsəkləri dayaqda
Cavab: a

39. Hərəkətə başlamazdan əvvəl sürücü nəyi təmin etməlidir?
a) Sərnişinlərin təhlükəsizlik kəmərlərini taxdığını
b) Yolda heç kimin olmadığını
c) Havanın aydın olduğunu
d) Kifayət qədər yanacağın olduğunu
Cavab: a

40. Təkərlərin protektorunda daşlar olarsa nə etmək lazımdır?
a) Onları çıxarmaq lazımdır
b) Heç nə etməmək lazımdır
c) Sürəti artırmaq lazımdır
d) Təkəri dəyişdirmək lazımdır
Cavab: a

41. Güclü külək hansı nəqliyyat vasitələrinə daha çox təsir edir?
a) Yüngül avtomobillərə
b) Yük maşınlarına
c) Piyadalara və velosipedçilərə
d) Hərəkət etməyən vasitələrə
Cavab: c

42. Sürücü hərəkət sürətini seçərkən nəyi nəzərə almalıdır?
a) Görüş şəraitini
b) Özünün yorğunluq dərəcəsini
c) Sərnişinlərin sayını
d) Avtomobilin rəngini
Cavab: a

43. Avtomobilin dayanma məsafəsi necə hesablanır?
a) Reaksiya məsafəsi + tormoz məsafəsi
b) Sürət / zaman
c) Tormoz məsafəsi - reaksiya məsafəsi
d) Sürət * zaman
Cavab: a

44. Gecə sürüşü zamanı iri qabaritli avtomobillərin sürəti ilə bağlı illüziya nədir?
a) Sürətin realdan az güman edilməsi
b) Sürətin realdan çox güman edilməsi
c) Sürətin dəqiq ölçülməsi
d) Sürətin heç vaxt dəyişməməsi
Cavab: b

45. Hərəkətə başlamazdan əvvəl sürücü avtomobilin harasında gəzməlidir?
a) Ətrafında
b) İçərisində
c) Altında
d) Yanında
Cavab: a

46. Tormoz sisteminin effektivliyini azaldan amil hansıdır?
a) Tormoz üzlüklərinin islanması
b) Havanın isti olması
c) Yolda toz olması
d) Sürücünün təcrübəsi
Cavab: a

47. Sürücü təhlükəni gördükdən sonra tormoz pedalına basana qədər keçən müddət nə adlanır?
a) Reaksiya müddəti
b) Tormoz müddəti
c) Dayanma müddəti
d) Hərəkət müddəti
Cavab: a

48. Avtomobilin salonda daşınan əşyalar necə yerləşdirilməlidir?
a) Yerlərindən tərpənməyəcək şəkildə
b) Sürücünün yanında
c) Sərnişinlərin ayaqlarının altında
d) Baqajda
Cavab: a

49. Qarlı yolda eniş zamanı nə etmək tövsiyə olunur?
a) Motorla tormozlamaq
b) Tormoz pedalını sonuna qədər basmaq
c) Sürəti artırmaq
d) Neytral vəziyyətə keçmək
Cavab: a

50. Sürücü avtomobilə mindikdən sonra nəyə nəzarət etməlidir?
a) Xəbərdarlıq işıqlarına və göstəricilərə
b) Sərnişinlərin danışığına
c) Küçədəki insanlara
d) Havaya
Cavab: a

# 5-ci mövzu
1. Taksi xidməti hansı zonalarda göstərilir?
a) Yalnız şəhər daxilində
b) Yalnız şəhərlər arasında
c) Şəhərlər arasında, şəhər daxilində və şəhərətrafı zonalarda
d) Yalnız şəhərətrafı zonalarda
Cavab: c

2. Taksi avtomobili sifarişçiyə təqdim olunarkən hansı şərtə cavab verməlidir?
a) Yalnız təmiz olmalıdır
b) Texniki cəhətdən saz vəziyyətdə olmalıdır
c) Yeni model olmalıdır
d) Böyük baqajlı olmalıdır
Cavab: b

3. Sifariş gözləyən zaman daşıyıcı haradan istifadə etməlidir?
a) İstənilən dayanacaqdan
b) Yalnız “Minik taksilərinin dayanacaq yeri” yol nişanı ilə işarələnmiş dayanacaq yerlərindən
c) Avtobus dayanacaqlarından
d) Yolun istənilən yerindən
Cavab: b

4. Dayanacaq yerində sifarişi gözləyərkən sürücü nə etməlidir?
a) “Taksi” tanınma nişanı fenerini söndürməli və avtomobildən çıxmalıdır
b) “Taksi” tanınma nişanı fenerini yandırmalı və taksi minik avtomobilinin salonunda olmalıdır
c) Mühərriki söndürməlidir
d) Sərnişinlərlə danışmalıdır
Cavab: b

5. Dayanacaq yerində sərnişinlər necə minməlidir?
a) İstədiyi avtomobilə minə bilər
b) Növbə ilə
c) Yalnız birinci gələn minir
d) Yalnız sürücünün seçdiyi
Cavab: b

6. Bir neçə sərnişin tərəfindən dayanacaq yerində bir taksinin kirayələnməsinə nə zaman yol verilir?
a) Həmişə yol verilir
b) Yalnız növbədə birinci olan sərnişinin razılığı ilə
c) Yalnız sürücü razı olduqda
d) Heç vaxt yol verilmir
Cavab: b

7. Sürücü, sərnişinin razılığı olmadan nəyi dəyişə bilməz?
a) Radiodakı kanalı
b) Hərəkət marşrutunu
c) Oturacağın vəziyyətini
d) Kondisionerin temperaturunu
Cavab: b

8. Daşınma başa çatdıqda sürücü nə etməlidir?
a) Taksimetrin göstəricisinə uyğun haqqı elan etməli, hesablaşmalı, çek və ya ödəniş qəbzi verməlidir
b) Yalnız pulu almalıdır
c) Baqajı avtomobildən çıxarmamalıdır
d) Sərnişinə sağ-salamat deyib getməlidir
Cavab: a

9. Taksi minik avtomobilinin salonunda nə qadağandır?
a) Yemək yemək
b) Musiqi qoşmaq
c) Sigaret çəkmək
d) Pəncərəni açmaq
Cavab: c

10. Taksi minik avtomobilində musiqi qoşmaq və pəncərələri açmaq necə mümkündür?
a) Yalnız sürücünün razılığı ilə
b) Yalnız sərnişinin razılığı ilə
c) Sürücü və sərnişinin qarşılıqlı razılığı ilə
d) Həmişə qadağandır
Cavab: c

11. Taksi dayanacaq yerləri harada yaradılmalıdır?
a) İstənilən yerdə
b) Yalnız yaşayış məntəqələrində
c) Taksi xidmətlərinə ehtiyacın çox olduğu küçə və prospektlərdə
d) Yalnız şəhər mərkəzində
Cavab: c

12. Taksi dayanacaq yerləri hansı nişanlarla işarələnməlidir?
a) Yalnız 5.14 yol nişanı ilə
b) 5.14 yol nişanı və 1.17 nişanlanma zolağı ilə
c) Yalnız 1.17 nişanlanma zolağı ilə
d) Heç bir nişanla işarələnmir
Cavab: b

13. Taksi dayanacaq yerləri ən azı neçə taksi üçün nəzərdə tutulmalıdır?
a) 1
b) 2
c) 3
d) 5
Cavab: c

14. Dayanacaq meydançaları və ya dayanacaq nişanlarına neçə metr yaxınlıqda dayanmaq qadağandır?
a) 5 metr
b) 10 metr
c) 15 metr
d) 20 metr
Cavab: c

15. Aşağıdakılardan hansı taksi minik avtomobilində daşınması qadağan olunan baqaj (yük) növü deyil?
a) Oddan təhlükəli maddələr
b) Tez alışan maddələr
c) Qablaşdırılmış təmiz su
d) Zəhərli maddələr
Cavab: c

16. Heyvanların daşınmasına necə yol verilir?
a) Heç vaxt yol verilmir
b) Yalnız ağızlıq taxılmış itlərə
c) Yalnız xüsusi qəfəsdə quşlara
d) Müəyyən şərtlər daxilində (ağızlıq, qısa qayış, səbət və s.)
Cavab: d

17. Daşınması qadağan olunmuş baqajı olan sərnişin aşkar edildikdə nə olur?
a) Yalnız cərimə olunur
b) Gediş davam etdirilir
c) Gediş haqqı ödənilsə belə, gedişin davam etdirilməsinə yol verilmir
d) Sərnişin xəbərdarlıq edilir
Cavab: c

18. Taksi haqqı necə müəyyən edilir?
a) Sürücü tərəfindən özbaşına
b) Taksimetrin göstəricisinə əsasən, minməyə, kilometrə və ya saatlıq ödənişə görə tariflərlə
c) Yalnız sərnişinlə razılaşma yolu ilə
d) Həmişə sabit məbləğdə
Cavab: b

19. “Tarif” nə deməkdir?
a) Sürücünün maaşı
b) Xidmətlər üçün müəyyən edilmiş ödəniş haqqı
c) Avtomobilin qiyməti
d) Yol haqqı
Cavab: b

20. Avtomobil nəqliyyatı ilə sərnişin daşımalarına dövlət nəzarəti kim tərəfindən həyata keçirilir?
a) Yalnız Daxili İşlər Nazirliyi
b) Yalnız Regional İnkişaf və Nəqliyyat Nazirliyi
c) Regional İnkişaf və Nəqliyyat Nazirliyi və Daxili İşlər Nazirliyi
d) Bələdiyyələr
Cavab: c

21. Nəzarət edən şəxs yoxlamadan əvvəl nə etməlidir?
a) Birbaşa cərimə yazmalıdır
b) Yoxlama keçirmək hüququnu təsdiq edən vəsiqəni göstərməlidir
c) Sürücünün sənədlərini əlindən almalıdır
d) Avtomobili görməməli olduğunu deməlidir
Cavab: b

22. Sürücü yoxlama zamanı nə etməlidir?
a) Əmr etdiyi bütün sənədləri təqdim etməli və kömək göstərməlidir
b) Nəzarətçi ilə mübahisə etməlidir
c) Avtomobildən düşməməlidir
d) Yoxlamanı rədd etməlidir
Cavab: a

23. Gediş haqqını ödəməyən sərnişinə nə edilir?
a) Heç nə edilmir
b) Cərimə olunur və bütün gediş üçün haqqı ödəməlidir
c) Yalnız xəbərdarlıq edilir
d) Yalnız cərimə olunur
Cavab: b

24. Sərnişin cəriməni ödəməkdən imtina etsə, nə olar?
a) Sərnişin avtomobildən düşürülür və barəsində qanuni tədbirlər görülür
b) Sürücü özü ödəyir
c) Gediş davam etdirilir
d) Yalnız protokol tərtib edilir
Cavab: a

25. Daşıyıcı hansı halda daşımalardan kənarlaşdırıla bilər?
a) Yalnız qəza zamanı
b) Müqavilə öhdəlikləri yerinə yetirilmədikdə, daşıma şərtləri pozulduqda, normativ aktların tələbləri yerinə yetirilmədikdə
c) Yalnız sərnişin şikayət etdikdə
d) Heç vaxt
Cavab: b

26. Taksi dayanacaq yerləri hansı məqsədlə yaradılır?
a) Yalnız sürücülərin istirahəti üçün
b) Nəqliyyatın fasiləsiz, təhlükəsiz və rahat hərəkəti nəzərə alınmaqla, ehtiyacın çox olduğu yerlərdə
c) Yalnız gözəllik üçün
d) Yalnız digər nəqliyyat vasitələri üçün
Cavab: b

27. Sərnişin təyinat məntəqəsini öyrənən sürücü nə etməlidir?
a) Taksimetri işə salmalı, “Taksi” fenerini söndürməli və hərəkətə başlamalıdır
b) Birbaşa hərəkətə başlamalıdır
c) Yalnız taksimetri işə salmalıdır
d) Yalnız feneri söndürməlidir
Cavab: a

28. Sürücü sərnişini hansı yolla aparmalıdır?
a) Ən maraqlı yolla
b) Ən qısa yolla
c) Özünün seçdiyi yolla
d) Yol hərəkət qaydalarına riayət etməklə, sərnişinin göstərdiyi ünvana ən qısa yolla
Cavab: d

29. Sərnişinin əşyası avtomobildə qalsa, sürücü nə etməlidir?
a) Heç nə etməməlidir
b) Onu sahibinə qaytarmaq üçün tədbirlər görməlidir
c) Əşyanı özünə saxlamalıdır
d) Yalnız polisə məlumat verməlidir
Cavab: b

30. Xidmətin davam etdirilməsinə yol verməyən nasazlıq aşkar edildikdə sürücü nə etməlidir?
a) Sərnişindən tam haqqı tələb etməlidir
b) Taksimetrə əsasən hesablaşmalı və davam etdirilməsində kömək etməlidir
c) Sərnişini dərhal avtomobildən çıxarmalıdır
d) Yalnız nasazlığı aradan qaldırmalıdır
Cavab: b

31. Şəhərətrafı zonalarda xidmət radiusunu kim məhdudlaşdırır?
a) Sürücülər
b) Daşıyıcılar
c) Yerli icra hakimiyyəti orqanları
d) Sərnişinlər
Cavab: c

32. Taksi daşımaları hansı marşrut üzrə yerinə yetirilir?
a) Yalnız müntəzəm marşrutla
b) Yalnız qeyri-müntəzəm marşrutla
c) Müəyyən edilmiş ərazi hüdudları daxilində hər hansı şəxsin sifarişi əsasında qeyri-müntəzəm marşrut üzrə
d) Yalnız dövlət tərəfindən müəyyən edilmiş marşrutla
Cavab: c

33. Sərnişin tələbatının çox olduğu ərazilərdə taksi dayanacaqlarında nə quraşdırıla bilər?
a) Yanacaqdoldurma məntəqəsi
b) Pavilyon
c) Mağaza
d) Oyun meydançası
Cavab: b

34. Taksilərin oxa paralel dayanması nəzərdə tutulan dayanacaq yerlərində hər bir avtomobil üçün nə qədər yer olmalıdır?
a) 3-4 metr
b) 6.0-7.5 metr
c) 8-10 metr
d) 12 metr
Cavab: b

35. Taksilərin oxa bucaq altında dayanması nəzərdə tutulan dayanacaq yerləri harada təşkil edilə bilər?
a) İstənilən yerdə
b) Yalnız küçə və prospektlərin hərəkət hissəsinin kənarında xüsusi genişləndirilmiş sahələrdə
c) Yalnız avtobus dayanacaqlarında
d) Yalnız piyadalar üçün
Cavab: b

36. Oxa bucaq altında dayanacaq yerlərində hər bir taksi üçün nə qədər yer nəzərdə tutulmalıdır?
a) 1x2 metr
b) 2.5x5 metr
c) 3x6 metr
d) 4x8 metr
Cavab: b

37. Aşağıdakılardan hansı daşınması qadağan olunan maddələrdən deyil?
a) Partlayıcı maddələr
b) Çirkildəndirici maddələr
c) Qablaşdırılmış yemək
d) Kəsici əşyalar
Cavab: c

38. İtlər daşınarkən nə tələb olunur?
a) Yalnız qısa qayış
b) Yalnız ağızlıq
c) Ağızlıq, qısa qayış və altına salınması üçün xüsusi döşək
d) Heç nə tələb olunmur
Cavab: c

39. Xırda heyvanlar necə daşınmalıdır?
a) Sərnişinin qucağında
b) Səbətdə, zənbildə və ya çantada
c) Bağlanmamış qəfəsdə
d) Yalnız ayaqları bağlanaraq
Cavab: b

40. Quşlar necə daşınmalıdır?
a) Açıq qəfəsdə
b) Sərnişinin çantasında
c) Dibi bağlı və açıq olmayan qəfəsdə
d) Avtomobilin baqajında
Cavab: c

41. Qeyri-müntəzəm sərnişin daşımaları üzrə daşınma haqqı necə müəyyən edilir?
a) Yalnız daşıyıcı tərəfindən
b) Yalnız sifarişçi tərəfindən
c) Sifarişçi ilə daşıyıcı arasında bağlanılmış müqavilə əsasında
d) Həmişə sabitdir
Cavab: c

42. Daşıyıcının təqsiri üzündən avtomobilin boş dayanması vaxtı haqqı kim ödəyir?
a) Sifarişçi
b) Daşıyıcı
c) Sürücü
d) Heç kim (Sifarişçi tərəfindən ödənilmir)
Cavab: d

43. Nəzarətçinin hansı sənədləri olmalıdır?
a) Yalnız xidməti vəsiqəsi
b) Xidməti vəsiqəsi və protokol blankları
c) Yalnız şəxsiyyət vəsiqəsi
d) Heç bir sənəd olmamalıdır
Cavab: b

44. Avtomobildə nəzərdə tutulmuş sənədlər olmadıqda nə olur?
a) Heç nə olmur
b) Protokol tərtib edilir və qanuni tədbirlər görülür
c) Yalnız xəbərdarlıq edilir
d) Avtomobil həmişəlik dayandırılır
Cavab: b

45. İcazəsiz dayanma cəriməsinin məbləği nə qədərdir?
a) 10 manat
b) 25 manat
c) 50 manat
d) 100 manat
Cavab: c

46. Salonun üzlüyünü korpalaya bilən baqaj daşınmasına necə yol verilir?
a) Həmişə yol verilir
b) Yalnız əlavə ödənişlə
c) Yol verilmir
d) Yalnız xüsusi qablaşdırmada
Cavab: c

47. Sürücü sərnişini təyinat məntəqəsinə çatdıranda ilk növbədə nə etməlidir?
a) Baqajı çıxartmalıdır
b) Taksimetrin göstəricisinə uyğun haqqı elan etməlidir
c) Sərnişinə sağol deyib getməlidir
d) Yeni sifariş gözləməlidir
Cavab: b

48. Sərnişin daşımalarının yerinə yetirilməsinə dövlət nəzarətinin əsas məqsədi nədir?
a) Yalnız gömrük qaydalarına riayət etdirmək
b) Qanunvericilik tələblərinə və beynəlxalq müqavilələrə riayət olunmasını təmin etmək
c) Yalnız daşıyıcılara gəlir gətirmək
d) Yalnız sərnişinləri məmnun etmək
Cavab: b

49. Nəzarətçinin geyim forması olmalıdır?
a) Həmişə vətəndaş geyimində olur
b) Müəyyən edilmiş forma olmalıdır
c) Yalnız xidməti vəsaitə malik olur
d) Geyim forması məcburi deyil
Cavab: b

50. Daşıyıcı öz öhdəliklərini yerinə yetirmədikdə nə baş verə bilər?
a) Yalnız xəbərdarlıq olunar
b) Zərbər edilə və ya daşımalardan kənarlaşdırıla bilər
c) Heç nə olmaz
d) Yalnız maliyyə cəriməsi olunar
Cavab: b

# 6-cı mövzu
1. Sürücünün davranışına təsir edən daxili səbəblərə aid olmayanı göstərin:
a) Egoizm
b) Yuxusuzluq
c) Hava şəraiti
d) Qəzəb
Cavab: c

2. Sürücülərdən ümumi olaraq gözlənilən tələblərə daxil deyil:
a) Peşəkarlıq
b) Sürətlə getmək
c) Təhlükəsizlik
d) Nəzakət
Cavab: b

3. Empatiya nədir?
a) Başqasının maddi durumunu anlamaq
b) Başqasının emosional vəziyyətini hiss etmək
c) Öz duyğularını gizlətmək
d) Sürücülük bacarıqlarını yaxşılaşdırmaq
Cavab: b

4. Ünsiyyət nə deməkdir?
a) Yolda sürət limitinə riayət etmək
b) Duyğu, düşüncə və məlumatların mübadiləsi
c) Yalnız söz ilə danışmaq
d) Sərnişinlə mübahisə etməmək
Cavab: b

5. Sürücü sərnişinlə ünsiyyətə necə başlamalıdır?
a) Öz fikirlərini dərhal bildirməlidir
b) Sərnişin ünsiyyətə başlayarsa, cavab verməlidir
c) Heç vaxt danışmamalıdır
d) Yalnız təhlükəsizlik məsələlərində danışmalıdır
Cavab: b

6. Münaqişəli vəziyyətdə nə etmək olmaz?
a) Səbirli olmaq
b) Aqressiv cavab vermək
c) Dinləmək
d) Anlayışla yanaşmaq
Cavab: b

7. Stressin əsas əlamətlərindən biri deyil:
a) Baş ağrısı
b) İştahın artması
c) Ürək döyüntüsünün azalması
d) Yuxunun pozulması
Cavab: c

8. Taksi avtomobilində nəyə icazə verilmir?
a) Musiqi dinləmək
b) Tütün çəkmək
c) Sərnişinlə söhbət etmək
d) Kondisioner işlətmək
Cavab: b

9. Sürücünün peşəkarlıq prinsiplərindən biri deyil:
a) Vicdanlılıq
b) Qərəzsizlik
c) Risk etmək
d) Özünütənzimləmə
Cavab: c

10. Əlili sərnişinlərlə davranış zamanı nə etmək məsləhətdir?
a) Onların yerinə hərəkət etmək
b) Kömək etmədən əvvəl soruşmaq
c) Lağ etmək
d) Göz əlaqəsindən yayınmaq
Cavab: b

11. Sürücünün davranışına təsir edən xarici səbəblərə daxildir:
a) Depressiya
b) Digər sürücülər
c) Egoizm
d) Yorgunluq
Cavab: b

12. Sürücü sərnişinlə ünsiyyətdə nəyi qadağan etməlidir?
a) Sərnişinin adı ilə müraciət etmək
b) Təşəkkür etmək
c) Diqqətli dinləmək
d) Gözlənilməz gecikmələr barədə məlumat vermək
Cavab: a

13. Stress yaradan sosial problemlərə aid deyil:
a) İş vaxtı
b) Maddi durum
c) Ailə daxili problemlər
d) Hava şəraiti
Cavab: d

14. Sürücü avtomobildə tütün çəksə, nə cərimə oluna bilər?
a) 30 manat
b) 50 manat
c) 100 manat
d) Cərimə olunmur
Cavab: b

15. Sürücünün peşə keyfiyyətlərinə daxil deyil:
a) Görme qavrayışı
b) Vaxt intervallarını hesablama bacarığı
c) Sürətlə getmək istəyi
d) Diqqət
Cavab: c

16. “Aktiv dinləmə” nə deməkdir?
a) Söhbət zamanı telefonla məşğul olmaq
b) Sərnişinin dediklərini diqqətlə dinləmək və geri bildirim vermək
c) Sürüş zamanı danışmamaq
d) Yalnız əmr vermək
Cavab: b

17. Sürücüyə təsir edən psixoloji problemlərə daxil deyil:
a) Ailə problemləri
b) Güc axtarışı
c) Hava şəraiti
d) Depressiya
Cavab: c

18. Sürücü sərnişinə qarşı nəzakətli olmaq üçün nə etməlidir?
a) “Xahiş edirəm” və “təşəkkür edirəm” demək
b) Yüksək səsli danışmaq
c) Sərnişinin şəxsi həyatına qarışmaq
d) Sürəti artırmaq
Cavab: a

19. Sürücünün davranış qaydalarına daxil deyil:
a) Hörmət
b) Ekoloji məsuliyyət
c) Riskli hərəkətlər etmək
d) Geyim kodeksi
Cavab: c

20. Münaqişə zamanı nə etmək məsləhətdir?
a) Qəzəbli cavab vermək
b) Səbirli olmaq və dinləmək
c) Sərnişini tənqid etmək
d) Danışmamaq
Cavab: b

21. Sürücünün peşəkarlıq prinsiplərindən biri olan “qərəzsizlik” nə deməkdir?
a) Yalnız öz mənfəətinə fikirləşmək
b) Heç bir ayrı-seçkilik etmədən tolerant davranmaq
c) Sərnişinlə mübahisə etməmək
d) Yolda digər sürücülərə yol verməmək
Cavab: b

22. Sürücü avtomobildə qida qəbul etsə, nə olar?
a) İcazə verilir
b) Cərimə oluna bilər
c) Yalnız dayanarkən yeyə bilər
d) Sərnişin icazə verməlidir
Cavab: b

23. Stressin fizioloji əlamətlərindən biri deyil:
a) Ürək döyüntüsünün artması
b) Tənəffüsün tezləşməsi
c) İştahın normallaşması
d) Baş ağrısı
Cavab: c

24. Sürücü sərnişinlə ünsiyyətdə nəyi etməməlidir?
a) Sərnişinin ehtiyaclarını soruşmaq
b) Sərnişinin adı ilə müraciət etmək
c) Diqqətlə dinləmək
d) Göz əlaqəsi saxlamaq
Cavab: b

25. Sürücünün davranışına təsir edən amillərdən biri olan “sürücülük performansı” nəyə aiddir?
a) Sürücülük bacarıqları və təhsili
b) Sərnişinin əhvali-ruhiyyəsi
c) Hava şəraiti
d) Yolun örtüyü
Cavab: a

26. Sürücü avtomobili idarə edərkən əsas diqqət nəyə yönəldilməlidir?
a) Sərnişinlə söhbət etmək
b) Yolda baş verən hadisələrə
c) Telefonla məşğul olmaq
d) Musiqi dinləmək
Cavab: b

27. Sürücü sərnişinə qarşı aqressiv davransa, nə etməlidir?
a) Cavabında aqressiv olmalıdır
b) Səbirli olmalı və münaqişədən uzaq durmalıdır
c) Sərnişini avtomobildən çıxarmalıdır
d) Sürəti artırmalıdır
Cavab: b

28. Sürücü üçün “özünütənzimləmə” nə deməkdir?
a) Sürəti özü tənzimləmək
b) Stress altında davranışı idarə etmək
c) Sərnişinə əmr etmək
d) Yolda dayanmaq
Cavab: b

29. Sürücü avtomobildə işləyərkən telefonla məşğul olmaq:
a) Həmişə icazəlidir
b) Yalnız dayanarkən icazəlidir
c) Qadağandır
d) Yalnız sərnişin icazə verərsə icazəlidir
Cavab: c

30. Sürücü sərnişinə məlumat verərkən nəyi nəzərə almalıdır?
a) Yalnız öz fikirlərini
b) Sərnişinin emosional vəziyyətini
c) Digər sürücülərin fikirlərini
d) Heç nəyi
Cavab: b

31. Sürücünün peşə keyfiyyətlərinə daxil olan “sinir proseslərinin hərəkətliliyi” nəyə aiddir?
a) Sürətlə reaksiya vermək bacarığı
b) Sərnişinlə yaxşı münasibət
c) Uzun müddət sürmək bacarığı
d) Yolu yaxşı bilmək
Cavab: a

32. Sürücü sərnişinə kömək etmək üçün nə etməlidir?
a) Birbaşa müdaxilə etmək
b) Əvvəlcə soruşmaq
c) Kömək etməmək
d) Yalnız əlli sərnişinlərə kömək etmək
Cavab: b

33. Sürücü üçün “peşəkarlıq” nə deməkdir?
a) Yalnız qanunlara riayət etmək
b) Öz işini yüksək keyfiyyətdə görmək
c) Sürətlə getmək
d) Sərnişinlə dost olmaq
Cavab: b

34. Sürücü avtomobildə tütün çəksə, hansı qanun pozulur?
a) Əlillər haqqında qanun
b) Tütün məhsulları haqqında qanun
c) Nəqliyyat qaydaları
d) Vergi qanunu
Cavab: b

35. Sürücü sərnişinlə ünsiyyətdə ən çox nəyə diqqət etməlidir?
a) Öz fikirlərinə
b) Sərnişinin ehtiyac və hisslərinə
c) Digər sürücülərə
d) Vaxta
Cavab: b

36. Sürücü üçün “fərdi məsuliyyət” nə deməkdir?
a) Yalnız qəzalar zamanı məsuliyyət
b) Öz hərəkət və davranışlarına görə məsuliyyət daşımaq
c) Sərnişinə qarşı məsuliyyətsizlik
d) Heç bir məsuliyyət daşımamaq
Cavab: b

37. Sürücü sərnişinə qarşı hörmətsizlik etsə, nə ola bilər?
a) Heç nə
b) Məsuliyyətə cəlb oluna bilər
c) Yalnız şifahi xəbərdarlıq
d) Sərnişinə görə dəyişir
Cavab: b

38. Sürücü avtomobildə sərnişin daşıyarkən əsas diqqət nəyə yönəldilməlidir?
a) Sərnişinlə danışmağa
b) Yol vəziyyətinə
c) Telefona
d) Musiqiyə
Cavab: b

39. Sürücü üçün “empatiya” bacarığı nəyə kömək edir?
a) Sürəti artırmağa
b) Sərnişinlə yaxşı münasibət qurmağa
c) Yolu yaxşı bilməyə
d) Avtomobili yaxşı idarə etməyə
Cavab: b

40. Sürücü sərnişinə məlumat verərkən nəyi istifadə etməlidir?
a) Qarmaqarışıq ifadələr
b) Aydın və başa düşülən sözlər
c) Texniki terminlər
d) Yalnız işarələr
Cavab: b

41. Sürücü avtomobildə tütün çəksə, cərimə məbləği nə qədərdir?
a) 30 manat
b) 50 manat
c) 100 manat
d) 200 manat
Cavab: b

42. Sürücü sərnişinə qarşı tolerant davranmalıdır, çünki:
a) Qanun belə tələb edir
b) Sərnişin həmişə haqlıdır
c) Peşəkarlıq tələbidir
d) Yolda vaxt itkisi olmur
Cavab: c

43. Sürücü üçün “peşə etikası” nəyə aiddir?
a) Yalnız qanunlara riayət etmək
b) Əxlaqi normalara uyğun davranmaq
c) Sürətlə getmək
d) Sərnişinlə mübahisə etməmək
Cavab: b

44. Sürücü sərnişinlə ünsiyyətdə ən effektiv üsul nədir?
a) Yüksək səsli danışmaq
b) Aktiv dinləmək
c) Danışmamaq
d) Yalnız işarələrlə danışmaq
Cavab: b

45. Sürücü avtomobildə dayanarkən nə etməlidir?
a) Sərnişinlə söhbət etmək
b) Yolu əvvəlcədən təhlil etmək
c) Telefonla məşğul olmaq
d) Yemək yemək
Cavab: b

46. Sürücü üçün “ekoloji məsuliyyət” nə deməkdir?
a) Tullantıları avtomobildən atmamaq
b) Sürəti azaltmaq
c) Yalnız elektrik avtomobilində sürmək
d) Heç nə
Cavab: a

47. Sürücü sərnişinə qarşı ayrı-seçkilik etsə, nə olar?
a) Qanuna ziddir
b) İcazəlidir
c) Yalnız xüsusi hallarda icazəlidir
d) Sərnişin razılığı ilə icazəlidir
Cavab: a

48. Sürücü üçün “sosial məsuliyyət” nəyə aiddir?
a) Yalnız sərnişinə qarşı məsuliyyət
b) Cəmiyyət qarşısında məsuliyyət
c) Yalnız işəgötürənə qarşı məsuliyyət
d) Heç nə
Cavab: b

49. Sürücü sərnişinə məlumat verərkən nəyi nəzərə almamalıdır?
a) Sərnişinin yaşını
b) Sərnişinin cinsini
c) Sərnişinin emosional vəziyyətini
d) Sərnişinin fiziki qabiliyyətini
Cavab: b

50. Sürücü avtomobildə işləyərkən əsas məqsədi nə olmalıdır?
a) Maksimum sürət
b) Sərnişinin təhlükəsizliyi və rahatlığı
c) Öz mənfəəti
d) Digər sürücüləri ötmək
Cavab: b

# 7-ci mövzu
1. İlk tibbi yardım nə zaman göstərilir?
a) Yalnız xəstəxanada
b) Həkim gələnə qədər
c) Yalnız ağır yaralanmalarda
d) Heç vaxt
Cavab: b

2. Azərbaycanda tecili tibbi yardım üçün zəng etmək üçün hansı nömrəni yığmalıdır?
a) 101
b) 102
c) 103
d) 104
Cavab: c

3. “112” nömrəsi nə üçündür?
a) Yanğın
b) Polis
c) Çevik reaksiya idarəsi (Qaynar xətt)
d) Qaza xidməti
Cavab: c

4. Nəqliyyat vasitəsində dərman qutusu olması kimə vacibdir?
a) Yalnız taksi sürücülərinə
b) Yalnız yük maşını sürücülərinə
c) Bütün nəqliyyat vasitələri sürücülərinə
d) Heç kimə
Cavab: c

5. Dərman qutusunda nə olmalıdır?
a) Yalnız tabletlər
b) Yalnız sarğı materialları
c) Tibbi vasitələr və illustrasiyalı təlimat
d) Yalnız antiseptiklər
Cavab: c

6. Analgin dərmanı nə üçün istifadə olunur?
a) Qanaxmanı dayandırmaq
b) Ağrıkəsici
c) Antiseptik
d) Bayılmaya qarşı
Cavab: b

7. Hipotermik konteyner paket (soyuducu) nə üçün istifadə olunur?
a) Ağrını azaltmaq
b) Şiş və zədələnmələri soyutmaq
c) Qanaxmanı dayandırmaq
d) Nəfəs açmaq
Cavab: b

8. Natrium sulfasil məhlulu nə üçündür?
a) Ürək ağrıları
b) Göz damcısı
c) Ağrıkəsici
d) İntoksikasiya
Cavab: b

9. Aspirinin əsas təsiri nədir?
a) Qanazaldırıcı
b) Ağrıkəsici, iltihabəleyhinə, temperaturəleyhinə
c) Antiseptik
d) Yarasağaldıcı
Cavab: b

10. Jqut (turniket) nə vaxt istifadə olunur?
a) Hər hansı qanaxmada
b) Yalnız kapilyar qanaxmada
c) Arterial qanaxmada
d) Yalnız venoz qanaxmada
Cavab: c

11. Steril bint nə üçün istifadə olunur?
a) Yalnız səthi yaraları bağlamaq
b) Yaraları dezinfeksiya etmək
c) Steril sarğı üçün
d) Yalnız əzələ ağrılarını bağlamaq
Cavab: c

12. Leykoplastr nə üçün istifadə olunur?
a) Qanaxmanı dayandırmaq
b) Yaraları yapışdırmaq və bağlamaq
c) Ağrını azaltmaq
d) Soyutmaq
Cavab: b

13. Yodun spiritdə 5%-li məhlulu nə üçündür?
a) Ağrıkəsici
b) Antiseptik
c) Ürək stimulyatoru
d) Bayılmaya qarşı
Cavab: b

14. Nitroqliserin nə üçün istifadə olunur?
a) İntoksikasiya
b) Ürək ağrıları
c) Bayılma
d) Qanaxma
Cavab: b

15. Aktivləşdirilmiş kömür nə üçün istifadə olunur?
a) Ürək ağrıları
b) İntoksikasiya
c) Bayılma
d) Ağrıkəsici
Cavab: b

16. Naşatır spiriti (ammonyak) nə üçün istifadə olunur?
a) Ürək ağrıları
b) Bayılma
c) Qanaxma
d) İltihab
Cavab: b

17. Dərman qutusu harada saxlanılmalıdır?
a) Bağcada
b) Güneş şüalarından uzaq yerdə
c) Nəmli yerdə
d) Açıq yerdə
Cavab: b

18. Arterial qanaxma zamanı ilk kömək nədir?
a) Yaraya buz qoymaq
b) Turniket qoymaq
c) Yaraya pambıq basmaq
d) Heç nə etməmək
Cavab: b

19. Venoz qanaxma zamanı nə etməli?
a) Turniket qoymaq
b) Birbaşa təzyiq göstərmək
c) Soyutmaq
d) Yaradan qan axıtmaq
Cavab: b

20. Kapilyar qanaxma zamanı nə etməli?
a) Dərhal turniket qoymaq
b) Yerli antiseptiklə emal etmək və sarğı qoymaq
c) Yaraya su tutmaq
d) Heç nə etməmək
Cavab: b

21. Süni tənəffüs nə vaxt tətbiq olunur?
a) Nəbz olduqda
b) Nəfəs alma dayandıqda
c) Yaralanma zamanı
d) Ağrı olduqda
Cavab: b

22. Ürək masajı ilə süni tənəffüsün nisbəti nə qədərdir?
a) 5:1
b) 15:2
c) 30:2
d) 10:1
Cavab: c

23. Ürək masajının dərinliyi nə qədər olmalıdır?
a) 1-2 sm
b) 5-6 sm
c) 10 sm
d) 15 sm
Cavab: b

24. Süni tənəffüs zamanı nə etmək lazımdır?
a) Başı arxaya əymək, çənəni qaldırmaq
b) Başı aşağı əymək
c) Boynu sıxmaq
d) Ağzı bağlamaq
Cavab: a

25. Burun qanaxması zamanı nə etmək olmaz?
a) Başı arxaya əymək
b) Başı irəli əymək
c) Buz qoymaq
d) Burun deliklərini sıxmaq
Cavab: a

26. Burun qanaxması zamanı nə etmək lazımdır?
a) Başı arxaya atmaq
b) Başı irəli əymək və burun deliklərini 10 dəqiqə sıxmaq
c) Su ilə yumaq
d) Qanı udmaq
Cavab: b

27. Daxili qanaxmanın əlamətləri nə ola bilər?
a) Xəstənin özünü yaxşı hiss etməsi
b) Tez nəbz, solğunluq, halsızlıq
c) Yüksək hərarət
d) İştahın artması
Cavab: b

28. Elektrik cərəyanından zədələnmə zamanı ilk kömək nədir?
a) Dərhal xəstəyə toxunmaq
b) Cərəyan mənbəyini söndürmək və ya xəstəni izolyasiya edərək cərəyandan ayırmaq
c) Su tökmək
d) Heç nə etməmək
Cavab: b

29. Yanıq zamanı ilk kömək nədir?
a) Yanığa yağ və ya krem surtmək
b) Yanığı soyuq su altında saxlamaq
c) Yaraya pambıq bağlamaq
d) Yanığı günəşə tutmaq
Cavab: b

30. Sınıq zamanı ilk kömək nədir?
a) Sınığı düzəltmək
b) Əzələni gərmək
c) Sınığı hərəkətsiz saxlayıb, soyutmaq
d) İsti kompress qoymaq
Cavab: c

31. Bayılma zamanı ilk kömək nədir?
a) Ayağa qaldırmaq
b) Başı aşağı salmaq, ayaqları qaldırmaq, ammonyak iylətmək
c) Su ilə yumaq
d) Qidalandırmaq
Cavab: b

32. Zəhərlənmə zamanı ilk kömək nə ola bilər?
a) Qusmağa çalışmaq
b) Aktivləşdirilmiş kömür vermək
c) Süd içirtmək
d) İsti çay vermək
Cavab: b

33. Dərman qutusunda olan qayçı nə üçün istifadə olunur?
a) Sarğı materiallarını kəsmək
b) Dərini kəsmək
c) Tağacları düzəltmək
d) Heç nə üçün
Cavab: a

34. Tibbi əlcək nə üçün istifadə olunur?
a) Yalnız soyuqdan qorunmaq üçün
b) Infeksiyadan qorunmaq üçün
c) Gözəllik üçün
d) Heç nə üçün
Cavab: b

35. Arterial qanaxma zamanı qanın rəngi necə olur?
a) Tünd qırmızı
b) Al qırmızı
c) Qara
d) Şəffaf
Cavab: b

36. Venoz qanaxma zamanı qanın rəngi necə olur?
a) Al qırmızı
b) Tünd qırmızı
c) Ağ
d) Sarı
Cavab: b

37. Kapilyar qanaxma zamanı qan necə axır?
a) Fəvvarə şəklində
b) Davamlı axaraq
c) Damcı-damcı
d) Heç axmır
Cavab: c

38. Turniket nə qədər vaxta bir boşaldılmalıdır?
a) 10 dəqiqədə bir
b) 30 dəqiqədə bir (soyuq havalarda)
c) 2 saatda bir
d) Heç vaxt
Cavab: b

39. Süni tənəffüs zamanı nəfəs vermə müddəti nə qədər olmalıdır?
a) 5 saniyə
b) 10 saniyə
c) 1 saniyə
d) 20 saniyə
Cavab: c

40. Ürək masajı zamanı əllər haraya yerləşdirilməlidir?
a) Qarının üstünə
b) Sinənin ortasına
c) Boyuna
d) Belə
Cavab: b

41. Bayılma zamanı istifadə olunan vəsait nədir?
a) Aktivləşdirilmiş kömür
b) Ammonyak (naşatır spiriti)
c) Aspirin
d) Yod
Cavab: b

42. İlk tibbi yardımın əsas məqsədi nədir?
a) Tam müalicə etmək
b) Həyatı xilas etmək və vəziyyətin pisləşməsinin qarşısını almaq
c) Cərrahiyyə əməliyyatı etmək
d) Dərman vermək
Cavab: b

43. Dərman qutusu necə saxlanılmalıdır?
a) Rütubətli yerdə
b) Birbaşa günəş işığında
c) Şüşə qablarda və zədələnmədən qorunmuş şəkildə
d) Açıq yerdə
Cavab: c

44. Yaranın üzərinə nə qoyulmalıdır?
a) Çirkli material
b) Steril material
c) İsti kompress
d) Heç nə
Cavab: b

45. Zəhərlənmədə aktivləşdirilmiş kömür nə üçün verilir?
a) Zəhəri sormaq üçün
b) Ağrını kəsmək üçün
c) Temperaturu aşağı salmaq üçün
d) Qanaxmanı dayandırmaq üçün
Cavab: a

46. Soyuq temperaturda turniket nə qədər vaxta bir boşaldılır?
a) 10 dəqiqədə bir
b) 30 dəqiqədə bir
c) 1 saatda bir
d) Heç vaxt
Cavab: b

47. İsti temperaturda turniket nə qədər vaxta bir boşaldılır?
a) 10 dəqiqədə bir
b) 30 dəqiqədə bir
c) 1 saatda bir
d) Heç vaxt
Cavab: c

48. Süni tənəffüs zamanı nəfəs verdikdə nəyi müşahidə etmək lazımdır?
a) Qarının şişməsini
b) Sinənin qalxmasını
c) Gözlərin hərəkətini
d) Əllərin hərəkətini
Cavab: b

49. Ürək masajı zamanı əllər necə yerləşdirilməlidir?
a) Bir-birinin üstünə qoyulmuş şəkildə
b) Ayrı-ayrı
c) Çənədə
d) Boyunda
Cavab: a

50. İlk tibbi yardım göstərərkən ən vacib olan nədir?
a) Tez hərəkət etmək
b) Soyuqqanlı olmaq və təlimatları yerinə yetirmək
c) Gözləmək
d) Təcrübə etmək
Cavab: b
`;

// 2-ci imtahan: Xüsusi imtahan sualları
window.BANK_SPECIAL = `
1. Təsviri verilmiş sənəd barədə doğrudur:
Şəkil: img/buraxilis-vesiqesi.png
a) sərnişin və daşıyıcı arasında daşınma müqaviləsinin bağlanmasını təsdiq edən sənəddir
b) sürücüyə sərnişin və yük daşımaları sahəsində fəaliyyət göstərməsi üçün verilən icazədir
c) müddətsizdir
d) o olmadan taksi minik avtomobilləri ilə sərnişin daşımalarının həyata keçirilməsi qadağandır
Cavab: d

2. “Avtomobil nəqliyyatı haqqında” Azərbaycan Respublikasının Qanununa əsasən “sərnişin” kimdir?
a) avtonəqliyyat vasitəsində gediş hüququ verən sənəd (bilet) və ya digər qanuni əsaslarla daşınan fiziki şəxs
b) daşınma müqaviləsi və ya digər qanuni əsaslarla haqq müqabilində sərnişin və yük daşımalarını yerinə yetirən hüquqi şəxs
c) avtonəqliyyat vasitəsini idarə etmək hüququ olan, daşımalar prosesində birbaşa iştirak edən, habelə müvafiq hallarda daşıyıcını təmsil edən şəxs
d) avtomobil nəqliyyatı ilə beynəlxalq sərnişin və yük daşımalarını həyata keçirən hüquqi və ya fiziki şəxs
Cavab: a

3. Taksi minik avtomobilinin sürücüsü hansı halda sərnişindən qabaqcadan gedişin və boşdayanmanın güman edilən dəyərindən artıq olmayan miqdarda ödəniş almaq hüququna malikdir?
a) Sərnişinin gediş haqqını ödəmək imkanına şübhə yarandıqda
b) Gediş məsafəsi 10 kilometrdən artıq olduqda
c) Sərnişin şəhərdən kənd yerlərinə getmək istədiyi halda
d) Sərnişin ödəməni bank kartı vasitəsilə edəcəyini bildirdikdə
Cavab: a

4. Taksi minik avtomobili sərnişininin vəzifələrinə aiddir:
a) sürücünün nağd şəkildə ödənilmiş daşınma haqqının qalıq hissəsini qaytarmaq imkanı olmadıqda ödəniş etməkdən imtina etmək
b) taksi minik avtomobili hərəkət etdikdə sürücünün diqqətini yayındırmamaq və ictimai qaydaya riayət etmək
c) əlavə haqq ödəmədən taksi minik avtomobilinin texniki göstəricilərinə əsasən müəyyən edilmiş normadan artıq miqdarda baqaj və əl yükü daşımaq
d) təyin edilmiş vaxtı ötürməklə sifarişi təxirə saldıqda, müəyyən etdiyi yerə gəlmiş taksi minik avtomobilinin taksometrində göstərilmiş məbləği ödəməmək
Cavab: b

5. Taksi minik avtomobili sürücüsünün vəzifələrinə aiddir:
a) hərəkətə təhlükə yaradan yerlərdə sərnişinlərə xidmət göstərmək
b) hava şəraiti əlverişsiz olduqda, taksi minik avtomobilinin oturacaqlarının sayı imkan verirsə, eyni vaxtda mümkün qədər çox sayda sərnişin daşımaq
c) taksi minik avtomobillərinin duracaq yerlərindən kənar sifariş gözləmək
d) müvafiq qaydada gündəlik reysqabağı tibbi müayinədən keçmək
Cavab: d

6. Aşağıdakılardan hansı daxili tərtibata aiddir?
> 1. Sürücü məlumat lövhəsi
> 2. ABS əyləc sistemi
> 3. POS-terminal
> 4. Sərnişinin daşınmasını bildirən xüsusi cihaz
> 5. Taksometr
> 6. Taksi fənəri
a) 1, 3, 5
b) 2, 4, 6
c) 1, 4, 6
d) 2, 3, 5
Cavab: a

7. Hansı avtonəqliyyat vasitələrinin taksi minik avtomobilləri kimi istismarına yol verilmir?
a) M1 kateqoriyalı minik avtomobilləri
b) İkiqapılı (siyirmə qapısı olan minivenlər istisna olmaqla), fərdi konstruksiya əsasında hazırlanan, habelə əllə idarə olunan əlilliyi olan şəxs üçün avtonəqliyyat vasitələri
c) İstehsal tarixi 7 ili keçmiş və 2023-cü ildə idxal olunmuş elektrik mühərrikli yaşıl rəngli minik avtomobilləri
d) “avro-6” ekoloji standartına cavab verən minik avtomobilləri
Cavab: b

8. Ətraflarda ........... halında, qanaxma nöqtələrinə barmaqlarla basaraq yara sahəsindən yuxarı hissədə bazu və ya bud nahiyəsinə jqut sarınmalı, jqut qanaxma dayanan həddə kimi sıxılmalı və fiksə edilməli, jqutun sarınma vaxtı qeydə alınmalı və yaranın üzəri steril salfetlə örtülərək steril bintlə sarğı qoyulmalıdır.
a) venoz qanaxma
b) həm venoz, həm də kapilyar qanaxma
c) böyük (əsas) arteriyadan arterial qanaxma
d) kapillyar qanaxma
Cavab: c

9. Doğru olanı müəyyən edin:
a) Taksi minik avtomobilinin bir neçə sərnişin tərəfindən duracaq yerində kirayələnməsinə yalnız o halda yol verilir ki, sərnişinlərin təyinat məntəqəsi eyni olsun.
b) Taksi minik avtomobilləri ilə sərnişinlərin daşıma haqqının dəyəri, avtomobilin verilməsinə, minməyə, bir kilometr ödənişli gedişə və bir saat ödənişli boşdayanmaya görə elan edilmiş tariflərdən asılı olaraq taksometrin göstəricisinə əsasən müəyyən edilir.
c) Bir taksi minik avtomobilinin bir neçə sərnişin tərəfindən kirayələnməsinə yol verilmir.
d) Taksi minik avtomobilinin sifarişçiyə təqdim edilməsinə görə haqqın müəyyən edilməsi qaydası sərnişinin daşınmasını yerinə yetirən daşıyıcı və ya sərnişin tərəfindən elan edilir.
Cavab: b

10. Taksi minik avtomobilində sərnişinin daşınmasını bildirən xüsusi cihaz yerləşdirildikdə, bu cihaz:
> 1. sərnişinin rahat görəcəyi yerdə yerləşdirilməlidir
> 2. avtomobilin alın şüşəsinin yuxarı sağ küncündə və ya taksi fənərinin yanında yerləşdirilməlidir
> 3. qırmızı və yaşıl rəngdə işıqsaçan olmalıdır
> 4. göy və sarı sayrışan işıqsaçan olmalıdır
a) 2, 4
b) 1, 3
c) 1, 4
d) 2, 3
Cavab: d

11. Taksi minik avtomobilində daşınması qadağan deyil:
a) Çirkləndirici və avtomobilin salonunun üzlüyünü korlaya bilən baqajın
b) Oddan təhlükəli, tezalışan maddələrin
c) Dibi bağlı və açıq olmayan qəfəsdə quşların
d) Zəhərli maddə və materialların
Cavab: c

12. Sifariş gözləyərkən daşıyıcı harada durmalıdır?
Şəkil: img/taksi-dayanacaq.png
a) Müntəzəm daşımanı yerinə yetirən ictimai nəqliyyat (avtobus) üçün nəzərdə tutulmuş dayanacaqlarda
b) Daha çox sərnişinlərin sifariş etdiyi məntəqəyə yaxın küçə və yolların istənilən yerində
c) Yol ayrıclarında, küçə və yollarda svetoforların yanında
d) 5.14 – “Taksi minik avtomobillərinin duracaq yeri” yol nişanı ilə işarələnmiş duracaq yerlərində
Cavab: d

13. Taksi minik avtomobilləri ilə sərnişin daşımalarını yerinə yetirən daşıyıcı, daşımaları ...... həyata keçirməlidir.
a) yalnız şəhər mərkəzlərində
b) müəyyən edilmiş ərazi hüdudlarında
c) bütün Azərbaycan Respublikasının ərazisi üzrə
d) ərazi məhdudiyyəti olmadan
Cavab: b

14. Aşağıdakılardan hansılar doğrudur:
> I. Sürücülərə yol-nəqliyyat hadisəsinin qarşısını almaq üçün lazım olan hallar istisna edilməklə, nəqliyyat vasitəsini sərt tormozlamaq qadağandır.
> II. Hərəkət sürətinin artmasına müvafiq olaraq sürücünün yolu görmə sektoru da artır.
> III. Əgər piyada keçidindən o biri tərəfdə tıxac yaranıbsa və bu, sürücünü piyada keçidində dayanmağa məcbur edəcəksə, nəqliyyat vasitəsi piyada keçidinə girməməlidir.
a) I, II, III
b) yalnız I və II
c) yalnız I və III
d) yalnız III
Cavab: c

15. Sürücü taksi minik avtomobili ilə sərnişin daşımalarına buraxıla bilər:
> 1. “C”, “D” və ya “DE”, “CE” kateqoriyaları üzrə nəqliyyat vasitələrini idarə etmək hüququnu təsdiq edən sürücülük vəsiqəsi varsa
> 2. iki ildən artıq müddətdə mülkiyyətində, icarəsində və ya istifadəsində olan avtonəqliyyat vasitəsini idarə edirsə
> 3. “B” və ya “BE” kateqoriyaları üzrə nəqliyyat vasitələrini idarə etmək hüququnu təsdiq edən sürücülük vəsiqəsi varsa
> 4. bir ildən az olmayan müddətdə mülkiyyətində, icarəsində və ya istifadəsində olan avtonəqliyyat vasitəsini idarə edirsə
> 5. yaşı 21-dən az deyilsə
> 6. yaşı 18-dən az deyilsə
a) 3, 4, 5
b) 2, 3, 5
c) 1, 4, 6
d) 1, 2, 6
Cavab: b

16. Pik saatlarda qiymətlər digər saatlara nisbətən şirkət tərəfindən daha artıq müəyyən olunur. Sərnişin ödəniş edərkən müəyyən edilmiş qiymətdən şikayətlənir. Belə bir vəziyyətdə nə deməlisiniz?
a) “Qiymətlər şirkət tərəfindən müəyyənləşdirilir. Narazılığınızı tətbiq üzərindən şirkətə ünvanlaya bilərsiniz.”
b) “Nəzərə alın ki, tıxaclarda ləngimişik. Mənim yanacaq sərfiyyatımı da nəzərə almaq lazımdır.”
c) “Ödənişi artıq etdiyiniz üçün mübahisə etməyin mənası yoxdur. Narazı olmağınız heç nəyi dəyişməyəcək.”
d) “Qiymətləri mən müəyyən etmirəm. Narazılığınızı mənə yox, şirkətə ünvanlayın.”
Cavab: a

17. Yay günlərində sizə isti olduğu üçün avtomobilin kondisionerini qoşmusunuz. Sərnişin avtomobilə əyləşir və bir az keçdikdən sonra heç nə demədən pəncərənin şüşəsini endirir. Belə bir vəziyyətdə nə etməlisiniz?
a) Bir az keçdikdən sonra pəncərənin şüşəsini qaldırmalıyam.
b) Havaların isti keçdiyindən danışıb, şüşəni qaldırmağı təklif etməliyəm.
c) Kondisionerin işlədiyini ona xatırlatmalıyam.
d) Kondisioneri söndürməyi təklif etməliyəm.
Cavab: d

18. Radionu asta səsdə qoymusunuz və sevdiyiniz musiqini dinləyirsiniz. Sərnişin avtomobilin qabaq oturacağına əyləşir və bir neçə dəqiqə sonra heç bir söz demədən musiqinin səsini daha da azaldır. Belə bir vəziyyətdə nə etməlisiniz?
a) Bir qədər sonra musiqinin səsini artırmalıyam.
b) Səslənən musiqini sevdiyimi bildirməli və səsi artırmalıyam.
c) Heç bir reaksiya vermədən avtomobili idarə etməliyəm.
d) Radionu söndürməyi və ya kanalı dəyişməyi təklif etməliyəm.
Cavab: d

19. Yağışlı havada avtomobilə əyləşən sərnişin çətirini yaş şəkildə oturacağın üzərinə qoymaq istəyir. Belə bir vəziyyətdə nə etməlisiniz?
a) Çətiri yaş şəkildə oturacağa qoymağına reaksiya verməməliyəm.
b) Çətiri çöldə bir neçə dəfə açıb-bağlamaqla suyunu çırpmağı xahiş etməliyəm.
c) Çətiri qoymaq üçün sərnişinə sellofan paket verməliyəm.
d) Çətirini əlində tutmağı, oturacağı islatmamağı xahiş etməliyəm.
Cavab: c

20. Sərnişinin sifariş verdiyi yerə yaxınlaşırsınız. Sərnişin yolun qırağında dayanıb mobil telefonla danışır. Sizi görərkən əl ilə işarə edərək bir qədər gözləməyi xahiş edir. Lakin təxminən 2-3 dəqiqə keçməsinə baxmayaraq, sərnişin telefonla danışmağa davam edir. Digər tərəfdən, hərəkət sıxlığı şəraitində uzun müddət dayanmaq başqa avtomobillərin hərəkətinə mane olur. Belə bir vəziyyətdə nə deməlisiniz?
a) “Zəhmət olmasa, bir qədər tələsə bilərsinizmi, burada dayanmaq digər avtomobillərin hərəkətinə mane olur.”
b) “Zəhmət olmasa, telefonla söhbətinizi avtomobildə davam etdirin. Sizə görə yolu kəsmişəm.”
c) “Zəhmət olmasa, bir qədər tələsin, görürsünüz ki, burada dayanmaq digər avtomobillərin hərəkətinə mane olur.”
d) “Sizin danışığınız uzun çəkəcək? Olmaz ki, sonra danışasınız?”
Cavab: a
`;
