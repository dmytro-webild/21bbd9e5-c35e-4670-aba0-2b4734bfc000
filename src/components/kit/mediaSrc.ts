export const isVideoSrc = (src?: string | null) => !!src && /\.(?:mp4|webm|mov|m4v|ogv|ogg)(?:$|[?#&])/i.test(src.trim());

const TEMPLATES_BUCKET = "https://storage.googleapis.com/webild/default/templates/";

const PHOTO_FALLBACKS: Record<string, string> = {
  syngenta: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673100-3mlv3ccf.png",
  dhanras: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673102-r3vo3uss.png",
  wheat: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673100-3mlv3ccf.png",
  rashi: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673104-jdt99xhc.png",
  nuziveedu: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673106-0qd9lpms.png",
  ankur: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673108-b7gvwxkc.png",
  cotton: "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797915673104-jdt99xhc.png",
  chilli: "https://img.b2bpic.net/free-photo/front-view-red-green-peppers-hot-peppers-wooden-box-red-white-checkered-tablecloth-notebook-red-pencil-woman-hand-nude-background_140725-139480.jpg",
  mirchi: "https://img.b2bpic.net/free-photo/close-up-red-peppers_1122-1396.jpg",
  soybean: "https://img.b2bpic.net/free-photo/soybean-seeds-wooden-floor-hemp-sacks-food-nutrition-concept_1150-26311.jpg",
  soy: "https://img.b2bpic.net/free-photo/soy-sauce-soy-bean-wooden-table_1150-13494.jpg",
  maize: "https://img.b2bpic.net/free-photo/top-view-yellow-corns-raw-with-green-leaves-white-desk-food-meal-color-corn_140725-25203.jpg",
  corn: "https://img.b2bpic.net/free-photo/green-cornfield-clear-blue-sky_181624-5861.jpg",
  watermelon: "https://img.b2bpic.net/free-photo/slices-juicy-tasty-watermelon-white-plate_2829-19991.jpg",
  farmer: "https://img.b2bpic.net/free-photo/young-farmer-taking-care-his-business_329181-15943.jpg",
  agronomy: "https://img.b2bpic.net/free-photo/aged-farmer-with-smartphone-hands-standing-greenhouse_7502-8040.jpg",
  greenhouse: "https://img.b2bpic.net/free-photo/aged-farmer-with-smartphone-hands-standing-greenhouse_7502-8040.jpg",
  auditor: "https://images.pexels.com/photos/7006690/pexels-photo-7006690.jpeg?auto=compress&cs=tinysrgb&w=1200",
  officer: "https://images.pexels.com/photos/6605421/pexels-photo-6605421.jpeg?auto=compress&cs=tinysrgb&w=1200",
  soil: "https://images.pexels.com/photos/6605421/pexels-photo-6605421.jpeg?auto=compress&cs=tinysrgb&w=1200",
  sprouts: "https://images.pexels.com/photos/5737830/pexels-photo-5737830.jpeg?auto=compress&cs=tinysrgb&w=1200",
  crop: "https://images.pexels.com/photos/5737830/pexels-photo-5737830.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

export const resolvePhotoUrl = (src: string): string => {
  const lower = src.toLowerCase();
  for (const [key, url] of Object.entries(PHOTO_FALLBACKS)) {
    if (lower.includes(key)) return url;
  }
  return "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg?_wi=1";
};

export const localMediaSrc = <T extends string | undefined | null>(src: T): T => {
  if (!src) return src;
  if (typeof src === "string" && src.startsWith("photo://")) {
    return resolvePhotoUrl(src) as T;
  }
  return import.meta.env.VITE_KITS_LOCAL_MODELS === "1" && src.startsWith(TEMPLATES_BUCKET) && /^[^/]+\/(?:[^/]+-(?:1600|800|poster)\.(?:webp|mp4|svg|m4a)|[^/]+\.glb|(?:person-(?:diffuse|depth|alpha|normal)|noise|circuit-spa)\.webp|helmet-mask\.png|[^/]+\.hdr)$|^prebiotic-soda\/[\w./-]+\.(?:glb|ktx2|webm|webp|png|jpg|otf|woff2?)$|^private-jets\/[\w.-]+\.(?:webp|jpg|mp4)$/.test(src.slice(TEMPLATES_BUCKET.length)) ?(`/kits-work/_media/templates/${src.slice(TEMPLATES_BUCKET.length)}` as T) : src;
};

export const srcSetFor =(src?: string | null) => {
  const base = src?.trim().match(/^(.+)-(?:1600|800)\.webp$/)?.[1];
  return base ? `${base}-800.webp 800w, ${base}-1600.webp 1600w` : undefined;
};
