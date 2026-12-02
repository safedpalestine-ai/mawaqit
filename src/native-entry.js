import * as adhan from 'adhan';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';

window.adhan = adhan;
window.Cap = Capacitor;
window.LocalNotifications = LocalNotifications;
window.CapApp = App;
