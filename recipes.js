// Ne Pişirsem? - Türk & Dünya Ev Mutfağı (62 Tarif)

const INGREDIENT_CATEGORIES = [
  { id: "sebze", name: "Sebze & Yeşillik" },
  { id: "protein", name: "Et, Tavuk, Balık & Yumurta" },
  { id: "bakliyat", name: "Bakliyat, Tahıl & Hamur" },
  { id: "sut", name: "Süt Ürünleri" },
  { id: "sos", name: "Salça, Yağ & Sos" },
  { id: "baharat", name: "Baharat, Kahve & Kuruyemiş" }
];

const INGREDIENTS = [
  { id: "domates", name: "Domates", icon: "🍅", cat: "sebze" },
  { id: "salatalik", name: "Salatalık", icon: "🥒", cat: "sebze" },
  { id: "sogan", name: "Kuru Soğan", icon: "🧅", cat: "sebze", pantry: true },
  { id: "sarimsak", name: "Sarımsak", icon: "🧄", cat: "sebze", pantry: true },
  { id: "yesil_biber", name: "Yeşil Biber", icon: "🫑", cat: "sebze" },
  { id: "kapya_biber", name: "Kapya Biber", icon: "🌶️", cat: "sebze" },
  { id: "dolmalik_biber", name: "Dolmalık Biber", icon: "🫑", cat: "sebze" },
  { id: "patlican", name: "Patlıcan", icon: "🍆", cat: "sebze" },
  { id: "patates", name: "Patates", icon: "🥔", cat: "sebze" },
  { id: "taze_fasulye", name: "Taze Fasulye", icon: "🫛", cat: "sebze" },
  { id: "kabak", name: "Kabak", icon: "🥒", cat: "sebze" },
  { id: "havuc", name: "Havuç", icon: "🥕", cat: "sebze" },
  { id: "pirasa", name: "Pırasa", icon: "🥬", cat: "sebze" },
  { id: "enginar", name: "Enginar", icon: "🥗", cat: "sebze" },
  { id: "bezelye", name: "Bezelye", icon: "🫛", cat: "sebze" },
  { id: "mantar", name: "Mantar", icon: "🍄", cat: "sebze" },
  { id: "maydanoz", name: "Maydanoz", icon: "🌿", cat: "sebze" },
  { id: "dereotu", name: "Dereotu", icon: "🌿", cat: "sebze" },
  { id: "taze_sogan", name: "Taze Soğan", icon: "🧅", cat: "sebze" },
  { id: "marul", name: "Marul / Roka", icon: "🥬", cat: "sebze" },
  { id: "limon", name: "Limon", icon: "🍋", cat: "sebze", pantry: true },
  { id: "zeytin", name: "Zeytin", icon: "🫒", cat: "sebze" },

  { id: "kiyma", name: "Kıyma", icon: "🥩", cat: "protein" },
  { id: "kusbasi_et", name: "Kuşbaşı Dana Eti", icon: "🥩", cat: "protein" },
  { id: "tavuk_gogsu", name: "Tavuk Göğsü", icon: "🍗", cat: "protein" },
  { id: "tavuk_but", name: "Tavuk But / Kalça", icon: "🍗", cat: "protein" },
  { id: "hamsi", name: "Hamsi", icon: "🐟", cat: "protein" },
  { id: "sucuk", name: "Sucuk", icon: "🍖", cat: "protein" },
  { id: "yumurta", name: "Yumurta", icon: "🥚", cat: "protein" },

  { id: "kirmizi_mercimek", name: "Kırmızı Mercimek", icon: "🥣", cat: "bakliyat" },
  { id: "kuru_fasulye", name: "Kuru Fasulye", icon: "🫘", cat: "bakliyat" },
  { id: "nohut", name: "Nohut", icon: "🫘", cat: "bakliyat" },
  { id: "tarhana", name: "Ev Tarhanası", icon: "🥣", cat: "bakliyat" },
  { id: "pirinc", name: "Pirinç", icon: "🍚", cat: "bakliyat" },
  { id: "arpa_sehriye", name: "Arpa Şehriye", icon: "🌾", cat: "bakliyat" },
  { id: "tel_sehriye", name: "Tel Şehriye", icon: "🌾", cat: "bakliyat" },
  { id: "bulgur", name: "Pilavlık Bulgur", icon: "🌾", cat: "bakliyat" },
  { id: "ince_bulgur", name: "İnce Bulgur", icon: "🌾", cat: "bakliyat" },
  { id: "makarna", name: "Makarna", icon: "🍝", cat: "bakliyat" },
  { id: "noodle", name: "Noodle", icon: "🍜", cat: "bakliyat" },
  { id: "lazanya_yapragi", name: "Lazanya Yaprağı", icon: "🍝", cat: "bakliyat" },
  { id: "manti", name: "Mantı", icon: "🥟", cat: "bakliyat" },
  { id: "yufka", name: "Hazır Yufka", icon: "🫓", cat: "bakliyat" },
  { id: "lavas", name: "Lavaş", icon: "🫓", cat: "bakliyat" },
  { id: "un", name: "Un", icon: "🌾", cat: "bakliyat", pantry: true },
  { id: "misir_unu", name: "Mısır Unu", icon: "🌽", cat: "bakliyat" },
  { id: "irmik", name: "İrmik", icon: "🌾", cat: "bakliyat" },
  { id: "nisasta", name: "Mısır Nişastası", icon: "🌽", cat: "bakliyat" },
  { id: "galeta_unu", name: "Galeta Unu / Bayat Ekmek", icon: "🍞", cat: "bakliyat" },
  { id: "kedi_dili", name: "Kedidili Bisküvi", icon: "🍪", cat: "bakliyat" },
  { id: "maya", name: "Kuru Maya", icon: "✨", cat: "bakliyat" },

  { id: "yogurt", name: "Yoğurt", icon: "🥛", cat: "sut" },
  { id: "suzme_yogurt", name: "Süzme Yoğurt", icon: "🥛", cat: "sut" },
  { id: "sut", name: "Süt", icon: "🥛", cat: "sut" },
  { id: "krema", name: "Krema", icon: "🍶", cat: "sut" },
  { id: "labne", name: "Labne Peyniri", icon: "🧀", cat: "sut" },
  { id: "beyaz_peynir", name: "Beyaz Peynir", icon: "🧀", cat: "sut" },
  { id: "kasar_peyniri", name: "Kaşar Peyniri", icon: "🧀", cat: "sut" },
  { id: "tereyagi", name: "Tereyağı", icon: "🧈", cat: "sut", pantry: true },

  { id: "domates_salcasi", name: "Domates Salçası", icon: "🥫", cat: "sos", pantry: true },
  { id: "biber_salcasi", name: "Biber Salçası", icon: "🥫", cat: "sos" },
  { id: "nar_eksisi", name: "Nar Ekşisi", icon: "🍯", cat: "sos" },
  { id: "tahin", name: "Tahin", icon: "🫙", cat: "sos" },
  { id: "soya_sosu", name: "Soya Sosu", icon: "🫙", cat: "sos" },
  { id: "zeytinyagi", name: "Zeytinyağı", icon: "🫒", cat: "sos", pantry: true },
  { id: "sivi_yag", name: "Sıvı Yağ", icon: "🧴", cat: "sos", pantry: true },

  { id: "tuz", name: "Tuz", icon: "🧂", cat: "baharat", pantry: true },
  { id: "karabiber", name: "Karabiber", icon: "🧂", cat: "baharat", pantry: true },
  { id: "pul_biber", name: "Pul Biber", icon: "🌶️", cat: "baharat", pantry: true },
  { id: "kuru_nane", name: "Kuru Nane", icon: "🌿", cat: "baharat", pantry: true },
  { id: "kimyon", name: "Kimyon", icon: "🌿", cat: "baharat" },
  { id: "kekik", name: "Kekik", icon: "🌿", cat: "baharat" },
  { id: "kori", name: "Köri", icon: "✨", cat: "baharat" },
  { id: "seker", name: "Toz Şeker", icon: "🍬", cat: "baharat", pantry: true },
  { id: "vanilin", name: "Vanilin / Kabartma Tozu", icon: "✨", cat: "baharat" },
  { id: "kahve", name: "Granül Kahve", icon: "☕", cat: "baharat" },
  { id: "kakao", name: "Kakao", icon: "🍫", cat: "baharat" },
  { id: "ceviz", name: "Ceviz İçi", icon: "🌰", cat: "baharat" },
  { id: "findik_tarcin", name: "Tarçın / Fındık / Ceviz", icon: "🌰", cat: "baharat" }
];

const DINNER_CATEGORIES = [
  { id: "Tümü", label: "Tümü" },
  { id: "Dünya Mutfağı", label: "Dünya Mutfağı" },
  { id: "Ana Yemek", label: "Ana Yemek" },
  { id: "Çorba", label: "Çorba" },
  { id: "Zeytinyağlı", label: "Zeytinyağlı" },
  { id: "Pilav & Makarna", label: "Pilav & Makarna" },
  { id: "Börek & Hamur İşi", label: "Börek & Hamur İşi" },
  { id: "Salatalar", label: "Salatalar" },
  { id: "Mezeler", label: "Mezeler" },
  { id: "Tatlı", label: "Tatlı" },
  { id: "Favoriler", label: "Favoriler" }
];

