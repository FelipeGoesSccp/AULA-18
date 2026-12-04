import { LocalNotifications } from '@capacitor/local-notifications';

export async function notificarEntrega(codigo) {
  try {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return false;
    await LocalNotifications.schedule({
      notifications: [
        {
          id: Math.floor(Date.now() / 1000) % 2147483647,
          title: 'Entrega Baixada com Sucesso',
          body: `A entrega com código de rastreio ${codigo} foi registrada com sucesso!`,
        },
      ],
    });
    return true;
  } catch (e) {
    console.warn('Notificação local falhou:', e);
    return false;
  }
}
