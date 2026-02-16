// Medical Terminology Data - Extracted from PDFs

export const categories = [
  { id: 'directional', name: 'Anatomik Yön Terimleri', icon: 'Navigation', color: 'accent' },
  { id: 'movement', name: 'Temel Hareket Terimleri', icon: 'Activity', color: 'primary' },
  { id: 'regional', name: 'Bölgesel Hareket Terimleri', icon: 'Move', color: 'secondary' },
  { id: 'skull', name: 'Kafatası Kemikleri', icon: 'Skull', color: 'primary' },
  { id: 'facial', name: 'Yüz Kemikleri', icon: 'User', color: 'secondary' },
  { id: 'trunk', name: 'Gövde Kemikleri', icon: 'Box', color: 'accent' }
];

export const medicalTermsData = {
  directional: [
    { id: 111, term: 'Anterior', english: 'Anterior', definition: 'Ön anlamına gelir.', category: 'directional' },
    { id: 112, term: 'Posterior', english: 'Posterior', definition: 'Arka anlamına gelir.', category: 'directional' },
    { id: 113, term: 'Medialis', english: 'Medial', definition: 'Vücudun ortasından geçen çizgiye doğru anlamına gelir.', category: 'directional' },
    { id: 114, term: 'Lateralis', english: 'Lateral', definition: 'Vücudun ortasından geçen çizgiden uzağa doğru anlamına gelir.', category: 'directional' },
    { id: 115, term: 'Posterior', english: 'Posterior', definition: 'Vücudun ortasından geçen çizgiye doğru anlamına gelir.', category: 'directional' },
    { id: 116, term: 'Proximalis', english: 'Proximal', definition: 'Bir yapının başlangıç noktasına (orijinine) daha yakın olan kısmıdır.', category: 'directional' },
    { id: 117, term: 'Distalis', english: 'Distal', definition: 'Bir yapının başlangıç noktasından daha uzak olan kısmıdır.', category: 'directional' },
    { id: 118, term: 'Superior', english: 'Superior', definition: 'Anatomik pozisyonda daha yukarıda bulunan kısımdır.', category: 'directional' },
    { id: 119, term: 'Inferior', english: 'Inferior', definition: 'Anatomik pozisyonda daha aşağıda bulunan kısımdır.', category: 'directional' },
    { id: 120, term: 'Superficialis', english: 'Superficial', definition: 'Vücudun yüzeyine yakın taraftaki kısmı ifade eder.', category: 'directional' },
    { id: 121, term: 'Profundus', english: 'Deep', definition: 'Vücudun derinindeki kısmı ifade eder.', category: 'directional' }
  ],
  movement: [
    { id: 201, term: 'Flexio', english: 'Flexion', definition: 'İki vücut parçası arasındaki açıyı azaltan hareketi ifade eder.', category: 'movement' },
    { id: 202, term: 'Extantio', english: 'Extantion', definition: 'İki vücut parçası arasındaki açıyı arttıran hareketi ifade eder.', category: 'movement' },
    { id: 203, term: 'Abductio', english: 'Abduction', definition: 'Orta hattan uzaklaşma hareketidir.', category: 'movement' },
    { id: 204, term: 'Adductio', english: 'Adduction', definition: 'Orta hatta yakınlaşma hareketidir.', category: 'movement' },
    { id: 205, term: 'Rotatio Medialis', english: 'Medial Rotation', definition: 'Orta hatta yakınlaşan bir dönme hareketidir.', category: 'movement' },
    { id: 206, term: 'Rotatio Lateralis', english: 'Lateral Rotation', definition: 'Orta hattan uzaklaşan bir dönme hareketidir.', category: 'movement' },
    { id: 207, term: 'Internus', english: 'Internal', definition: 'Benzer yapılar arasında, daha içte konumlanan yapıyı ifade eden anatomik terimdir.', category: 'movement' },
    { id: 208, term: 'Externus', english: 'External', definition: 'Benzer yapılar arasında, daha dışta konumlanan yapıyı ifade eden anatomik terimdir.', category: 'movement' },
    { id: 209, term: 'Circumductio', english: 'Circumduction', definition: 'Hareketin kontrol edildiği eklemden uzanan bir uzvun konik hareketi olarak tanımlanabilir.', category: 'movement' }
  ],
  regional: [
    { id: 301, term: 'Dorsiflexio', english: 'Dorsiflexion', definition: 'Ayak bileğinde fleksiyonu ifade eder, böylece ayak daha yukarıya doğru bakar.', category: 'regional' },
    { id: 302, term: 'Plantiflexio', english: 'Plantar Flexion', definition: 'Ayak bileğinde ekstansiyonu ifade eder, böylece ayak aşağıya doğru bakar.', category: 'regional' },
    { id: 303, term: 'Invertio', english: 'Invertion', definition: 'Tabanın vücudun orta çizgisine doğru dönmesini, yani medial yöne bakmasını ifade eder.', category: 'regional' },
    { id: 304, term: 'Evertio', english: 'Evertion', definition: 'Tabanın vücudun orta hattan uzağa dönmesini, yani lateral yöne bakmasını ifade eder.', category: 'regional' },
    { id: 305, term: 'Pronatio', english: 'Pronation', definition: 'Anatomik pozisyonda avuç içinin aşağıya (inferior) bakacak şekilde döndürülmesi hareketidir.', category: 'regional' },
    { id: 306, term: 'Supinatio', english: 'Supination', definition: 'Anatomik pozisyonda avuç içinin yukarıya (superior) bakacak şekilde döndürülmesi hareketidir.', category: 'regional' },
    { id: 307, term: 'Elevatio', english: 'Elevation', definition: 'Yukarı yönde hareketi ifade eder.', category: 'regional' },
    { id: 308, term: 'Depressio', english: 'Depression', definition: 'Aşağı yönde hareketi ifade eder.', category: 'regional' },
    { id: 309, term: 'Protractio', english: 'Protraction', definition: 'Bir şeye uzanma hareketidir.', category: 'regional' },
    { id: 310, term: 'Retractio', english: 'Retraction', definition: 'Bir şeyi kaldırma hareketidir.', category: 'regional' },
    { id: 311, term: 'Oppositio', english: 'Opposition', definition: 'Başparmağın diğer parmaklara doğru yönelerek temas etmesi hareketidir.', category: 'regional' },
    { id: 312, term: 'Repositio', english: 'Reposition', definition: 'Başparmağın başlangıç konumuna geri dönmesidir.', category: 'regional' }
  ],
  skull: [
    { id: 401, term: 'Os Frontale', english: 'Frontal Bone', definition: 'Beyni çevreleyen ve koruyan, kafatasının üst kısmını oluşturan kemiktir.', category: 'skull' },
    { id: 402, term: 'Os Parietale', english: 'Parietal Bone', definition: 'Kafatasının üst dış duvarını ve tavanını oluşturan büyük, kavisli bir kemiktir.', category: 'skull' },
    { id: 403, term: 'Os Temporale', english: 'Temporal Bone', definition: 'Kafatasının alt yan duvarlarına katkıda bulunur.', category: 'skull' },
    { id: 404, term: 'Os Occipitale', english: 'Occipital Bone', definition: 'Kafatasının arka duvarının ve tabanının büyük bir bölümünü oluşturan kemiktir.', category: 'skull' },
    { id: 405, term: 'Os Sphenoideum', english: 'Sphenoid Bone', definition: 'Beyni çevreleyen ve koruyan kafatasının üst kısmını oluşturan kemiklerden biridir.', category: 'skull' },
    { id: 406, term: 'Os Ethmoideum', english: 'Ethmoid Bone', definition: 'Kafatasının üst kısmında yer alır ve beyni çevreleyip korur.', category: 'skull' }
  ],
  facial: [
    { id: 501, term: 'Os Nasale', english: 'Nasal Bone', definition: 'Üst yüzün ortasında, Maxilla ön çıkıntıları arasında yan yana yer alan küçük dikdörtgen şekilli kemikler olup birlikte burun sırtını oluştururlar.', category: 'facial' },
    { id: 502, term: 'Os Lacrimalia', english: 'Lacrimal Bone', definition: 'Medial Orbital duvarların ön kısmını oluşturan çiftli kraniofasiyal kemiklerdir.', category: 'facial' },
    { id: 503, term: 'Os Zygomaticum', english: 'Zygomatic Bone', definition: 'Yanağın çıkıntısını oluşturan önemli bir yüz kemiğidir. Şekli kabaca dikdörtgen şeklindedir.', category: 'facial' },
    { id: 504, term: 'Maxilla', english: 'Maxilla', definition: 'Yüzün orta üçte birini oluşturan, orta hatta birleşen bir çift simetrik kemiktir.', category: 'facial' },
    { id: 505, term: 'Os Palatinum', english: 'Palatine Bone', definition: 'Orta hatta birleşen çift L şeklinde kemiklerdir.', category: 'facial' },
    { id: 506, term: 'Processus Maxillaris Conchae Nasalis Inferioris', english: 'Maxillary Process of Inferior Nasal Concha', definition: 'Inferior Nasal Concha\'nın lateral yüzünden çıkan, Maxilla ile eklemleşen kemik çıkıntısıdır.', category: 'facial' },
    { id: 507, term: 'Vomer', english: 'Vomer', definition: 'Eşlenmemiş yüz kemiklerinden biridir ve kemik nasal septumun posteroinferior bölümünü oluşturur. İki burun boşluğu arasında orta hatta yer alır.', category: 'facial' },
    { id: 508, term: 'Mandibula', english: 'Mandible', definition: 'Alt çenenin tek orta hat kemiğidir.', category: 'facial' }
  ],
  trunk: [
    { id: 601, term: 'Columna Vertebralis', english: 'Vertebral Column', definition: 'Omur adı verilen ve Intervertebral Disklerle birbirinden ayrılan 33 kemikten oluşur.', category: 'trunk' },
    { id: 602, term: 'Sternum', english: 'Sternum', definition: 'Clavicula ve Kaburgalarla eklemlenen ön orta hat göğüs duvarı kemik plakasıdır.', category: 'trunk' },
    { id: 603, term: 'Costae', english: 'Ribs', definition: 'Göğüs organlarını koruyan göğüs kafesinin ana yapısını oluşturur, ancak asıl işlevi solunuma yardımcı olmaktır.', category: 'trunk' },
    { id: 604, term: 'Vertebra', english: 'Vertebra', definition: 'Omur, Omurga\'nın temel segmental birimidir.', category: 'trunk' }
  ]
};

// Get all terms as a flat array
export const getAllTerms = () => {
  return Object.values(medicalTermsData).flat();
};

// Get terms by category
export const getTermsByCategory = (categoryId) => {
  return medicalTermsData[categoryId] || [];
};

// Get random terms for games
export const getRandomTerms = (count = 10, categoryId = null) => {
  const terms = categoryId ? getTermsByCategory(categoryId) : getAllTerms();
  const shuffled = [...terms].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Search terms
export const searchTerms = (query) => {
  const allTerms = getAllTerms();
  const lowerQuery = query.toLowerCase();
  return allTerms.filter(term =>
    term.term.toLowerCase().includes(lowerQuery) ||
    term.turkish.toLowerCase().includes(lowerQuery) ||
    term.definition.toLowerCase().includes(lowerQuery)
  );
};