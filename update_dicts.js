const fs = require('fs');
const path = require('path');
const dir = 'd:/Nirvana/nirvana/lib/dictionaries';
const files = ['id.ts', 'en.ts', 'zh.ts', 'ar.ts'];

const keys = {
  'id.ts': `  "about.title": "Tentang Nirvana",
  "about.desc1": "Nirvana adalah platform visioner yang berdedikasi untuk mengungkap permata tersembunyi pariwisata, budaya, dan kuliner Indonesia.",
  "about.desc2": "Kami bertujuan menjembatani kesenjangan antara keajaiban lokal dan penjelajah digital. Dengan menyajikan representasi autentik dari desa wisata, lanskap eksotis, dan warisan budaya, kami memberdayakan masyarakat lokal sekaligus memberikan pengalaman digital yang imersif bagi para wisatawan.",
  "about.team": "Tim Pengembang",
  "about.education": "Pendidikan",
  "contact.title": "Hubungi Kami",
  "contact.desc": "Kami selalu terbuka untuk kolaborasi dan berbagi keajaiban tersembunyi Indonesia. Hubungi tim kami melalui saluran di bawah ini.",
  "contact.general": "Pertanyaan Umum",
  "contact.email": "Email Kami",
  "contact.hq": "Markas Nirvana",
  "contact.social": "Media Sosial"`,
  'en.ts': `  "about.title": "About Nirvana",
  "about.desc1": "Nirvana is a visionary platform dedicated to exposing the hidden gems of Indonesian tourism, culture, and culinary arts.",
  "about.desc2": "We aim to bridge the gap between local wonders and digital explorers. By curating authentic representations of tourism villages, exotic landscapes, and cultural heritage, Nirvana empowers local communities while offering travelers a deeply immersive digital prelude.",
  "about.team": "Development Team",
  "about.education": "Education",
  "contact.title": "Contact Us",
  "contact.desc": "We are always open to collaborations, inquiries, and sharing the hidden wonders of Indonesia. Reach out to our team below.",
  "contact.general": "General Inquiries",
  "contact.email": "Email Us",
  "contact.hq": "Nirvana HQ",
  "contact.social": "Social Media"`,
  'zh.ts': `  "about.title": "关于 Nirvana",
  "about.desc1": "Nirvana 是一个富有远见的平台，致力于展现印尼旅游、文化和烹饪艺术中隐藏的瑰宝。",
  "about.desc2": "我们的目标是弥合当地奇观与数字探索者之间的鸿沟。通过精心策划真实呈现旅游村、异国风景和文化遗产，Nirvana 为当地社区赋能，同时为旅行者提供深度沉浸式的数字体验。",
  "about.team": "开发团队",
  "about.education": "教育背景",
  "contact.title": "联系我们",
  "contact.desc": "我们始终对合作、咨询和分享印尼的隐藏奇观持开放态度。请通过以下渠道联系我们的团队。",
  "contact.general": "一般咨询",
  "contact.email": "电子邮件",
  "contact.hq": "Nirvana 总部",
  "contact.social": "社交媒体"`,
  'ar.ts': `  "about.title": "عن نيرفانا",
  "about.desc1": "نيرفانا هي منصة ذات رؤية مكرسة لكشف الجواهر الخفية للسياحة والثقافة وفنون الطهي الإندونيسية.",
  "about.desc2": "نهدف إلى سد الفجوة بين العجائب المحلية والمستكشفين الرقميين. من خلال تنظيم تمثيلات أصلية للقرى السياحية والمناظر الطبيعية الغريبة والتراث الثقافي، تعمل نيرفانا على تمكين المجتمعات المحلية مع تقديم تجربة رقمية غامرة للمسافرين.",
  "about.team": "فريق التطوير",
  "about.education": "التعليم",
  "contact.title": "اتصل بنا",
  "contact.desc": "نحن منفتحون دائمًا للتعاون والاستفسارات ومشاركة العجائب الخفية لإندونيسيا. تواصل مع فريقنا أدناه.",
  "contact.general": "استفسارات عامة",
  "contact.email": "راسلنا",
  "contact.hq": "مقر نيرفانا",
  "contact.social": "وسائل التواصل الاجتماعي"`
};

for (const file of files) {
  const filePath = path.join(dir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/};?\s*$/, ',\n' + keys[file] + '\n};\n');
    fs.writeFileSync(filePath, content);
  }
}
console.log('Dictionaries updated!');
