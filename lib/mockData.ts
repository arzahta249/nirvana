export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  images: string[];
}

export interface CategoryData {
  slug: string;
  title: string;
  description: string;
  destinations: Destination[];
}

export const getCategoriesData = (t: (key: any) => string): Record<string, CategoryData> => {
  const categories: Record<string, CategoryData> = {
    "desa-wisata": {
      slug: "desa-wisata",
      title: t("cat.desa"),
      description: t("cat.desa.desc"),
      destinations: [
        {
          id: "dw-1",
          name: "Desa Wisata Nglanggeran",
          location: "Gunungkidul, Yogyakarta",
          description: t("dest.dw-1.desc"),
          images: [
            "/desa wisata/nglanggeren/835.jpg",
            "/desa wisata/nglanggeren/DSC_0411-1-2048x1360.jpg",
            "/desa wisata/nglanggeren/sunset-embung-nglanggeran-1.jpg",
            "/desa wisata/nglanggeren/berburu-sunrise-dan-sunset-di-puncak-kampung-pitu-desa-yang-hanya-boleh-dihuni-7-kk44.jpg"
          ]
        },
        {
          id: "dw-2",
          name: "Desa Wisata Wonotirto",
          location: "Temanggung, Jawa Tengah",
          description: t("dest.dw-2.desc"),
          images: [
            "/desa wisata/wonotirto/117835189_3200531030014666_6295743492162441042_n.jpg",
            "/desa wisata/wonotirto/2c98d3ff3d8721b9112fff6a489794b5.jpg",
            "/desa wisata/wonotirto/maxresdefault.jpg",
            "/desa wisata/wonotirto/117835189_3200531030014666_6295743492162441042_n.jpg"
          ]
        },
        {
          id: "dw-3",
          name: "Desa Wisata Dieng Kulon",
          location: "Banjarnegara, Jawa Tengah",
          description: t("dest.dw-3.desc"),
          images: [
            "/desa wisata/dieng/candi arjuna.jpg",
            "/desa wisata/dieng/kawah-sikidang.jpg",
            "/desa wisata/dieng/bukit-sikunir-golden-sunrise.jpg",
            "/desa wisata/dieng/telaga-warna-dieng.jpg"
          ]
        },
        {
          id: "dw-4",
          name: "Desa Wisata Candirejo",
          location: "Magelang, Jawa Tengah",
          description: t("dest.dw-4.desc"),
          images: [
            "/desa wisata/borobudur/Candi-Borobudur-1.jpg",
            "/desa wisata/borobudur/DOKARTR_001.jpg",
            "/desa wisata/borobudur/wisata-gethek-bambu_169.jpeg",
            "/desa wisata/borobudur/2-1024x576.jpg"
          ]
        },
        {
          id: "dw-5",
          name: "Desa Wisata Kembangarum",
          location: "Sleman, Yogyakarta",
          description: t("dest.dw-5.desc"),
          images: [
            "/desa wisata/Desa Wisata Kembangarum/011030300_1555257037-IMG_20190406_125323.webp",
            "/desa wisata/Desa Wisata Kembangarum/Harga-tiket-Desa-Wisata-Kembang-Arum.jpg",
            "/desa wisata/Desa Wisata Kembangarum/turi-1024x768.jpg",
            "/desa wisata/Desa Wisata Kembangarum/011030300_1555257037-IMG_20190406_125323.webp"
          ]
        }
      ]
    },
    "exowisata": {
      slug: "exowisata",
      title: t("cat.exo"),
      description: t("cat.exo.desc"),
      destinations: [
        {
          id: "ew-1",
          name: "Telaga Sunyi",
          location: "Baturraden, Purwokerto",
          description: t("dest.ew-1.desc"),
          images: [
            "/exowisata/telaga sunyi/Telaga Sunyi Purwokerto.jfif",
            "/exowisata/telaga sunyi/Telaga sunyi (1).jfif",
            "/exowisata/telaga sunyi/Telaga Sunyi.jfif",
            "/exowisata/telaga sunyi/Telaga sunyi baturaden, purwokerto.jfif",
          ]
        },
        {
          id: "ew-2",
          name: "Pantai Pecaron",
          location: "Kebumen, Jawa Tengah",
          description: t("dest.ew-2.desc"),
          images: [
            "/exowisata/pecaron/Pantai Pecaron, Kebumen.jfif",
            "/exowisata/pecaron/6358ffd133ad3.jpeg",
            "/exowisata/pecaron/862650503662825343.jfif",
            "/exowisata/pecaron/Pantai Pecaron, Kebumen.jfif",
          ]
        },
        {
          id: "ew-3",
          name: "Karimunjawa",
          location: "Jepara, Jawa Tengah",
          description: t("dest.ew-3.desc"),
          images: [
            "/exowisata/karimunjawa/karimunjawa.jfif",
            "/exowisata/karimunjawa/Karimun Jawa National Park, Jepara, Central Java, Indonesia_.jfif",
            "/exowisata/karimunjawa/Karimun jawa island Indonesia.jfif",
            "/exowisata/karimunjawa/Karimunjawa Island - Indonesia.jfif",
          ]
        },
        {
          id: "ew-4",
          name: "Pantai Menganti",
          location: "Kebumen, Jawa Tengah",
          description: t("dest.ew-4.desc"),
          images: [
            "/exowisata/mengganti/Pantai Menganti Kebumen.jfif",
            "/exowisata/mengganti/Menganti beach Kebumen, Central Java.jfif",
            "/exowisata/mengganti/Menganti beach.jfif",
            "/exowisata/mengganti/Pantai menganti (1).jfif",
          ]
        },
        {
          id: "ew-5",
          name: "Telaga Warna",
          location: "Dieng, Wonosobo",
          description: t("dest.ew-5.desc"),
          images: [
            "/exowisata/telaga warna dieng/Telaga Warna.jfif",
            "/exowisata/telaga warna dieng/Telaga Warna Dieng Plateau.jfif",
            "/exowisata/telaga warna dieng/Telaga Warna, Dieng.jfif",
            "/exowisata/telaga warna dieng/Telaga warna, dieng_.jfif",
          ]
        }
      ]
    },
    "wisata-budaya": {
      slug: "wisata-budaya",
      title: t("cat.budaya"),
      description: t("cat.budaya.desc"),
      destinations: [
        {
          id: "wb-1",
          name: "Kota Lama Semarang",
          location: "Semarang, Jawa Tengah",
          description: t("dest.wb-1.desc"),
          images: [
            "/wisata budaya/kota lama semarang/Kota Lama Semarang Herritage.jfif",
            "/wisata budaya/kota lama semarang/Kota Lama, Semarang.jfif",
            "/wisata budaya/kota lama semarang/Museum Kota Lama.jfif",
            "/wisata budaya/kota lama semarang/kota lama_.jfif"
          ]
        },
        {
          id: "wb-2",
          name: "Keraton Surakarta",
          location: "Surakarta, Jawa Tengah",
          description: t("dest.wb-2.desc"),
          images: [
            "/wisata budaya/keraton surakarta/Keraton Kasunanan Surakarta.jfif",
            "/wisata budaya/keraton surakarta/Keraton Surakarta Hadiningrat (1).jfif",
            "/wisata budaya/keraton surakarta/Keraton Surakarta Hadiningrat.jfif",
            "/wisata budaya/keraton surakarta/Keraton Surakarta Hidiningrat.jfif"
          ]
        },
        {
          id: "wb-3",
          name: "Keraton Yogyakarta",
          location: "Yogyakarta",
          description: t("dest.wb-3.desc"),
          images: [
            "/wisata budaya/karaton jogja/Keraton Jogyakarta,  Indonesia.jfif",
            "/wisata budaya/karaton jogja/Keraton Yogyakarta (1).jfif",
            "/wisata budaya/karaton jogja/Keraton Yogyakarta _ The Kraton Ngayogyakarta Hadiningrat _ Jogja_Yogyakarta, Indonesia.jfif",
            "/wisata budaya/karaton jogja/Museum Kereta Keraton Yogyakarta.jfif"
          ]
        },
        {
          id: "wb-4",
          name: "Dataran Tinggi Dieng",
          location: "Wonosobo & Banjarnegara, Jawa Tengah",
          description: t("dest.wb-4.desc"),
          images: [
            "/wisata budaya/dataran tinggi dieng/Dataean tinggi Dieng_.jfif",
            "/wisata budaya/dataran tinggi dieng/Gapura Dieng Plateau_ Lebih dari Sekadar Gerbang.jfif",
            "/wisata budaya/dataran tinggi dieng/Tujuh Wisata Alam Jawa Tengah Terindah.jfif",
            "/wisata budaya/dataran tinggi dieng/temple in Dieng.jfif"
          ]
        },
        {
          id: "wb-5",
          name: "Candi Borobudur",
          location: "Magelang, Jawa Tengah",
          description: t("dest.wb-5.desc"),
          images: [
            "/wisata budaya/candi borobudur/Borobudur - Java - Indonesia.jfif",
            "/wisata budaya/candi borobudur/Borobudur candi.jfif",
            "/wisata budaya/candi borobudur/Candi Borobudur Magelang Jawa Tengah.jfif",
            "/wisata budaya/candi borobudur/Candi Borobudur, December 2024.jfif"
          ]
        }
      ]
    },
    "wisata-kuliner": {
      slug: "wisata-kuliner",
      title: t("cat.kuliner"),
      description: t("cat.kuliner.desc"),
      destinations: [
        {
          id: "wk-1",
          name: "Lumpia Semarang",
          location: "Semarang, Jawa Tengah",
          description: t("dest.wk-1.desc"),
          images: [
            "/wisata kuliner/lumpia semarang/Lumpia-Gang-Lombok--Kuliner-Legendaris-Kota-Semarang-news20220722-lumpia.jpg",
            "/wisata kuliner/lumpia semarang/008620400_1539580557-lumpia_ganesh2013.webp",
            "/wisata kuliner/lumpia semarang/Lumpia-Gang-Lombok--Kuliner-Legendaris-Kota-Semarang-news20220722-lumpia.jpg",
            "/wisata kuliner/lumpia semarang/008620400_1539580557-lumpia_ganesh2013.webp"
          ]
        },
        {
          id: "wk-2",
          name: "Gudeg Solo",
          location: "Surakarta, Jawa Tengah",
          description: t("dest.wk-2.desc"),
          images: [
            "/wisata kuliner/gudeg ayam solo/Nasi-Gudeg-Adem-Ayem-Solo-adem-ayem-IG.jpg",
            "/wisata kuliner/gudeg ayam solo/628846_650.jpg",
            "/wisata kuliner/gudeg ayam solo/Nasi-Gudeg-Adem-Ayem-Solo-adem-ayem-IG.jpg",
            "/wisata kuliner/gudeg ayam solo/628846_650.jpg"
          ]
        },
        {
          id: "wk-3",
          name: "Nasi Gandul Pati",
          location: "Pati, Jawa Tengah",
          description: t("dest.wk-3.desc"),
          images: [
            "/wisata kuliner/nasi gandul pati/gedztj6scajovsd.jpeg",
            "/wisata kuliner/nasi gandul pati/Nasi-gandul.webp",
            "/wisata kuliner/nasi gandul pati/gedztj6scajovsd.jpeg",
            "/wisata kuliner/nasi gandul pati/Nasi-gandul.webp"
          ]
        },
        {
          id: "wk-4",
          name: "Garang Asem",
          location: "Kudus & Pekalongan",
          description: t("dest.wk-4.desc"),
          images: [
            "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
            "/wisata kuliner/garang asem kudus/download.gif",
            "/wisata kuliner/garang asem kudus/31625_garang-asem.webp",
            "/wisata kuliner/garang asem kudus/download.gif"
          ]
        },
        {
          id: "wk-5",
          name: "Sate Buntel Solo",
          location: "Surakarta, Jawa Tengah",
          description: t("dest.wk-5.desc"),
          images: [
            "/wisata kuliner/sate buntel solo/wisatajiwa-wordpress-com.jpg",
            "/wisata kuliner/sate buntel solo/5eb4cff36d43b4875c8a2bda7c4ee9c8.jpg",
            "/wisata kuliner/sate buntel solo/wisatajiwa-wordpress-com.jpg",
            "/wisata kuliner/sate buntel solo/5eb4cff36d43b4875c8a2bda7c4ee9c8.jpg"
          ]
        }
      ]
    }
  };

  categories["all"] = {
    slug: "all",
    title: t("cat.all") || "Semua Destinasi",
    description: t("cat.all.desc") || "Semua destinasi wisata terbaik",
    destinations: Object.values(categories).flatMap(cat => cat.destinations)
  };

  return categories;
};
