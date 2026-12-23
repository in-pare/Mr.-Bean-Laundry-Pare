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
  fotoDepanUrl: '',
  fotoHasilUrl: '',
  fotoAreaUrl: '',
};
