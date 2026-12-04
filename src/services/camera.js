import { Capacitor } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export async function tirarFoto() {
  if (Capacitor.isNativePlatform()) {
    let perm = await Camera.checkPermissions();
    if (perm.camera !== 'granted') perm = await Camera.requestPermissions({ permissions: ['camera'] });
    if (perm.camera !== 'granted') throw new Error('Permissão da câmera negada. Libere nas configurações do celular.');
  }
  const foto = await Camera.getPhoto({
    quality: 70,
    width: 1280,
    allowEditing: false,
    resultType: CameraResultType.Uri,
    source: CameraSource.Camera,
    saveToGallery: false,
  });
  const blob = await (await fetch(foto.webPath)).blob(); // pronto para upload
  return { previewUrl: foto.webPath, blob, ext: foto.format === 'png' ? 'png' : 'jpg' };
}
