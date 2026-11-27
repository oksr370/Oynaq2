'use strict';
module.exports = {
 TF:[
 {d:'easy',c:'Bilim',t:'Ahtapotların üç kalbi vardır.',v:true,x:'İki kalp solungaçlara, biri vücuda kan pompalar.'},
 {d:'medium',c:'Coğrafya',t:'Dünyanın en büyük sıcak çölü Sahra’dır.',v:true,x:'Antarktika soğuk çöl olarak daha büyüktür.'},
 {d:'medium',c:'Teknoloji',t:'QR kodları yalnızca yatay çizgilerden oluşur.',v:false,x:'QR kodları iki boyutlu matris barkodlarıdır.'},
 {d:'hard',c:'Astronomi',t:'Venüs kendi ekseni etrafında çoğu gezegene ters yönde döner.',v:true,x:'Venüs retrograd dönüşe sahiptir.'}],
 QUIZ:[
 {d:'easy',c:'Coğrafya',t:'Japonya’nın para birimi hangisidir?',o:['Yuan','Won','Yen','Baht'],v:2,x:'Japonya’nın para birimi yen’dir.'},
 {d:'medium',c:'Bilim',t:'İnsan vücudunda oksijen taşıyan kan hücresi hangisidir?',o:['Alyuvar','Akyuvar','Trombosit','Nöron'],v:0,x:'Alyuvarlardaki hemoglobin oksijen taşır.'},
 {d:'medium',c:'Sinema',t:'“Yüzüklerin Efendisi” kitaplarının yazarı kimdir?',o:['C. S. Lewis','J. R. R. Tolkien','George R. R. Martin','Terry Pratchett'],v:1,x:'Eser J. R. R. Tolkien tarafından yazılmıştır.'},
 {d:'hard',c:'Bilim',t:'pH değeri 7 olan saf su, 25 °C’de hangi özelliktedir?',o:['Asidik','Bazik','Nötr','Radyoaktif'],v:2,x:'25 °C’de saf su nötr kabul edilir.'}],
 LIAR:[
 {d:'easy',c:'Hayvanlar',t:'Hangisi yanlıştır?',o:['Yunuslar memelidir','Arılar bal üretir','Penguenler uçamaz','Yarasalar kuştur'],v:3,x:'Yarasalar memelidir.'},
 {d:'medium',c:'Uzay',t:'Hangisi yanlıştır?',o:['Mars’ın iki uydusu vardır','Satürn halkalarıyla bilinir','Güneş bir gezegendir','Jüpiter gaz devidir'],v:2,x:'Güneş bir yıldızdır.'},
 {d:'hard',c:'Tarih',t:'Hangisi yanlıştır?',o:['İstanbul 1453’te fethedildi','Matbaa Avrupa’da 15. yüzyılda yayıldı','Ay’a ilk insanlı iniş 1969’da oldu','Roma İmparatorluğu 20. yüzyılda kuruldu'],v:3,x:'Roma İmparatorluğu MÖ 27’de başladı.'}],
 EMOJI:[
 {d:'easy',c:'Film',t:'🧸🤠🚀👦🎁',a:['oyuncak hikayesi','toy story'],x:'Oyuncak Hikâyesi'},
 {d:'medium',c:'Dizi',t:'🧪👨‍🔬💎🚐☠️',a:['breaking bad'],x:'Breaking Bad'},
 {d:'medium',c:'Film',t:'🦈🌊🚤😱🏖️',a:['jaws','denizin disleri'],x:'Jaws'},
 {d:'hard',c:'Film',t:'🌀🏙️💤🧠⏰',a:['inception','baslangic'],x:'Inception'}],
 WYR:[
 {d:'easy',c:'Günlük',t:'Hangisini seçerdin?',o:['Bir yıl ücretsiz tatil','Bir yıl ücretsiz yemek'],v:null,x:'Çoğunluğun seçimi puan kazandırır.'},
 {d:'medium',c:'Hayal',t:'Hangisini seçerdin?',o:['Zihin okuyabilmek','Görünmez olabilmek'],v:null,x:'Çoğunluğun seçimi puan kazandırır.'}],
 WORDS:{
  easy:['mandalina','pencere','kavanoz','bisiklet','defter'],
  medium:['meridyen','arkeoloji','metafor','serüven','yansıma'],
  hard:['mütemadiyen','müteşekkir','müphemlik','müktesebat','mütecanis']
 },
 CONNECTIONS:[
  {d:'easy',c:'Kamp',w:['Çadır','Uyku tulumu','Kamp ateşi','Mat'],a:['kamp yapmak','kamp malzemeleri','doğada konaklama']},
  {d:'medium',c:'Mutfak',w:['Mayalanma','Maya','Hamur','Fırın'],a:['ekmek yapımı','hamur mayalama','fırıncılık']},
  {d:'hard',c:'Astronomi',w:['Yörünge','Kütle','Çekim','Uydu'],a:['kütle çekimi','yörünge mekaniği','uyduların hareketi']}
 ],
 BLUFF:[
  {q:'“Selenofili” ne anlama gelir?',a:['Ay’a duyulan sevgi','Deniz korkusu','Yüksekten korkma'],real:'Ay’a duyulan sevgi',d:'medium'},
  {q:'“Obsidyen” nedir?',a:['Volkanik cam','Bir deniz canlısı','Eski bir para'],real:'Volkanik cam',d:'easy'}
 ],
 BIGGER:[
  {d:'easy',c:'Hayvanlar',a:'Mavi balina',b:'Afrika fili',v:0,metric:'Kütle',x:'Mavi balina yaşayan en ağır hayvandır.'},
  {d:'medium',c:'Coğrafya',a:'Nil Nehri',b:'Ren Nehri',v:0,metric:'Uzunluk',x:'Nil, Ren’den çok daha uzundur.'}
 ],
 SURVEYS:[
  {q:'Bir hafta sonu kaçamağında nereye gitmek istersin?',o:[['Deniz kenarı',35],['Dağ evi',25],['Tarihi şehir',20],['Kamp alanı',20]]},
  {q:'Evde en çok hangi odayı kullanırsın?',o:[['Salon',45],['Mutfak',30],['Yatak odası',20],['Balkon',5]]}
 ],
 ML:[
 {d:'easy',c:'Grup',t:'Odada kim daha olası: Plansız bir yolculuğa ilk atlayan?',o:[],v:null,x:'Arkadaşlarını oyla!'},
 {d:'medium',c:'Grup',t:'Odada kim daha olası: Bir yarışmada sakinliğini koruyan?',o:[],v:null,x:'Arkadaşlarını oyla!'}]
};