const RECIPES = [
  {
    "id": "mercimek_corbasi",
    "name": "Mercimek Çorbası",
    "category": "Çorba",
    "image": "images/mercimek_corbasi.jpg",
    "prepTime": 10,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Lokanta usulü süzme kıvamında, üzerinde kızdırılmış pul biberli tereyağı ve limon eşliğinde klasik kırmızı mercimek çorbası.",
    "ingredients": [
      {
        "id": "kirmizi_mercimek",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "patates",
        "amount": 1,
        "unit": "adet (küçük)"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı",
        "optional": true
      },
      {
        "id": "un",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet",
        "optional": true
      }
    ],
    "steps": [
      "Kırmızı mercimekleri bol suyla süzülene kadar iyice yıkayın.",
      "Tencerede sıvı yağ ve 1 kaşık tereyağını ısıtıp doğranmış soğanı hafif pembeleşene kadar kavurun. Unu ekleyip kokusu çıkana kadar 1-2 dakika daha çevirin.",
      "Salçayı (kullanıyorsanız), küp doğranmış havuç ve patatesi ekleyip kısa süre kavurun.",
      "Mercimekleri ve 5-6 su bardağı sıcak suyu (veya et/tavuk suyu) ekleyin. Kısık ateşte sebzeler ve mercimek tamamen yumuşayana kadar yaklaşık 20 dakika pişirin.",
      "Blenderdan pürüzsüz olana kadar geçirin, tuzunu ayarlayın ve gerekirse kıvamı için biraz sıcak su ekleyin.",
      "Küçük tavada kalan 1 kaşık tereyağını kızdırıp pul biber ve kuru naneyi yakın. Çorbayı kaselere alıp sos gezdirin ve limonla servis edin."
    ],
    "tip": "İçine yarım çay bardağı sıcak süt veya bir tutam zerdeçal eklerseniz rengi ve kıvamı tam lokanta usulü olur.",
    "pairings": [
      "izmir_kofte",
      "pirinc_pilavi",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "menemen",
    "name": "Menemen",
    "category": "Kahvaltılık",
    "image": "images/menemen.jpg",
    "prepTime": 5,
    "cookTime": 12,
    "servings": 2,
    "difficulty": "Kolay",
    "description": "Sulu domatesi, mis gibi kavrulmuş sivri biberi ve tam kıvamında pişmiş yumurtasıyla dakikalar içinde hazır kurtarıcı öğün.",
    "ingredients": [
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet (büyük)"
      },
      {
        "id": "yesil_biber",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "yumurta",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 0.5,
        "unit": "adet",
        "optional": true
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Biberlerin çekirdeklerini çıkarıp ince doğrayın. Domateslerin kabuklarını soyup küçük küpler halinde kesin.",
      "Tavada zeytinyağı ve tereyağını ısıtın. Soğanlı tercih ediyorsanız önce ince doğranmış soğanı hafif kavurun, ardından biberleri ekleyip yumuşayana kadar soteleyin.",
      "Domatesleri ve tuzu ekleyin. Tavanın kapağını kapatıp domatesler suyunu salıp yumuşayana kadar 6-7 dakika pişirin.",
      "Yumurtaları bir kasede hafifçe çırpıp tavaya dökün ya da doğrudan kırın. İsteğinize göre beyazlarını hafif karıştırarak sarıları diri kalacak şekilde 2-3 dakika pişirin.",
      "Üzerine karabiber ve pul biber serpip sıcak olarak ekmekle servis edin."
    ],
    "tip": "Domatesleri rendelemek yerine bıçakla küp doğramak menemene çok daha güzel bir doku verir.",
    "pairings": [
      "coban_salata"
    ],
    "meal": "kahvalti",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "karniyarik",
    "name": "Karnıyarık",
    "category": "Ana Yemek",
    "image": "images/karniyarik.jpg",
    "prepTime": 20,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Alacalı soyulmuş yumuşacık patlıcanların baharatlı kıymalı iç harç ve salçalı sosla fırınlandığı Türk mutfağının baş tacı.",
    "ingredients": [
      {
        "id": "patlican",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "kiyma",
        "amount": 300,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 3,
        "unit": "diş"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "sivi_yag",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Patlıcanları alacalı soyup tuzlu suda 15 dakika bekletin, ardından kurulayın.",
      "Hafif yağlayıp 200°C fırında 20-25 dakika yumuşayana kadar közleyin (veya tavada kızartın).",
      "İç harç için tavada yağda yemeklik doğranmış soğan ve 2 adet doğranmış biberi kavurun. Kıymayı ekleyip suyunu çekene kadar pişirin.",
      "Sarımsak, küp doğranmış 1 domates, yarım yemek kaşığı salça ve baharatları ekleyip 5 dakika daha pişirin. Ocaktan alınca ince kıyılmış maydanozu karıştırın.",
      "Patlıcanların ortasını boylamasına yarıp içine kaşıkla yer açın ve kıymalı harçtan bolca doldurun. Üzerlerine kalan domates dilimlerini ve biberleri yerleştirin.",
      "1 yemek kaşığı salçayı 1 su bardağı sıcak suda eritip tepsiye dökün. 190°C fırında 20 dakika pişirin."
    ],
    "tip": "Patlıcanları kızartmak yerine fırça ile yağlayıp fırında pişirmek hem çok daha hafif olur hem de mutfağı yağ kokutmaz.",
    "pairings": [
      "pirinc_pilavi",
      "cacik",
      "mercimek_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "misafir"
    ]
  },
  {
    "id": "kuru_fasulye",
    "name": "Kuru Fasulye",
    "category": "Ana Yemek",
    "image": "images/kuru_fasulye.jpg",
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Lokum gibi pişmiş beyaz fasulyeleri ve kıvamlı salçalı sosuyla Türk sofralarının vazgeçilmez ana yemeği.",
    "ingredients": [
      {
        "id": "kuru_fasulye",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (büyük)"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "biber_salcasi",
        "amount": 0.5,
        "unit": "yemek kaşığı",
        "optional": true
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 0.5,
        "unit": "çay kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Kuru fasulyeleri bir gece önceden bol suda ıslatın (acelesi varsa sıcak suda 1 saat bekletip ön haşlama yapabilirsiniz).",
      "Ertesi gün süzüp tencereye alın ve üzerini geçecek kadar su ekleyerek hafif yumuşayana kadar 20 dakika haşlayıp süzün.",
      "Tencerede sıvı yağ ve tereyağını ısıtın. Yemeklik doğranmış soğanı pembeleşene kadar kavurun.",
      "Domates ve varsa biber salçasını ekleyip kokusu çıkana kadar 2 dakika kavurun. Pul biberi ekleyin.",
      "Haşlanmış fasulyeleri ekleyip 1-2 dakika nazikçe çevirin. Üzerini 2 parmak geçecek kadar sıcak su ekleyip kısık ateşte fasulyeler iyice yumuşayıp suyu özleşene kadar 30-35 dakika pişirin.",
      "Tuzunu ve isterseniz sindirimi kolaylaştıran bir tutam kimyonu ekleyip 5 dakika dinlendirdikten sonra servis edin."
    ],
    "tip": "İçine pişerken bir tutam kimyon eklemek hem lezzetini artırır hem de gaz yapmasını azaltır.",
    "pairings": [
      "pirinc_pilavi",
      "cacik",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "imam_bayildi",
    "name": "İmam Bayıldı",
    "category": "Zeytinyağlı",
    "image": "images/imam_bayildi.jpg",
    "prepTime": 20,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Bol zeytinyağında karamelize olmuş soğan, sarımsak, domates ve maydanoz dolgulu, ılık ya da soğuk yenilen nefis Ege klasiği.",
    "ingredients": [
      {
        "id": "patlican",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 3,
        "unit": "adet (büyük)"
      },
      {
        "id": "sarimsak",
        "amount": 5,
        "unit": "diş"
      },
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "zeytinyagi",
        "amount": 6,
        "unit": "yemek kaşığı"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Patlıcanları alacalı soyup tuzlu suda 15 dakika bekletin, kurulayın ve zeytinyağı sürüp fırında yumuşayana kadar pişirin.",
      "Geniş tavada 4 kaşık zeytinyağında piyazlık doğranmış soğanları ve ince kıyılmış sarımsakları kısık ateşte iyice yumuşayana kadar kavurun.",
      "Doğranmış yeşil biber ve küp kesilmiş 2 domatesi ekleyip suyunu hafif çekene kadar pişirin. Şeker, tuz ve karabiberi ilave edin.",
      "Ocaktan alıp ince kıyılmış maydanozu harca karıştırın.",
      "Patlıcanların ortasını yarıp iç harcı bolca doldurun. Üzerine kalan domates dilimlerini yerleştirin.",
      "Tencereye dizip yarım çay bardağı sıcak su ve kalan 2 kaşık zeytinyağını gezdirin. Kısık ateşte 20 dakika pişirip oda sıcaklığında dinlendirin."
    ],
    "tip": "Tüm zeytinyağlılarda olduğu gibi bir gün buzdolabında dinlendiğinde lezzeti iki katına çıkar.",
    "pairings": [
      "cacik",
      "bulgur_pilavi"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "ekonomik"
    ]
  },
  {
    "id": "tavuk_sote",
    "name": "Tavuk Sote",
    "category": "Ana Yemek",
    "image": "images/tavuk_sote.jpg",
    "prepTime": 10,
    "cookTime": 22,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Renkli biberler, sulu domates ve aromatik kekikle yüksek ateşte mühürlenerek hazırlanan pratik ve doyurucu tavuk sote.",
    "ingredients": [
      {
        "id": "tavuk_gogsu",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "kapya_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "kekik",
        "amount": 1,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Tavuk göğsünü kuşbaşı doğrayın. Sebzeleri iri küp veya jülyen şeklinde hazırlayın.",
      "Geniş bir tavayı iyice ısıtıp sıvı yağı ekleyin. Tavukları tek sıra halinde alıp suyunu salmadan yüksek ateşte mühürleyerek soteleyin.",
      "Doğranmış soğan, sarımsak, yeşil ve kapya biberleri ekleyip 3-4 dakika diriliğini kaybetmeden kavurun.",
      "Salçayı ekleyip kokusu çıkana kadar çevirdikten sonra doğranmış domatesleri ve yarım çay bardağı sıcak suyu ekleyin.",
      "Tuz ve baharatları ekleyip kapağını kapatın, orta-kısık ateşte 10-12 dakika tavuklar yumuşayıp sos özleşene kadar pişirin."
    ],
    "tip": "Tavuğu tavaya koymadan önce tavanın iyice kızgın olması etin suyunu salıp sertleşmesini engeller.",
    "pairings": [
      "pirinc_pilavi",
      "bulgur_pilavi",
      "cacik"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk"
    ]
  },
  {
    "id": "taze_fasulye",
    "name": "Zeytinyağlı Taze Fasulye",
    "category": "Zeytinyağlı",
    "image": "images/taze_fasulye.jpg",
    "prepTime": 15,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kendi suyunda domates ve zeytinyağıyla ağır ağır pişen, yaz kış sofraların hafif ve sağlıklı klasiği.",
    "ingredients": [
      {
        "id": "taze_fasulye",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (büyük)"
      },
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "zeytinyagi",
        "amount": 5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Taze fasulyelerin uçlarını ve kılçıklarını temizleyip yıkayın, uzunluğuna göre ikiye veya üçe kırın.",
      "Tencereye zeytinyağını ve yemeklik doğranmış soğanı alıp hafifçe yumuşayana kadar kavurun. Sarımsağı ekleyin.",
      "Fasulyeleri tencereye yayın, üzerine rendelenmiş veya doğranmış domatesleri, şeker ve tuzu ekleyin.",
      "Önce orta ateşte suyunu salana kadar pişirin, ardından kapağı kapalı şekilde kısık ateşte fasulyeler yumuşayana kadar 30-35 dakika pişirin.",
      "Gerekirse pişme sırasında yarım çay bardağı sıcak su ilave edin. Ilık veya soğuk olarak servis edin."
    ],
    "tip": "Taze fasulyeye kapağı açmadan önce bir kaşık çiğ zeytinyağı gezdirmek parlak ve iştah açıcı bir görünüm verir.",
    "pairings": [
      "bulgur_pilavi",
      "cacik",
      "yayla_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "pirinc_pilavi",
    "name": "Şehriyeli Pirinç Pilavı",
    "category": "Pilav & Makarna",
    "image": "images/pirinc_pilavi.jpg",
    "prepTime": 10,
    "cookTime": 18,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Tane tane dökülen, altın rengi kavrulmuş arpa şehriyeli ve mis gibi tereyağlı geleneksel Türk pilavı.",
    "ingredients": [
      {
        "id": "pirinc",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "arpa_sehriye",
        "amount": 0.5,
        "unit": "çay bardağı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "limon",
        "amount": 3,
        "unit": "damla",
        "optional": true
      }
    ],
    "steps": [
      "Pirinçleri ılık tuzlu suda 15 dakika bekletin, ardından nişastası çıkana kadar soğuk suda yıkayıp iyice süzün.",
      "Yayvan pilav tenceresinde sıvı yağ ve tereyağının yarısını ısıtın. Arpa şehriyeyi altın rengi olana kadar karıştırarak kavurun.",
      "Süzülmüş pirinçleri ve kalan tereyağını ekleyip pirinçler şeffaflaşıp birbirinden ayrılana kadar 3-4 dakika kavurun.",
      "2,5 su bardağı sıcak su (baldo pirinç için 1'e 1,5 - 1,75 oranı idealdir), tuz ve 3 damla limon suyunu ekleyin.",
      "Kapağını kapatıp kaynayana kadar orta, sonrasında en kısık ateşte suyunu çekene kadar 12-14 dakika pişirin.",
      "Ocaktan alıp üzerine kağıt havlu kapatarak 15 dakika demlendirin ve nazikçe karıştırıp servis edin."
    ],
    "tip": "Birkaç damla limon suyu pirinçlerin bembeyaz ve tane tane kalmasını sağlar.",
    "pairings": [
      "kuru_fasulye",
      "karniyarik",
      "tavuk_sote"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "bulgur_pilavi",
    "name": "Meyhane Usulü Bulgur Pilavı",
    "category": "Pilav & Makarna",
    "image": "images/bulgur_pilavi.jpg",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Domates, biber, tel şehriye ve salçayla lezzetlendirilen, tek başına bile doyurucu mis gibi ev pilavı.",
    "ingredients": [
      {
        "id": "bulgur",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "tel_sehriye",
        "amount": 0.5,
        "unit": "çay bardağı",
        "optional": true
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Tencerede sıvı yağ ve tereyağını ısıtın. Tel şehriye kullanıyorsanız rengi dönene kadar kavurun.",
      "Yemeklik doğranmış soğan ve ince doğranmış yeşil biberleri ekleyip yumuşayana kadar kavurun.",
      "Salçayı ekleyip kokusu çıkana kadar çevirin, ardından küp doğranmış domatesleri ilave edip 3 dakika pişirin.",
      "Yıkanıp süzülmüş bulguru ekleyip 2 dakika kavurun. Tuz, pul biber ve 3 su bardağı sıcak su ekleyin.",
      "Kısık ateşte suyunu çekene kadar 15 dakika pişirin, ocaktan alıp 10 dakika demlendirerek servis edin."
    ],
    "tip": "Demlendirme aşamasında bir çay kaşığı kuru nane serpmek bulgur pilavına harika bir aroma katar.",
    "pairings": [
      "tavuk_sote",
      "cacik",
      "imam_bayildi"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "izmir_kofte",
    "name": "İzmir Köfte",
    "category": "Ana Yemek",
    "image": "images/izmir_kofte.jpg",
    "prepTime": 25,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Elma dilim patates, biber ve domates sosuyla fırında buluşan, misafir sofralarının da kurtarıcısı klasik ev köftesi.",
    "ingredients": [
      {
        "id": "kiyma",
        "amount": 400,
        "unit": "g"
      },
      {
        "id": "patates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "galeta_unu",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "maydanoz",
        "amount": 0.25,
        "unit": "demet"
      },
      {
        "id": "sivi_yag",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Kıyma, rendelenmiş suyu sıkılmış soğan, ezilmiş sarımsak, yumurta, galeta unu, kıyılmış maydanoz, kimyon, karabiber ve tuzla köfte harcını 5 dakika yoğurun.",
      "Harçtan parçalar alıp parmak (oval) şekli verin. Patatesleri elma dilim şeklinde kesin.",
      "İsteğe bağlı olarak köfte ve patatesleri az yağda hafifçe kızartıp renk aldırın (ya da doğrudan fırına da verebilirsiniz).",
      "Fırın kabına bir köfte bir patates olacak şekilde sıralayın. Aralara biber ve domates dilimlerini yerleştirin.",
      "Salçayı 1,5 su bardağı sıcak suda eritip üzerine gezdirin. 190°C önceden ısıtılmış fırında 30-35 dakika pişirin."
    ],
    "tip": "Köfte harcını 20 dakika buzdolabında dinlendirirseniz pişerken dağılmaz ve daha lezzetli olur.",
    "pairings": [
      "cacik",
      "pirinc_pilavi",
      "mercimek_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "yayla_corbasi",
    "name": "Yayla Çorbası",
    "category": "Çorba",
    "image": "images/yayla_corbasi.jpg",
    "prepTime": 5,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Yoğurt, yumuşacık pirinç ve kızgın tereyağlı kuru nanenin ferahlatıcı uyumu; hem hafif hem şifalı klasik çorba.",
    "ingredients": [
      {
        "id": "yogurt",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "pirinc",
        "amount": 0.5,
        "unit": "çay bardağı"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "un",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Yıkanmış pirinci 4-5 su bardağı su ile tencereye alıp pirinçler yumuşayana kadar 12-15 dakika haşlayın.",
      "Terbiyesi için bir kasede yoğurt, yumurta ve unu pürüzsüz olana kadar iyice çırpın.",
      "Tenceredeki sıcak sudan 1 kepçe alıp terbiyeye yavaşça karıştırarak ılıştırın (bu adım kesilmesini önler).",
      "Terbiyeyi sürekli karıştırarak tencereye ilave edin ve kaynayana kadar orta ateşte karıştırmaya devam edin.",
      "Kaynadıktan sonra 3-4 dakika kısık ateşte pişirin. Küçük tavada tereyağını eritip kuru naneyi kızdırın ve çorbanın üzerine gezdirin. Tuzunu en son ekleyin."
    ],
    "tip": "Yoğurtlu çorbaların kesilmemesi için tuzu mutlaka ocaktan indirmeye yakın ekleyin.",
    "pairings": [
      "taze_fasulye",
      "mucver",
      "biber_dolmasi"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "mucver",
    "name": "Kabak Mücver",
    "category": "Zeytinyağlı",
    "image": "images/mucver.jpg",
    "prepTime": 15,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Rendelenmiş kabak, taze dereotu, beyaz peynir ve yumurtayla dışı çıtır içi yumuşacık nefis ara sıcak.",
    "ingredients": [
      {
        "id": "kabak",
        "amount": 3,
        "unit": "adet (orta)"
      },
      {
        "id": "yumurta",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "beyaz_peynir",
        "amount": 100,
        "unit": "g"
      },
      {
        "id": "dereotu",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "taze_sogan",
        "amount": 3,
        "unit": "dal"
      },
      {
        "id": "un",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Kabakları yıkayıp rendeleyin ve avuçlarınızla suyunu çok iyi sıkın (çıtırlık için en kritik adım).",
      "Bir kapta sıkılmış kabak, yumurta, ufalanmış beyaz peynir, ince kıyılmış dereotu, taze soğan, un, tuz ve karabiberi karıştırın.",
      "Kıvamı çok suluysa 1 yemek kaşığı daha un ekleyin.",
      "Tavada yağı ısıtıp birer yemek kaşığı harç dökün ve hafifçe bastırarak yassılaştırın.",
      "Orta ateşte her iki yüzünü altın rengi olana kadar kızartın. Yoğurtla servis edin."
    ],
    "tip": "İsterseniz yağlı kağıt serili tepsiye dizip 190°C fırında 25 dakika pişirerek çok hafif bir versiyonunu da yapabilirsiniz.",
    "pairings": [
      "cacik",
      "yayla_corbasi",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "biber_dolmasi",
    "name": "Biber Dolması",
    "category": "Zeytinyağlı",
    "image": "images/biber_dolmasi.jpg",
    "prepTime": 20,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Pirinç, soğan, bol yeşillik ve domatesle doldurulmuş, yoğurtla servis edilen nefis ev dolması.",
    "ingredients": [
      {
        "id": "dolmalik_biber",
        "amount": 8,
        "unit": "adet"
      },
      {
        "id": "pirinc",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "sogan",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "zeytinyagi",
        "amount": 5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "yogurt",
        "amount": 1,
        "unit": "su bardağı",
        "optional": true
      }
    ],
    "steps": [
      "Dolmalık biberlerin sap kısımlarını çıkarıp çekirdeklerini temizleyin. İsterseniz her birine 1 adet domates şapkası ayırın.",
      "İç harç için zeytinyağında doğranmış soğanı kavurun. Yıkanmış pirinç, salça ve küp doğranmış domatesin yarısını ekleyip 3 dakika çevirin.",
      "Ocaktan alıp ince kıyılmış maydanoz, kuru nane, karabiber ve tuzu karıştırın.",
      "Biberleri ağız kısmında bir parmak boşluk kalacak şekilde doldurup tencereye dik yerleştirin (pirinçler pişerken kabaracaktır).",
      "Kalan domates dilimleriyle ağızlarını kapatın. Tencereye biberlerin yarısına gelecek kadar sıcak su ve biraz zeytinyağı ekleyip kısık ateşte 30-35 dakika pişirin.",
      "İsteğe göre sarımsaklı veya sade yoğurtla servis edin."
    ],
    "tip": "İç harca 150-200 g kıyma ekleyerek etli biber dolması olarak da hazırlayabilirsiniz.",
    "pairings": [
      "cacik",
      "yayla_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "ekonomik"
    ]
  },
  {
    "id": "manti",
    "name": "Yoğurtlu Mantı",
    "category": "Ana Yemek",
    "image": "images/manti.jpg",
    "prepTime": 5,
    "cookTime": 18,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Hazır veya el yapımı mantının sarımsaklı yoğurt ve köpüren salçalı-naneli tereyağıyla taçlandırıldığı enfes lezzet.",
    "ingredients": [
      {
        "id": "manti",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "yogurt",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "tereyagi",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Geniş bir tencerede bol suyu kaynatın, içine tuz ekleyin.",
      "Mantıları kaynayan suya atıp yumuşayana kadar yaklaşık 12-15 dakika haşlayın.",
      "Bu sırada yoğurdu ezilmiş sarımsak ve bir fiske tuzla pürüzsüz olana kadar çırpın.",
      "Sos için tereyağını küçük tavada eritin. Salçayı ekleyip kokusu çıkana kadar kavurun, ardından pul biber ve naneyi ekleyip ocaktan alın.",
      "Haşlanan mantıları süzüp tabaklara paylaştırın. Üzerine sarımsaklı yoğurt ve kızgın sosu gezdirerek sıcak servis edin."
    ],
    "tip": "Mantı suyundan 2 yemek kaşığı salçalı tereyağı sosuna eklerseniz sosun rengi ve kıvamı çok daha güzel olur.",
    "pairings": [
      "mercimek_corbasi",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "kisir",
    "name": "Kısır",
    "category": "Salatalar",
    "image": "images/kisir.jpg",
    "prepTime": 15,
    "cookTime": 5,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Nar ekşili, bol limonlu, salçalı ve taze yeşillikli geleneksel çay saati ve akşam yemeği yancısı.",
    "ingredients": [
      {
        "id": "ince_bulgur",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "biber_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı",
        "optional": true
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "nar_eksisi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "taze_sogan",
        "amount": 4,
        "unit": "dal"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "marul",
        "amount": 4,
        "unit": "yaprak"
      },
      {
        "id": "domates",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "salatalik",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 0.5,
        "unit": "çay kaşığı",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "İnce bulguru derin bir kaba alıp üzerine 2 su bardağı kaynar su ekleyin, kapağını kapatıp 10-12 dakika şişmesini bekleyin.",
      "Bulgur ılıyınca domates/biber salçası, zeytinyağı, nar ekşisi, limon suyu, tuz ve baharatları ekleyip iyice karıştırın (salçayı önceden az yağda kavurursanız daha aromatik olur).",
      "İnce kıyılmış taze soğan, maydanoz, marul ve küçük küp doğranmış domates ile salatalığı ekleyip harmanlayın.",
      "Servis tabağına alıp marul yapraklarıyla servis edin."
    ],
    "tip": "Salçayı kavurmadan önce 1 yemek kaşığı kadar zeytinyağında ısıtırsanız çiğ kokusu tamamen gider.",
    "pairings": [
      "yayla_corbasi",
      "mucver"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "misafir"
    ]
  },
  {
    "id": "coban_salata",
    "name": "Çoban Salata",
    "category": "Salatalar",
    "image": "images/coban_salata.jpg",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Her yemeğin yanına yakışan taze domates, salatalık, biber, soğan ve zeytinyağı-limon soslu pratik salata.",
    "ingredients": [
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "salatalik",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "maydanoz",
        "amount": 0.25,
        "unit": "demet"
      },
      {
        "id": "zeytinyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Domatesleri, salatalıkları ve biberleri aynı boyutta küçük küpler halinde doğrayın.",
      "Soğanı piyazlık veya ince yemeklik doğrayın, maydanozu ince kıyın.",
      "Tüm sebzeleri servis kasesine alıp zeytinyağı, limon suyu ve tuz ile nazikçe harmanlayın.",
      "Domateslerin suyunu kaybetmemesi için servise yakın soslayın."
    ],
    "tip": "Soğanı önceden bir tutam tuzla ovup yıkarsanız çok daha yumuşak ve hafif olur.",
    "pairings": [
      "kuru_fasulye",
      "karniyarik",
      "tavuk_sote"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "cacik",
    "name": "Cacık",
    "category": "Mezeler",
    "image": "images/cacik.jpg",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Serinletici yoğurt, çıtır salatalık, sarımsak, kuru nane ve zeytinyağı ile 5 dakikada hazır ferahlatıcı eşlikçi.",
    "ingredients": [
      {
        "id": "yogurt",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "salatalik",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 1,
        "unit": "diş"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Salatalıkları yıkayıp rendeleyin veya minik küpler halinde doğrayın.",
      "Derin bir kasede yoğurdu, ezilmiş sarımsağı ve tuzu çırpın.",
      "Soğuk suyu azar azar ekleyerek istediğiniz kıvama getirin (kase cacığı için 1 çay bardağı kadar yeterli).",
      "Salatalıkları karıştırıp servis kaselerine alın. Üzerine kuru nane ve zeytinyağı gezdirin."
    ],
    "tip": "Salatalığı rendelemek yerine bıçakla minik küpler halinde doğramak cacığın sulanmasını geciktirir.",
    "pairings": [
      "izmir_kofte",
      "karniyarik",
      "kuru_fasulye"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "sutlac",
    "name": "Fırın Sütlaç",
    "category": "Tatlı",
    "image": "images/sutlac.jpg",
    "prepTime": 10,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Üstü nar gibi kızarmış, tam kıvamında sütlü tatlı; akşam yemeği sonrası sıcak bir çay veya kahve yanına birebir.",
    "ingredients": [
      {
        "id": "sut",
        "amount": 4,
        "unit": "su bardağı"
      },
      {
        "id": "pirinc",
        "amount": 0.5,
        "unit": "çay bardağı"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "nisasta",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet (sarısı)"
      },
      {
        "id": "vanilin",
        "amount": 1,
        "unit": "paket"
      },
      {
        "id": "findik_tarcin",
        "amount": 2,
        "unit": "yemek kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Yıkanmış pirinci 1,5 su bardağı suyla pirinçler iyice yumuşayıp suyunu çekene kadar haşlayın.",
      "Üzerine sütü ve toz şekeri ekleyip orta ateşte kaynatın.",
      "Nişastayı yarım çay bardağı soğuk suda açın, içine 1 yumurta sarısını çırpıp ılık sütten biraz ekleyerek tencereye yavaşça dökün.",
      "Vanilini ekleyip kısık ateşte kıvam alana kadar 5 dakika karıştırarak pişirin.",
      "Isıya dayanıklı güveç kaplarına paylaştırın. Kapları yarısına kadar su dolu fırın tepsisine dizin.",
      "200°C fırının üst rafında üzerleri kızarana kadar 12-15 dakika pişirin. Soğuyunca fındık veya tarçınla servis edin."
    ],
    "tip": "Tepsiye soğuk su koymak sütlaçların taşmadan, altlarının yanmadan ve üzerlerinin nar gibi kızarmasını sağlar.",
    "pairings": [],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "ezogelin_corbasi",
    "name": "Ezogelin Çorbası",
    "category": "Çorba",
    "image": "images/ezogelin_corbasi.jpg",
    "prepTime": 10,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kırmızı mercimek, bulgur ve pirincin naneli-salçalı sosla buluştuğu doyurucu Anadolu klasiği.",
    "ingredients": [
      {
        "id": "kirmizi_mercimek",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "bulgur",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "pirinc",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet",
        "optional": true
      }
    ],
    "steps": [
      "Mercimek, bulgur ve pirinci yıkayıp süzün.",
      "Tencerede sıvı yağ ve tereyağında yemeklik doğranmış soğan ve sarımsağı kavurun. Salçayı ekleyip 1 dakika çevirin.",
      "Kuru nane ve pul biberi ekleyip kokusu çıkınca bakliyatları ve 6 su bardağı sıcak suyu ilave edin.",
      "Kısık ateşte bakliyatlar tamamen yumuşayana kadar 20-25 dakika pişirin.",
      "Tuzunu ayarlayıp sıcak kaselere alın, limonla servis edin."
    ],
    "tip": "Tanelerinin hafif diri kalması Ezogelin'i Mercimek Çorbası'ndan ayıran en güzel özelliktir.",
    "pairings": [
      "izmir_kofte",
      "sucuklu_yumurta",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "tarhana_corbasi",
    "name": "Tarhana Çorbası",
    "category": "Çorba",
    "image": "images/tarhana_corbasi.jpg",
    "prepTime": 5,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Ev tarhanası, sarımsak, domates salçası ve tereyağıyla 15 dakikada pişen sıcacık şifa çorbası.",
    "ingredients": [
      {
        "id": "tarhana",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Tarhanayı 1 su bardağı oda sıcaklığındaki suda topak kalmayana kadar 5 dakika ıslatıp çırpın.",
      "Tencerede tereyağı ve sıvı yağda ezilmiş sarımsak ile salçayı hafifçe kavurun.",
      "Nane ve pul biberi ekleyip 4 su bardağı sıcak su (veya et suyu) ilave edin.",
      "Islatılmış tarhanayı sürekli karıştırarak tencereye dökün ve kaynayana kadar çırpın.",
      "Kısık ateşte 8-10 dakika kıvam alana kadar pişirip tuzunu ekleyin."
    ],
    "tip": "Üzerine kıtır ekmek veya ufalanmış beyaz peynir ekleyerek servis edebilirsiniz.",
    "pairings": [
      "tavuk_sote",
      "kuru_fasulye"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "domates_corbasi",
    "name": "Kremamsı Domates Çorbası",
    "category": "Çorba",
    "image": "images/domates_corbasi.jpg",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kavrulan un, taze domates ve süt ile ipeksi kıvam alan, üzerinde kaşar rendesiyle servis edilen klasik çorba.",
    "ingredients": [
      {
        "id": "domates",
        "amount": 5,
        "unit": "adet (olgun)"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "un",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sut",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 60,
        "unit": "g",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Domatesleri rendeleyin veya robottan geçirin.",
      "Tencerede tereyağını eritip unu kokusu çıkana kadar 2 dakika kavurun. Salçayı ekleyip karıştırın.",
      "Domates püresini ekleyip 3 dakika pişirin, ardından 3,5 su bardağı sıcak suyu yavaşça çırparak ekleyin.",
      "10 dakika kaynattıktan sonra blenderdan geçirin. Sütü yavaşça ekleyip 3 dakika daha kısık ateşte pişirin.",
      "Tuz ve karabiberini ayarlayıp üzerine rendelenmiş kaşar peyniriyle sıcak servis edin."
    ],
    "tip": "Sütü eklerken ocağın altını kısmak çorbanın kesilmesini önler.",
    "pairings": [
      "izmir_kofte",
      "sigara_boregi"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "tavuk_corbasi",
    "name": "Şehriyeli Tavuk Suyu Çorbası",
    "category": "Çorba",
    "image": "images/tavuk_corbasi.jpg",
    "prepTime": 10,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Didiklenmiş tavuk eti, tel şehriye ve limonlu terbiyesiyle bağışıklık dostu sıcacık ev çorbası.",
    "ingredients": [
      {
        "id": "tavuk_but",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "tel_sehriye",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet",
        "optional": true
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "un",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet (sarısı)"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Tavuk butlarını 6 su bardağı su ile haşlayın; eti didikleyin, suyunu süzün.",
      "Tencerede tereyağını eritip unu hafif kavurun, ardından sıcak tavuk suyunu çırparak ekleyin.",
      "Tel şehriyeyi ve didiklenmiş tavuğu ekleyip şehriyeler yumuşayana kadar 8 dakika pişirin.",
      "Yumurta sarısı ve limon suyunu çırpıp çorbadan 1 kepçe ile ılıştırarak tencereye ekleyin.",
      "2 dakika daha kaynatıp karabiber ve tuzla sıcak servis edin."
    ],
    "tip": "Haşlama suyuna yarım soğan ve 1 diş sarımsak atmak aromasını katlar.",
    "pairings": [
      "pirinc_pilavi",
      "peynirli_borek"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk"
    ]
  },
  {
    "id": "hunkar_begendi",
    "name": "Hünkar Beğendi",
    "category": "Ana Yemek",
    "image": "images/hunkar_begendi.jpg",
    "prepTime": 25,
    "cookTime": 45,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Közlenmiş patlıcanlı kaşarlı beğendi yatağı üzerinde lokum gibi pişmiş salçalı tas kebabı.",
    "ingredients": [
      {
        "id": "kusbasi_et",
        "amount": 450,
        "unit": "g"
      },
      {
        "id": "patlican",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "un",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sut",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 80,
        "unit": "g"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Etleri kızgın tencerede sıvı yağ ile mühürleyin. Doğranmış soğanı ekleyip kavurun, ardından salça ve domatesi ekleyin.",
      "Üzerini geçecek kadar sıcak su ekleyip kısık ateşte etler yumuşayana kadar 35-40 dakika pişirin.",
      "Patlıcanları közleyip kabuklarını soyun ve ince ince kıyın.",
      "Ayrı tavada tereyağında unu kavurun, sütü yavaşça çırparak ekleyip beşamel kıvamına getirin.",
      "Kıyılmış patlıcan, tuz, karabiber ve rendelenmiş kaşar peynirini karıştırıp tabağa yayın. Üzerine sıcak eti koyup servis edin."
    ],
    "tip": "Köz patlıcanı bıçakla kıymak yerine çatal ile ezmek daha ipeksi bir beğendi sağlar.",
    "pairings": [
      "mercimek_corbasi",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "misafir"
    ]
  },
  {
    "id": "tas_kebabi",
    "name": "Tas Kebabı",
    "category": "Ana Yemek",
    "image": "images/tas_kebabi.jpg",
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Kendi sosunda ağır ağır pişen lokum gibi kuşbaşı dana eti, havuç ve patates uyumu.",
    "ingredients": [
      {
        "id": "kusbasi_et",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "patates",
        "amount": 2,
        "unit": "adet",
        "optional": true
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet",
        "optional": true
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kekik",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Tencerede sıvı yağ ve tereyağını ısıtıp kuşbaşı etleri yüksek ateşte mühürleyin.",
      "Doğranmış soğan ve sarımsağı ekleyip kavurun, ardından salçayı ekleyip kokusu çıkana kadar çevirin.",
      "2,5 su bardağı sıcak su ekleyip kısık ateşte etler yumuşayana kadar 35 dakika pişirin.",
      "Küp doğranmış patates ve havucu (kullanıyorsanız) ekleyip 15 dakika daha sebzeler yumuşayana kadar pişirin.",
      "Tuz, karabiber ve kekik ekleyip dinlendirdikten sonra servis edin."
    ],
    "tip": "Tuzu etler yumuşadıktan sonra eklemek etin sertleşmesini önler.",
    "pairings": [
      "pirinc_pilavi",
      "cacik"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ]
  },
  {
    "id": "turlu",
    "name": "Sebzeli Türlü",
    "category": "Ana Yemek",
    "image": "images/turlu.jpg",
    "prepTime": 20,
    "cookTime": 35,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Patlıcan, kabak, patates, taze fasulye ve biberin salçalı sosla tencerede buluştuğu renkli ev yemeği.",
    "ingredients": [
      {
        "id": "patlican",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "kabak",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "patates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "taze_fasulye",
        "amount": 200,
        "unit": "g"
      },
      {
        "id": "yesil_biber",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 3,
        "unit": "diş"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Patlıcanları alacalı soyup küp doğrayın ve tuzlu suda 15 dakika bekletin.",
      "Tencerede zeytinyağında soğan, sarımsak ve doğranmış biberi kavurun. Salçayı ekleyip çevirin.",
      "Küp doğranmış patates, taze fasulye, süzülmüş patlıcan ve kabağı tencereye sıralayın.",
      "Üzerine doğranmış domatesleri, tuzu ve 1 su bardağı sıcak suyu ekleyin.",
      "Kapağı kapalı şekilde kısık ateşte sebzeler yumuşayana kadar 30-35 dakika pişirin."
    ],
    "tip": "İsterseniz tabanına 200 g kuşbaşı et kavurarak etli türlü de yapabilirsiniz.",
    "pairings": [
      "bulgur_pilavi",
      "cacik"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "kadinbudu_kofte",
    "name": "Kadınbudu Köfte",
    "category": "Ana Yemek",
    "image": "images/kadinbudu_kofte.jpg",
    "prepTime": 25,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Çiğ ve kavrulmuş kıymanın haşlanmış pirinçle yoğrulup yumurtaya bulanarak kızartıldığı çıtır lezzet.",
    "ingredients": [
      {
        "id": "kiyma",
        "amount": 450,
        "unit": "g"
      },
      {
        "id": "pirinc",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "yumurta",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "un",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "maydanoz",
        "amount": 0.25,
        "unit": "demet",
        "optional": true
      },
      {
        "id": "sivi_yag",
        "amount": 5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Pirinci yumuşayana kadar haşlayıp süzün ve soğutun.",
      "Kıymanın yarısını ince doğranmış soğanla tavada suyunu çekene kadar kavurup soğutun.",
      "Kavrulmuş kıyma, kalan çiğ kıyma, pirinç, 1 yumurta, maydanoz, kimyon, karabiber ve tuzu iyice yoğurun. Buzdolabında 20 dakika dinlendirin.",
      "Harçtan yassı oval köfteler yapın. Önce una, sonra çırpılmış 2 yumurtaya bulayın.",
      "Kızgın yağda her iki yüzünü altın rengi olana kadar kızartıp kağıt havluya alın."
    ],
    "tip": "Köftelerin dağılmaması için harcı dinlendirmek ve tavada çok sık çevirmemek gerekir.",
    "pairings": [
      "coban_salata",
      "yayla_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "ali_nazik",
    "name": "Ali Nazik",
    "category": "Ana Yemek",
    "image": "images/ali_nazik.jpg",
    "prepTime": 20,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Köz patlıcanlı sarımsaklı süzme yoğurt yatağı üzerinde tereyağlı baharatlı kıyma şöleni.",
    "ingredients": [
      {
        "id": "patlican",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "kiyma",
        "amount": 350,
        "unit": "g"
      },
      {
        "id": "suzme_yogurt",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Patlıcanları közleyip kabuklarını soyun, bıçakla ince ince kıyın.",
      "Süzme yoğurdu ezilmiş sarımsak ve tuzla çırpıp ılık köz patlıcanla karıştırın ve servis tabağına yayın.",
      "Tavada tereyağını eritip kıymayı suyunu çekene kadar kavurun.",
      "Salça, pul biber ve tuz ekleyip 3-4 dakika daha kavurun.",
      "Sıcak kıymayı yoğurtlu patlıcanın ortasına döküp hemen servis edin."
    ],
    "tip": "Yoğurdun kesilmemesi için köz patlıcanın çok sıcak değil ılık olmasına dikkat edin.",
    "pairings": [
      "coban_salata",
      "domates_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "misafir"
    ]
  },
  {
    "id": "zeytinyagli_pirasa",
    "name": "Zeytinyağlı Pırasa",
    "category": "Zeytinyağlı",
    "image": "images/zeytinyagli_pirasa.jpg",
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Havuç, pirinç, limon suyu ve zeytinyağıyla hafif ve sağlıklı klasik kış zeytinyağlısı.",
    "ingredients": [
      {
        "id": "pirasa",
        "amount": 750,
        "unit": "g"
      },
      {
        "id": "havuc",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "pirinc",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "zeytinyagi",
        "amount": 5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Pırasaları temizleyip verev (çapraz) doğrayın, havuçları halka halka kesin.",
      "Geniş tencerede zeytinyağında havuçları 3 dakika soteleyin, ardından pırasaları ekleyip hafif yumuşayana kadar çevirin.",
      "Yıkanmış pirinci, tuzu, şekeri, yarım limonun suyunu ve 1 su bardağı sıcak suyu ekleyin.",
      "Kısık ateşte pırasa ve pirinçler yumuşayana kadar yaklaşık 25 dakika pişirin.",
      "Oda sıcaklığında dinlendirip limon dilimleriyle servis edin."
    ],
    "tip": "İsterseniz 1 yemek kaşığı domates salçası ekleyerek renkli bir versiyon da hazırlayabilirsiniz.",
    "pairings": [
      "yayla_corbasi",
      "peynirli_borek"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "zeytinyagli_enginar",
    "name": "Zeytinyağlı Enginar",
    "category": "Zeytinyağlı",
    "image": "images/zeytinyagli_enginar.jpg",
    "prepTime": 15,
    "cookTime": 30,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Bezelye, havuç, patates garnitürü ve taze dereotuyla bahar sofralarının gözdesi zeytinyağlı enginar.",
    "ingredients": [
      {
        "id": "enginar",
        "amount": 4,
        "unit": "adet (çanak)"
      },
      {
        "id": "patates",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "bezelye",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "zeytinyagi",
        "amount": 5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "dereotu",
        "amount": 0.25,
        "unit": "demet"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Enginar çanaklarını limonla ovup yayvan tencereye dizin.",
      "Küçük küp doğranmış havuç, patates ve bezelyeyi doğranmış soğanla birlikte 2 kaşık zeytinyağında 3 dakika çevirin.",
      "Garnitürü enginar çanaklarının içine doldurun.",
      "Kalan zeytinyağı, 1 limonun suyu, şeker, tuz ve 1 su bardağı sıcak suyu tencereye dökün.",
      "Kısık ateşte enginarlar çatal batacak yumuşaklığa gelene kadar 25-30 dakika pişirin. Soğuyunca dereotu serpin."
    ],
    "tip": "Sosunun hafif kıvamlı olması için suya 1 tatlı kaşığı un çırpıp ekleyebilirsiniz.",
    "pairings": [
      "pirinc_pilavi",
      "haydari"
    ],
    "meal": "aksam",
    "tags": [
      "misafir"
    ]
  },
  {
    "id": "kiymali_makarna",
    "name": "Kıymalı Fırın Makarna",
    "category": "Pilav & Makarna",
    "image": "images/kiymali_makarna.jpg",
    "prepTime": 15,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Salçalı kıymalı sosla harmanlanıp üzerinde erimiş kaşar peyniriyle fırınlanan doyurucu ev makarnası.",
    "ingredients": [
      {
        "id": "makarna",
        "amount": 1,
        "unit": "paket (500 g)"
      },
      {
        "id": "kiyma",
        "amount": 250,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 100,
        "unit": "g"
      },
      {
        "id": "sivi_yag",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Makarnayı tuzlu suda diri kalacak şekilde (al dente) 8 dakika haşlayıp süzün.",
      "Tavada yağda doğranmış soğanı ve kıymayı kavurun. Salça ve rendelenmiş domatesi ekleyip 5 dakika sosu pişirin.",
      "Haşlanmış makarnayı kıymalı sosla karıştırıp fırın kabına alın.",
      "Üzerine rendelenmiş kaşar peynirini serpip 190°C fırında peynir eriyip kızarana kadar 15 dakika pişirin."
    ],
    "tip": "Fırına vermeden doğrudan tencerede karıştırarak da 15 dakikada pratik şekilde servis edebilirsiniz.",
    "pairings": [
      "cacik",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "ekonomik"
    ]
  },
  {
    "id": "nohut_yahni",
    "name": "Etli Nohut Yahni",
    "category": "Ana Yemek",
    "image": "images/nohut_yahni.jpg",
    "prepTime": 15,
    "cookTime": 50,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Bir gece ıslatılmış nohutların kuşbaşı et ve salçalı sosla özleştiği geleneksel tencere yemeği.",
    "ingredients": [
      {
        "id": "nohut",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "kusbasi_et",
        "amount": 250,
        "unit": "g",
        "optional": true
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (büyük)"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Nohutları bir gece önceden suda bekletip süzün.",
      "Tencerede yağda kuşbaşı eti (kullanıyorsanız) mühürleyin, doğranmış soğanı ekleyip kavurun.",
      "Salçayı ekleyip 2 dakika çevirin, ardından nohutları ve üzerini 2 parmak geçecek kadar sıcak suyu ekleyin.",
      "Kısık ateşte (veya düdüklü tencerede 20 dk) nohutlar lokum gibi yumuşayana kadar pişirin. Tuz ve kimyonu ekleyip dinlendirin."
    ],
    "tip": "Düdüklü tencere kullanırsanız pişme süresi yarı yarıya kısalır.",
    "pairings": [
      "pirinc_pilavi",
      "cacik",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "kiymali_pide",
    "name": "Sucuklu Kaşarlı Pide",
    "category": "Börek & Hamur İşi",
    "image": "images/kiymali_pide.jpg",
    "prepTime": 25,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Ev fırınında çıtır tabanlı, bol erimiş kaşar peynirli ve sucuk dilimli hafta sonu pidesi.",
    "ingredients": [
      {
        "id": "un",
        "amount": 3.5,
        "unit": "su bardağı"
      },
      {
        "id": "maya",
        "amount": 1,
        "unit": "paket (instant)"
      },
      {
        "id": "kasar_peyniri",
        "amount": 200,
        "unit": "g"
      },
      {
        "id": "sucuk",
        "amount": 150,
        "unit": "g"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sivi_yag",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "seker",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Un, maya, şeker, tuz, sıvı yağ ve 1,5 su bardağı ılık suyla yumuşak bir hamur yoğurup 30 dakika mayalandırın.",
      "Hamuru 4 bezeye bölüp uzun oval şekilde açın ve yağlı kağıt serili tepsiye alın.",
      "Ortalarına rendelenmiş kaşar peyniri ve ince dilimlenmiş sucukları yerleştirin, kenarlarını kıvırın.",
      "Kenarlarına yumurta sarısı sürüp önceden ısıtılmış 220°C fırında 12-15 dakika kızarana kadar pişirin.",
      "Fırından çıkınca kenarlarına tereyağı sürüp dilimleyerek servis edin."
    ],
    "tip": "Fırını en yüksek ayarda önceden ısıtmak pide tabanının çıtır olmasını sağlar.",
    "pairings": [
      "coban_salata",
      "yayla_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "lahmacun",
    "name": "Ev Yapımı Lahmacun",
    "category": "Börek & Hamur İşi",
    "image": "images/lahmacun.jpg",
    "prepTime": 30,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Orta",
    "description": "İncecik açılmış hamur üzerinde domatesli, biberli ve maydanozlu kıymalı harcıyla çıtır ev lahmacunu.",
    "ingredients": [
      {
        "id": "un",
        "amount": 3,
        "unit": "su bardağı"
      },
      {
        "id": "kiyma",
        "amount": 300,
        "unit": "g"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "kapya_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Un, tuz ve 1 su bardağı su ile ele yapışmayan orta yumuşaklıkta hamur yoğurup 15 dakika dinlendirin.",
      "Domates, biber, soğan, sarımsak ve maydanozu robottan geçirip kıyma, salça, sıvı yağ ve baharatlarla karıştırın.",
      "Hamuru 8 bezeye bölüp servis tabağı büyüklüğünde incecik açın.",
      "Üzerine kıymalı harçtan ince bir tabaka yayın. Yapışmaz geniş tavada kapağı kapalı şekilde orta ateşte 5-6 dakika (veya 230°C fırında 7 dakika) pişirin.",
      "Bol maydanoz ve limonla dürüm yapıp servis edin."
    ],
    "tip": "Tavada pişirirken kapağı kapalı tutmak üstündeki kıymanın buharla tam pişmesini sağlar.",
    "pairings": [
      "coban_salata",
      "mercimek_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ]
  },
  {
    "id": "peynirli_borek",
    "name": "Peynirli Tepsi Böreği",
    "category": "Börek & Hamur İşi",
    "image": "images/peynirli_borek.jpg",
    "prepTime": 15,
    "cookTime": 35,
    "servings": 6,
    "difficulty": "Kolay",
    "description": "Hazır yufkayla su böreği tadında hazırlanan, sütlü-yoğurtlu sosuyla yumuşacık peynirli tepsi böreği.",
    "ingredients": [
      {
        "id": "yufka",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "beyaz_peynir",
        "amount": 250,
        "unit": "g"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "yumurta",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sut",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "yogurt",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "sivi_yag",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Yumurta, süt, yoğurt, sıvı yağ ve tuzu derin bir kasede çırpın.",
      "Beyaz peyniri ezip ince kıyılmış maydanozla karıştırın.",
      "Yağlanmış fırın tepsisine ilk yufkayı serin. Diğer yufkaları parçalayıp sosa batırarak kat kat yayın, orta kata peynirli harcı serpin.",
      "En üst kata kalan sosu gezdirip dilimleyin ve 190°C fırında üzeri nar gibi kızarana kadar 30-35 dakika pişirin."
    ],
    "tip": "Fırına vermeden önce 15 dakika bekletmek sosun yufkaya iyice işlemesini sağlar.",
    "pairings": [
      "domates_corbasi",
      "coban_salata"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk",
      "ekonomik"
    ]
  },
  {
    "id": "sigara_boregi",
    "name": "Çıtır Sigara Böreği",
    "category": "Börek & Hamur İşi",
    "image": "images/sigara_boregi.jpg",
    "prepTime": 15,
    "cookTime": 10,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Beyaz peynir ve maydanoz dolgulu, çay saatlerinin ve kahvaltıların vazgeçilmez çıtır böreği.",
    "ingredients": [
      {
        "id": "yufka",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "beyaz_peynir",
        "amount": 200,
        "unit": "g"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "sivi_yag",
        "amount": 6,
        "unit": "yemek kaşığı"
      }
    ],
    "steps": [
      "Yufkaları üst üste koyup 8 veya 12 üçgen parçaya kesin.",
      "Peyniri çatalla ezip ince kıyılmış maydanozla karıştırın.",
      "Üçgenlerin geniş kenarına harçtan koyup yanları içe katlayarak rulo şeklinde sarın, ucunu suyla ıslatıp kapatın.",
      "Kızgın yağda her tarafı altın sarısı olana kadar kızartıp kağıt havluya çıkarın."
    ],
    "tip": "Fırında yapmak isterseniz üzerlerine fırça ile sıvı yağ sürüp 200°C'de 18 dakika pişirebilirsiniz.",
    "pairings": [
      "menemen",
      "domates_corbasi"
    ],
    "meal": "both",
    "tags": [
      "cocuk",
      "misafir",
      "ekonomik"
    ]
  },
  {
    "id": "gozleme",
    "name": "Tavada Peynirli Gözleme",
    "category": "Börek & Hamur İşi",
    "image": "images/gozleme.jpg",
    "prepTime": 15,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Yufkayla veya mayasız hamurla tavada dakikalar içinde pişen, tereyağlı peynirli gözleme.",
    "ingredients": [
      {
        "id": "yufka",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "beyaz_peynir",
        "amount": 200,
        "unit": "g"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      }
    ],
    "steps": [
      "Beyaz peynir ve ince kıyılmış maydanozu karıştırın.",
      "Yufkayı tezgaha açıp ortasına harçtan yayın ve zarf şeklinde (kare) katlayın.",
      "Geniş tavayı ısıtıp gözlemeleri orta ateşte her iki yüzü benek benek kızarana kadar pişirin.",
      "Sıcakken üzerine tereyağı sürüp dörde bölerek servis edin."
    ],
    "tip": "İçine biraz rendelenmiş kaşar peyniri eklerseniz uzayan nefis bir lezzet elde edersiniz.",
    "pairings": [
      "cacik",
      "coban_salata"
    ],
    "meal": "both",
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "hamsi_tava",
    "name": "Mısır Unlu Hamsi Tava",
    "category": "Ana Yemek",
    "image": "images/hamsi_tava.jpg",
    "prepTime": 20,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Mısır ununa bulanıp tavada nar gibi kızartılmış, limon ve roka eşliğinde Karadeniz klasiği.",
    "ingredients": [
      {
        "id": "hamsi",
        "amount": 750,
        "unit": "g"
      },
      {
        "id": "misir_unu",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "sivi_yag",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "marul",
        "amount": 1,
        "unit": "demet",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Ayıklanıp yıkanmış hamsileri iyice süzün ve tuzlayın.",
      "Mısır ununa bulayıp fazla ununu silkeleyin.",
      "Yağlanmış tavaya hamsileri kuyrukları merkeze gelecek şekilde yelpaze gibi dizin.",
      "Orta ateşte alt yüzü kızarana kadar 6-7 dakika pişirin. Düz bir kapak yardımıyla çevirip diğer yüzünü de 5-6 dakika kızartın.",
      "Limon ve yeşillikle sıcak servis edin."
    ],
    "tip": "Tavayı çevirirken kapağı hafifçe yağlamak balıkların yapışmasını önler.",
    "pairings": [
      "coban_salata",
      "mercimek_corbasi"
    ],
    "meal": "aksam",
    "tags": [
      "ekonomik"
    ]
  },
  {
    "id": "humus",
    "name": "Tahinli Humus",
    "category": "Mezeler",
    "image": "images/humus.jpg",
    "prepTime": 15,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Haşlanmış nohut, tahin, limon ve sarımsağın kremamsı uyumu; üzerinde pul biberli zeytinyağı ile.",
    "ingredients": [
      {
        "id": "nohut",
        "amount": 2,
        "unit": "su bardağı (haşlanmış)"
      },
      {
        "id": "tahin",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Haşlanmış nohutları mutfak robotuna alın (isterseniz kabuklarını soyun).",
      "Tahin, limon suyu, sarımsak, kimyon, tuz ve 2-3 yemek kaşığı soğuk su ekleyip pürüzsüz olana kadar çekin.",
      "Servis tabağına alıp kaşığın tersiyle ortasında havuz açın.",
      "Üzerine zeytinyağı ve pul biber gezdirip servis edin."
    ],
    "tip": "Robotta çekerken 1-2 adet buz küpü eklemek humusu inanılmaz derecede kremsi ve açık renkli yapar.",
    "pairings": [
      "izmir_kofte",
      "lahmacun"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "ekonomik"
    ]
  },
  {
    "id": "haydari",
    "name": "Naneli Haydari",
    "category": "Mezeler",
    "image": "images/haydari.jpg",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Süzme yoğurt, beyaz peynir, tereyağında yakılmış kuru nane ve sarımsakla 10 dakikada hazır meze.",
    "ingredients": [
      {
        "id": "suzme_yogurt",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "beyaz_peynir",
        "amount": 50,
        "unit": "g"
      },
      {
        "id": "sarimsak",
        "amount": 1,
        "unit": "diş"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kuru_nane",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "dereotu",
        "amount": 0.25,
        "unit": "demet",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Küçük tavada tereyağı ve zeytinyağını ısıtıp kuru naneyi hafifçe kızdırın ve soğumaya bırakın.",
      "Derin kasede süzme yoğurt, ufalanmış beyaz peynir, ezilmiş sarımsak ve tuzu pürüzsüz olana kadar karıştırın.",
      "Soğuyan naneli yağı ve isterseniz ince kıyılmış dereotunu ekleyip karıştırın.",
      "Servis tabağına alıp üzerine biraz daha zeytinyağı gezdirin."
    ],
    "tip": "Naneli yağı sıcakken değil ılıdıktan sonra yoğurda eklemek kıvamını korur.",
    "pairings": [
      "karniyarik",
      "ali_nazik",
      "hamsi_tava"
    ],
    "meal": "aksam",
    "tags": [
      "misafir",
      "ekonomik"
    ]
  },
  {
    "id": "sucuklu_yumurta",
    "name": "Sucuklu Yumurta",
    "category": "Kahvaltılık",
    "image": "images/sucuklu_yumurta.jpg",
    "prepTime": 5,
    "cookTime": 7,
    "servings": 2,
    "difficulty": "Kolay",
    "description": "Sahanda tereyağı ve kendi yağında hafif kızarmış sucuk dilimleri üzerine kırılan enfes kahvaltı klasiği.",
    "ingredients": [
      {
        "id": "sucuk",
        "amount": 120,
        "unit": "g"
      },
      {
        "id": "yumurta",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Sucukları ince halkalar halinde dilimleyin.",
      "Sahanda tereyağını eritip sucukları her iki yüzü hafifçe renk alana kadar 2 dakika pişirin.",
      "Sucukların aralarına yumurtaları kırın, tuz serpin.",
      "Kısık ateşte beyazları pişip sarıları akışkan kalacak şekilde 3-4 dakika pişirin, pul biberle sıcak servis edin."
    ],
    "tip": "Sucuğu çok uzun süre pişirmemek hem kurumasını hem de yanmasını engeller.",
    "pairings": [
      "coban_salata"
    ],
    "meal": "kahvalti",
    "tags": [
      "cocuk"
    ]
  },
  {
    "id": "irmik_helvasi",
    "name": "Sütlü İrmik Helvası",
    "category": "Tatlı",
    "image": "images/irmik_helvasi.jpg",
    "prepTime": 5,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Tereyağında altın rengi kavrulmuş irmiğin sütlü şerbetle buluştuğu, tane tane dökülen nefis ev tatlısı.",
    "ingredients": [
      {
        "id": "irmik",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "tereyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sut",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "seker",
        "amount": 1.25,
        "unit": "su bardağı"
      },
      {
        "id": "findik_tarcin",
        "amount": 2,
        "unit": "yemek kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Süt, 1 su bardağı su ve toz şekeri bir sos tenceresinde şeker eriyene kadar ısıtıp kenara alın.",
      "Geniş tavada tereyağı ve sıvı yağı eritin. İrmiği ekleyip kısık-orta ateşte sürekli karıştırarak kehribar rengi alana kadar 12-15 dakika kavurun.",
      "Sıcak sütlü şerbeti dikkatlice (sıçramamasına dikkat ederek) irmiğin üzerine dökün.",
      "Kısık ateşte suyunu çekene kadar karıştırın, kapağını kapatıp 10 dakika demlendirin. Tarçın veya fındıkla servis edin."
    ],
    "tip": "İrmiği sabırla kısık ateşte kavurmak helvanın kokusunu ve lezzetini belirler.",
    "pairings": [],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "revani",
    "name": "Şerbetli Revani",
    "category": "Tatlı",
    "image": "images/revani.jpg",
    "prepTime": 15,
    "cookTime": 35,
    "servings": 8,
    "difficulty": "Kolay",
    "description": "Yoğurtlu ve irmikli yumuşacık kekinin limon aromalı soğuk şerbetle buluştuğu klasik bayram ve misafir tatlısı.",
    "ingredients": [
      {
        "id": "yumurta",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "seker",
        "amount": 3,
        "unit": "su bardağı (kek + şerbet)"
      },
      {
        "id": "yogurt",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "sivi_yag",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "irmik",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "un",
        "amount": 1,
        "unit": "su bardağı"
      },
      {
        "id": "vanilin",
        "amount": 2,
        "unit": "paket"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "findik_tarcin",
        "amount": 2,
        "unit": "yemek kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Şerbet için 2,5 su bardağı şeker ve 3 su bardağı suyu 10 dakika kaynatın, limon suyu ekleyip soğumaya bırakın.",
      "Yumurta ve yarım su bardağı şekeri köpürene kadar çırpın. Yoğurt ve sıvı yağı ekleyip karıştırın.",
      "İrmik, un ve vanilin/kabartma tozunu ekleyip pürüzsüz hamur elde edin. Yağlanmış fırın kabına dökün.",
      "180°C fırında üzeri kızarana kadar 30-35 dakika pişirin. Fırından çıkınca 5 dakika bekletip soğuk şerbeti gezdirin.",
      "Şerbetini çekince dilimleyip ceviz veya hindistan ceviziyle servis edin."
    ],
    "tip": "Tatlı sıcak, şerbet soğuk olmalı ki revani hamurlaşmadan tam kıvamında şerbeti çeksin.",
    "pairings": [],
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "misafir"
    ]
  },
  {
    "id": "gavurdagi_salata",
    "name": "Gavurdağı Salatası",
    "category": "Salatalar",
    "meal": "aksam",
    "image": "images/gavurdagi_salata.jpg",
    "prepTime": 12,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Minicik doğranmış domates, salatalık, bol ceviz, nar ekşisi ve sızma zeytinyağıyla et yemeklerinin en şık eşlikçisi.",
    "ingredients": [
      {
        "id": "domates",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "salatalik",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (kırmızı/kuru)"
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "ceviz",
        "amount": 0.5,
        "unit": "su bardağı (iri kıyılmış)"
      },
      {
        "id": "nar_eksisi",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Domates, salatalık, yeşil biber ve soğanı olabildiğince minik (tavla zarı büyüklüğünde) küpler halinde doğrayın.",
      "İnce kıyılmış maydanozu ve iri kırılmış ceviz içini ekleyin.",
      "Zeytinyağı, nar ekşisi ve tuzu ayrı küçük kasede çırpıp salatanın üzerine gezdirin.",
      "Domateslerin suyunu salmaması için servise hemen yakın harmanlayın."
    ],
    "tip": "Üzerine biraz nar tanesi veya sumak eklerseniz sofrada görsel olarak da harika durur.",
    "pairings": [
      "izmir_kofte",
      "ali_nazik",
      "lahmacun"
    ],
    "tags": [
      "misafir"
    ]
  },
  {
    "id": "piyaz",
    "name": "Tahinli / Klasik Fasulye Piyazı",
    "category": "Salatalar",
    "meal": "aksam",
    "image": "images/piyaz.jpg",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Haşlanmış kuru fasulye, piyazlık soğan, maydanoz, yumurta ve zeytinyağı-limon sosuyla doyurucu klasik piyaz.",
    "ingredients": [
      {
        "id": "kuru_fasulye",
        "amount": 2,
        "unit": "su bardağı (haşlanmış)"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "yumurta",
        "amount": 2,
        "unit": "adet (haşlanmış)",
        "optional": true
      },
      {
        "id": "maydanoz",
        "amount": 0.5,
        "unit": "demet"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "tahin",
        "amount": 2,
        "unit": "yemek kaşığı",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Soğanı piyazlık doğrayıp bir tutam tuzla hafifçe ovun ve acısını almak için yıkayıp süzün.",
      "Haşlanmış kuru fasulye, doğranmış domates, ince kıyılmış maydanoz ve soğanı derin kasede karıştırın.",
      "Zeytinyağı, limon suyu ve tuzu (isterseniz Antalya usulü için 2 kaşık tahin ekleyerek) çırpıp soslayın.",
      "Üzerini dilimlenmiş haşlanmış yumurta ile süsleyerek servis edin."
    ],
    "tip": "Köfte ve balık yemeklerinin yanına en yakışan yüksek proteinli salatalardan biridir.",
    "pairings": [
      "izmir_kofte",
      "kadinbudu_kofte",
      "hamsi_tava"
    ],
    "tags": [
      "ekonomik",
      "misafir"
    ]
  },
  {
    "id": "mevsim_salata",
    "name": "Mevsim Salatası",
    "category": "Salatalar",
    "meal": "aksam",
    "image": "images/mevsim_salata.jpg",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kıtır marul, rendelenmiş havuç, salatalık, taze soğan ve zeytinyağlı-limonlu ferah günlük salata.",
    "ingredients": [
      {
        "id": "marul",
        "amount": 1,
        "unit": "adet (orta)"
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "salatalik",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "taze_sogan",
        "amount": 3,
        "unit": "dal"
      },
      {
        "id": "maydanoz",
        "amount": 0.25,
        "unit": "demet",
        "optional": true
      },
      {
        "id": "zeytinyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Yeşillikleri bol suda yıkayıp kurutun ve iri parçalar halinde doğrayın.",
      "Havucu rendeleyin, salatalık ve domatesi yarım ay dilimleyin.",
      "Tüm malzemeleri geniş bir kasede birleştirin.",
      "Servis öncesi zeytinyağı, limon suyu ve tuzla harmanlayın."
    ],
    "tip": "Marul yapraklarını bıçakla kesmek yerine elle koparmak kararmasını geciktirir ve daha çıtır kalmasını sağlar.",
    "pairings": [
      "kuru_fasulye",
      "tavuk_sote",
      "mercimek_corbasi"
    ],
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "akdeniz_salata",
    "name": "Akdeniz Salatası",
    "category": "Salatalar",
    "meal": "both",
    "image": "images/akdeniz_salata.jpg",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Beyaz peynir küpleri, zeytin, domates, salatalık, yeşil biber ve kekikli zeytinyağı sosuyla hafif Akdeniz esintisi.",
    "ingredients": [
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "salatalik",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "beyaz_peynir",
        "amount": 120,
        "unit": "g"
      },
      {
        "id": "zeytin",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "zeytinyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kekik",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      }
    ],
    "steps": [
      "Domates, salatalık ve biberi iri küpler halinde doğrayın; soğanı ince halka kesin.",
      "Sebzeleri servis tabağına alıp üzerine çekirdeksiz zeytinleri ve küp beyaz peyniri yerleştirin.",
      "Zeytinyağı, limon suyu ve kekiği karıştırıp salatanın üzerine gezdirin."
    ],
    "tip": "Sadece akşam yemeğinin yanında değil, hafta sonu kahvaltı sofrasında da nefis bir tabak olur.",
    "pairings": [
      "hamsi_tava",
      "peynirli_borek",
      "tavuk_sote"
    ],
    "tags": [
      "ekonomik",
      "misafir"
    ]
  },
  {
    "id": "kuymak",
    "name": "Kuymak (Mıhlama)",
    "category": "Kahvaltılık",
    "meal": "kahvalti",
    "image": "images/kuymak.jpg",
    "prepTime": 5,
    "cookTime": 12,
    "servings": 2,
    "difficulty": "Kolay",
    "description": "Karadeniz tereyağı, mısır unu ve uzayıp giden kaşar/kolot peyniriyle bakır sahanda sıcak hafta sonu klasiği.",
    "ingredients": [
      {
        "id": "tereyagi",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "misir_unu",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 150,
        "unit": "g"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Bakır veya kalın tabanlı bir tavada tereyağını köpürene kadar eritin.",
      "Mısır ununu ekleyip kısık ateşte kokusu çıkıp hafif renk alana kadar 3 dakika kavurun.",
      "1 su bardağı sıcak suyu yavaşça ekleyip topak kalmayacak şekilde karıştırın ve 2 dakika kaynatın.",
      "İnce doğranmış veya rendelenmiş peyniri ekleyip karıştırmadan kapağını kapatın.",
      "Peynir eriyip tereyağı yüzeye çıkınca sıcak olarak hemen servis edin."
    ],
    "tip": "Peynir ekledikten sonra çok karıştırmazsanız tereyağı daha güzel ayrışır ve kıvamı uzar.",
    "pairings": [
      "akdeniz_salata",
      "pisi"
    ],
    "tags": [
      "misafir",
      "cocuk"
    ]
  },
  {
    "id": "sahanda_yumurta",
    "name": "Tereyağlı Sahanda Yumurta",
    "category": "Kahvaltılık",
    "meal": "kahvalti",
    "image": "images/sahanda_yumurta.jpg",
    "prepTime": 2,
    "cookTime": 5,
    "servings": 2,
    "difficulty": "Kolay",
    "description": "Köpüren gerçek tereyağı ve isteğe bağlı pul biberle 5 dakikada hazır klasik Türk kahvaltı yumurtası.",
    "ingredients": [
      {
        "id": "yumurta",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Sahanda tereyağını orta-kısık ateşte yakmadan köpürene kadar eritin.",
      "Yumurtaları sarıları bozulmayacak şekilde dikkatlice tavaya kırın.",
      "Kısık ateşte beyazları tamamen pişip sarıları yumuşak kalacak şekilde 3-4 dakika pişirin.",
      "Tuz ve isteğe göre pul biber serpip sıcak ekmekle servis edin."
    ],
    "tip": "Kapağını son 1 dakika kapatırsanız yumurtanın beyazları tam pişer, sarısı akışkan kalır.",
    "pairings": [
      "akdeniz_salata",
      "sigara_boregi"
    ],
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "patatesli_yumurta",
    "name": "Patatesli Yumurta",
    "category": "Kahvaltılık",
    "meal": "kahvalti",
    "image": "images/patatesli_yumurta.jpg",
    "prepTime": 10,
    "cookTime": 15,
    "servings": 3,
    "difficulty": "Kolay",
    "description": "Altın rengi kızarmış küp patateslerin tereyağı ve yumurtayla buluştuğu hem pratik hem çok doyurucu kahvaltı.",
    "ingredients": [
      {
        "id": "patates",
        "amount": 2,
        "unit": "adet (orta)"
      },
      {
        "id": "yumurta",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "sivi_yag",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 0.5,
        "unit": "çay kaşığı",
        "optional": true
      }
    ],
    "steps": [
      "Patatesleri soyup minik küpler halinde doğrayın ve kurulayın.",
      "Tavada sıvı yağı ısıtıp patatesleri yumuşayıp altın rengi alana kadar 10-12 dakika soteleyin.",
      "Fazla yağı alıp tereyağını ekleyin. Yumurtaları tuz ve karabiberle hafifçe çırpıp patateslerin üzerine dökün.",
      "Kısık ateşte kapağı kapalı şekilde 3-4 dakika pişirin. İsterseniz ters çevirip 1 dakika daha kızartın."
    ],
    "tip": "Üzerine biraz rendelenmiş kaşar peyniri ve ince kıyılmış maydanoz serperseniz lezzeti ikiye katlanır.",
    "pairings": [
      "akdeniz_salata",
      "coban_salata"
    ],
    "tags": [
      "ekonomik",
      "cocuk"
    ]
  },
  {
    "id": "pisi",
    "name": "Puf Pişi (Mayasız)",
    "category": "Kahvaltılık",
    "meal": "kahvalti",
    "image": "images/pisi.jpg",
    "prepTime": 15,
    "cookTime": 12,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Pazar kahvaltılarının vazgeçilmezi; yağ çekmeden kabaran yumuşacık mayasız ev pişisi.",
    "ingredients": [
      {
        "id": "un",
        "amount": 3,
        "unit": "su bardağı"
      },
      {
        "id": "yogurt",
        "amount": 0.5,
        "unit": "su bardağı"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "vanilin",
        "amount": 1,
        "unit": "paket (kabartma tozu)"
      },
      {
        "id": "sivi_yag",
        "amount": 6,
        "unit": "yemek kaşığı (kızartmak için)"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Un, yoğurt, yumurta, kabartma tozu, tuz ve yarım çay bardağı suyu yumuşak bir hamur olana kadar yoğurun.",
      "Hamuru 10 dakika dinlendirip merdane ile yarım cm kalınlığında açın.",
      "Kare veya üçgen şeklinde kesin.",
      "Kızgın yağda her iki yüzü kabararak altın rengi olana kadar kızartıp kağıt havluya alın."
    ],
    "tip": "Hamurun içine 1 yemek kaşığı elma sirkesi eklemek kızartırken yağ çekmesini neredeyse sıfıra indirir.",
    "pairings": [
      "kuymak",
      "sahanda_yumurta"
    ],
    "tags": [
      "ekonomik",
      "cocuk",
      "misafir"
    ]
  },
  {
    "id": "kremali_makarna",
    "name": "Kremalı Tavuklu Alfredo",
    "category": "Pilav & Makarna",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ],
    "image": "images/kremali_makarna.jpg",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "İtalyan mutfağından Türk evlerine yerleşen, kremalı, sarımsaklı ve mantarlı nefis tavuklu makarna.",
    "ingredients": [
      {
        "id": "makarna",
        "amount": 1,
        "unit": "paket (500 g)"
      },
      {
        "id": "tavuk_gogsu",
        "amount": 350,
        "unit": "g"
      },
      {
        "id": "krema",
        "amount": 1,
        "unit": "paket (200 ml)"
      },
      {
        "id": "mantar",
        "amount": 200,
        "unit": "g",
        "optional": true
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "tereyagi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 60,
        "unit": "g"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Makarnayı bol tuzlu suda 8-9 dakika haşlayın, süzmeden önce yarım çay bardağı haşlama suyu ayırın.",
      "Tavada tereyağını eritip şerit doğranmış tavuk göğsünü yüksek ateşte altın rengi alana kadar soteleyin.",
      "İnce kıyılmış sarımsak ve dilimlenmiş mantarları (kullanıyorsanız) ekleyip 4-5 dakika kavurun.",
      "Kremayı, rendelenmiş kaşar peynirini, tuz ve karabiberi ekleyip 2 dakika kısık ateşte sosu bağlayın.",
      "Haşlanmış makarnayı ve gerekirse biraz makarna suyunu ekleyip harmanlayarak sıcak servis edin."
    ],
    "tip": "Makarna haşlama suyundan 3 yemek kaşığı eklemek sosun makarnaya ipek gibi yapışmasını sağlar.",
    "pairings": [
      "sezar_salata",
      "mantar_corbasi"
    ]
  },
  {
    "id": "korili_tavuk",
    "name": "Körili Kremalı Tavuk",
    "category": "Ana Yemek",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "cocuk",
      "misafir"
    ],
    "image": "images/korili_tavuk.jpg",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Hint esintili aromatik köri baharatı, krema ve altın rengi sote tavuğun 30 dakikada hazır nefis uyumu.",
    "ingredients": [
      {
        "id": "tavuk_gogsu",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "krema",
        "amount": 1,
        "unit": "paket (200 ml)"
      },
      {
        "id": "kori",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "sivi_yag",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Tavuk göğsünü kuşbaşı doğrayıp kızgın tavada sıvı yağ ile mühürleyin.",
      "Yemeklik doğranmış soğan ve sarımsağı ekleyip 3 dakika kavurun.",
      "Köri baharatını, tuzu ve karabiberi ekleyip kokusu çıkana kadar 1 dakika çevirin.",
      "Kremayı döküp kısık ateşte sos hafifçe koyulaşana kadar 5-6 dakika pişirin. Pilav veya makarna yanında servis edin."
    ],
    "tip": "Köriyi kremadan önce 1 dakika yağda çevirmek aromasını çok daha derinleştirir.",
    "pairings": [
      "pirinc_pilavi",
      "mevsim_salata"
    ]
  },
  {
    "id": "lazanya",
    "name": "Kıymalı Fırın Lazanya",
    "category": "Ana Yemek",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ],
    "image": "images/lazanya.jpg",
    "prepTime": 25,
    "cookTime": 35,
    "servings": 6,
    "difficulty": "Orta",
    "description": "Kat kat lazanya yaprakları, bolonez kıymalı sos, ipeksi beşamel ve erimiş kaşar peyniriyle şölen gibi fırın yemeği.",
    "ingredients": [
      {
        "id": "lazanya_yapragi",
        "amount": 12,
        "unit": "yaprak"
      },
      {
        "id": "kiyma",
        "amount": 400,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "domates",
        "amount": 3,
        "unit": "adet"
      },
      {
        "id": "domates_salcasi",
        "amount": 1.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sut",
        "amount": 2.5,
        "unit": "su bardağı"
      },
      {
        "id": "un",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 150,
        "unit": "g"
      },
      {
        "id": "tuz",
        "amount": 1.5,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Kıymalı sos için tavada soğan, sarımsak ve kıymayı kavurun; salça, rendelenmiş domates, yarım su bardağı su ve baharatları ekleyip 10 dakika pişirin.",
      "Beşamel sos için tereyağında unu kavurun, sütü yavaşça çırparak ekleyip muhallebi kıvamına gelene kadar pişirin.",
      "Fırın kabına ince bir kat kıymalı sos ve beşamel yayın; üzerine lazanya yapraklarını dizin.",
      "Aynı sırayla tüm katları çıkıp en üste bol beşamel ve rendelenmiş kaşar peyniri serpin.",
      "190°C fırında üzeri kızarana kadar 30-35 dakika pişirin, dilimlemeden önce 10 dakika dinlendirin."
    ],
    "tip": "Fırından çıktıktan sonra 10 dakika dinlendirirseniz katları dağılmadan düzgün dilimlenir.",
    "pairings": [
      "sezar_salata",
      "akdeniz_salata"
    ]
  },
  {
    "id": "ratatuy",
    "name": "Fırında Ratatuy",
    "category": "Zeytinyağlı",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "misafir"
    ],
    "image": "images/ratatuy.jpg",
    "prepTime": 20,
    "cookTime": 40,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Fransız mutfağının renkli sebze klasiği; domates sosu yatağında halka dizilmiş kabak, patlıcan ve domates.",
    "ingredients": [
      {
        "id": "kabak",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "patlican",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "domates",
        "amount": 4,
        "unit": "adet"
      },
      {
        "id": "kapya_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 3,
        "unit": "diş"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kekik",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Taban sosu için soğan, sarımsak, doğranmış kapya biber ve salçayı zeytinyağında kavurup fırın kabının tabanına yayın.",
      "Kabak, patlıcan ve domatesleri ince eşit halkalar halinde dilimleyin.",
      "Halkaları sırayla (bir kabak, bir patlıcan, bir domates) sosun üzerine dik şekilde dizin.",
      "Üzerine zeytinyağı, tuz ve kekik gezdirip 190°C fırında sebzeler yumuşayıp kızarana kadar 35-40 dakika pişirin."
    ],
    "tip": "Üzerine ilk 20 dakika yağlı kağıt örtmek sebzelerin yanmadan lokum gibi pişmesini sağlar.",
    "pairings": [
      "pirinc_pilavi",
      "haydari"
    ]
  },
  {
    "id": "risotto",
    "name": "Kremamsı Mantarlı Risotto",
    "category": "Pilav & Makarna",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "ekonomik"
    ],
    "image": "images/risotto.jpg",
    "prepTime": 10,
    "cookTime": 25,
    "servings": 4,
    "difficulty": "Orta",
    "description": "Tereyağı, beyaz mantar ve rendelenmiş peynirle ipeksi kıvama ulaşan şık İtalyan pirinç yemeği.",
    "ingredients": [
      {
        "id": "pirinc",
        "amount": 1.5,
        "unit": "su bardağı (baldo/arborio)"
      },
      {
        "id": "mantar",
        "amount": 250,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "tereyagi",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "zeytinyagi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 60,
        "unit": "g"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Mantarları dilimleyip az tereyağında suyunu çekene kadar soteleyip kenara alın.",
      "Tencerede zeytinyağı ve 1 kaşık tereyağında minik doğranmış soğan ve sarımsağı yumuşatın.",
      "Pirinçleri (yıkamadan) ekleyip 2 dakika şeffaflaşana kadar kavurun.",
      "4-5 su bardağı sıcak suyu (veya tavuk suyunu) kepçe kepçe ekleyip her seferinde karıştırarak çektirin.",
      "Pirinçler kremsi kıvama gelince ocaktan alın; mantarları, kalan tereyağını, peyniri ve baharatları karıştırıp sıcak servis edin."
    ],
    "tip": "Türk mutfağındaki baldo pirinç ile de oldukça başarılı ve ekonomik bir risotto yapabilirsiniz.",
    "pairings": [
      "sezar_salata",
      "tavuk_sote"
    ]
  },
  {
    "id": "sebzeli_noodle",
    "name": "Ev Usulü Sebzeli Noodle",
    "category": "Pilav & Makarna",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "ekonomik",
      "cocuk"
    ],
    "image": "images/sebzeli_noodle.jpg",
    "prepTime": 10,
    "cookTime": 12,
    "servings": 3,
    "difficulty": "Kolay",
    "description": "Havuç, renkli biber, sarımsak ve soya sosuyla 20 dakikada hazır pratik Uzak Doğu yemeği.",
    "ingredients": [
      {
        "id": "noodle",
        "amount": 250,
        "unit": "g"
      },
      {
        "id": "havuc",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "kapya_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "kabak",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "taze_sogan",
        "amount": 2,
        "unit": "dal",
        "optional": true
      },
      {
        "id": "soya_sosu",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      }
    ],
    "steps": [
      "Havuç, kabak ve kapya biberi ince kibrit çöpü (jülyen) şeklinde doğrayın.",
      "Noodle'ı paketindeki süreye göre (yaklaşık 4 dakika) haşlayıp süzün.",
      "Geniş tavada yağı kızdırıp sebzeleri yüksek ateşte diriliklerini kaybetmeden 4 dakika soteleyin.",
      "Sarımsak, haşlanmış noodle ve soya sosunu ekleyip 2 dakika yüksek ateşte çevirerek servis edin."
    ],
    "tip": "Soya sosu tuzlu olduğu için ayrıca tuz eklemeden önce mutlaka tadına bakın.",
    "pairings": [
      "korili_tavuk",
      "mevsim_salata"
    ]
  },
  {
    "id": "tavuk_fajita",
    "name": "Tavuklu Fajita",
    "category": "Ana Yemek",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ],
    "image": "images/tavuk_fajita.jpg",
    "prepTime": 15,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Meksika mutfağının sevilen lezzeti; baharatlı jülyen tavuk, renkli biberler ve sıcak lavaş eşliğinde.",
    "ingredients": [
      {
        "id": "tavuk_gogsu",
        "amount": 500,
        "unit": "g"
      },
      {
        "id": "kapya_biber",
        "amount": 1,
        "unit": "adet"
      },
      {
        "id": "yesil_biber",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (piyazlık)"
      },
      {
        "id": "sarimsak",
        "amount": 2,
        "unit": "diş"
      },
      {
        "id": "lavas",
        "amount": 4,
        "unit": "adet",
        "optional": true
      },
      {
        "id": "zeytinyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kimyon",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "kekik",
        "amount": 1,
        "unit": "çay kaşığı"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Tavuk göğsü, biberler ve soğanı uzun ince şeritler (jülyen) halinde doğrayın.",
      "Tavuğu zeytinyağı, sarımsak, kimyon, pul biber, kekik, limon suyu ve tuz ile 10 dakika marine edin.",
      "Geniş tavayı iyice kızdırıp tavukları suyunu salmadan yüksek ateşte soteleyin.",
      "Sebzeleri ekleyip 4-5 dakika diri kalacak şekilde kavurun. Sıcak lavaş ve yoğurtla servis edin."
    ],
    "tip": "Üzerine az miktarda rendelenmiş kaşar peyniri ekleyip sıcak servis edebilirsiniz.",
    "pairings": [
      "coban_salata",
      "cacik"
    ]
  },
  {
    "id": "mantar_corbasi",
    "name": "Kremalı Mantar Çorbası",
    "category": "Çorba",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ],
    "image": "images/mantar_corbasi.jpg",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kavrulan taze mantar, süt/krema ve karabiberin ipeksi kıvamlı, restoran tadında sıcak başlangıcı.",
    "ingredients": [
      {
        "id": "mantar",
        "amount": 300,
        "unit": "g"
      },
      {
        "id": "sogan",
        "amount": 1,
        "unit": "adet (küçük)"
      },
      {
        "id": "un",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "tereyagi",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sut",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "krema",
        "amount": 0.5,
        "unit": "paket (100 ml)",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      },
      {
        "id": "karabiber",
        "amount": 0.5,
        "unit": "çay kaşığı"
      }
    ],
    "steps": [
      "Mantarları nemli bezle temizleyip küçük doğrayın.",
      "Tencerede tereyağında ince doğranmış soğanı ve mantarları suyunu salıp çekene kadar kavurun.",
      "Unu ekleyip 1-2 dakika daha çevirin, ardından 3,5 su bardağı sıcak suyu çırparak ilave edin.",
      "10 dakika kaynattıktan sonra sütü (ve varsa kremayı) ekleyip 3 dakika daha pişirin.",
      "Tuz ve karabiber ekleyip dilerseniz blenderdan geçirerek servis edin."
    ],
    "tip": "Mantarların kararmaması için doğradıktan sonra birkaç damla limon suyuyla ovabilirsiniz.",
    "pairings": [
      "kremali_makarna",
      "tavuk_fajita"
    ]
  },
  {
    "id": "sezar_salata",
    "name": "Ev Usulü Sezar Salata",
    "category": "Salatalar",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ],
    "image": "images/sezar_salata.jpg",
    "prepTime": 15,
    "cookTime": 10,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Kıtır marul, ızgara tavuk şeritleri, sarımsaklı ev sosu ve kızarmış ekmek küpleriyle doyurucu dünya salatası.",
    "ingredients": [
      {
        "id": "marul",
        "amount": 1,
        "unit": "adet (göbek/marul)"
      },
      {
        "id": "tavuk_gogsu",
        "amount": 250,
        "unit": "g"
      },
      {
        "id": "galeta_unu",
        "amount": 1,
        "unit": "su bardağı (kıtır ekmek)"
      },
      {
        "id": "yogurt",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sarimsak",
        "amount": 1,
        "unit": "diş"
      },
      {
        "id": "limon",
        "amount": 0.5,
        "unit": "adet"
      },
      {
        "id": "zeytinyagi",
        "amount": 3,
        "unit": "yemek kaşığı"
      },
      {
        "id": "kasar_peyniri",
        "amount": 50,
        "unit": "g"
      },
      {
        "id": "tuz",
        "amount": 0.5,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Tavuk göğsünü tuz ve karabiberle tavada kızartıp şeritler halinde dilimleyin.",
      "Sos için yoğurt, zeytinyağı, limon suyu, ezilmiş sarımsak ve tuzu pürüzsüz olana kadar çırpın.",
      "İri doğranmış marul yapraklarını sosla nazikçe harmanlayın.",
      "Üzerine tavuk dilimlerini, kıtır ekmek küplerini ve rendelenmiş peyniri ekleyerek servis edin."
    ],
    "tip": "Kendi krutonunuzu yapmak için bayat ekmekleri küp doğrayıp zeytinyağı ve kekikle fırında 8 dakika kızartabilirsiniz.",
    "pairings": [
      "mantar_corbasi",
      "kremali_makarna"
    ]
  },
  {
    "id": "pankek",
    "name": "Puf Ev Pankeki",
    "category": "Kahvaltılık",
    "origin": "dunya",
    "meal": "kahvalti",
    "tags": [
      "ekonomik",
      "cocuk",
      "misafir"
    ],
    "image": "images/pankek.jpg",
    "prepTime": 5,
    "cookTime": 12,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Çocukların bayıldığı, hafta sonu kahvaltılarında 15 dakikada pişen yumuşacık ve pofuduk ev pankeki.",
    "ingredients": [
      {
        "id": "yumurta",
        "amount": 2,
        "unit": "adet"
      },
      {
        "id": "sut",
        "amount": 1.5,
        "unit": "su bardağı"
      },
      {
        "id": "un",
        "amount": 2,
        "unit": "su bardağı"
      },
      {
        "id": "seker",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sivi_yag",
        "amount": 2,
        "unit": "yemek kaşığı"
      },
      {
        "id": "vanilin",
        "amount": 2,
        "unit": "paket (kabartma + vanilin)"
      }
    ],
    "steps": [
      "Yumurta ve şekeri köpürene kadar çırpın. Süt ve sıvı yağı ekleyip karıştırın.",
      "Un ve vanilin/kabartma tozunu eleyerek ekleyip akışkan pürüzsüz bir hamur hazırlayın.",
      "Hafif yağlanmış yapışmaz tavaya birer kepçe döküp kısık ateşte üzeri göz göz olana kadar pişirin.",
      "Spatula ile çevirip diğer yüzünü de 1 dakika pişirin. Bal, reçel veya meyveyle servis edin."
    ],
    "tip": "Tavanın çok kızgın olmaması pankeklerin eşit ve altın rengi pişmesini sağlar.",
    "pairings": [
      "akdeniz_salata"
    ]
  },
  {
    "id": "tiramisu",
    "name": "Kolay Ev Tiramisusu",
    "category": "Tatlı",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "misafir",
      "cocuk"
    ],
    "image": "images/tiramisu.jpg",
    "prepTime": 15,
    "cookTime": 10,
    "servings": 6,
    "difficulty": "Kolay",
    "description": "Labneli ipeksi kreması, kahveyle ıslatılmış kedidili bisküvileri ve kakao serpmesiyle fırın gerektirmeyen İtalyan tatlısı.",
    "ingredients": [
      {
        "id": "kedi_dili",
        "amount": 1,
        "unit": "paket (200 g)"
      },
      {
        "id": "labne",
        "amount": 200,
        "unit": "g"
      },
      {
        "id": "sut",
        "amount": 3,
        "unit": "su bardağı"
      },
      {
        "id": "un",
        "amount": 2.5,
        "unit": "yemek kaşığı"
      },
      {
        "id": "seker",
        "amount": 0.75,
        "unit": "su bardağı"
      },
      {
        "id": "yumurta",
        "amount": 1,
        "unit": "adet (sarısı)"
      },
      {
        "id": "kahve",
        "amount": 1,
        "unit": "yemek kaşığı (granül)"
      },
      {
        "id": "kakao",
        "amount": 2,
        "unit": "yemek kaşığı"
      }
    ],
    "steps": [
      "Krema için süt, un, şeker ve yumurta sarısını tencerede koyulaşana kadar karıştırarak pişirin. Ilıyınca labneyi ekleyip mikserle çırpın.",
      "Kahveyi 1 su bardağı sıcak suda eritip ılıtın.",
      "Kedidili bisküvilerini kahveye hafifçe batırıp kalıba dizin.",
      "Üzerine kremanın yarısını yayın, ikinci kat bisküvi ve kalan kremayı ekleyin.",
      "Buzdolabında 2-3 saat dinlendirip servis öncesi bol kakao eleyin."
    ],
    "tip": "Bisküvileri kahvenin içinde çok bekletmezseniz tiramisu sulanmadan tam kıvamında kalır.",
    "pairings": []
  },
  {
    "id": "arrabbiata",
    "name": "Penne Arrabbiata",
    "category": "Pilav & Makarna",
    "origin": "dunya",
    "meal": "aksam",
    "tags": [
      "ekonomik"
    ],
    "image": "images/arrabbiata.jpg",
    "prepTime": 5,
    "cookTime": 18,
    "servings": 4,
    "difficulty": "Kolay",
    "description": "Sarımsaklı, hafif acılı taze domates sosu ve zeytinyağıyla 20 dakikada pişen klasik İtalyan makarnası.",
    "ingredients": [
      {
        "id": "makarna",
        "amount": 1,
        "unit": "paket (penne, 500 g)"
      },
      {
        "id": "domates",
        "amount": 4,
        "unit": "adet (rendelenmiş)"
      },
      {
        "id": "domates_salcasi",
        "amount": 1,
        "unit": "yemek kaşığı"
      },
      {
        "id": "sarimsak",
        "amount": 4,
        "unit": "diş"
      },
      {
        "id": "zeytinyagi",
        "amount": 4,
        "unit": "yemek kaşığı"
      },
      {
        "id": "pul_biber",
        "amount": 1.5,
        "unit": "çay kaşığı"
      },
      {
        "id": "maydanoz",
        "amount": 0.25,
        "unit": "demet",
        "optional": true
      },
      {
        "id": "tuz",
        "amount": 1,
        "unit": "tatlı kaşığı"
      }
    ],
    "steps": [
      "Makarnayı bol tuzlu suda 8-9 dakika diri kalacak şekilde haşlayıp süzün.",
      "Tavada zeytinyağını ısıtıp ince dilimlenmiş sarımsak ve pul biberi kokusu çıkana kadar 1 dakika soteleyin.",
      "Salça ve rendelenmiş domatesi ekleyip sos koyulaşana kadar 8-10 dakika pişirin.",
      "Süzülmüş makarnayı sosla karıştırıp üzerine maydanoz ve dilerseniz peynir serperek servis edin."
    ],
    "tip": "Acılığını ev halkına göre pul biber miktarını azaltıp artırarak kolayca ayarlayabilirsiniz.",
    "pairings": [
      "akdeniz_salata",
      "haydari"
    ]
  }
];
