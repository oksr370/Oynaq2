'use strict';

const TF = [
 {d:'easy',c:'Bilim',t:'İnsan vücudundaki en büyük organ deridir.',v:true,x:'Deri, vücudun en büyük organıdır.'},
 {d:'medium',c:'Coğrafya',t:'Ekvator, Dünya’yı Kuzey ve Güney Yarım Küre olarak ikiye ayırır.',v:true,x:'Ekvator 0° enlemidir.'},
 {d:'medium',c:'Astronomi',t:'Jüpiter, Güneş Sistemi’nin en büyük gezegenidir.',v:true,x:'Jüpiter çap ve kütle bakımından en büyük gezegendir.'},
 {d:'hard',c:'Biyoloji',t:'Mitokondri kendi DNA’sına sahiptir.',v:true,x:'Mitokondriler çekirdek DNA’sından ayrı, kendilerine ait DNA taşır.'},
 {d:'easy',c:'Tarih',t:'Türkiye Cumhuriyeti 1923 yılında ilan edilmiştir.',v:true,x:'Cumhuriyet 29 Ekim 1923’te ilan edildi.'},
 {d:'medium',c:'Bilim',t:'Saf su deniz seviyesinde 0 °C’de donar.',v:true,x:'Standart basınçta suyun donma noktası 0 °C’dir.'},
 {d:'hard',c:'Coğrafya',t:'Dünyanın en derin okyanus noktası Atlantik Okyanusu’ndadır.',v:false,x:'Challenger Deep, Pasifik Okyanusu’ndaki Mariana Çukuru’ndadır.'},
 {d:'medium',c:'Teknoloji',t:'HTML, tek başına bir programlama dili olarak sınıflandırılır.',v:false,x:'HTML bir işaretleme dilidir.'},
 {d:'easy',c:'Doğa',t:'Arılar çiçeklerin tozlaşmasına katkı sağlar.',v:true,x:'Arılar polen taşıyarak tozlaşmaya yardımcı olur.'},
 {d:'hard',c:'Fizik',t:'Işık, boşlukta yaklaşık saniyede 300 bin kilometre yol alır.',v:true,x:'Işığın boşluktaki hızı yaklaşık 299.792 km/s’dir.'}
];

const QUIZ = [
 {d:'easy',c:'Genel Kültür',t:'Türkiye’nin başkenti hangisidir?',o:['Ankara','İstanbul','İzmir','Bursa'],v:0,x:'Ankara, 13 Ekim 1923’te başkent oldu.'},
 {d:'medium',c:'Bilim',t:'Hücrenin enerji üretiminden sorumlu organeli hangisidir?',o:['Mitokondri','Ribozom','Lizozom','Golgi'],v:0,x:'Mitokondri ATP üretiminde temel rol oynar.'},
 {d:'medium',c:'Coğrafya',t:'Ekvator hangi enlem derecesidir?',o:['0°','23°','45°','90°'],v:0,x:'Ekvator 0° enlemidir.'},
 {d:'hard',c:'Edebiyat',t:'“Kutadgu Bilig” adlı eserin yazarı kimdir?',o:['Yusuf Has Hacip','Kaşgarlı Mahmud','Edip Ahmet Yükneki','Ali Şir Nevai'],v:0,x:'Kutadgu Bilig, Yusuf Has Hacip tarafından yazılmıştır.'},
 {d:'easy',c:'Sinema',t:'Harry Potter serisindeki okulun adı nedir?',o:['Hogwarts','Narnia','Beauxbatons','Durmstrang'],v:0,x:'Harry Potter, Hogwarts Cadılık ve Büyücülük Okulu’nda eğitim alır.'},
 {d:'medium',c:'Müzik',t:'“Bohemian Rhapsody” şarkısını seslendiren grup hangisidir?',o:['Queen','ABBA','The Beatles','Pink Floyd'],v:0,x:'Şarkı Queen’in 1975 tarihli A Night at the Opera albümündedir.'},
 {d:'hard',c:'Bilim',t:'DNA’nın çift sarmal modeliyle ilişkilendirilen baz eşleşmesi hangisidir?',o:['A-T ve G-C','A-G ve T-C','A-C ve G-T','A-A ve G-G'],v:0,x:'Adenin timinle, guanin sitozinle eşleşir.'},
 {d:'medium',c:'Tarih',t:'İstanbul hangi yıl fethedilmiştir?',o:['1453','1299','1517','1071'],v:0,x:'İstanbul 29 Mayıs 1453’te fethedildi.'},
 {d:'easy',c:'Spor',t:'Bir futbol takımının sahada aynı anda kaç oyuncusu bulunur?',o:['11','10','9','12'],v:0,x:'Kaleci dahil 11 oyuncu.'},
 {d:'hard',c:'Coğrafya',t:'Türkiye’nin en yüksek dağı hangisidir?',o:['Ağrı Dağı','Erciyes','Süphan','Kaçkar'],v:0,x:'Ağrı Dağı 5.137 metre yüksekliğindedir.'}
];

