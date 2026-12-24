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
    ? '/images/logo-mr-bean.png'
    : './images/logo-mr-bean.png',
  fotoDepanUrl: import.meta.env.DEV
    ? '/images/tampak-depan.jpg'
    : './images/tampak-depan.jpg',
  fotoHasilUrl: import.meta.env.DEV
    ? '/images/hasil-lipatan.jpg'
    : './images/hasil-lipatan.jpg',
  fotoAreaUrl: import.meta.env.DEV
    ? '/images/timbangan-digital.jpg'
    : './images/timbangan-digital.jpg',
};

export const READY_PACK_PHOTO_URL = import.meta.env.DEV
  ? '/images/siap-ambil.jpg'
  : './images/siap-ambil.jpg';
