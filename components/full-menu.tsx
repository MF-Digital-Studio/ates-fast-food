export type MenuEntry = {
  name: string
  desc: string
  ingredients: string
  price: string
  badge: string | null
  image: string
}

export const MENU_DATA = {
  burgerler: [
    {
      name: "Şef Burger",
      desc: "Ateşte mühürlenmiş imza burgerimiz; yoğun, dengeli ve ipeksi bitişli.",
      ingredients: "Çift dana köfte, trüf mayo, karamelize soğan, aged cheddar, roka, tereyağlı brioche ekmeği.",
      price: "₺345",
      badge: "Çok Sevilen",
      image: "/images/sef-burger.jpg",
    },
    {
      name: "Füme Cheddar Burger",
      desc: "Füme dokunuşu ve çıtır katmanlarla derinleşen zengin bir yorum.",
      ingredients: "Dana köfte, füme cheddar, çıtır bacon, kornişon, özel burger sosu, brioche ekmeği.",
      price: "₺365",
      badge: null,
      image: "/images/fume-burger.jpg",
    },
    {
      name: "Trüf Mantarlı Burger",
      desc: "Topraksı aromaları kremamsı peynirle buluşturan rafine bir seçim.",
      ingredients: "Dana köfte, trüf yağlı mantar sote, gruyère, çıtır soğan, demi-glace dokunuşu, brioche ekmeği.",
      price: "₺389",
      badge: "Şefin Seçimi",
      image: "/images/truf-burger.jpg",
    },
    {
      name: "Acılı Smashed Burger",
      desc: "Yüksek ateş, ince baskı ve belirgin acılık isteyenlere.",
      ingredients: "Çift smash köfte, jalapeño, acılı cheddar, chipotle sos, turşu, yumuşak burger ekmeği.",
      price: "₺352",
      badge: null,
      image: "/images/acili-burger.jpg",
    },
    {
      name: "Karamelize Soğanlı Burger",
      desc: "Yavaş pişmiş soğanın tatlılığıyla dengelenen güçlü bir klasik.",
      ingredients: "Dana köfte, uzun süre pişirilmiş karamelize soğan, gruyère, demi-glace sos, tereyağlı brioche.",
      price: "₺358",
      badge: null,
      image: "/images/hero-burger.jpg",
    },
    {
      name: "Çift Kat Kasap Burger",
      desc: "Daha tok, daha kasaplı, daha cömert bir burger deneyimi.",
      ingredients: "İki dana köfte, cheddar, marul, domates, kornişon, ev yapımı burger sosu, brioche ekmeği.",
      price: "₺410",
      badge: null,
      image: "/images/sef-burger.jpg",
    },
  ],
  pizzalar: [
    {
      name: "Burrata Pizza",
      desc: "Taş fırından çıkan hafif ve ferah karakterli bir pizza.",
      ingredients: "Burrata, kiraz domates, fesleğen, sızma zeytinyağı, prosciutto, domates bazlı sos, uzun fermantasyonlu hamur.",
      price: "₺410",
      badge: "Yeni",
      image: "/images/burrata-pizza.jpg",
    },
    {
      name: "Acılı Sucuk Pizza",
      desc: "Baharatı öne çıkan, dumanlı ve canlı tatları sevenlere.",
      ingredients: "Kangal sucuk, közlenmiş biber, mozzarella, pul biber, domates sosu, ince çıtır pizza hamuru.",
      price: "₺395",
      badge: null,
      image: "/images/acili-sucuk-pizza.jpg",
    },
    {
      name: "Dört Peynir Pizza",
      desc: "Peynir odaklı, zengin ve dengeli bir imza yorum.",
      ingredients: "Gorgonzola, mozzarella, parmesan, fontina, bal, ceviz, ince açılmış taş fırın hamuru.",
      price: "₺405",
      badge: "Şefin Seçimi",
      image: "/images/dort-peynir-pizza.jpg",
    },
    {
      name: "Füme Kaburgalı Pizza",
      desc: "Derin füme aromayı tatlı ve isli notalarla buluşturur.",
      ingredients: "Füme dana kaburga, BBQ sos, karamelize soğan, mozzarella, domates bazı, odunsu dokulu pizza hamuru.",
      price: "₺435",
      badge: null,
      image: "/images/fume-kaburga-pizza.jpg",
    },
    {
      name: "Mantarlı Trüf Pizza",
      desc: "Topraksı mantar aromalarıyla sofistike bir pizza deneyimi.",
      ingredients: "Karışık mantar, trüf yağı, mozzarella, parmesan, sarımsak dokunuşu, ince pizza hamuru.",
      price: "₺425",
      badge: null,
      image: "/images/hero-pizza.jpg",
    },
    {
      name: "Akdeniz Pizza",
      desc: "Sebze ağırlıklı, temiz ve güneşli bir Akdeniz profili sunar.",
      ingredients: "Közlenmiş sebzeler, pesto, mozzarella, zeytin, sızma zeytinyağı, domates sosu, uzun dinlendirilmiş hamur.",
      price: "₺398",
      badge: null,
      image: "/images/burrata-pizza.jpg",
    },
  ],
  atistirmaliklar: [
    {
      name: "Trüf Patates",
      desc: "Masaya geldiği anda paylaşılan, kokusuyla öne çıkan favorilerden.",
      ingredients: "El kesimi patates, trüf yağı, parmesan, maydanoz, hafif sarımsak dokunuşu.",
      price: "₺165",
      badge: "Çok Sevilen",
      image: "/images/atistirmaliklar/truflu-patates.png",
    },
    {
      name: "Parmesanlı Patates",
      desc: "Sade görünüp tatta derinleşen yalın ve güçlü bir eşlikçi.",
      ingredients: "El kesimi patates, parmesan, ev yapımı dip sos, maydanoz, deniz tuzu.",
      price: "₺155",
      badge: null,
      image: "/images/atistirmaliklar/parmesanli-patates.png",
    },
    {
      name: "Soğan Halkası",
      desc: "Altın rengi doku ve ferah bir sosla tamamlanan klasik tabak.",
      ingredients: "Çıtır panelli soğan halkaları, ranch sos, hafif baharat karışımı.",
      price: "₺145",
      badge: null,
      image: "/images/atistirmaliklar/sogan-halkasi.png",
    },
    {
      name: "Çıtır Tavuk Lokma",
      desc: "Yumuşak iç doku ve kuvvetli kaplama dengesiyle paylaşımlık bir tabak.",
      ingredients: "Marine tavuk lokmaları, çıtır kaplama, bal-hardal veya BBQ sos, taze otlar.",
      price: "₺210",
      badge: null,
      image: "/images/atistirmaliklar/citir-tavuk.png",
    },
    {
      name: "Mozzarella Çubukları",
      desc: "Uzayan peynir dokusuyla sıcak servis edilen rahat bir başlangıç.",
      ingredients: "Çıtır mozzarella çubukları, marinara sos, İtalyan baharatları.",
      price: "₺185",
      badge: null,
      image: "/images/atistirmaliklar/mozarella-cubuklari.png",
    },
  ],
  icecekler: [
    {
      name: "Ev Yapımı Limonata",
      desc: "Taze, canlandırıcı ve ferah bir sofra başlangıcı.",
      ingredients: "Taze sıkılmış limon, nane, şeker şurubu, soğuk su, bol buz.",
      price: "₺95",
      badge: null,
      image: "/images/icecekler/limonata.png",
    },
    {
      name: "Soğuk Çay",
      desc: "Yumuşak içimli, hafif narenciye dokunuşlu serin bir tercih.",
      ingredients: "Demlenmiş çay, limon dilimleri, buz, hafif şeker dengesi.",
      price: "₺85",
      badge: null,
      image: "/images/icecekler/soguk-cay.png",
    },
    {
      name: "Kola / Gazlı İçecekler",
      desc: "Menüye eşlik eden klasik ve tanıdık serinlik.",
      ingredients: "Cola, Fanta, Sprite veya ayran seçenekleri; soğuk servis edilir.",
      price: "₺75",
      badge: null,
      image: "/images/icecekler/cola.png",
    },
    {
      name: "Milkshake Çikolata",
      desc: "Tatlı arayanlar için yoğun ve kremsi bir içim.",
      ingredients: "Çikolatalı milkshake, vanilyalı dondurma, süt, kremamsı kıvam.",
      price: "₺145",
      badge: null,
      image: "/images/icecekler/cikolatali-milkshake.png",
    },
    {
      name: "Milkshake Çilek",
      desc: "Meyvemsi ve yumuşak içimli, ferah bir tatlı kaçamağı.",
      ingredients: "Çilekli milkshake, vanilyalı dondurma, süt, hafif çilek püresi.",
      price: "₺145",
      badge: null,
      image: "/images/icecekler/cilekli-milkshake.png",
    },
  ],
  tatlilar: [
    {
      name: "San Sebastian",
      desc: "Kremamsı dokusu ve karamelize yüzeyiyle kapanışı güçlendirir.",
      ingredients: "Yanık kremalı Bask usulü cheesecake, hafif vanilya, yoğun peynir dokusu.",
      price: "₺175",
      badge: "Çok Sevilen",
      image: "/images/tatlilar/san-sabestian.png",
    },
    {
      name: "Çikolatalı Sufle",
      desc: "Sıcak akışkan merkezle servis edilen klasik bir final.",
      ingredients: "Sıcak çikolatalı sufle, vanilyalı dondurma, pudra şekeri.",
      price: "₺165",
      badge: null,
      image: "/images/tatlilar/sufle.png",
    },
    {
      name: "Lotus Cheesecake",
      desc: "Baharatlı bisküvi notalarıyla tatlı sevenlere zengin bir seçenek.",
      ingredients: "Lotus kremalı cheesecake, lotus bisküvi tabanı, karamelize sos dokunuşu.",
      price: "₺180",
      badge: null,
      image: "/images/tatlilar/lotuslu-cheesecake.png",
    },
  ],
} satisfies Record<string, MenuEntry[]>

export const CATEGORY_LABELS: Record<keyof typeof MENU_DATA, string> = {
  burgerler: "Burgerler",
  pizzalar: "Pizzalar",
  atistirmaliklar: "Atıştırmalıklar",
  icecekler: "İçecekler",
  tatlilar: "Tatlılar",
}

export function FullMenu() {
  return null
}