const LIAR = [
 {d:'easy',c:'Bilim',t:'Hangisi yanlıştır?',o:['Dünya Güneş’in çevresinde dolanır','Ay Dünya’nın doğal uydusudur','Güneş bir yıldızdır','Mars’ın iki doğal uydusu yoktur'],v:3,x:'Mars’ın Phobos ve Deimos adlı iki doğal uydusu vardır.'},
 {d:'medium',c:'Biyoloji',t:'Hangisi yanlıştır?',o:['DNA’da timin bulunur','RNA’da urasil bulunur','İnsan alyuvarı olgunlaşınca çekirdeğini kaybeder','Mitokondri protein sentezinin tek merkezidir'],v:3,x:'Protein sentezinde ribozomlar görev yapar.'},
 {d:'medium',c:'Coğrafya',t:'Hangisi yanlıştır?',o:['Sahra Afrika’dadır','Amazon Güney Amerika’dadır','Alpler Avrupa’dadır','Himalayalar Afrika’dadır'],v:3,x:'Himalayalar Asya kıtasındadır.'},
 {d:'hard',c:'Edebiyat',t:'Hangisi yanlıştır?',o:['Orhun Yazıtları Göktürk dönemindendir','Divanü Lügati’t-Türk Kaşgarlı Mahmud’undur','Kutadgu Bilig Yusuf Has Hacip’indir','Dede Korkut hikâyeleri Servetifünun döneminde yazılmıştır'],v:3,x:'Dede Korkut anlatıları çok daha eski Türk sözlü kültürüne dayanır.'},
 {d:'easy',c:'Genel Kültür',t:'Hangisi yanlıştır?',o:['Penguenler kuştur','Yarasalar memelidir','Yunuslar balıktır','Balinalar memelidir'],v:2,x:'Yunuslar akciğerle solunum yapan memelilerdir.'}
];

