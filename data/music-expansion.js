'use strict';
// Genişletilmiş Türkçe müzik havuzu. Yalnızca parça metaverisi tutulur;
// ses, Apple/iTunes veya Deezer'ın erişilebilir önizlemesinden alınır.
const rows = [
['Aşk',' mor ve ötesi','rock'],['Cambaz','mor ve ötesi','rock'],['Bir Derdim Var','mor ve ötesi','rock'],['Deli',' mor ve ötesi','rock'],
['Senden Daha Güzel','Duman','rock'],['Her Şeyi Yak','Duman','rock'],['Bal','Duman','rock'],['Belki Alışman Lazım','Duman','rock'],['Seni Kendime Sakladım','Duman','rock'],
['Yalnızlık Paylaşılmaz','Emre Aydın','pop'],['Afili Yalnızlık','Emre Aydın','pop'],['Hoşçakal','Emre Aydın','pop'],['Git','Emre Aydın','pop'],
['Aşk Beni Yendi','Oğuzhan Koç','pop'],['Bulutlara Esir Olduk','Oğuzhan Koç','pop'],['Kendime Sardım','Oğuzhan Koç','pop'],['Küsme Aşka','Oğuzhan Koç','pop'],['Aşkın Mevsimi','Oğuzhan Koç','pop'],['Yok Sanayım','Oğuzhan Koç','pop'],
['Arıyorum','Manifest','pop'],['Zamansızdık','Manifest','pop'],['Daha İyi','Manifest','pop'],['Yaşanacaksa','Manifest','pop'],['KTS','Manifest','pop'],['Amatör','Manifest','pop'],
['Felaket','Ezhel','rap'],['Geceler','Ezhel','rap'],['Şehrimin Tadı','Ezhel','rap'],['İmkansızım','Ezhel','rap'],['Ağlattın','Ezhel','rap'],
['Arasan da','UZI','rap'],['Krvn','UZI','rap'],['Paparazzi','UZI','rap'],['Makina','UZI','rap'],['Umrumda Değil','UZI','rap'],['CINDY','UZI','rap'],
['Bilmem Mi?','Sefo','rap'],['Isabelle','Sefo','rap'],['Tutsak','Sefo','rap'],['Affettim','Sefo','rap'],[' başa sar','Sefo','rap'],
['10 Numara','Lvbel C5','rap'],['DACIA','Lvbel C5','rap'],['Sezen Aksu','Lvbel C5','rap'],['HavHavHav','Lvbel C5','rap'],['Gaz Pedal','İbrahim Tatlıses, Lvbel C5','rap'],
['Ömrüm','Motive','rap'],['Makaveli','Motive','rap'],['MG','Motive','rap'],['Paparazzi','Motive','rap'],['Randevu','Motive','rap'],
['Holocaust','Ceza','rap'],['Suspus','Ceza','rap'],['Neyim Var Ki','Ceza, Sagopa Kajmer','rap'],['Med Cezir','Ceza','rap'],['Fark Var','Ceza','rap'],
['366.Gün','Sagopa Kajmer','rap'],['Vasiyet','Sagopa Kajmer','rap'],['Bir Pesimistin Gözyaşları','Sagopa Kajmer','rap'],['Galiba','Sagopa Kajmer','rap'],['Baytar','Sagopa Kajmer','rap'],
['Heyecanı Yok','Gazapizm','rap'],['Unutulacak Dünler','Gazapizm','rap'],['Pisliğin Üstüne Basmışlar','Gazapizm','rap'],['Ölüler Dirilerden Çalacak','Gazapizm','rap'],
['Demet Akalın','Ben Fero','rap'],['Biladerim İçin','Ben Fero','rap'],['Babafingo','Ben Fero','rap'],[' mahvolmuş','Ben Fero','rap'],
['Duman','Reynmen','rap'],['Ela','Reynmen','pop'],['Leila','Reynmen','pop'],['Renklensin','Reynmen','pop'],
['Neyim Var Ki','Şanışer, Sokrat St','rap'],['Susamam','Şanışer','rap'],['Aşk Şarkısı','Şanışer','rap'],
['Ağla','M Lisa','rap'],['Araba','M Lisa','rap'],['Ellerim Boş','M Lisa','rap'],
['Neyse','Ati242','rap'],['Değişmene Rağmen','Ati242','rap'],['Italy Forma','Ati242','rap'],['Yolu Yok','Ati242','rap'],
['Lütfen','Çakal','rap'],['Pişman Değilim','Çakal','rap'],['Mahvettim','Çakal','rap'],['İmdat','Çakal, Reckol','rap'],
['Feragât','Reckol','rap'],['Perros Blancos','Reckol','rap'],['Gözlerime Bak','Reckol','rap'],
['ANDROMEDA','Batuflex','rap'],['Dalga','Batuflex','rap'],['Yallah','Batuflex','rap'],
['Bi Sonraki Hayatımda Gel','Murda, Ezhel','rap'],['Aya','Murda, Ezhel','rap'],['Pahalı','Murda','rap'],
['Aşkın Olayım','Simge','pop'],['Yankı','Simge','pop'],['Miş Miş','Simge','pop'],['Öpücem','Simge','pop'],
['Antidepresan','Mabel Matiz, Mert Demir','pop'],['A Canım','Mabel Matiz','pop'],['Karakol','Mabel Matiz','pop'],['Fırtınadayım','Mabel Matiz','pop'],['Sarmaşık','Mabel Matiz','pop'],
['Ateşe Düştüm','Mert Demir','pop'],['Cehennemin Dibi','Mert Demir','pop'],['İkimize Birden','Mert Demir','pop'],['Gözlerime','Mert Demir','pop'],
['Yalnız Çiçek','Aleyna Tilki, Emrah Karaduman','pop'],['Cevapsız Çınlama','Aleyna Tilki, Emrah Karaduman','pop'],['Sen Olsan Bari','Aleyna Tilki','pop'],['Nasılsın Aşkta?','Aleyna Tilki','pop'],
['Kuzu Kuzu','Tarkan','pop'],['Şımarık','Tarkan','pop'],['Dudu','Tarkan','pop'],['Yolla','Tarkan','pop'],['Geççek','Tarkan','pop'],
['Gülümse','Sezen Aksu','pop'],['Hadi Bakalım','Sezen Aksu','pop'],['Tükeneceğiz','Sezen Aksu','pop'],['Firuze','Sezen Aksu','pop'],
['Melek','Buray','pop'],['İstersen','Buray','pop'],['Sen Sevda mısın','Buray','pop'],['Aşk mı Lazım','Buray','pop'],
['Yansıma','Derya Uluğ','pop'],['Kanunlar Gibi','Derya Uluğ','pop'],['Nabız 180','Derya Uluğ','pop'],
['Yaz Günü','Gülşen','pop'],['Bangır Bangır','Gülşen','pop'],['İltimas','Gülşen, Murat Boz','pop'],['Bir İhtimal Biliyorum','Gülşen','pop'],
['Janti','Murat Boz','pop'],['Özledim','Murat Boz','pop'],['Adını Bilen Yazsın','Murat Boz','pop'],[' geç','Murat Boz','pop'],
['Kırmızı','Hande Yener','pop'],['Romeo','Hande Yener','pop'],['Bodrum','Hande Yener','pop'],['Mor','Hande Yener','pop'],
['Salla','Hadise','pop'],['Düm Tek Tek','Hadise','pop'],['Prenses','Hadise','pop'],['Feryat','Hadise','pop'],
['İki Yabancı',' şebnem Ferah','rock'],['Sil Baştan','Şebnem Ferah','rock'],['Mayın Tarlası','Şebnem Ferah','rock'],['Bu Aşk Fazla Sana','Şebnem Ferah','rock'],
['Kendine İyi Bak','Pinhani','rock'],['Dünyadan Uzak','Pinhani','rock'],['Beni Sen İnandır','Pinhani','rock'],['Ne Güzel Güldün','Pinhani','rock'],
['Senden, Benden, Bizden','Yüzyüzeyken Konuşuruz','indie'],['Ne Farkeder','Yüzyüzeyken Konuşuruz','indie'],['Dinle Beni Bi','Yüzyüzeyken Konuşuruz','indie'],['Boş Gemiler','Yüzyüzeyken Konuşuruz','indie'],
['Ölürüm Hasretinle',' maNga','rock'],['Bir Kadın Çizeceksin','maNga','rock'],['Dünyanın Sonuna Doğmuşum','maNga','rock'],['Cevapsız Sorular','maNga','rock']

['Arıyorum','Manifest','pop'],['Zamansızdık','Manifest','pop'],['Snap','Manifest','pop'],['Yaşanacaksa','Manifest','pop'],
['Ben Hala Rüyada','Oğuzhan Koç','pop'],['Küsme Aşka','Oğuzhan Koç','pop'],['Aşkın Mevsimi','Oğuzhan Koç','pop'],['Beni İyi Sanıyorlar','Oğuzhan Koç','pop'],
['Yolla','Tarkan','pop'],['Dudu','Tarkan','pop'],['Şımarık','Tarkan','pop'],['Kuzu Kuzu','Tarkan','pop'],
['Gülümse','Sezen Aksu','pop'],['Hadi Bakalım','Sezen Aksu','pop'],['Tükeneceğiz','Sezen Aksu','pop'],
['Antidepresan','Mabel Matiz','pop'],['A Canım','Mabel Matiz','pop'],['Karakol','Mabel Matiz','pop'],
['Prens ve Prenses','Gülşen','pop'],['Bangır Bangır','Gülşen','pop'],['Yatcaz Kalkcaz Ordayım','Gülşen','pop'],
['Martılar','Edis','pop'],['Arıyorum','Edis','pop'],['Çok Çok','Edis','pop'],
['Deli Divane','Madrigal','indie'],['Seni Dert Etmeler','Madrigal','indie'],['Dip','Madrigal','indie'],
['Alem-i Fani','Motive','rap'],['10 MG','Motive','rap'],['Ömrüm','Motive','rap'],
['Blinding Lights','The Weeknd','pop'],['Save Your Tears','The Weeknd','pop'],['Starboy','The Weeknd','pop'],
['Anti-Hero','Taylor Swift','pop'],['Blank Space','Taylor Swift','pop'],['Cruel Summer','Taylor Swift','pop'],
['Levitating','Dua Lipa','pop'],['New Rules','Dua Lipa','pop'],['Houdini','Dua Lipa','pop'],
['Bad Guy','Billie Eilish','pop'],['Birds of a Feather','Billie Eilish','pop'],['Lovely','Billie Eilish','pop'],
['Shape of You','Ed Sheeran','pop'],['Perfect','Ed Sheeran','pop'],['Photograph','Ed Sheeran','pop'],
['Rolling in the Deep','Adele','pop'],['Someone Like You','Adele','pop'],['Hello','Adele','pop'],
['Believer','Imagine Dragons','rock'],['Demons','Imagine Dragons','rock'],['Thunder','Imagine Dragons','rock'],
['Numb','Linkin Park','rock'],['In the End','Linkin Park','rock'],['What I’ve Done','Linkin Park','rock'],
['Bohemian Rhapsody','Queen','rock'],['Another One Bites the Dust','Queen','rock'],['Don’t Stop Me Now','Queen','rock'],
['Uptown Funk','Bruno Mars','pop'],['Locked Out of Heaven','Bruno Mars','pop'],['Just the Way You Are','Bruno Mars','pop'],
];
rows.push(
['Dudu','Tarkan','pop'],['Kış Güneşi','Tarkan','pop'],['Kır Zincirlerini','Tarkan','pop'],['Sarı Çizmeli Mehmet Ağa','Barış Manço','rock'],['Gülpembe','Barış Manço','rock'],['Resimdeki Gözyaşları','Cem Karaca','rock'],['Tamirci Çırağı','Cem Karaca','rock'],['Bir Derdim Var','mor ve ötesi','rock'],['Oyunbozan','mor ve ötesi','rock'],['Aşk',' mor ve ötesi','rock'],
['Wonderwall','Oasis','rock'],['Smells Like Teen Spirit','Nirvana','rock'],['Hotel California','Eagles','rock'],['Billie Jean','Michael Jackson','pop'],['Bad Romance','Lady Gaga','pop'],['Levitating','Dua Lipa','pop'],['As It Was','Harry Styles','pop'],['Take On Me','a-ha','pop'],['Sweet Child O’ Mine','Guns N’ Roses','rock'],['Highway to Hell','AC/DC','rock'],['Hips Don’t Lie','Shakira','pop'],['Toxic','Britney Spears','pop'],['Poker Face','Lady Gaga','pop'],['Viva La Vida','Coldplay','rock'],['Counting Stars','OneRepublic','pop']
);
const norm = s => s.trim().replace(/^\s+/, '');

