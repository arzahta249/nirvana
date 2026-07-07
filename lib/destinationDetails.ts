export interface GuidedTourStop {
  image: string;
  title: string;
  description: string;
}

export interface Manager {
  name: string;
  phone: string;
  instagram: string;
  email: string;
}

export interface DestinationDetail {
  id: string;
  detailedDescription: string[];
  guidedTour: GuidedTourStop[];
  youtubeEmbedUrl: string;
  manager: Manager;
}

const generateDetailedDescription = (t: (key: any) => string, category: string, name: string) => {
  if (category === "desa-wisata") {
    return [t("gen.dw.p1").replace("{name}", name), t("gen.dw.p2").replace("{name}", name), t("gen.dw.p3").replace("{name}", name)];
  }
  if (category === "wisata-kuliner") {
    return [t("gen.wk.p1").replace("{name}", name), t("gen.wk.p2").replace("{name}", name), t("gen.wk.p3").replace("{name}", name)];
  }
  if (category === "exowisata") {
    return [t("gen.ew.p1").replace("{name}", name), t("gen.ew.p2").replace("{name}", name), t("gen.ew.p3").replace("{name}", name)];
  }
  return [t("gen.wb.p1").replace("{name}", name), t("gen.wb.p2").replace("{name}", name), t("gen.wb.p3").replace("{name}", name)];
};

const defaultManager: Manager = {
  name: "Bapak Budi Santoso",
  phone: "+62 812 3456 7890",
  instagram: "@budisantoso_wisata",
  email: "contact@nirvana.id"
};

const defaultYoutubeUrl = "https://www.youtube.com/embed/5mYWlIu4Wcw";