const EMOJI = [
 {d:'easy',c:'Şarkı',t:'🧑‍🚀🌌🚀🪐✨🎶',a:['Uzay','Uzayda'],x:'Uzay temalı şarkı bilmecesi'},
 {d:'medium',c:'Şarkı',t:'💔📞🌧️🕰️🥀🎤',a:['Ağla','Oğuzhan Koç Ağla'],x:'Ağla'},
 {d:'medium',c:'Şarkı',t:'🌙📆🌸💃🎵❤️',a:['Aylardan Mayıs'],x:'Aylardan Mayıs'},
 {d:'easy',c:'Şarkı',t:'💍👰🤵💔🎶🌹',a:['Yüzük','Oğuzhan Koç Yüzük'],x:'Yüzük'},
 {d:'medium',c:'Şarkı',t:'☁️⛓️🕊️💨🎧🌤️',a:['Bulutlara Esir Olduk'],x:'Bulutlara Esir Olduk'},
 {d:'easy',c:'Şarkı',t:'🧊🔥👶🎤🎶🕺',a:['Ice Ice Baby'],x:'Ice Ice Baby'},
 {d:'medium',c:'Şarkı',t:'💃🪩✨🕺🎵🌈',a:['Snap','Manifest Snap'],x:'Snap'},
 {d:'medium',c:'Şarkı',t:'⏳💔🌌🫂🎤🎶',a:['Zamansızdık','Manifest Zamansızdık'],x:'Zamansızdık'},
 {d:'easy',c:'Şarkı',t:'💗🌸🎀☁️😊🎶',a:['Toz Pembe','Manifest Toz Pembe'],x:'Toz Pembe'},
 {d:'hard',c:'Şarkı',t:'🧪🧠🔐🌀🎧🎵',a:['KTS','Manifest KTS'],x:'KTS'},
 {d:'easy',c:'Film',t:'🧙‍♂️⚡👓🏰🪄🐍',a:['Harry Potter'],x:'Harry Potter'},
 {d:'medium',c:'Film',t:'🦖🏝️🚙🌴🧬😱',a:['Jurassic Park'],x:'Jurassic Park'},
 {d:'medium',c:'Film',t:'🧑‍🚀🌽🌌⏳🪐🚀',a:['Interstellar','Yıldızlararası'],x:'Interstellar'},
 {d:'easy',c:'Dizi',t:'🧪👨‍🏫🚐💎🏜️⚗️',a:['Breaking Bad'],x:'Breaking Bad'},
 {d:'medium',c:'Dizi',t:'👑🐉⚔️🏰❄️🔥',a:['Game of Thrones'],x:'Game of Thrones'},
 {d:'easy',c:'Oyun',t:'⛏️🧱🌳🐷💎🌙',a:['Minecraft'],x:'Minecraft'},
 {d:'medium',c:'Oyun',t:'🍄👨🏻‍🔧🏁🏎️⭐🎮',a:['Mario Kart','Super Mario'],x:'Mario'},
 {d:'hard',c:'Film',t:'🧠💤🌀🏙️⏰🪙',a:['Inception','Başlangıç'],x:'Inception'},
 {d:'easy',c:'Film',t:'🐠🌊🔎👨‍👦🪸🐢',a:['Kayıp Balık Nemo','Finding Nemo'],x:'Kayıp Balık Nemo'},
 {d:'medium',c:'Film',t:'🦇🌃🤡🚓🏙️🃏',a:['Batman','The Dark Knight','Kara Şövalye'],x:'The Dark Knight'},
 {d:'hard',c:'Şarkı',t:'🛣️🔥😈🎸🤘🌋',a:['Highway to Hell'],x:'Highway to Hell'},
 {d:'medium',c:'Şarkı',t:'🧍‍♂️🚫🧍‍♀️🧽🎤🎶',a:['No Scrubs'],x:'No Scrubs'},
 {d:'easy',c:'Şarkı',t:'🐑🐑🐑🎤💃🎶',a:['Kuzu Kuzu'],x:'Kuzu Kuzu'},
 {d:'medium',c:'Şarkı',t:'🧿💃🕺✨🎶🌟',a:['Şımarık'],x:'Şımarık'},
 {d:'medium',c:'Şarkı',t:'🦁👑🌅🎬🎵🌍',a:['Circle of Life'],x:'Circle of Life'},
 {d:'hard',c:'Şarkı',t:'🌧️☔💔🚶‍♀️🎧🎶',a:['Set Fire to the Rain'],x:'Set Fire to the Rain'},
 {d:'easy',c:'Film',t:'🧸🤠🚀👦🏠🎬',a:['Toy Story'],x:'Toy Story'},
 {d:'medium',c:'Film',t:'🦈🌊🚤🏖️😱🎬',a:['Jaws'],x:'Jaws'},
 {d:'medium',c:'Dizi',t:'👩‍⚕️🏥🩺💉📺❤️',a:['Grey’s Anatomy','Greys Anatomy'],x:'Grey’s Anatomy'},
 {d:'hard',c:'Film',t:'🧑‍🚀🌍🛰️💥🪐⏱️',a:['Gravity'],x:'Gravity'}
];

