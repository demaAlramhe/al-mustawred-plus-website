export const WHATSAPP_NUMBER = "972503070118";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const SOCIAL_LINKS = {
  instagram:
    "https://www.instagram.com/al_mustawred_plus?igsh=MW5mZTM4YTJiMWI1bg==",
  facebook:
    "https://www.facebook.com/share/1EMWj8LuuD/?mibextid=wwXIfr",
} as const;

export const STORAGE_KEY = "almustawred-lang";

export const DEVELOPER_URL = "https://demadigitalsolutions.com/";

/** بناء رابط Unsplash — كل المعرفات مُختبرة (HTTP 200) */
const u = (photoId: string, w = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&q=85`;

/** صورة احتياطية عند فشل التحميل */
export const IMAGE_FALLBACK = u("photo-1586528116311-ad8dd3c8310d", 1200);

/** فيديوهات خلفية Hero — Coverr (استيراد، شحن، مستودعات) */
export const HERO_VIDEOS = {
  primary:
    "https://cdn.coverr.co/videos/coverr-aerial-view-of-a-container-terminal-5047/720p.mp4",
  fallback:
    "https://cdn.coverr.co/videos/coverr-forklift-in-a-warehouse-1572/720p.mp4",
} as const;

/**
 * صور احترافية — تجارة، شحن، مستودعات، استيراد
 * (معرفات Unsplash مُحققة — لا تستخدم روابط منتهية)
 */
export const IMAGES = {
  /** حاويات شحن / ميناء */
  hero: u("photo-1586528116311-ad8dd3c8310d", 1920),
  /** مستودع ولوجستيات */
  heroSecondary: u("photo-1563986768609-322da13575f3", 900),
  /** صناديق وبضائع في مستودع */
  about: u("photo-1560448204-e02f11c3d0e2", 900),
  serviceProject: u("photo-1454165804606-c3d57bc86b40", 800),
  serviceRetail: u("photo-1441986300917-64674bd600d8", 800),
  howWeWork: u("photo-1586528116311-ad8dd3c8310d", 1920),
  contact: u("photo-1570129477492-45c003edd2be", 900),
  categories: [
    u("photo-1490481651871-ab68de25d43d", 600), // ملابس
    u("photo-1541888946425-d81bb19240f5", 600), // بناء
    u("photo-1503376780353-7e6692767b70", 600), // سيارات
    u("photo-1596462502278-27bfdc403348", 600), // تجميل
    u("photo-1576091160550-2173dba999ef", 600), // طبي
    u("photo-1461896836934-ffe607ba8211", 600), // رياضي
    u("photo-1514525253161-7a46d19cd819", 600), // ترفيه
    u("photo-1486406146926-c627a92ad1ab", 600), // تجاري
  ],
  audience: [
    u("photo-1552664730-d307ca884978", 600),
    u("photo-1555529669-2269763671c0", 600),
    u("photo-1556742049-0cfed4f6a45d", 600),
  ],
} as const;

/** @deprecated use IMAGES.hero */
export const HERO_IMAGE = IMAGES.hero;