rows.push(
 // Oğuzhan Koç - albüm ve yayımlanmış tekli kayıtları
 ['Ayy / Ben Hala Rüyada','Oğuzhan Koç','pop'],['Yüzük','Oğuzhan Koç','pop'],['Heyecandan','Oğuzhan Koç','pop'],
 ['Her Aşk Bir Gün Biter','Oğuzhan Koç','pop'],['Beni İyi Sanıyorlar','Oğuzhan Koç','pop'],['Vermem Seni Ellere','Oğuzhan Koç','pop'],
 ['Takdir-i İlahi','Oğuzhan Koç','pop'],['Aşinayız','Oğuzhan Koç','pop'],['Aşk Dediğin','Oğuzhan Koç','pop'],
 ['Hesabıma Yazıyor','Oğuzhan Koç','pop'],['Unutma Bari Beni','Oğuzhan Koç','pop'],['Utan','Oğuzhan Koç','pop'],
 ['Hepsi Geçiyor','Oğuzhan Koç','pop'],['Bence de Zor','Oğuzhan Koç','pop'],['Yoksa Yasak','Oğuzhan Koç','pop'],
 ['Kimseler Bulamasın Bizi','Oğuzhan Koç','pop'],['Yok Mu','Oğuzhan Koç','pop'],['Yok','Oğuzhan Koç','pop'],
 ['Bi Başıma','Oğuzhan Koç','pop'],['Engeli Kaldır','Oğuzhan Koç','pop'],['Bi Şey Eksik','Oğuzhan Koç','pop'],
 ['Sen de Söyle','Oğuzhan Koç','pop'],['Eylül','Salman Tin, Oğuzhan Koç','pop'],['Geçsin Yıllar','Oğuzhan Koç, Merve Özbey','pop'],
 ['Bitmedi Senelerce','Oğuzhan Koç, Çağrı Telkıvıran','pop'],['Bunun Adı Aşksa','Oğuzhan Koç','pop'],['Ağla','Oğuzhan Koç','pop'],['Bitti','Oğuzhan Koç','pop'],
 // Manifest - Manifestival albümü, tekli ve remix kayıtları
 ['Intro','Manifest','pop'],['Snap','Manifest','pop'],['KTS','Manifest','pop'],['Arıyo','Manifest','pop'],
 ['Manifest','Manifest','pop'],['Zehir','Manifest','pop'],['Hayır','Manifest','pop'],['Zamansızdık','Manifest','pop'],
 ['Yaşanacaksa','Manifest','pop'],['Durma','Manifest','pop'],['Outro','Manifest','pop'],['Arıyo (Zeki Arkun Remix)','Manifest','pop'],
 ['Rastgele Dans','Manifest','pop'],['Rüya','Manifest','pop'],['Rampapapam','Manifest','pop'],['Amatör','Manifest','pop'],
 ['Amateur','Manifest','pop'],['Çakkidi','Manifest','pop'],['Parking','Manifest','pop'],['pVg','Manifest, Motive, Pango','rap'],
 ['Toz Pembe','Manifest','pop'],['Hileli','Manifest, Ajda Pekkan','pop'],['Daha İyi','Manifest','pop'],
 ['Tralala','Manifest','pop'],['Story Of My Life','Manifest','pop'],['Wannabe','Manifest','pop'],['In Ko Me Ni','Manifest','pop'],
 ['Başrol Sensin','Manifest','pop'],['Manifest (Arem & Arman Remix)','Manifest','pop'],['Zehir (Arem & Arman Remix)','Manifest','pop']
);