const SURVEYS = [
 {q:'Bir kafede en az sipariş edeceğin içecek hangisi?',o:[['Filtre kahve',38],['Çay',30],['Limonata',18],['Sıcak çikolata',10],['Sade soda',4]]},
 {q:'Tatile çıkarken en son hangisini yanına alırsın?',o:[['Telefon',40],['Cüzdan',28],['Güneş kremi',16],['Kitap',10],['Şemsiye',6]]},
 {q:'Bir yarışmada hangi ödül seni en az heyecanlandırır?',o:[['Nakit para',42],['Tatil',25],['Yeni telefon',18],['Oyun konsolu',10],['Kupa',5]]},
 {q:'Bir arkadaş buluşmasında en az tercih edeceğin aktivite?',o:[['Yemek yemek',35],['Sinema',26],['Bowling',18],['Karaoke',13],['Sabah koşusu',8]]},
 {q:'Evde en az kullandığın eşya hangisi?',o:[['Telefon',36],['Televizyon',24],['Masa lambası',18],['Blender',14],['Dikiş makinesi',8]]},
 {q:'Bir süper gücü en az ne zaman kullanmak isterdin?',o:[['Uçmak',34],['Işınlanmak',28],['Görünmezlik',18],['Zihin okumak',12],['Balıklarla konuşmak',8]]},
 {q:'Bir müzik listesinde en az hangi türü açarsın?',o:[['Pop',35],['Rap',25],['Rock',18],['Klasik',14],['Polka',8]]},
 {q:'Bir okul dersinde en az hangi etkinliği seçersin?',o:[['Test çözmek',35],['Sunum yapmak',25],['Grup çalışması',18],['Laboratuvar',14],['Tahtada şarkı söylemek',8]]},
 {q:'Bir yolculukta en az hangi manzarayı fotoğraflarsın?',o:[['Deniz',34],['Dağ',25],['Şehir',20],['Gün batımı',13],['Otopark',8]]},
 {q:'Bir evcil hayvan olarak en az hangisini beslemek istersin?',o:[['Kedi',35],['Köpek',30],['Kuş',18],['Balık',12],['Tarantula',5]]},
 {q:'Bir restoranda en az hangi tatlıyı seçersin?',o:[['Baklava',35],['Sütlaç',25],['Cheesecake',18],['Dondurma',14],['Tuzlu kraker',8]]},
 {q:'Bir gün boyunca en az hangi uygulamayı kullanırsın?',o:[['Mesajlaşma',35],['Harita',25],['Müzik',20],['Video',12],['Hesap makinesi',8]]}
];

