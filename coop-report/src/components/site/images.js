/* ============================================================
   IMAGES
   ------------------------------------------------------------------
   These are the photos the site uses. Right now they point at hosted
   placeholders so the report renders in the builder.

   In your own VS Code project, put your files back into the project's
   /Images folder, using the same names as your original App.jsx:

     bankingDrawer.png       -> Banking Information card
     pencilNotification.png  -> Pencil Notifications card
     agent.png               -> SunScore card
     image2.png              -> gallery photo 1
     image9.png              -> gallery photo 2
     image10.png             -> gallery photo 3
     image11.png             -> gallery photo 4

   They are picked up automatically — nothing else to change.

   Prefer the explicit imports you had before? Uncomment these and use
   them in the two exports at the bottom instead:

     import bankingImg from "../../../Images/bankingDrawer.png";
     import pencilImg from "../../../Images/pencilNotification.png";
     import agentImg from "../../../Images/agent.png";
     import image2 from "../../../Images/image2.png";
     import image9 from "../../../Images/image9.png";
     import image10 from "../../../Images/image10.png";
     import image11 from "../../../Images/image11.png";
   ============================================================ */

const local = {};

const files = import.meta.glob(
  [
    "../../../Images/*.{png,jpg,jpeg,webp,avif}",
    "../../../src/Images/*.{png,jpg,jpeg,webp,avif}",
  ],
  { eager: true, import: "default" }
);

for (const [path, url] of Object.entries(files)) {
  const name = path
    .split("/")
    .pop()
    .replace(/(\.(png|jpe?g|webp|avif))+$/i, "");
  local[name] = url;
}

const PLACEHOLDERS = {
  banking:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/f5e3101e716690a722da5ff00ef2669f_generated_image.png",
  pencil:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/dadde7d2f93a25e814d21d32eeef97a2_generated_image.png",
  sunscore:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/23bd7dce9ae296ed806da78fe10ca904_generated_image.png",
  image2:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/c309aa4b573a7520c71437ffec09280c_generated_image.png",
  image9:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/bb1936b61f74dc48a2ff4b55c8b76a56_generated_image.png",
  image10:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/2a94dda75fdd9e624c1440dc9c126223_generated_image.png",
  image11:
    "https://media.base44.com/images/public/6b2171f7f6fd4145cac7bd80/99f9435effb6bcffa9325e459f29324f_generated_image.png",
};

export const SECTION_IMAGES = {
  banking: local.bankingDrawer || PLACEHOLDERS.banking,
  pencil: local.pencilNotification || PLACEHOLDERS.pencil,
  sunscore: local.agent || PLACEHOLDERS.sunscore,
  chatbot: local.chatbot || null,
  deliveryFlowTeam: local.deliveryFlowTeam || null,
};

export const GALLERY_PHOTOS = [
  { src: local.image2 || PLACEHOLDERS.image2, caption: "" },
  { src: local.image9 || PLACEHOLDERS.image9, caption: "" },
  { src: local.image10 || PLACEHOLDERS.image10, caption: "" },
  { src: local.image11 || PLACEHOLDERS.image11, caption: "" },
];