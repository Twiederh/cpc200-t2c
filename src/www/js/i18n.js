/* Client-side i18n for the T2C Tesla web UI.
 * Languages: de (default), en, ko, ja.
 * The device firmware can only persist zh-CN / zh-TW / en / auto, so the
 * chosen language is stored in localStorage and the server index is used only
 * as a hint when nothing is stored.
 */
(function (global) {
  'use strict';

  var LANGS = ['de', 'en', 'ko', 'ja'];
  var NAMES = { de: 'Deutsch', en: 'English', ko: '한국어', ja: '日本語' };

  var T = {};

  T.en = {
    'nav.home': 'Home', 'nav.devices': 'Devices', 'nav.cellular': 'Cellular', 'nav.wifi': 'Wi‑Fi',
    'nav.bluetooth': 'Bluetooth', 'nav.display': 'Display', 'nav.language': 'Language',
    'nav.system': 'System', 'nav.about': 'About', 'nav.reload': 'Reload page',

    'home.title': 'CarPlay', 'home.subtitle': 'Wireless CarPlay for Tesla',
    'home.pair_title': 'Pair your iPhone',
    'home.step1': 'Turn on Bluetooth and Wi‑Fi on the iPhone.',
    'home.step2': 'In Settings › Bluetooth, choose',
    'home.step3': 'Accept the pairing request. CarPlay starts automatically.',
    'home.fullscreen': 'Fullscreen (Park only)', 'home.fullscreen_hint': 'Without address bar: the Tesla only allows this in Park. YouTube opens for a moment and asks whether to go on to this page.',
    'home.bt_name': 'Bluetooth name', 'home.show_qr': 'Show QR code', 'home.hide_qr': 'Hide QR code', 'home.reboot': 'Restart adapter', 'home.reboot_hint': 'Power-cycles the adapter; CarPlay reconnects in about a minute.', 'home.reboot_btn': 'Restart', 'home.reboot_confirm': 'Restart the adapter? CarPlay reconnects in about a minute.', 'home.usb': 'USB console', 'home.usb_hint': 'Root shell on the USB-C port for a laptop. Keep it off in the car.',
    'home.qr_hint': 'Scan with the iPhone camera', 'home.connecting': 'Connecting…',
    'home.waiting': 'Waiting for iPhone', 'home.connected': 'iPhone connected',
    'home.starting': 'Starting CarPlay…', 'home.open_carplay': 'Open CarPlay', 'home.car_ui': 'iPhone connected · settings',
    'home.elsewhere': 'CarPlay is open on another screen', 'home.use_here': 'Use this screen',
    'home.reload_loop': 'The page kept reloading without effect and stopped. Check the adapter, then reload by hand.',
    'home.elsewhere_hint': 'The adapter works with one screen at a time and another browser has just connected. Switch CarPlay back to this screen?',
    'home.open_settings': 'Settings', 'home.last_device': 'Last connected',

    'dev.auto': 'Auto connect', 'dev.auto_hint': 'Reconnect to the last iPhone automatically',
    'dev.paired': 'Paired iPhones', 'dev.none': 'No paired iPhones yet',
    'dev.or_pair': 'Or pair a new iPhone over Bluetooth:',
    'dev.connect': 'Connect', 'dev.disconnect': 'Disconnect', 'dev.forget': 'Forget',
    'dev.connected': 'Connected',

    'cell.dial': 'Data connection', 'cell.connected': 'Connected', 'cell.not_connected': 'Not connected',
    'cell.signal': 'Signal', 'cell.carrier': 'Carrier', 'cell.refresh': 'Refresh',
    'cell.none': 'No cellular module', 'cell.na': 'N/A',

    'wifi.ssid': 'Network name', 'wifi.password': 'Password', 'wifi.show': 'Show', 'wifi.hide': 'Hide',
    'wifi.change_pw': 'Change password', 'wifi.channel': 'Channel', 'wifi.band24': '2.4 GHz', 'wifi.band5': '5 GHz',
    'wifi.auto': 'Auto', 'wifi.rec40': '40 MHz channels, recommended', 'wifi.pw_title': 'Set network password', 'wifi.pw_new': 'New password',
    'wifi.pw_rule': 'Use 8 to 11 letters or digits. Special characters are not supported.',
    'wifi.pw_changed': 'Password changed. Reconnect with the new password:',
    'wifi.pw_warn': 'Changing the password disconnects everyone currently connected.',
    'wifi.channel_hint': 'Changing the channel restarts the hotspot briefly.',

    'bt.name': 'Bluetooth name', 'bt.modem': 'Bluetooth modem',
    'bt.modem_hint': 'Use the phone\'s cellular data over Bluetooth instead of the built‑in 4G. On the phone, turn on Personal Hotspot and allow sharing over Bluetooth first. The phone must stay online.',

    'disp.theme': 'Appearance', 'disp.theme_light': 'Light', 'disp.theme_dark': 'Dark', 'disp.theme_auto': 'Follow night mode',
    'disp.night': 'Night mode', 'disp.night_hint': 'Asks the iPhone to draw CarPlay in dark appearance',
    'disp.night_sched': 'Automatic night mode', 'disp.night_off': 'Off', 'disp.night_18': '18:00 – 06:00', 'disp.night_19': '19:00 – 07:00',
    'disp.res': 'Picture quality', 'disp.q_ultra': 'Ultra', 'disp.q_high': 'High', 'disp.q_balanced': 'Balanced', 'disp.q_low': 'Low', 'disp.q_ultralow': 'Ultra low',
    'disp.res_hint': 'Higher: sharper, smaller CarPlay icons, more Wi‑Fi and decoding work. Lower: bigger icons, lighter on the browser. A change restarts CarPlay for a moment; it never changes by itself.',
    'disp.fps': 'Frame rate', 'disp.fps_standard': 'Standard', 'disp.fps_smooth': 'Smooth',
    'disp.mode': 'Video transport', 'disp.mode_auto': 'Automatic', 'disp.mode_picture': 'Picture', 'disp.mode_video': 'Video',
    'disp.mode_hint': 'Video streams the iPhone\'s H.264 directly and decodes it in the browser: 3–5× less Wi‑Fi bandwidth and no transcoding in the adapter. Automatic uses Picture only if this browser cannot decode video.',
    'video.nopicture': 'This phone\'s picture needs the Video transport, which this browser does not support. Please use another browser.',
    'video.autovideo': 'No picture from the adapter: changed to the Video transport. The adapter restarts, please rejoin its Wi-Fi in a minute.',
    'video.slow': 'The browser cannot keep up with the video at this quality. If the picture stutters, choose a lower quality or the Standard frame rate under Display.',
    'video.unsupported': 'Video is not supported in this browser. Using Picture.',
    'video.keyframe': 'Waiting for key frame…',
    'disp.fit': 'Picture fit', 'disp.fit_contain': 'Fit', 'disp.fit_cover': 'Fill', 'disp.fit_stretch': 'Stretch',
    'disp.stats': 'Performance overlay', 'disp.stats_hint': 'Shows frame rate, bandwidth and decode time over the picture',
    'disp.session': 'Current CarPlay size',

    'lang.title': 'Language', 'lang.auto': 'Automatic', 'lang.hint': 'Automatic follows the Tesla browser language.',

    'sys.online': 'Online check', 'sys.online_hint': 'Periodically verify Internet reachability through the adapter',
    'sys.driver': 'Driving position', 'sys.lhd': 'Left‑hand drive', 'sys.rhd': 'Right‑hand drive',
    'sys.car_name': 'Car name on iPhone', 'sys.car_name_hint': 'Shown on the iPhone as the connected car (iOS only)',
    'sys.icon': 'Car icon on iPhone', 'sys.icon_default': 'Default', 'sys.icon_custom': 'Custom',
    'sys.tesla_tm': 'Tesla and the Tesla logo are trademarks of Tesla, Inc., registered in the U.S. and other countries.',
    'sys.mic_test': 'Microphone test', 'sys.open_mic_test': 'Open test page',

    'about.update': 'Software update', 'about.check': 'Check for updates', 'about.model': 'Model',
    'about.fw': 'Firmware', 'about.hw': 'Hardware', 'about.uuid': 'UUID', 'about.reset': 'Factory reset',
    'about.reset_btn': 'Reset', 'about.reset_confirm': 'Restore factory settings? All pairings and settings will be erased.',
    'about.latest': 'You are up to date.', 'about.new_version': 'A new version is available. Update now?',
    'about.update_ok': 'Update succeeded. The adapter is restarting.',
    'about.update_fail': 'Update failed. Check the Internet connection and try again.',
    'about.downloading': 'Downloading', 'about.installing': 'Installing', 'about.keep_power': 'Keep the adapter powered until it restarts.',
    'about.net_error': 'Network problem. Check the connection and reload?',
    'about.ws_lost': 'Not connected to the adapter. Reload the page?',
    'home.update_avail': 'New update available ({v})', 'home.update_view': 'View',
    'about.new_version_v': 'Version {v} is available (installed: {cur}).', 'about.notes_none': 'No release notes.',
    'about.update_hint': 'The update is downloaded and installed on the adapter, which then restarts (about 5–6 minutes). Keep the adapter powered until then.',
    'about.later': 'Later', 'about.update_now': 'Update', 'about.new_short': 'update {v} available',
    'about.check_fail': 'Could not get the update information. Check the internet connection.',

    'dlg.ok': 'OK', 'dlg.cancel': 'Cancel', 'dlg.save': 'Save', 'dlg.reload': 'Reload', 'dlg.close': 'Close',
    'dlg.yes': 'Yes', 'video.nosignal': 'No picture from iPhone',
    'video.backlist': 'Unauthorized device', 'video.touch_hint': 'Tap to interact',

    'stat.fps': 'fps', 'stat.kbps': 'kbit/s', 'stat.decode': 'decode', 'stat.dropped': 'dropped', 'stat.mode': 'mode',
    // 26101701: takeover retry, decoder step-down, event log
    'home.retry_in': 'reconnecting in {s} s', 'about.events': 'Recent events', 'about.events_hint': 'Connections, takeovers, session restarts, decoder warnings', 'about.events_show': 'Show', 'about.events_none': 'No events recorded yet.', 'about.events_clear': 'Clear',
    'video.loading': 'Loading the video decoder… (waiting for the connection)', 'video.transient': 'The video decoder could not be set up (connection or GPU). Using Picture for now; Video is tried again in 10 minutes.'
  };

  T.de = {
    'nav.home': 'Start', 'nav.devices': 'Geräte', 'nav.cellular': 'Mobilfunk', 'nav.wifi': 'WLAN',
    'nav.bluetooth': 'Bluetooth', 'nav.display': 'Anzeige', 'nav.language': 'Sprache',
    'nav.system': 'System', 'nav.about': 'Info', 'nav.reload': 'Neu laden',

    'home.title': 'CarPlay', 'home.subtitle': 'Kabelloses CarPlay für Tesla',
    'home.pair_title': 'iPhone koppeln',
    'home.step1': 'Bluetooth und WLAN am iPhone einschalten.',
    'home.step2': 'Unter Einstellungen › Bluetooth auswählen:',
    'home.step3': 'Kopplungsanfrage bestätigen. CarPlay startet automatisch.',
    'home.fullscreen': 'Vollbild (nur in P)', 'home.fullscreen_hint': 'Ohne Adressleiste: Das erlaubt der Tesla nur in Parkstellung. Kurz erscheint YouTube und fragt, ob es zu dieser Seite weitergehen soll.',
    'home.bt_name': 'Bluetooth-Name', 'home.show_qr': 'QR-Code zeigen', 'home.hide_qr': 'QR-Code ausblenden', 'home.reboot': 'Adapter neu starten', 'home.reboot_hint': 'Startet den Adapter neu. CarPlay ist nach etwa einer Minute wieder da.', 'home.reboot_btn': 'Neu starten', 'home.reboot_confirm': 'Adapter neu starten? CarPlay ist nach etwa einer Minute wieder da.', 'home.usb': 'USB-Konsole', 'home.usb_hint': 'Root-Zugang für einen Laptop am USB-C-Anschluss. Im Auto ausgeschaltet lassen.',
    'home.qr_hint': 'Scannen verbindet das iPhone mit dem WLAN. CarPlay zuerst über Bluetooth koppeln.', 'home.connecting': 'Verbinden …',
    'home.waiting': 'Warte auf das iPhone', 'home.connected': 'iPhone verbunden',
    'home.starting': 'CarPlay startet …', 'home.open_carplay': 'CarPlay öffnen', 'home.car_ui': 'iPhone verbunden · Einstellungen',
    'home.elsewhere': 'CarPlay ist auf einem anderen Bildschirm geöffnet', 'home.use_here': 'Hier anzeigen',
    'home.reload_loop': 'Die Seite wurde mehrfach ohne Erfolg neu geladen und hat angehalten. Bitte den Adapter prüfen und die Seite dann von Hand neu laden.',
    'home.elsewhere_hint': 'Der Adapter kann nur einen Bildschirm gleichzeitig bedienen, und gerade hat sich ein anderer Browser verbunden. CarPlay wieder hier anzeigen?',
    'home.open_settings': 'Einstellungen', 'home.last_device': 'Zuletzt verbunden',

    'dev.auto': 'Automatisch verbinden', 'dev.auto_hint': 'Verbindet sich von selbst mit dem zuletzt genutzten iPhone',
    'dev.paired': 'Gekoppelte iPhones', 'dev.none': 'Noch keine gekoppelten iPhones',
    'dev.or_pair': 'Oder ein neues iPhone per Bluetooth koppeln:',
    'dev.connect': 'Verbinden', 'dev.disconnect': 'Trennen', 'dev.forget': 'Entfernen',
    'dev.connected': 'Verbunden',

    'cell.dial': 'Datenverbindung', 'cell.connected': 'Verbunden', 'cell.not_connected': 'Nicht verbunden',
    'cell.signal': 'Signal', 'cell.carrier': 'Zugangspunkt (APN)', 'cell.refresh': 'Aktualisieren',
    'cell.none': 'Kein Mobilfunkmodem', 'cell.na': 'k. A.',

    'wifi.ssid': 'Netzwerkname', 'wifi.password': 'Passwort', 'wifi.show': 'Anzeigen', 'wifi.hide': 'Verbergen',
    'wifi.change_pw': 'Passwort ändern', 'wifi.channel': 'Kanal', 'wifi.band24': '2,4 GHz', 'wifi.band5': '5 GHz',
    'wifi.auto': 'Automatisch', 'wifi.rec40': '40-MHz-Kanäle, empfohlen', 'wifi.pw_title': 'WLAN-Passwort festlegen', 'wifi.pw_new': 'Neues Passwort',
    'wifi.pw_rule': '8 bis 11 Buchstaben oder Ziffern, keine Sonderzeichen.',
    'wifi.pw_changed': 'Passwort geändert. Bitte mit dem neuen Passwort verbinden:',
    'wifi.pw_warn': 'Beim Ändern des Passworts werden alle verbundenen Geräte getrennt.',
    'wifi.channel_hint': 'Beim Kanalwechsel startet das WLAN kurz neu.',

    'bt.name': 'Bluetooth-Name', 'bt.modem': 'Internet über Bluetooth',
    'bt.modem_hint': 'Nutzt die mobilen Daten des iPhones über Bluetooth statt des eingebauten 4G-Modems. Dafür am iPhone zuerst den Persönlichen Hotspot einschalten und die Freigabe über Bluetooth erlauben. Das iPhone muss online bleiben.',

    'disp.theme': 'Erscheinungsbild', 'disp.theme_light': 'Hell', 'disp.theme_dark': 'Dunkel', 'disp.theme_auto': 'Wie Nachtmodus',
    'disp.night': 'Nachtmodus', 'disp.night_hint': 'Das iPhone zeigt CarPlay dunkel an',
    'disp.night_sched': 'Automatischer Nachtmodus', 'disp.night_off': 'Aus', 'disp.night_18': '18:00 – 06:00', 'disp.night_19': '19:00 – 07:00',
    'disp.res': 'Bildqualität', 'disp.q_ultra': 'Ultra', 'disp.q_high': 'Hoch', 'disp.q_balanced': 'Mittel', 'disp.q_low': 'Niedrig', 'disp.q_ultralow': 'Minimal',
    'disp.res_hint': 'Höher: schärferes Bild, kleinere CarPlay-Symbole, mehr Last für WLAN und Browser. Niedriger: größere Symbole, weniger Last. Eine Änderung startet CarPlay kurz neu.',
    'disp.fps': 'Bildrate', 'disp.fps_standard': 'Standard', 'disp.fps_smooth': 'Flüssig',
    'disp.mode': 'Übertragung', 'disp.mode_auto': 'Automatisch', 'disp.mode_picture': 'Einzelbilder', 'disp.mode_video': 'Video',
    'disp.mode_hint': 'Video überträgt den H.264-Strom des iPhones direkt und braucht 3- bis 5-mal weniger WLAN-Bandbreite. Automatisch nutzt Einzelbilder nur, wenn der Browser kein Video verarbeiten kann.',
    'video.nopicture': 'Das Bild dieses Telefons braucht die Übertragung „Video“, die dieser Browser nicht unterstützt. Bitte einen anderen Browser verwenden.',
    'video.autovideo': 'Kein Bild vom T2C: Übertragung auf „Video“ umgestellt. Der T2C startet dabei neu, bitte in etwa einer Minute wieder mit seinem WLAN verbinden.',
    'video.slow': 'Der Browser kommt bei dieser Bildqualität nicht nach. Falls das Bild ruckelt, unter Anzeige eine niedrigere Qualität oder die Bildrate Standard wählen.',
    'video.unsupported': 'Dieser Browser unterstützt kein Video. Es werden Einzelbilder verwendet.',
    'video.keyframe': 'Warte auf das nächste vollständige Bild …',
    'disp.fit': 'Bildanpassung', 'disp.fit_contain': 'Einpassen', 'disp.fit_cover': 'Füllen', 'disp.fit_stretch': 'Strecken',
    'disp.stats': 'Leistungsanzeige', 'disp.stats_hint': 'Blendet Bildrate, Bandbreite und Dekodierzeit im Bild ein',
    'disp.session': 'Aktuelle CarPlay-Größe',

    'lang.title': 'Sprache', 'lang.auto': 'Automatisch', 'lang.hint': 'Automatisch richtet sich nach der Sprache des Tesla-Browsers.',

    'sys.online': 'Internetprüfung', 'sys.online_hint': 'Prüft regelmäßig, ob das Internet über den Adapter erreichbar ist',
    'sys.driver': 'Fahrerseite', 'sys.lhd': 'Linkslenker', 'sys.rhd': 'Rechtslenker',
    'sys.car_name': 'Fahrzeugname am iPhone', 'sys.car_name_hint': 'So heißt das verbundene Auto am iPhone',
    'sys.icon': 'Fahrzeugsymbol am iPhone', 'sys.icon_default': 'Standard', 'sys.icon_custom': 'Eigenes',
    'sys.tesla_tm': 'Tesla und das Tesla-Logo sind Marken der Tesla, Inc., eingetragen in den USA und anderen Ländern.',
    'sys.mic_test': 'Mikrofontest', 'sys.open_mic_test': 'Testseite öffnen',

    'about.update': 'Softwareupdate', 'about.check': 'Nach Updates suchen', 'about.model': 'Modell',
    'about.fw': 'Firmware', 'about.hw': 'Hardware', 'about.uuid': 'UUID', 'about.reset': 'Werkseinstellungen',
    'about.reset_btn': 'Zurücksetzen', 'about.reset_confirm': 'Auf Werkseinstellungen zurücksetzen? Alle Kopplungen und Einstellungen werden gelöscht.',
    'about.latest': 'Die Software ist aktuell.', 'about.new_version': 'Eine neue Version ist verfügbar. Jetzt aktualisieren?',
    'about.update_ok': 'Update erfolgreich. Der Adapter startet neu.',
    'about.update_fail': 'Update fehlgeschlagen. Bitte die Internetverbindung prüfen und erneut versuchen.',
    'about.downloading': 'Wird geladen', 'about.installing': 'Wird installiert', 'about.keep_power': 'Den Adapter bis zum Neustart nicht ausstecken.',
    'about.net_error': 'Netzwerkproblem. Verbindung prüfen und neu laden?',
    'about.ws_lost': 'Keine Verbindung zum Adapter. Seite neu laden?',
    'home.update_avail': 'Neues Update verfügbar ({v})', 'home.update_view': 'Ansehen',
    'about.new_version_v': 'Version {v} ist verfügbar (installiert: {cur}).', 'about.notes_none': 'Keine Versionshinweise.',
    'about.update_hint': 'Das Update wird geladen und auf dem Adapter installiert. Danach startet er neu (etwa 5 bis 6 Minuten). So lange nicht ausstecken.',
    'about.later': 'Später', 'about.update_now': 'Aktualisieren', 'about.new_short': 'Update {v} verfügbar',
    'about.check_fail': 'Online-Updates sind in dieser angepassten Firmware abgeschaltet.',

    'dlg.ok': 'OK', 'dlg.cancel': 'Abbrechen', 'dlg.save': 'Sichern', 'dlg.reload': 'Neu laden', 'dlg.close': 'Schließen',
    'dlg.yes': 'Ja', 'video.nosignal': 'Kein Bild vom iPhone',
    'video.backlist': 'Nicht autorisiertes Gerät', 'video.touch_hint': 'Zum Bedienen tippen',

    'stat.fps': 'fps', 'stat.kbps': 'kbit/s', 'stat.decode': 'Dekodierung', 'stat.dropped': 'verworfen', 'stat.mode': 'Modus',
    'home.retry_in': 'neuer Versuch in {s} s', 'about.events': 'Letzte Ereignisse', 'about.events_hint': 'Verbindungen, Bildschirmwechsel, Neustarts und Videowarnungen', 'about.events_show': 'Anzeigen', 'about.events_none': 'Noch keine Ereignisse aufgezeichnet.', 'about.events_clear': 'Löschen',
    'video.loading': 'Video wird vorbereitet … (warte auf die Verbindung)', 'video.transient': 'Video konnte nicht gestartet werden (Verbindung oder Grafik). Vorerst werden Einzelbilder verwendet, in 10 Minuten folgt ein neuer Versuch.'
  };

  T.ko = {
    'nav.home': '홈', 'nav.devices': '기기', 'nav.cellular': '셀룰러', 'nav.wifi': 'Wi‑Fi',
    'nav.bluetooth': '블루투스', 'nav.display': '화면', 'nav.language': '언어',
    'nav.system': '시스템', 'nav.about': '정보', 'nav.reload': '페이지 새로고침',

    'home.title': 'CarPlay', 'home.subtitle': '테슬라를 위한 무선 CarPlay',
    'home.pair_title': 'iPhone 연결하기',
    'home.step1': 'iPhone에서 Bluetooth와 Wi‑Fi를 켭니다.',
    'home.step2': '설정 › Bluetooth에서 다음 기기를 선택합니다:',
    'home.step3': '페어링 요청을 수락하면 CarPlay가 자동으로 시작됩니다.',
    'home.fullscreen': '전체 화면 (P단에서만)', 'home.fullscreen_hint': '주소창 없이 표시: Tesla는 주차(P) 상태에서만 허용합니다. 잠시 YouTube가 열리고 이 페이지로 이동할지 묻습니다.',
    'home.bt_name': '블루투스 이름', 'home.show_qr': 'QR 코드 보기', 'home.hide_qr': 'QR 코드 숨기기', 'home.reboot': '어댑터 재부팅', 'home.reboot_hint': '어댑터를 껐다 켭니다. CarPlay는 1분쯤 뒤에 다시 연결됩니다.', 'home.reboot_btn': '재부팅', 'home.reboot_confirm': '어댑터를 재부팅할까요? CarPlay는 1분쯤 뒤에 다시 연결됩니다.', 'home.usb': 'USB 콘솔', 'home.usb_hint': 'USB-C 포트로 노트북에 루트 셸을 제공합니다. 차에서는 꺼두세요.',
    'home.qr_hint': 'iPhone 카메라로 스캔하세요', 'home.connecting': '연결 중…',
    'home.waiting': 'iPhone을 기다리는 중', 'home.connected': 'iPhone 연결됨',
    'home.starting': 'CarPlay 시작 중…', 'home.open_carplay': 'CarPlay 열기', 'home.car_ui': 'iPhone 연결됨 · 설정',
    'home.elsewhere': '다른 화면에서 CarPlay 사용 중', 'home.use_here': '이 화면에서 사용',
    'home.reload_loop': '페이지를 반복해서 새로 고쳐도 적용되지 않아 중단했습니다. 어댑터를 확인한 뒤 직접 새로 고침하세요.',
    'home.elsewhere_hint': '어댑터는 한 번에 한 화면만 연결할 수 있는데, 다른 브라우저가 방금 연결했습니다. 이 화면으로 다시 가져올까요?',
    'home.open_settings': '설정', 'home.last_device': '최근 연결',

    'dev.auto': '자동 연결', 'dev.auto_hint': '마지막으로 연결한 iPhone에 자동으로 다시 연결합니다',
    'dev.paired': '페어링된 iPhone', 'dev.none': '페어링된 iPhone이 없습니다',
    'dev.or_pair': '또는 Bluetooth로 새 iPhone을 페어링하세요:',
    'dev.connect': '연결', 'dev.disconnect': '연결 해제', 'dev.forget': '삭제',
    'dev.connected': '연결됨',

    'cell.dial': '데이터 연결', 'cell.connected': '연결됨', 'cell.not_connected': '연결 안 됨',
    'cell.signal': '신호 세기', 'cell.carrier': '통신사', 'cell.refresh': '새로고침',
    'cell.none': '셀룰러 모듈 없음', 'cell.na': '없음',

    'wifi.ssid': '네트워크 이름', 'wifi.password': '비밀번호', 'wifi.show': '표시', 'wifi.hide': '숨기기',
    'wifi.change_pw': '비밀번호 변경', 'wifi.channel': '채널', 'wifi.band24': '2.4 GHz', 'wifi.band5': '5 GHz',
    'wifi.auto': '자동', 'wifi.rec40': '40 MHz 채널, 권장', 'wifi.pw_title': '네트워크 비밀번호 설정', 'wifi.pw_new': '새 비밀번호',
    'wifi.pw_rule': '영문 또는 숫자 8~11자. 특수문자는 사용할 수 없습니다.',
    'wifi.pw_changed': '비밀번호가 변경되었습니다. 새 비밀번호로 다시 연결하세요:',
    'wifi.pw_warn': '비밀번호를 변경하면 현재 연결된 모든 기기의 연결이 끊어집니다.',
    'wifi.channel_hint': '채널을 변경하면 핫스팟이 잠시 재시작됩니다.',

    'bt.name': '블루투스 이름', 'bt.modem': '블루투스 모뎀',
    'bt.modem_hint': '내장 4G 대신 휴대폰의 셀룰러 데이터를 Bluetooth로 사용합니다. 먼저 휴대폰에서 개인용 핫스팟과 Bluetooth 공유를 켜세요. 휴대폰은 계속 온라인 상태여야 합니다.',

    'disp.theme': '테마', 'disp.theme_light': '라이트', 'disp.theme_dark': '다크', 'disp.theme_auto': '야간 모드 따라가기',
    'disp.night': '야간 모드', 'disp.night_hint': 'iPhone이 CarPlay를 어두운 모양으로 그리도록 요청합니다',
    'disp.night_sched': '자동 야간 모드', 'disp.night_off': '끔', 'disp.night_18': '18:00 – 06:00', 'disp.night_19': '19:00 – 07:00',
    'disp.res': '화질', 'disp.q_ultra': '초고해상도', 'disp.q_high': '고해상도', 'disp.q_balanced': '균형', 'disp.q_low': '저해상도', 'disp.q_ultralow': '초저해상도',
    'disp.res_hint': '높을수록 선명하고 아이콘이 작아지며 Wi‑Fi·디코딩 부담이 커집니다. 낮을수록 아이콘이 커지고 가벼워집니다. 바꾸면 CarPlay가 잠시 다시 연결되며, 자동으로 바뀌지 않습니다.',
    'disp.fps': '프레임 속도', 'disp.fps_standard': '표준', 'disp.fps_smooth': '부드럽게',
    'disp.mode': '영상 전송 방식', 'disp.mode_auto': '자동', 'disp.mode_picture': '이미지', 'disp.mode_video': '비디오',
    'disp.mode_hint': '비디오는 iPhone의 H.264를 그대로 전송해 브라우저에서 디코딩합니다. Wi‑Fi 대역폭 3~5배 절감, 어댑터 재인코딩 없음. 자동은 브라우저가 비디오를 디코딩하지 못할 때만 이미지(MJPEG)를 씁니다.',
    'video.nopicture': '이 휴대폰의 화면에는 비디오 방식이 필요하지만 이 브라우저는 지원하지 않습니다. 다른 브라우저를 사용하세요.',
    'video.autovideo': '어댑터에서 화면이 오지 않아 비디오 방식으로 바꿨습니다. 어댑터가 다시 시작되니 잠시 후 Wi-Fi에 다시 연결하세요.',
    'video.slow': '이 화질에서는 브라우저가 영상을 따라가지 못하고 있습니다. 화면이 끊기면 화면 메뉴에서 화질을 낮추거나 프레임 속도를 표준으로 바꿔 보세요.',
    'video.unsupported': '이 브라우저는 비디오를 지원하지 않습니다. 이미지 방식을 사용합니다.',
    'video.keyframe': '키 프레임을 기다리는 중…',
    'disp.fit': '화면 맞춤', 'disp.fit_contain': '맞춤', 'disp.fit_cover': '채우기', 'disp.fit_stretch': '늘이기',
    'disp.stats': '성능 오버레이', 'disp.stats_hint': '화면 위에 프레임 속도, 대역폭, 디코딩 시간을 표시합니다',
    'disp.session': '현재 CarPlay 해상도',

    'lang.title': '언어', 'lang.auto': '자동', 'lang.hint': '자동은 테슬라 브라우저 언어를 따릅니다.',

    'sys.online': '온라인 확인', 'sys.online_hint': '어댑터를 통한 인터넷 연결을 주기적으로 확인합니다',
    'sys.driver': '운전석 위치', 'sys.lhd': '왼쪽 운전석', 'sys.rhd': '오른쪽 운전석',
    'sys.car_name': 'iPhone에 표시될 차량 이름', 'sys.car_name_hint': 'iPhone에서 연결된 차량 이름으로 표시됩니다 (iOS 전용)',
    'sys.icon': 'iPhone에 표시될 차량 아이콘', 'sys.icon_default': '기본', 'sys.icon_custom': '사용자 지정',
    'sys.tesla_tm': 'Tesla 및 Tesla 로고는 미국 및 기타 국가에 등록된 Tesla, Inc.의 상표입니다.',
    'sys.mic_test': '마이크 테스트', 'sys.open_mic_test': '테스트 페이지 열기',

    'about.update': '소프트웨어 업데이트', 'about.check': '업데이트 확인', 'about.model': '모델',
    'about.fw': '펌웨어', 'about.hw': '하드웨어', 'about.uuid': 'UUID', 'about.reset': '공장 초기화',
    'about.reset_btn': '초기화', 'about.reset_confirm': '공장 설정으로 복원할까요? 모든 페어링과 설정이 삭제됩니다.',
    'about.latest': '최신 버전입니다.', 'about.new_version': '새 버전이 있습니다. 지금 업데이트할까요?',
    'about.update_ok': '업데이트가 완료되었습니다. 어댑터가 다시 시작됩니다.',
    'about.update_fail': '업데이트에 실패했습니다. 인터넷 연결을 확인한 후 다시 시도하세요.',
    'about.downloading': '다운로드 중', 'about.installing': '설치 중', 'about.keep_power': '재시작될 때까지 어댑터 전원을 유지하세요.',
    'about.net_error': '네트워크 문제가 발생했습니다. 연결을 확인한 후 새로고침할까요?',
    'about.ws_lost': '어댑터와 연결되어 있지 않습니다. 페이지를 새로고침할까요?',
    'home.update_avail': '새 업데이트가 있습니다 ({v})', 'home.update_view': '보기',
    'about.new_version_v': '새 버전 {v}을 설치할 수 있습니다. 현재 버전은 {cur}입니다.', 'about.notes_none': '변경 내용 정보가 없습니다.',
    'about.update_hint': '업데이트를 내려받아 어댑터에 설치한 뒤 어댑터가 다시 시작됩니다(약 5~6분). 끝날 때까지 어댑터 전원을 유지하세요.',
    'about.later': '나중에', 'about.update_now': '업데이트', 'about.new_short': '새 버전 {v}',
    'about.check_fail': '업데이트 정보를 가져오지 못했습니다. 인터넷 연결을 확인하세요.',

    'dlg.ok': '확인', 'dlg.cancel': '취소', 'dlg.save': '저장', 'dlg.reload': '새로고침', 'dlg.close': '닫기',
    'dlg.yes': '예', 'video.nosignal': 'iPhone에서 화면이 오지 않습니다',
    'video.backlist': '인증되지 않은 기기', 'video.touch_hint': '탭하여 조작',

    'stat.fps': 'fps', 'stat.kbps': 'kbit/s', 'stat.decode': '디코딩', 'stat.dropped': '드롭', 'stat.mode': '모드',
    // 26101701: takeover retry, decoder step-down, event log
    'home.retry_in': '{s}초 후 다시 연결', 'about.events': '최근 이벤트', 'about.events_hint': '연결, 화면 전환, 세션 재시작, 디코딩 경고 기록', 'about.events_show': '보기', 'about.events_none': '기록된 이벤트가 없습니다.', 'about.events_clear': '지우기',
    'video.loading': '영상 디코더 불러오는 중… (연결 대기)', 'video.transient': '영상 디코더를 준비하지 못했습니다(연결 또는 GPU 문제). 당분간 이미지 방식을 사용하고 10분 후 비디오를 다시 시도합니다.'
  };

  T.ja = {
    'nav.home': 'ホーム', 'nav.devices': 'デバイス', 'nav.cellular': 'モバイル通信', 'nav.wifi': 'Wi‑Fi',
    'nav.bluetooth': 'Bluetooth', 'nav.display': '画面', 'nav.language': '言語',
    'nav.system': 'システム', 'nav.about': '情報', 'nav.reload': 'ページを再読み込み',

    'home.title': 'CarPlay', 'home.subtitle': 'Tesla のためのワイヤレス CarPlay',
    'home.pair_title': 'iPhone をペアリング',
    'home.step1': 'iPhone の Bluetooth と Wi‑Fi をオンにします。',
    'home.step2': '設定 › Bluetooth で次のデバイスを選択します:',
    'home.step3': 'ペアリング要求を承認すると CarPlay が自動的に開始します。',
    'home.fullscreen': '全画面(Pレンジのみ)', 'home.fullscreen_hint': 'アドレスバーなしの表示は、TeslaではPレンジでのみ可能です。一瞬YouTubeが開き、このページへ進むか確認されます。',
    'home.bt_name': 'Bluetooth 名', 'home.show_qr': 'QR コードを表示', 'home.hide_qr': 'QR コードを隠す', 'home.reboot': 'アダプターを再起動', 'home.reboot_hint': 'アダプターを再起動します。CarPlay は約 1 分後に再接続します。', 'home.reboot_btn': '再起動', 'home.reboot_confirm': 'アダプターを再起動しますか？CarPlay は約 1 分後に再接続します。', 'home.usb': 'USB コンソール', 'home.usb_hint': 'USB-C ポートでノート PC にルートシェルを提供します。車内ではオフに。',
    'home.qr_hint': 'iPhone のカメラでスキャン', 'home.connecting': '接続中…',
    'home.waiting': 'iPhone を待っています', 'home.connected': 'iPhone 接続済み',
    'home.starting': 'CarPlay を開始中…', 'home.open_carplay': 'CarPlay を開く', 'home.car_ui': 'iPhone 接続済み · 設定',
    'home.elsewhere': '別の画面で CarPlay を使用中', 'home.use_here': 'この画面で使う',
    'home.reload_loop': 'ページを再読み込みしても反映されないため停止しました。アダプターを確認してから手動で再読み込みしてください。',
    'home.elsewhere_hint': 'アダプターは同時に 1 つの画面にしか接続できず、別のブラウザーが接続しました。この画面に戻しますか？',
    'home.open_settings': '設定', 'home.last_device': '最後に接続',

    'dev.auto': '自動接続', 'dev.auto_hint': '最後に接続した iPhone に自動で再接続します',
    'dev.paired': 'ペアリング済みの iPhone', 'dev.none': 'ペアリング済みの iPhone はありません',
    'dev.or_pair': 'または Bluetooth で新しい iPhone をペアリング:',
    'dev.connect': '接続', 'dev.disconnect': '切断', 'dev.forget': '削除',
    'dev.connected': '接続済み',

    'cell.dial': 'データ接続', 'cell.connected': '接続済み', 'cell.not_connected': '未接続',
    'cell.signal': '電波強度', 'cell.carrier': '通信事業者', 'cell.refresh': '更新',
    'cell.none': 'モバイル通信モジュールなし', 'cell.na': 'なし',

    'wifi.ssid': 'ネットワーク名', 'wifi.password': 'パスワード', 'wifi.show': '表示', 'wifi.hide': '隠す',
    'wifi.change_pw': 'パスワードを変更', 'wifi.channel': 'チャンネル', 'wifi.band24': '2.4 GHz', 'wifi.band5': '5 GHz',
    'wifi.auto': '自動', 'wifi.rec40': '40 MHz チャンネル、推奨', 'wifi.pw_title': 'ネットワークパスワードの設定', 'wifi.pw_new': '新しいパスワード',
    'wifi.pw_rule': '英数字 8〜11 文字。記号は使用できません。',
    'wifi.pw_changed': 'パスワードを変更しました。新しいパスワードで再接続してください:',
    'wifi.pw_warn': 'パスワードを変更すると、現在接続中のすべての機器が切断されます。',
    'wifi.channel_hint': 'チャンネルを変更するとホットスポットが一時的に再起動します。',

    'bt.name': 'Bluetooth 名', 'bt.modem': 'Bluetooth モデム',
    'bt.modem_hint': '内蔵 4G の代わりに、スマートフォンのモバイルデータを Bluetooth 経由で使用します。先にスマートフォンでインターネット共有と Bluetooth 共有をオンにしてください。スマートフォンはオンラインのままにする必要があります。',

    'disp.theme': '外観', 'disp.theme_light': 'ライト', 'disp.theme_dark': 'ダーク', 'disp.theme_auto': 'ナイトモードに従う',
    'disp.night': 'ナイトモード', 'disp.night_hint': 'iPhone に CarPlay をダーク表示で描画するよう要求します',
    'disp.night_sched': '自動ナイトモード', 'disp.night_off': 'オフ', 'disp.night_18': '18:00 – 06:00', 'disp.night_19': '19:00 – 07:00',
    'disp.res': '画質', 'disp.q_ultra': '超高解像度', 'disp.q_high': '高解像度', 'disp.q_balanced': 'バランス', 'disp.q_low': '低解像度', 'disp.q_ultralow': '超低解像度',
    'disp.res_hint': '高いほど鮮明でアイコンが小さく、Wi‑Fi とデコードの負荷が増えます。低いほどアイコンが大きく軽くなります。変更すると CarPlay が一瞬再接続します。自動では変わりません。',
    'disp.fps': 'フレームレート', 'disp.fps_standard': '標準', 'disp.fps_smooth': 'スムーズ',
    'disp.mode': '映像の転送方式', 'disp.mode_auto': '自動', 'disp.mode_picture': '画像', 'disp.mode_video': 'ビデオ',
    'disp.mode_hint': 'ビデオは iPhone の H.264 をそのまま送り、ブラウザでデコードします。Wi‑Fi 帯域を 3〜5 倍節約し、アダプターでの再エンコードもありません。自動はブラウザがビデオをデコードできない場合だけ画像（MJPEG）を使います。',
    'video.nopicture': 'このスマートフォンの映像にはビデオ方式が必要ですが、このブラウザは対応していません。別のブラウザをお使いください。',
    'video.autovideo': 'アダプターから映像が届かないため、ビデオ方式に切り替えました。アダプターが再起動するので、しばらくしてからWi-Fiに接続し直してください。',
    'video.slow': 'この画質ではブラウザが映像の処理に追いついていません。映像が途切れる場合は、画面メニューで画質を下げるか、フレームレートを標準にしてください。',
    'video.unsupported': 'このブラウザはビデオに対応していません。画像方式を使用します。',
    'video.keyframe': 'キーフレームを待っています…',
    'disp.fit': '画面の合わせ方', 'disp.fit_contain': 'フィット', 'disp.fit_cover': '全体に広げる', 'disp.fit_stretch': '引き伸ばす',
    'disp.stats': 'パフォーマンス表示', 'disp.stats_hint': '画面上にフレームレート・帯域・デコード時間を表示します',
    'disp.session': '現在の CarPlay 解像度',

    'lang.title': '言語', 'lang.auto': '自動', 'lang.hint': '自動は Tesla ブラウザの言語に従います。',

    'sys.online': 'オンライン確認', 'sys.online_hint': 'アダプター経由のインターネット接続を定期的に確認します',
    'sys.driver': '運転席の位置', 'sys.lhd': '左ハンドル', 'sys.rhd': '右ハンドル',
    'sys.car_name': 'iPhone に表示する車名', 'sys.car_name_hint': 'iPhone に接続中の車として表示されます（iOS のみ）',
    'sys.icon': 'iPhone に表示する車のアイコン', 'sys.icon_default': 'デフォルト', 'sys.icon_custom': 'カスタム',
    'sys.tesla_tm': 'Tesla および Tesla ロゴは、米国およびその他の国で登録された Tesla, Inc. の商標です。',
    'sys.mic_test': 'マイクテスト', 'sys.open_mic_test': 'テストページを開く',

    'about.update': 'ソフトウェアアップデート', 'about.check': 'アップデートを確認', 'about.model': 'モデル',
    'about.fw': 'ファームウェア', 'about.hw': 'ハードウェア', 'about.uuid': 'UUID', 'about.reset': '工場出荷時にリセット',
    'about.reset_btn': 'リセット', 'about.reset_confirm': '工場出荷時の設定に戻しますか？すべてのペアリングと設定が消去されます。',
    'about.latest': '最新の状態です。', 'about.new_version': '新しいバージョンがあります。今すぐ更新しますか？',
    'about.update_ok': '更新が完了しました。アダプターが再起動します。',
    'about.update_fail': '更新に失敗しました。インターネット接続を確認して再試行してください。',
    'about.downloading': 'ダウンロード中', 'about.installing': 'インストール中', 'about.keep_power': '再起動するまでアダプターの電源を切らないでください。',
    'about.net_error': 'ネットワークに問題があります。接続を確認して再読み込みしますか？',
    'about.ws_lost': 'アダプターに接続されていません。ページを再読み込みしますか？',
    'home.update_avail': '新しいアップデートがあります（{v}）', 'home.update_view': '表示',
    'about.new_version_v': '新しいバージョン {v} をインストールできます（現在 {cur}）。', 'about.notes_none': 'リリースノートはありません。',
    'about.update_hint': 'アップデートをダウンロードしてアダプターにインストールし、アダプターが再起動します（約 5〜6 分）。終わるまでアダプターの電源を切らないでください。',
    'about.later': '後で', 'about.update_now': 'アップデート', 'about.new_short': '新バージョン {v}',
    'about.check_fail': 'アップデート情報を取得できませんでした。インターネット接続を確認してください。',

    'dlg.ok': 'OK', 'dlg.cancel': 'キャンセル', 'dlg.save': '保存', 'dlg.reload': '再読み込み', 'dlg.close': '閉じる',
    'dlg.yes': 'はい', 'video.nosignal': 'iPhone から映像がありません',
    'video.backlist': '未承認のデバイス', 'video.touch_hint': 'タップして操作',

    'stat.fps': 'fps', 'stat.kbps': 'kbit/s', 'stat.decode': 'デコード', 'stat.dropped': 'ドロップ', 'stat.mode': 'モード',
    // 26101701: takeover retry, decoder step-down, event log
    'home.retry_in': '{s} 秒後に再接続', 'about.events': '最近のイベント', 'about.events_hint': '接続・画面の切り替え・セッション再開・デコード警告の記録', 'about.events_show': '表示', 'about.events_none': 'イベントはまだありません。', 'about.events_clear': '消去',
    'video.loading': '動画デコーダーを読み込み中…（接続待ち）', 'video.transient': '動画デコーダーを準備できませんでした（接続または GPU）。しばらく画像方式を使い、10 分後に動画を再試行します。'
  };



  var current = 'en';

  function normalize(tag) {
    if (!tag) return null;
    tag = String(tag);
    var low = tag.toLowerCase();
    if (low.indexOf('ko') === 0) return 'ko';
    if (low.indexOf('ja') === 0) return 'ja';
    if (low.indexOf('de') === 0) return 'de';
    if (low.indexOf('en') === 0) return 'en';
    return null;
  }

  /** Server lan index (0 zh-CN, 1 zh-TW, 2 en, 3 auto) to tag. */
  function fromServerIndex(i) {
    return ({ 2: 'en' })[i] || null;
  }

  /** Tag to server lan index. ko/ja have no server equivalent: use auto (3). */
  function toServerIndex(tag) {
    return ({ 'zh-CN': 0, 'zh-TW': 1, en: 2 })[tag] !== undefined ? ({ 'zh-CN': 0, 'zh-TW': 1, en: 2 })[tag] : 3;
  }

  function detect(serverIndex) {
    var stored = null;
    try { stored = localStorage.getItem('t2c.lang'); } catch (e) { /* ignore */ }
    if (!stored) return 'de';
    if (stored === 'auto') stored = null;
    if (stored && T[stored]) return stored;
    var nav = normalize(navigator.language || (navigator.languages && navigator.languages[0]));
    if (nav) return nav;
    var srv = fromServerIndex(serverIndex);
    return srv || 'de';
  }

  function t(key, vars) {
    var s = (T[current] && T[current][key]) || T.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return s;
  }

  function apply(root) {
    root = root || document;
    var nodes = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) el.setAttribute(attr, t(key));
      else el.textContent = t(key);
    }
    document.documentElement.setAttribute('lang', current);
  }

  function set(tag) {
    if (!T[tag]) tag = 'en';
    current = tag;
    try { localStorage.setItem('t2c.lang', tag); } catch (e) { /* ignore */ }
    apply();
  }

  function setAuto() {
    try { localStorage.setItem('t2c.lang', 'auto'); } catch (e) { /* ignore */ }
    current = detect();
    apply();
  }

  function isAuto() {
    try { var v = localStorage.getItem('t2c.lang'); return v === 'auto'; } catch (e) { return true; }
  }

  global.I18N = {
    LANGS: LANGS, NAMES: NAMES, t: t, apply: apply, set: set, setAuto: setAuto, isAuto: isAuto,
    detect: detect, normalize: normalize, fromServerIndex: fromServerIndex, toServerIndex: toServerIndex,
    get current() { return current; },
    init: function (serverIndex) { current = detect(serverIndex); apply(); return current; }
  };
})(window);