const generateGuidedTour = (t: (key: any) => string, category: string): GuidedTourStop[] => {
  if (category === "desa-wisata") {
    return [
      {
        image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2070&auto=format&fit=crop",
        title: t("gen.dw.t1.title"),
        description: t("gen.dw.t1.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=2070&auto=format&fit=crop",
        title: t("gen.dw.t2.title"),
        description: t("gen.dw.t2.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop",
        title: t("gen.dw.t3.title"),
        description: t("gen.dw.t3.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1531168556467-80aace0d0144?q=80&w=1974&auto=format&fit=crop",
        title: t("gen.dw.t4.title"),
        description: t("gen.dw.t4.desc")
      }
    ];
  }
  if (category === "wisata-kuliner") {
    return [
      {
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop",
        title: t("gen.wk.t1.title"),
        description: t("gen.wk.t1.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1584984647265-1e712a87fb25?q=80&w=1964&auto=format&fit=crop",
        title: t("gen.wk.t2.title"),
        description: t("gen.wk.t2.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1544485547-75b2de4859d0?q=80&w=2070&auto=format&fit=crop",
        title: t("gen.wk.t3.title"),
        description: t("gen.wk.t3.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1512100256448-43093125d0c7?q=80&w=2069&auto=format&fit=crop",
        title: t("gen.wk.t4.title"),
        description: t("gen.wk.t4.desc")
      }
    ];
  }
  if (category === "exowisata") {
    return [
      {
        image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=2071&auto=format&fit=crop",
        title: t("gen.ew.t1.title"),
        description: t("gen.ew.t1.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1596404988775-728b184b2eb7?q=80&w=2070&auto=format&fit=crop",
        title: t("gen.ew.t2.title"),
        description: t("gen.ew.t2.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?q=80&w=1974&auto=format&fit=crop",
        title: t("gen.ew.t3.title"),
        description: t("gen.ew.t3.desc")
      },
      {
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1964&auto=format&fit=crop",
        title: t("gen.ew.t4.title"),
        description: t("gen.ew.t4.desc")
      }
    ];
  }
  return [
    {
      image: "https://images.unsplash.com/photo-1596404988775-728b184b2eb7?q=80&w=2070&auto=format&fit=crop",
      title: t("gen.wb.t1.title"),
      description: t("gen.wb.t1.desc")
    },
    {
      image: "https://images.unsplash.com/photo-1512100256448-43093125d0c7?q=80&w=2069&auto=format&fit=crop",
      title: t("gen.wb.t2.title"),
      description: t("gen.wb.t2.desc")
    },
    {
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1964&auto=format&fit=crop",
      title: t("gen.wb.t3.title"),
      description: t("gen.wb.t3.desc")
    },
    {
      image: "https://images.unsplash.com/photo-1544485547-75b2de4859d0?q=80&w=2070&auto=format&fit=crop",
      title: t("gen.wb.t4.title"),
      description: t("gen.wb.t4.desc")
    }
  ];
};

const customManagers: Record<string, Manager> = {
  "dw-1": { name: "Sugeng Handoko (Pokdarwis Nglanggeran)", phone: "+62 818-0413-8610", instagram: "@gunungapipurba", email: "gunungapipurba@gmail.com" },
  "dw-2": { name: "Pokdarwis Wonotirto", phone: "+62 812-2999-3333", instagram: "@desawisatawonotirto", email: "wonotirto@temanggung.go.id" },
  "dw-3": { name: "Alif Faozi (Dieng Pandawa)", phone: "+62 812-2544-2222", instagram: "@diengpandawa", email: "info@diengkulon.com" },
  "dw-4": { name: "Tatak Sariawan (Koperasi Wisata)", phone: "+62 812-2766-9999", instagram: "@desawisatacandirejo", email: "koperasi@candirejo.com" },
  "dw-5": { name: "Pramono (Pengelola Kembangarum)", phone: "+62 812-2730-369", instagram: "@dewikembangarum", email: "info@kembangarum.com" },
  "ew-1": { name: "Pengelola Wana Wisata Baturraden", phone: "+62 811-285-111", instagram: "@baturradenpalawi", email: "info@palawi.com" },
  "ew-2": { name: "Pokdarwis Pantai Pecaron", phone: "+62 821-3456-7890", instagram: "@pantaipecaron", email: "pecaron@kebumen.go.id" },
  "ew-3": { name: "Balai Taman Nasional Karimunjawa", phone: "+62 291-331-245", instagram: "@btn_karimunjawa", email: "btnkarimunjawa@menlhk.go.id" },
  "ew-4": { name: "Pokdarwis Menganti", phone: "+62 822-4455-6677", instagram: "@mengantibeach", email: "menganti@kebumen.go.id" },
  "ew-5": { name: "Pengelola Telaga Warna Dieng", phone: "+62 852-2533-3333", instagram: "@telagawarnadieng", email: "wisata@wonosobokab.go.id" },
  "wb-1": { name: "BPK2L Kota Lama Semarang", phone: "+62 24-351-3366", instagram: "@kotalamasemarang", email: "bpk2l@semarangkota.go.id" },
  "wb-2": { name: "Pariwisata Keraton Surakarta", phone: "+62 271-664-555", instagram: "@kraton_solo", email: "info@kratonsolo.com" },
  "wb-3": { name: "Tepas Keprajuritan Keraton Jogja", phone: "+62 274-373-705", instagram: "@kratonjogja", email: "tepas@kratonjogja.id" },
  "wb-4": { name: "Dinas Pariwisata Banjarnegara", phone: "+62 286-591-234", instagram: "@dinparbanjarnegara", email: "dinpar@banjarnegarakab.go.id" },
  "wb-5": { name: "PT Taman Wisata Candi (TWC)", phone: "+62 274-496-401", instagram: "@borobudurpark", email: "info@borobudurpark.co.id" },
  "wk-1": { name: "Lumpia Gang Lombok", phone: "+62 816-424-6455", instagram: "@lumpiaganglombok", email: "contact@lumpiaganglombok.com" },
  "wk-2": { name: "Gudeg Adem Ayem", phone: "+62 271-714-888", instagram: "@gudegademayem", email: "info@ademayem.com" },
  "wk-3": { name: "Nasi Gandul Pak Meled", phone: "+62 812-2555-7788", instagram: "@nasigandulpakmeled", email: "contact@nasigandulpakmeled.com" },
  "wk-4": { name: "Garang Asem Sari Rasa", phone: "+62 291-444-555", instagram: "@sarirasakudus", email: "info@sarirasakudus.com" },
  "wk-5": { name: "Sate Kambing Mbok Galak", phone: "+62 271-726-261", instagram: "@satembokgalak", email: "info@satembokgalak.com" }
};

const customYoutubeVideos: Record<string, string> = {
  "dw-1": "https://www.youtube.com/embed/djsjCtOBChg",
  "dw-2": "https://www.youtube.com/embed/YO8YPfLIh-I",
  "dw-3": "https://www.youtube.com/embed/3EnjRpFJCTI",
  "dw-4": "https://www.youtube.com/embed/oAY-qzkn3Xw",
  "dw-5": "https://www.youtube.com/embed/mXo5NwYvy7Y",
  "ew-1": "https://www.youtube.com/embed/Hy3-mwSuThk",
  "ew-2": "https://www.youtube.com/embed/RK8jayHWDDo",
  "ew-3": "https://www.youtube.com/embed/xXgB5RJhJgQ",
  "ew-4": "https://www.youtube.com/embed/86pfT_I1Swg",
  "ew-5": "https://www.youtube.com/embed/F-IFz7GpdmI",
  "wb-1": "https://www.youtube.com/embed/V6XzIu2nO48",
  "wb-2": "https://www.youtube.com/embed/xN72WnZ4QeE",
  "wb-3": "https://www.youtube.com/embed/g2J03mJ9D2o",
  "wb-4": "https://www.youtube.com/embed/yVw_w_f9sV4",
  "wb-5": "https://www.youtube.com/embed/Fw39zP4rZKw",
  "wk-1": "https://www.youtube.com/embed/U3l08Y0x90s",
  "wk-2": "https://www.youtube.com/embed/Q7yV2F4rM9E",
  "wk-3": "https://www.youtube.com/embed/5mYWlIu4Wcw",
  "wk-4": "https://www.youtube.com/embed/p1u42XnUj-4",
  "wk-5": "https://www.youtube.com/embed/3A1a2x98yS8",
};

const createDetail = (t: (key: any) => string, id: string, category: string, name: string): DestinationDetail => ({
  id,
  detailedDescription: generateDetailedDescription(t, category, name),
  guidedTour: generateGuidedTour(t, category),
  youtubeEmbedUrl: customYoutubeVideos[id] || defaultYoutubeUrl,
  manager: customManagers[id] || defaultManager
});

// Create detailed data keyed by destination ID
export const getDestinationDetailsData = (t: (key: any) => string): Record<string, DestinationDetail> => ({
  // Desa Wisata
  "dw-1": {
    ...createDetail(t, "dw-1", "desa-wisata", "Desa Wisata Nglanggeran"),
    detailedDescription: [
      t("dw-1.p1"),
      t("dw-1.p2"),
      t("dw-1.p3"),
      t("dw-1.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/desa wisata/nglanggeren/835.jpg",
        title: t("dw-1.t1.title"),
        description: t("dw-1.t1.desc")
      },
      {
        image: "/desa wisata/nglanggeren/sunset-embung-nglanggeran-1.jpg",
        title: t("dw-1.t2.title"),
        description: t("dw-1.t2.desc")
      },
      {
        image: "/desa wisata/nglanggeren/berburu-sunrise-dan-sunset-di-puncak-kampung-pitu-desa-yang-hanya-boleh-dihuni-7-kk44.jpg",
        title: t("dw-1.t3.title"),
        description: t("dw-1.t3.desc")
      },
      {
        image: "/desa wisata/nglanggeren/DSC_0411-1-2048x1360.jpg",
        title: t("dw-1.t4.title"),
        description: t("dw-1.t4.desc")
      }
    ]
  },
  "dw-2": {
    ...createDetail(t, "dw-2", "desa-wisata", "Desa Wisata Wonotirto"),
    detailedDescription: [
      t("dw-2.p1"),
      t("dw-2.p2"),
      t("dw-2.p3"),
      t("dw-2.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/desa wisata/wonotirto/117835189_3200531030014666_6295743492162441042_n.jpg",
        title: t("dw-2.t1.title"),
        description: t("dw-2.t1.desc")
      },
      {
        image: "/desa wisata/wonotirto/2c98d3ff3d8721b9112fff6a489794b5.jpg",
        title: t("dw-2.t2.title"),
        description: t("dw-2.t2.desc")
      },
      {
        image: "/desa wisata/wonotirto/maxresdefault.jpg",
        title: t("dw-2.t3.title"),
        description: t("dw-2.t3.desc")
      },
      {
        image: "/desa wisata/wonotirto/117835189_3200531030014666_6295743492162441042_n.jpg",
        title: t("dw-2.t4.title"),
        description: t("dw-2.t4.desc")
      }
    ]
  },
  "dw-3": {
    ...createDetail(t, "dw-3", "desa-wisata", "Desa Wisata Dieng Kulon"),
    detailedDescription: [
      t("dw-3.p1"),
      t("dw-3.p2"),
      t("dw-3.p3"),
      t("dw-3.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/desa wisata/dieng/candi arjuna.jpg",
        title: t("dw-3.t1.title"),
        description: t("dw-3.t1.desc")
      },
      {
        image: "/desa wisata/dieng/kawah-sikidang.jpg",
        title: t("dw-3.t2.title"),
        description: t("dw-3.t2.desc")
      },
      {
        image: "/desa wisata/dieng/bukit-sikunir-golden-sunrise.jpg",
        title: t("dw-3.t3.title"),
        description: t("dw-3.t3.desc")
      },
      {
        image: "/desa wisata/dieng/telaga-warna-dieng.jpg",
        title: t("dw-3.t4.title"),
        description: t("dw-3.t4.desc")
      }
    ]
  },
  "dw-4": {
    ...createDetail(t, "dw-4", "desa-wisata", "Desa Wisata Candirejo"),
    detailedDescription: [
      t("dw-4.p1"),
      t("dw-4.p2"),
      t("dw-4.p3"),
      t("dw-4.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/desa wisata/borobudur/DOKARTR_001.jpg",
        title: t("dw-4.t1.title"),
        description: t("dw-4.t1.desc")
      },
      {
        image: "/desa wisata/borobudur/wisata-gethek-bambu_169.jpeg",
        title: t("dw-4.t2.title"),
        description: t("dw-4.t2.desc")
      },
      {
        image: "/desa wisata/borobudur/Candi-Borobudur-1.jpg",
        title: t("dw-4.t3.title"),
        description: t("dw-4.t3.desc")
      },
      {
        image: "/desa wisata/borobudur/2-1024x576.jpg",
        title: t("dw-4.t4.title"),
        description: t("dw-4.t4.desc")
      }
    ]
  },
  "dw-5": {
    ...createDetail(t, "dw-5", "desa-wisata", "Desa Wisata Kembangarum"),
    detailedDescription: [
      t("dw-5.p1"),
      t("dw-5.p2"),
      t("dw-5.p3"),
      t("dw-5.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/desa wisata/Desa Wisata Kembangarum/011030300_1555257037-IMG_20190406_125323.webp",
        title: t("dw-5.t1.title"),
        description: t("dw-5.t1.desc")
      },
      {
        image: "/desa wisata/Desa Wisata Kembangarum/turi-1024x768.jpg",
        title: t("dw-5.t2.title"),
        description: t("dw-5.t2.desc")
      },
      {
        image: "/desa wisata/Desa Wisata Kembangarum/Harga-tiket-Desa-Wisata-Kembang-Arum.jpg",
        title: t("dw-5.t3.title"),
        description: t("dw-5.t3.desc")
      },
      {
        image: "/desa wisata/Desa Wisata Kembangarum/011030300_1555257037-IMG_20190406_125323.webp",
        title: t("dw-5.t4.title"),
        description: t("dw-5.t4.desc")
      }
    ]
  },
  // Exowisata
  "ew-1": {
    ...createDetail(t, "ew-1", "exowisata", "Telaga Sunyi"),
    detailedDescription: [
      t("ew-1.p1"),
      t("ew-1.p2"),
      t("ew-1.p3"),
      t("ew-1.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/exowisata/telaga sunyi/Telaga sunyi (1).jfif",
        title: t("ew-1.t1.title"),
        description: t("ew-1.t1.desc")
      },
      {
        image: "/exowisata/telaga sunyi/Telaga Sunyi.jfif",
        title: t("ew-1.t2.title"),
        description: t("ew-1.t2.desc")
      },
      {
        image: "/exowisata/telaga sunyi/Telaga sunyi baturaden, purwokerto.jfif",
        title: t("ew-1.t3.title"),
        description: t("ew-1.t3.desc")
      },
      {
        image: "/exowisata/telaga sunyi/Telaga Sunyi Purwokerto.jfif",
        title: t("ew-1.t4.title"),
        description: t("ew-1.t4.desc")
      }
    ]
  },
  "ew-2": {
    ...createDetail(t, "ew-2", "exowisata", "Pantai Pecaron"),
    detailedDescription: [
      t("ew-2.p1"),
      t("ew-2.p2"),
      t("ew-2.p3"),
      t("ew-2.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/exowisata/pecaron/Pantai Pecaron, Kebumen.jfif",
        title: t("ew-2.t1.title"),
        description: t("ew-2.t1.desc")
      },
      {
        image: "/exowisata/pecaron/6358ffd133ad3.jpeg",
        title: t("ew-2.t2.title"),
        description: t("ew-2.t2.desc")
      },
      {
        image: "/exowisata/pecaron/862650503662825343.jfif",
        title: t("ew-2.t3.title"),
        description: t("ew-2.t3.desc")
      },
      {
        image: "/exowisata/pecaron/Pantai Pecaron, Kebumen.jfif",
        title: t("ew-2.t4.title"),
        description: t("ew-2.t4.desc")
      }
    ],
    youtubeEmbedUrl: "https://www.youtube.com/embed/5VpSwN9TFaA"
  },
  "ew-3": {
    ...createDetail(t, "ew-3", "exowisata", "Karimunjawa"),
    detailedDescription: [
      t("ew-3.p1"),
      t("ew-3.p2"),
      t("ew-3.p3"),
      t("ew-3.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/exowisata/karimunjawa/Karimun Jawa National Park, Jepara, Central Java, Indonesia_.jfif",
        title: t("ew-3.t1.title"),
        description: t("ew-3.t1.desc")
      },
      {
        image: "/exowisata/karimunjawa/Karimunjawa Island - Indonesia.jfif",
        title: t("ew-3.t2.title"),
        description: t("ew-3.t2.desc")
      },
      {
        image: "/exowisata/karimunjawa/Karimun jawa island Indonesia.jfif",
        title: t("ew-3.t3.title"),
        description: t("ew-3.t3.desc")
      },
      {
        image: "/exowisata/karimunjawa/karimunjawa.jfif",
        title: t("ew-3.t4.title"),
        description: t("ew-3.t4.desc")
      }
    ]
  },
  "ew-4": {
    ...createDetail(t, "ew-4", "exowisata", "Pantai Menganti"),
    detailedDescription: [
      t("ew-4.p1"),
      t("ew-4.p2"),
      t("ew-4.p3"),
      t("ew-4.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/exowisata/mengganti/Menganti beach Kebumen, Central Java.jfif",
        title: t("ew-4.t1.title"),
        description: t("ew-4.t1.desc")
      },
      {
        image: "/exowisata/mengganti/Menganti beach.jfif",
        title: t("ew-4.t2.title"),
        description: t("ew-4.t2.desc")
      },
      {
        image: "/exowisata/mengganti/Pantai menganti (1).jfif",
        title: t("ew-4.t3.title"),
        description: t("ew-4.t3.desc")
      },
      {
        image: "/exowisata/mengganti/Pantai Menganti Kebumen.jfif",
        title: t("ew-4.t4.title"),
        description: t("ew-4.t4.desc")
      }
    ]
  },
  "ew-5": {
    ...createDetail(t, "ew-5", "exowisata", "Telaga Warna"),
    detailedDescription: [
      t("ew-5.p1"),
      t("ew-5.p2"),
      t("ew-5.p3"),
      t("ew-5.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/exowisata/telaga warna dieng/Telaga Warna Dieng Plateau.jfif",
        title: t("ew-5.t1.title"),
        description: t("ew-5.t1.desc")
      },
      {
        image: "/exowisata/telaga warna dieng/Telaga Warna, Dieng.jfif",
        title: t("ew-5.t2.title"),
        description: t("ew-5.t2.desc")
      },
      {
        image: "/exowisata/telaga warna dieng/Telaga warna, dieng_.jfif",
        title: t("ew-5.t3.title"),
        description: t("ew-5.t3.desc")
      },
      {
        image: "/exowisata/telaga warna dieng/Telaga Warna.jfif",
        title: t("ew-5.t4.title"),
        description: t("ew-5.t4.desc")
      }
    ]
  },
  // Wisata Budaya
  "wb-1": {
    ...createDetail(t, "wb-1", "wisata-budaya", "Kota Lama Semarang"),
    detailedDescription: [
      t("wb-1.p1"),
      t("wb-1.p2"),
      t("wb-1.p3"),
      t("wb-1.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata budaya/kota lama semarang/Kota Lama Semarang Herritage.jfif",
        title: t("wb-1.t1.title"),
        description: t("wb-1.t1.desc")
      },
      {
        image: "/wisata budaya/kota lama semarang/Kota Lama, Semarang.jfif",
        title: t("wb-1.t2.title"),
        description: t("wb-1.t2.desc")
      },
      {
        image: "/wisata budaya/kota lama semarang/Museum Kota Lama.jfif",
        title: t("wb-1.t3.title"),
        description: t("wb-1.t3.desc")
      },
      {
        image: "/wisata budaya/kota lama semarang/kota lama_.jfif",
        title: t("wb-1.t4.title"),
        description: t("wb-1.t4.desc")
      }
    ]
  },
  "wb-2": {
    ...createDetail(t, "wb-2", "wisata-budaya", "Keraton Surakarta"),
    detailedDescription: [
      t("wb-2.p1"),
      t("wb-2.p2"),
      t("wb-2.p3"),
      t("wb-2.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata budaya/keraton surakarta/Keraton Kasunanan Surakarta.jfif",
        title: t("wb-2.t1.title"),
        description: t("wb-2.t1.desc")
      },
      {
        image: "/wisata budaya/keraton surakarta/Keraton Surakarta Hadiningrat (1).jfif",
        title: t("wb-2.t2.title"),
        description: t("wb-2.t2.desc")
      },
      {
        image: "/wisata budaya/keraton surakarta/Keraton Surakarta Hadiningrat.jfif",
        title: t("wb-2.t3.title"),
        description: t("wb-2.t3.desc")
      },
      {
        image: "/wisata budaya/keraton surakarta/Keraton Surakarta Hidiningrat.jfif",
        title: t("wb-2.t4.title"),
        description: t("wb-2.t4.desc")
      }
    ]
  },
  "wb-3": {
    ...createDetail(t, "wb-3", "wisata-budaya", "Keraton Yogyakarta"),
    detailedDescription: [
      t("wb-3.p1"),
      t("wb-3.p2"),
      t("wb-3.p3"),
      t("wb-3.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata budaya/karaton jogja/Keraton Jogyakarta,  Indonesia.jfif",
        title: t("wb-3.t1.title"),
        description: t("wb-3.t1.desc")
      },
      {
        image: "/wisata budaya/karaton jogja/Keraton Yogyakarta (1).jfif",
        title: t("wb-3.t2.title"),
        description: t("wb-3.t2.desc")
      },
      {
        image: "/wisata budaya/karaton jogja/Keraton Yogyakarta _ The Kraton Ngayogyakarta Hadiningrat _ Jogja_Yogyakarta, Indonesia.jfif",
        title: t("wb-3.t3.title"),
        description: t("wb-3.t3.desc")
      },
      {
        image: "/wisata budaya/karaton jogja/Museum Kereta Keraton Yogyakarta.jfif",
        title: t("wb-3.t4.title"),
        description: t("wb-3.t4.desc")
      }
    ]
  },
  "wb-4": {
    ...createDetail(t, "wb-4", "wisata-budaya", "Dataran Tinggi Dieng"),
    detailedDescription: [
      t("wb-4.p1"),
      t("wb-4.p2"),
      t("wb-4.p3"),
      t("wb-4.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata budaya/dataran tinggi dieng/Dataean tinggi Dieng_.jfif",
        title: t("wb-4.t1.title"),
        description: t("wb-4.t1.desc")
      },
      {
        image: "/wisata budaya/dataran tinggi dieng/Gapura Dieng Plateau_ Lebih dari Sekadar Gerbang.jfif",
        title: t("wb-4.t2.title"),
        description: t("wb-4.t2.desc")
      },
      {
        image: "/wisata budaya/dataran tinggi dieng/Tujuh Wisata Alam Jawa Tengah Terindah.jfif",
        title: t("wb-4.t3.title"),
        description: t("wb-4.t3.desc")
      },
      {
        image: "/wisata budaya/dataran tinggi dieng/temple in Dieng.jfif",
        title: t("wb-4.t4.title"),
        description: t("wb-4.t4.desc")
      }
    ]
  },
  "wb-5": {
    ...createDetail(t, "wb-5", "wisata-budaya", "Candi Borobudur"),
    detailedDescription: [
      t("wb-5.p1"),
      t("wb-5.p2"),
      t("wb-5.p3"),
      t("wb-5.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata budaya/candi borobudur/Borobudur - Java - Indonesia.jfif",
        title: t("wb-5.t1.title"),
        description: t("wb-5.t1.desc")
      },
      {
        image: "/wisata budaya/candi borobudur/Borobudur candi.jfif",
        title: t("wb-5.t2.title"),
        description: t("wb-5.t2.desc")
      },
      {
        image: "/wisata budaya/candi borobudur/Candi Borobudur Magelang Jawa Tengah.jfif",
        title: t("wb-5.t3.title"),
        description: t("wb-5.t3.desc")
      },
      {
        image: "/wisata budaya/candi borobudur/Candi Borobudur, December 2024.jfif",
        title: t("wb-5.t4.title"),
        description: t("wb-5.t4.desc")
      }
    ]
  },
  // Wisata Kuliner
  "wk-1": {
    ...createDetail(t, "wk-1", "wisata-kuliner", "Lumpia Semarang"),
    detailedDescription: [
      t("wk-1.p1"),
      t("wk-1.p2"),
      t("wk-1.p3"),
      t("wk-1.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata kuliner/lumpia semarang/Lumpia-Gang-Lombok--Kuliner-Legendaris-Kota-Semarang-news20220722-lumpia.jpg",
        title: t("wk-1.t1.title"),
        description: t("wk-1.t1.desc")
      },
      {
        image: "/wisata kuliner/lumpia semarang/008620400_1539580557-lumpia_ganesh2013.webp",
        title: t("wk-1.t2.title"),
        description: t("wk-1.t2.desc")
      },
      {
        image: "/wisata kuliner/lumpia semarang/Lumpia-Gang-Lombok--Kuliner-Legendaris-Kota-Semarang-news20220722-lumpia.jpg",
        title: t("wk-1.t3.title"),
        description: t("wk-1.t3.desc")
      },
      {
        image: "/wisata kuliner/lumpia semarang/008620400_1539580557-lumpia_ganesh2013.webp",
        title: t("wk-1.t4.title"),
        description: t("wk-1.t4.desc")
      }
    ]
  },
  "wk-2": {
    ...createDetail(t, "wk-2", "wisata-kuliner", "Gudeg Solo"),
    detailedDescription: [
      t("wk-2.p1"),
      t("wk-2.p2"),
      t("wk-2.p3"),
      t("wk-2.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata kuliner/gudeg ayam solo/Nasi-Gudeg-Adem-Ayem-Solo-adem-ayem-IG.jpg",
        title: t("wk-2.t1.title"),
        description: t("wk-2.t1.desc")
      },
      {
        image: "/wisata kuliner/gudeg ayam solo/628846_650.jpg",
        title: t("wk-2.t2.title"),
        description: t("wk-2.t2.desc")
      },
      {
        image: "/wisata kuliner/gudeg ayam solo/Nasi-Gudeg-Adem-Ayem-Solo-adem-ayem-IG.jpg",
        title: t("wk-2.t3.title"),
        description: t("wk-2.t3.desc")
      },
      {
        image: "/wisata kuliner/gudeg ayam solo/628846_650.jpg",
        title: t("wk-2.t4.title"),
        description: t("wk-2.t4.desc")
      }
    ]
  },
  "wk-3": {
    ...createDetail(t, "wk-3", "wisata-kuliner", "Nasi Gandul Pati"),
    detailedDescription: [
      t("wk-3.p1"),
      t("wk-3.p2"),
      t("wk-3.p3"),
      t("wk-3.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata kuliner/nasi gandul pati/gedztj6scajovsd.jpeg",
        title: t("wk-3.t1.title"),
        description: t("wk-3.t1.desc")
      },
      {
        image: "/wisata kuliner/nasi gandul pati/Nasi-gandul.webp",
        title: t("wk-3.t2.title"),
        description: t("wk-3.t2.desc")
      },
      {
        image: "/wisata kuliner/nasi gandul pati/gedztj6scajovsd.jpeg",
        title: t("wk-3.t3.title"),
        description: t("wk-3.t3.desc")
      },
      {
        image: "/wisata kuliner/nasi gandul pati/Nasi-gandul.webp",
        title: t("wk-3.t4.title"),
        description: t("wk-3.t4.desc")
      }
    ]
  },
  "wk-4": {
    ...createDetail(t, "wk-4", "wisata-kuliner", "Garang Asem"),
    detailedDescription: [
      t("wk-4.p1"),
      t("wk-4.p2"),
      t("wk-4.p3"),
      t("wk-4.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
        title: t("wk-4.t1.title"),
        description: t("wk-4.t1.desc")
      },
      {
        image: "/wisata kuliner/garang asem kudus/download.gif",
        title: t("wk-4.t2.title"),
        description: t("wk-4.t2.desc")
      },
      {
        image: "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
        title: t("wk-4.t3.title"),
        description: t("wk-4.t3.desc")
      },
      {
        image: "/wisata kuliner/garang asem kudus/download.gif",
        title: t("wk-4.t4.title"),
        description: t("wk-4.t4.desc")
      }
    ]
  },
  "wk-5": {
    ...createDetail(t, "wk-5", "wisata-kuliner", "Sate Buntel Solo"),
    detailedDescription: [
      t("wk-5.p1"),
      t("wk-5.p2"),
      t("wk-5.p3"),
      t("wk-5.p4")
    ].filter(Boolean),
    guidedTour: [
      {
        image: "/wisata kuliner/sate buntel solo/wisatajiwa-wordpress-com.jpg",
        title: t("wk-5.t1.title"),
        description: t("wk-5.t1.desc")
      },
      {
        image: "/wisata kuliner/sate buntel solo/5eb4cff36d43b4875c8a2bda7c4ee9c8.jpg",
        title: t("wk-5.t2.title"),
        description: t("wk-5.t2.desc")
      },
      {
        image: "/wisata kuliner/sate buntel solo/wisatajiwa-wordpress-com.jpg",
        title: t("wk-5.t3.title"),
        description: t("wk-5.t3.desc")
      },
      {
        image: "/wisata kuliner/sate buntel solo/5eb4cff36d43b4875c8a2bda7c4ee9c8.jpg",
        title: t("wk-5.t4.title"),
        description: t("wk-5.t4.desc")
      }
    ]
  }
});
