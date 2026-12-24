export interface LaundryMedia {
  /** Logo usaha (rasio asli logo Mr. Bean Laundry) */
  logoUrl: string;
  /** Foto tampak depan rumah / plang (rasio 4:3, mis. '/images/tampak-depan.jpg') */
  fotoDepanUrl: string;
  /** Foto hasil cucian bersih & terlipat rapi (rasio 4:3, mis. '/images/hasil-cucian.jpg') */
  fotoHasilUrl: string;
  /** Foto area terima cucian / timbangan (rasio 4:3, mis. '/images/area-terima.jpg') */
  fotoAreaUrl: string;
}

export const DEFAULT_MEDIA_CONFIG: LaundryMedia = {
  logoUrl: import.meta.env.DEV
    ? '/assets/aistudio/Logo_Mr.Bean_S2_6b4d400e.png'
    : './assets/aistudio/Logo_Mr.Bean_S2_6b4d400e.png',
  fotoDepanUrl: import.meta.env.DEV
    ? '/assets/aistudio/image_bcf6651e.png'
    : './assets/aistudio/image_bcf6651e.png',
  fotoHasilUrl: import.meta.env.DEV
    ? '/assets/aistudio/IMG_20261224_151201_8ffcd56a.jpg'
    : './assets/aistudio/IMG_20261224_151201_8ffcd56a.jpg',
  fotoAreaUrl: import.meta.env.DEV
    ? '/assets/aistudio/IMG_20261224_081325_a4556c6d.jpg'
    : './assets/aistudio/IMG_20261224_081325_a4556c6d.jpg',
};

export const READY_PACK_PHOTO_URL = import.meta.env.DEV
  ? '/assets/aistudio/IMG_20261224_151319_c907d9b5.jpg'
  : './assets/aistudio/IMG_20261224_151319_c907d9b5.jpg';