rows.push(
 ['Al Ahını','Oğuzhan Koç','pop'],['Bitmedi Elem','Oğuzhan Koç','pop'],['Erzincan','Oğuzhan Koç','pop'],
 ['Gitsem Diyorum','Oğuzhan Koç','pop'],['Neşeli Ayrılık Şarkısı','Oğuzhan Koç','pop'],['Yanımda Olsan','Oğuzhan Koç','pop'],
 ['Çat Kapı','Oğuzhan Koç','pop'],['Gül Ki Sevgilim','Oğuzhan Koç','pop'],['Deli Divane','Oğuzhan Koç','pop'],
 ['Yaradana Yalvartma','Oğuzhan Koç','pop'],['Sükut-u Hayal','Oğuzhan Koç','pop'],['Cimri Sevgilim','Oğuzhan Koç','pop'],
 ['Berhudar Olmak Zor','Oğuzhan Koç','pop'],['Aduket','Oğuzhan Koç','pop'],['Ritme Göre Dans','Manifest','pop'],['Öpücük','Manifest','pop']
);
const foreignArtists = new Set(['The Weeknd','Taylor Swift','Dua Lipa','Billie Eilish','Ed Sheeran','Adele','Imagine Dragons','Linkin Park','Queen','Bruno Mars','Oasis','Nirvana','Eagles','Michael Jackson','Lady Gaga','Dua Lipa','Harry Styles','a-ha','Guns N’ Roses','AC/DC','Shakira','Britney Spears','Coldplay','OneRepublic']);
module.exports = rows.filter(row => Array.isArray(row)).map(([title, artist, genre], i) => ({
  lang: foreignArtists.has(norm(artist)) ? 'en' : 'tr',
  id: `m_trx_${String(i + 1).padStart(3, '0')}`,
  title: norm(title), artist: norm(artist),
  genres: [foreignArtists.has(norm(artist)) ? (genre === 'rock' ? 'Yabancı Rock' : 'Yabancı Pop') : (genre === 'rap' ? 'Türkçe Rap' : genre === 'rock' ? 'Türkçe Rock' : genre === 'indie' ? 'Alternatif' : 'Türkçe Pop'), foreignArtists.has(norm(artist)) ? 'Yabancı' : 'Türkçe'],
  d: i % 4 === 0 ? 'easy' : i % 4 === 1 ? 'medium' : 'hard', pop: 'high'
}));
