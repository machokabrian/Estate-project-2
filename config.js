// ============================================================
//  SITE SETTINGS – Real Estate 2
//  edit this file, no other code needs changing
// ============================================================
const CONFIG = {
  name: "Real Estate 2",
  siteUrl: "https://estateproject2.vercel.app",   // your live domain

  // --- Contact details (shown in the Contact section) ---
  whatsapp: "254716635052",                  // main WhatsApp – international format, no + or spaces
  helperWhatsapp: "0110922252",
  phone: "0716 635 052",
  email: "",                                 // e.g. "info@realestate2.co.ke"  (hidden until you fill it in)
  address: "",                               // e.g. "Muthaiga, Nairobi"  (adds a map + Google business info)
  hours: "",                                 // e.g. "Mon–Sat, 8:00am – 6:00pm"
  serviceArea: "Kenya",
  socials: {                                 // paste full links; empty ones are hidden
    facebook: "",
    instagram: "",
    tiktok: "",
    x: "",
    youtube: ""
  },

  // --- Admin Login – for admin.html ---
  // Email can be anything you type, but password must match this.
  // Change adminPassword to your own password.
  adminEmail: "admin@realestate2.co.ke",
  adminPassword: "admin123",

  // --- Cloudinary – Property Photos (CONNECTED) ---
  // WARNING: NEVER put cloudinaryApiKey or cloudinaryApiSecret here.
  // This file is public on GitHub. Unsigned upload only needs Cloud Name + Preset.
  cloudinaryCloudName: "nedm27tp",
  cloudinaryUploadPreset: "real_estate_unsigned", // MUST match preset name in Cloudinary
  cloudinaryFolder: "real_estate_unsigned",
  // Upload URL: https://api.cloudinary.com/v1_1/nedm27tp/image/upload

  // --- AI chat assistant (optional) ---
  aiEndpoint: "",

  // --- Email backup for forms ---
  formEndpoint: "",

  // --- Analytics (leave empty to disable) ---
  analytics: {
    plausibleDomain: "https://estateproject2.vercel.app",
    ga4: "",
    metaPixel: ""
  }
};

// ============================================================
//  CLOUDINARY IMAGE UPLOAD – Real Estate 2
//  Use this in admin.js when admin adds a property
//  Example: const imageUrl = await uploadToCloudinary(file);
// ============================================================
async function uploadToCloudinary(file) {
  if (!file) throw new Error("No file selected");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CONFIG.cloudinaryUploadPreset);
  formData.append("folder", CONFIG.cloudinaryFolder);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CONFIG.cloudinaryCloudName}/image/upload`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();

  if (!data.secure_url) {
    console.error("Cloudinary upload error:", data);
    throw new Error(data.error?.message || "Upload failed");
  }

  return data.secure_url; // Save this URL as the property image
}

// Upload many photos at once (for gallery)
async function uploadMultipleToCloudinary(files) {
  const urls = [];
  for (const file of files) {
    const url = await uploadToCloudinary(file);
    urls.push(url);
  }
  return urls;
}

// Helper: make a fast, optimized Cloudinary URL for listings
function getOptimizedImageUrl(secureUrl, width = 800) {
  if (!secureUrl || !secureUrl.includes("res.cloudinary.com")) return secureUrl;
  return secureUrl.replace("/upload/", `/upload/w_${width},q_auto,f_auto/`);
}

// ============================================================
//  TEAM – the section stays hidden until you add real people.
//  Example (copy, fill in, remove the // marks):
//    {name:"Full Name", role:"Principal Agent", phone:"254700000000", photo:"images/name.jpg", bio:"Short bio."},
//  photo is optional; phone adds a WhatsApp button for that person.
// ============================================================
const TEAM = [
];

// ============================================================
//  TESTIMONIALS – the section stays hidden until you add real client reviews.
//  Only publish genuine reviews you have permission to use. Example:
//    {name:"Client Name", detail:"Bought a home in Karen", rating:5, text:"What the client said."},
//  photo is optional; phone adds a WhatsApp button for that person.
// ============================================================
const TESTIMONIALS = [
];