const FILMS = [
 {id:'f_v13_001',title:'The Truman Show',en:'The Truman Show',year:1998,region:'hollywood',categories:['Hollywood','Dram','Bilim Kurgu'],series:'',d:'medium',pop:'high',answers:['the truman show','truman show']},
 {id:'f_v13_002',title:'Whiplash',en:'Whiplash',year:2014,region:'hollywood',categories:['Hollywood','Dram','Müzik'],series:'',d:'hard',pop:'high',answers:['whiplash']},
 {id:'f_v13_003',title:'Parasite',en:'Parasite',year:2019,region:'hollywood',categories:['Hollywood','Gerilim','Dram'],series:'',d:'medium',pop:'high',answers:['parasite','parazit']},
 {id:'f_v13_004',title:'Coco',en:'Coco',year:2017,region:'hollywood',categories:['Hollywood','Animasyon','Pixar'],series:'',d:'easy',pop:'high',answers:['coco']},
 {id:'f_v13_005',title:'The Grand Budapest Hotel',en:'The Grand Budapest Hotel',year:2014,region:'hollywood',categories:['Hollywood','Komedi'],series:'',d:'hard',pop:'medium',answers:['the grand budapest hotel','grand budapest hotel']},
 {id:'f_v13_006',title:'The Social Network',en:'The Social Network',year:2010,region:'hollywood',categories:['Hollywood','Dram'],series:'',d:'medium',pop:'high',answers:['the social network']},
 {id:'f_v13_007',title:'The Wolf of Wall Street',en:'The Wolf of Wall Street',year:2013,region:'hollywood',categories:['Hollywood','Komedi','Suç ve Polisiye'],series:'',d:'medium',pop:'high',answers:['the wolf of wall street','wolf of wall street']},
 {id:'f_v13_008',title:'A Separation',en:'A Separation',year:2011,region:'hollywood',categories:['Dram'],series:'',d:'hard',pop:'medium',answers:['a separation','bir ayrilik']},
 {id:'f_v13_009',title:'The Intouchables',en:'The Intouchables',year:2011,region:'hollywood',categories:['Dram','Komedi'],series:'',d:'medium',pop:'high',answers:['the intouchables','intouchables','can dostum']},
 {id:'f_v13_010',title:'The Pianist',en:'The Pianist',year:2002,region:'hollywood',categories:['Dram','Savaş'],series:'',d:'hard',pop:'high',answers:['the pianist','piyanist']},
 {id:'f_v13_011',title:'The Green Mile',en:'The Green Mile',year:1999,region:'hollywood',categories:['Dram','Fantastik'],series:'',d:'medium',pop:'high',answers:['the green mile','yesil yol']},
 {id:'f_v13_012',title:'Ayla',en:'Ayla',year:2017,region:'tr',categories:['Türk Sineması','Dram'],series:'',d:'easy',pop:'high',answers:['ayla']},
 {id:'f_v13_013',title:'Babam ve Oğlum',en:'My Father and My Son',year:2005,region:'tr',categories:['Türk Sineması','Dram'],series:'',d:'easy',pop:'high',answers:['babam ve oglum','babam ve oğlum']},
 {id:'f_v13_014',title:'G.O.R.A.',en:'G.O.R.A.',year:2004,region:'tr',categories:['Türk Sineması','Komedi','Bilim Kurgu'],series:'',d:'easy',pop:'high',answers:['gora','g.o.r.a']},
 {id:'f_v13_015',title:'A.R.O.G.',en:'A.R.O.G.',year:2008,region:'tr',categories:['Türk Sineması','Komedi','Bilim Kurgu'],series:'',d:'easy',pop:'high',answers:['arog','a.r.o.g']},
 {id:'f_v13_016',title:'Kelebeğin Rüyası',en:'The Butterfly’s Dream',year:2013,region:'tr',categories:['Türk Sineması','Dram'],series:'',d:'medium',pop:'high',answers:['kelebegin ruyasi','kelebeğin rüyası']},
 {id:'f_v13_017',title:'Vizontele',en:'Vizontele',year:2001,region:'tr',categories:['Türk Sineması','Komedi'],series:'',d:'easy',pop:'high',answers:['vizontele']},
 {id:'f_v13_018',title:'Aile Arasında',en:'Aile Arasında',year:2017,region:'tr',categories:['Türk Sineması','Komedi'],series:'',d:'easy',pop:'high',answers:['aile arasinda','aile arasında']},
 {id:'f_v13_019',title:'The Shawshank Redemption',en:'The Shawshank Redemption',year:1994,region:'hollywood',categories:['Hollywood','Dram'],series:'',d:'medium',pop:'high',answers:['the shawshank redemption','esaretin bedeli']},
 {id:'f_v13_020',title:'The Prestige',en:'The Prestige',year:2006,region:'hollywood',categories:['Hollywood','Gerilim','Gizem'],series:'',d:'hard',pop:'high',answers:['the prestige','prestij']}
];


