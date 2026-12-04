import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';

export async function obterLocalizacao() {
  if (Capacitor.isNativePlatform()) {
    let perm = await Geolocation.checkPermissions();
    if (perm.location !== 'granted') perm = await Geolocation.requestPermissions();
    if (perm.location !== 'granted') throw new Error('Permissão de localização negada. Libere nas configurações do celular.');
  }
  const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 20000 });
  return { latitude: pos.coords.latitude, longitude: pos.coords.longitude, precisao: pos.coords.accuracy };
}
