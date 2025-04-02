interface NavigationItem {
  name: string;
  path: string;
  dropdown?: Category[];
}

interface Category {
  categoryName: string;
  path: string;
  categoryItems?: SubCategory[];
  items?: Item[];
}

interface SubCategory {
  id: number;
  itemsTitle: string;
  items: Item[];
}

interface Item {
  path: string;
  name: string;
}

export const navigation: NavigationItem[] = [
  {
    name: "Məhsullar",
    path: "products",
    dropdown: [
      {
        categoryName: "Telefonlar və qadcetlər",
        path: "/products",
        categoryItems: [
          {
            id: 1,
            itemsTitle: "Smartfonlar",
            items: [
              { path: "/products", name: "Apple" },
              { path: "/products", name: "Samsung" },
              { path: "/products", name: "Infinix" },
              { path: "/products", name: "Honor" },
              { path: "/products", name: "Vivo" },
              { path: "/products", name: "Motorola" },
              { path: "/products", name: "Bütün telefonlar" },
            ],
          },
          {
            id: 2,
            itemsTitle: "Smart saatlar",
            items: [
              { path: "/products", name: "Apple" },
              { path: "/products", name: "Samsung" },
              { path: "/products", name: "Huawei" },
              { path: "/products", name: "Xiaomi" },
              { path: "/products", name: "Borofone" },
              { path: "/products", name: "Wonlex" },
              { path: "/products", name: "Bütün saatlar" },
            ],
          },
          {
            id: 3,
            itemsTitle: "Qulaqlıqlar",
            items: [
              { path: "/products", name: "Apple AirPods" },
              { path: "/products", name: "Samsung" },
              { path: "/products", name: "Huawei" },
              { path: "/products", name: "JBL" },
              { path: "/products", name: "Simsiz qulaqlıqlar" },
              { path: "/products", name: "TWS qulaqlıqlar" },
            ],
          },
          {
            id: 4,
            itemsTitle: "Aksesuarlar",
            items: [
              { path: "/products", name: "Adapterlər" },
              { path: "/products", name: "Telefon üçün keyslər" },
              {
                path: "/products",
                name: "Ekran qoruyucuları və plyonkalar",
              },
              { path: "/products", name: "USB və AUX kabellər" },
              { path: "/products", name: "Power Bank" },
              { path: "/products", name: "Yaddaş kartları" },
              {
                path: "/products",
                name: "Selfi çubuqları və ştativlər",
              },
              {
                path: "/products",
                name: "Smart saatlar üçün aksesuarlar",
              },
              { path: "/products", name: "Müxtəlif" },
            ],
          },
          {
            id: 5,
            itemsTitle: "Planşetlər",
            items: [
              { path: "/products", name: "Apple iPad" },
              { path: "/products", name: "Samsung Galaxy Tab" },
              { path: "/products", name: "Honor" },
              { path: "/products", name: "Xiaomi" },
              { path: "/products", name: "Lenovo" },
              { path: "/products", name: "Bütün planşetlər" },
            ],
          },
          {
            id: 6,
            itemsTitle: "Ev və ofis telefonları",
            items: [
              { path: "/products", name: "Panasonic" },
              { path: "/products", name: "Gigaset" },
            ],
          },
        ],
      },
      {
        categoryName: "TV, audio-video, foto",
        path: "products",
        categoryItems: [
          {
            id: 1,
            itemsTitle: "",
            items: [
              { path: "/products", name: "MacBook" },
              { path: "/products", name: "Asus" },
              { path: "/products", name: "Dell" },
              { path: "/products", name: "HP" },
            ],
          },
        ],
      },
      {
        categoryName: "Notbuklar və kompüterlər, planşetlər",
        path: "/products",
        categoryItems: [
          {
            id: 1,
            itemsTitle: "",
            items: [
              { path: "/products", name: "Canon" },
              { path: "/products", name: "Nikon" },
              { path: "/products", name: "Sony" },
              { path: "/products", name: "Panasonic" },
            ],
          },
        ],
      },
    ],
  },
  { name: "Kampaniyalar", path: "campaigns" },
  {
    name: "Xidmətlər",
    path: "services",
    dropdown: [
      {
        categoryName: "",
        path: "/services",
        categoryItems: [
          {
            id: 1,
            itemsTitle: "Məişət texnikası",
            items: [
              { path: "/services", name: "Böyük Məişət texnikasının " },
              { path: "/services", name: "Kiçik məişət texnikasının " },
              {
                path: "/services",
                name: "Mərkəzləşdirilmiş kondisioner sistemi",
              },
              { path: "/services", name: "Təmir üçün elektronik müraciət" },
            ],
          },
          {
            id: 2,
            itemsTitle: "TV, Audio,Video",
            items: [
              { path: "/services", name: "IS" },
              { path: "/services", name: "Mobil Telefonlar" },
              { path: "/services", name: "TV, Audio-Video" },
              { path: "/services", name: "Təmir üçün elektronik müraciət" },
            ],
          },
        ],
      },
    ],
  },
  { name: "Haqqımızda", path: "about" },
  { name: "Əlaqə", path: "contact" },
  {
    name: "Digər",
    path: "others",
    dropdown: [
      {
        categoryName: "Blog",
        path: "/blog",
        items: [
          { path: "/blog", name: "Son Yazılar" },
          { path: "/blog", name: "Populyar Yazılar" },
        ],
      },
      {
        categoryName: "Video təlimlər",
        path: "/videos",
        items: [
          { path: "/videos", name: "Texnologiya" },
          { path: "/videos", name: "Ən son videolar" },
        ],
      },
      {
        categoryName: "Güzəştli servis xidməti",
        path: "/services/discounts",
        items: [
          { path: "/services/discounts", name: "Endirimlər" },
          { path: "/services/discounts", name: "Xidmətlər üçün güzəştlər" },
        ],
      },
      {
        categoryName: "Zəmanət şərtləri",
        path: "/warranty",
        items: [
          { path: "/warranty", name: "Zəmanət şərtləri" },
          { path: "/warranty", name: "Zəmanət müddəti" },
        ],
      },
      {
        categoryName: "Vakansiyalar",
        path: "/careers",
        items: [{ path: "/careers", name: "Açıq vakansiyalar" }],
      },
      {
        categoryName: "Ünvanlarımız",
        path: "/locations",
        items: [
          { path: "/locations", name: "Fiziki ünvanlar" },
          { path: "/locations", name: "Xidmət göstərilən ərazilər" },
        ],
      },
    ],
  },
];