const WORDS = {
 easy: ['martı','kavanoz','mandalina','pencere','bisiklet','uçurtma','mercan','fener','bavul','papatya'],
 medium: ['serzeniş','mürekkep','kestirme','çınlama','savrulmak','kıvrım','yadigâr','mahzen','serüven','yansıma'],
 hard: ['müteşekkir','mütehassis','mütemadi','müktesebat','mütereddit','müphemiyet','mücerret','müteferrik','muvazene','müeyyide']
};
const CONNECTIONS = [
 {d:'easy',c:'Müzik',w:['Nota','Ritim','Melodi','Enstrüman'],a:['müzik','müzik yapmak','müzikal öğeler']},
 {d:'easy',c:'Seyahat',w:['Pasaport','Valiz','Bilet','Havalimanı'],a:['seyahat','uçak yolculuğu','yurt dışı yolculuğu']},
 {d:'medium',c:'Biyoloji',w:['Klorofil','Işık','Karbondioksit','Glikoz'],a:['fotosentez','fotosentez süreci']},
 {d:'medium',c:'Edebiyat',w:['Kafiye','Redif','Ölçü','Dize'],a:['şiir','şiir bilgisi','şiirin yapı unsurları']},
 {d:'medium',c:'Teknoloji',w:['Piksel','Çözünürlük','Ekran','Renk'],a:['görüntü','dijital görüntü','ekran teknolojisi']},
 {d:'hard',c:'Astronomi',w:['Yörünge','Kütle','Çekim','Uydu'],a:['kütle çekimi','yörüngesel hareket','yerçekimi']},
 {d:'hard',c:'Dilbilim',w:['Özne','Yüklem','Nesne','Tümleç'],a:['cümlenin ögeleri','cümle bilgisi']},
 {d:'hard',c:'Kimya',w:['Mol','Avogadro','Tanecik','Madde'],a:['mol kavramı','kimyasal miktar','avogadro sayısı']}
];
const BLUFF = [
 {q:'“Apricity” kelimesi neyi anlatır?',a:'Soğuk havada güneşin sıcaklığını hissetmek',fake:['Yağmurdan önceki toprak kokusu','Deniz üzerinde oluşan ince sis','Gün batımından sonraki kızıllık'],c:'Kelime bilgisi'},
 {q:'“Petrikor” hangi kokudur?',a:'Yağmurdan sonra toprağın yaydığı koku',fake:['Yeni kesilmiş çimen kokusu','Eski kitap kokusu','Deniz tuzu kokusu'],c:'Kelime bilgisi'},
 {q:'Satrançta “rok” hamlesi hangi iki taşı birlikte hareket ettirir?',a:'Şah ve kale',fake:['Vezir ve kale','Şah ve at','Fil ve şah'],c:'Spor ve oyun'},
 {q:'Fotosentezde bitkilerin kullandığı pigment hangisidir?',a:'Klorofil',fake:['Hemoglobin','Melanin','Keratin'],c:'Biyoloji'},
 {q:'“Münazara” ne tür bir etkinliktir?',a:'Bir konunun karşıt görüşlerle tartışılması',fake:['Şiirin ezberden okunması','Bir deneyin laboratuvarda tekrarlanması','Bir müzik eserinin topluca seslendirilmesi'],c:'Dil ve kültür'}
];
const BIGGER = [
 {c:'Bilim',a:'Atom',b:'Molekül',metric:'Yapısal ölçek',v:1,x:'Molekül, iki veya daha fazla atomun kimyasal bağla birleşmesiyle oluşur.'},
 {c:'Coğrafya',a:'Karadeniz',b:'Marmara Denizi',metric:'Yüzey alanı',v:0,x:'Karadeniz’in yüzey alanı Marmara Denizi’nden çok daha büyüktür.'},
 {c:'Spor',a:'Basketbol sahası',b:'Voleybol sahası',metric:'Oyun alanı yüzölçümü',v:0,x:'Basketbol sahası 28×15 m; voleybol sahası 18×9 m ölçülerindedir.'},
 {c:'Hayvanlar',a:'Zürafa',b:'Kutup ayısı',metric:'Tipik yetişkin boyu',v:0,x:'Zürafalar ayakta boy bakımından kutup ayılarından çok daha uzundur.'},
 {c:'Bilim',a:'Bir kilometre',b:'Bir deniz mili',metric:'Uzunluk',v:1,x:'Bir deniz mili 1.852 metre, bir kilometre 1.000 metredir.'}
];
const IMPOSTER = [
 {d:'easy',c:'Meyve',common:'Elma',imposter:'Armut'},
 {d:'easy',c:'Müzik',common:'Gitar',imposter:'Piyano'},
 {d:'medium',c:'Spor',common:'Basketbol',imposter:'Voleybol'},
 {d:'medium',c:'Ulaşım',common:'Metro',imposter:'Tramvay'},
 {d:'hard',c:'Uzay',common:'Mars',imposter:'Europa'}
];

module.exports = { TF, QUIZ, LIAR, EMOJI, SURVEYS, FILMS, WORDS, CONNECTIONS, BLUFF, BIGGER, IMPOSTER };
