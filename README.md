# Carlinkit T2C: CarPlay im Tesla-Browser, mit SIM-Modem und auf Deutsch

*[English below](#english)*

Fork von [taylor224/cpc200-t2c](https://github.com/taylor224/cpc200-t2c), dem die eigentliche
Arbeit zu verdanken ist (dessen Anleitung: [README-upstream.md](README-upstream.md)). Diese
Variante ist für den T2C mit eingebautem Mobilfunkmodem gedacht.

**Hier gibt es kein fertiges Image.** Es würde Software von Carlinkit enthalten. Ein Skript lädt
stattdessen das offizielle Update direkt bei Carlinkit und baut die Änderungen auf deinem Rechner ein.

> **Auf eigene Gefahr.** Inoffiziell, nicht von Carlinkit, Apple oder Tesla. Getestet auf genau
> einem Gerät: Hardware **1508** mit Modem **Neoway N58** und o2-SIM. Beim Flashen kann das Gerät
> unbrauchbar werden.

## Was anders ist
- Deutsche Oberfläche (auch Englisch, Koreanisch, Japanisch)
- Internet über die SIM im T2C bleibt nutzbar
- Die CarPlay-Seite ruft das iPhone nach dem Öffnen selbst an
- Android Auto ohne Verzerrung und ohne Neuverbinden bei jedem Laden der Seite ([Hinweise](#android-auto))
- WLAN-QR-Code für das iPhone
- Zusätzliche lokale Adresse `http://192.168.3.1:8080/` für Computer und iPhone
- Der Wächterdienst pausiert, solange ein Update geschrieben wird
- Online-Update des Ausgangsprojekts, Programm-Upload und Debug-Schalter sind entfernt

## Installieren

### 1. Passt dein Gerät?
Rechner mit dem WLAN des T2C verbinden (`AutoKit_…`, Werkspasswort `88888888`) und
`http://192.168.3.1/cgi-bin/index.cgi?id=host` öffnen. Bei `appver` muss **`.1508.`** stehen.
Bei jeder anderen Nummer: **nicht installieren.**

### 2. Image bauen (macOS oder Linux, mit Internet)
```
brew install squashfs                                        # macOS
sudo apt install git python3 curl rsync squashfs-tools xxd   # Debian/Ubuntu

git clone https://github.com/Twiederh/cpc200-t2c.git
cd cpc200-t2c
./build-n58.sh
```
Am Ende steht `Image ready: build/T2C-1508-N58-26123003.img`. Meldet das Skript `STOP`, hat
Carlinkit sein Update geändert. Dann wird nichts gebaut.

### 3. Aufspielen
T2C an eine **zuverlässige Stromquelle** anschließen, Rechner wieder mit seinem WLAN verbinden:
```
curl -F 'file=@build/T2C-1508-N58-26123003.img;filename=update.img' \
     'http://192.168.3.1/cgi-bin/index.cgi?id=upload'
```
Richtig ist die Antwort `{"code": 0, "msg": "upload successful"}`. Danach **fünf Minuten nicht
ausstecken**. Der T2C schreibt und startet von selbst neu.

### 4. Einrichten
1. Unter `http://192.168.3.1/` das WLAN-Passwort ändern (8 bis 11 Zeichen).
2. iPhone per Bluetooth mit `AutoKit_…` koppeln.
3. Tesla mit dem WLAN des T2C verbinden und `http://101.200.208.6/` öffnen, mit `http://` davor.
4. Für Internet über die SIM: auf der CarPlay-Seite „Internet über Bluetooth“ erst **ein-**, dann
   **ausschalten** und den T2C neu starten. Nach einem Zurücksetzen kann der Schalter „Aus“ zeigen, obwohl die Funktion an ist.

`101.200.208.6` ist nur im WLAN des T2C richtig. Im Internet gehört die Adresse einem fremden Server.

## Android Auto
Getestet mit einem Pixel 7a im Tesla und in einem Browser am Computer.

- Telefon per Bluetooth mit `AutoKit_…` koppeln, danach dieselbe Seite öffnen wie für CarPlay.
- Android Auto braucht die Übertragung **Video**. Mit „Einzelbilder“ bleibt das Bild schwarz, weil der
  Umwandler im T2C damit nicht zurechtkommt. Die Seite stellt nach etwa 10 Sekunden
  selbst um und bleibt dann bei „Video“, auch für CarPlay.
- **Beim Wechsel zwischen „Video“ und „Einzelbilder“ startet der T2C neu.** Das macht die Software von
  Carlinkit absichtlich. Das WLAN ist dann etwa eine halbe Minute weg.

## Ohne Adressleiste (ungetestet)
Im Tesla zeigt die Startseite den Knopf „Vollbild (nur in P)“. Er geht über YouTube, braucht Internet
und wirkt nach Berichten anderer nur in Parkstellung. **Im Auto ist er noch nicht ausprobiert.**

## Wenn etwas schiefgeht
**Alle vier Lichter blinken gleichzeitig:** Das Update wurde unterbrochen, das Rettungssystem läuft.
Eingesteckt lassen, mit dem WLAN verbinden, dessen Name auf `UDP` endet (Passwort `88888888`), und
Schritt 3 wiederholen. Danach sind die Einstellungen gelöscht.

**Zurück zum Original:** Schritt 3 mit `official-26110612.img` statt des gebauten Images.

**Gar kein WLAN mehr:** Rettung unter Windows mit PhoenixSuit, siehe
[Carlinkit](https://www.carlinkit.com/faq_detail/145.html) und [README-upstream.md](README-upstream.md).

---

# English

Fork of [taylor224/cpc200-t2c](https://github.com/taylor224/cpc200-t2c), who did the real work
(original guide: [README-upstream.md](README-upstream.md)). This variant targets the T2C with the
built-in cellular modem.

**There is no ready-made image here,** because it would contain Carlinkit's software. A script
downloads the official update from Carlinkit and applies the changes on your computer.

> **At your own risk.** Unofficial, not affiliated with Carlinkit, Apple or Tesla. Tested on exactly
> one device: hardware **1508** with a **Neoway N58** modem and an o2 Germany SIM. Flashing can
> brick the adapter.

## What is different
- German UI (also English, Korean, Japanese)
- Internet through the SIM in the T2C keeps working
- The CarPlay page calls the paired iPhone by itself after it is opened
- Android Auto without distortion and without a reconnect on every page load ([notes](#android-auto-notes))
- Wi-Fi QR code for the iPhone
- Extra local address `http://192.168.3.1:8080/` for computers and the iPhone
- The watchdog pauses while an update is being written
- The upstream online updater, program upload and debug switches are removed

## Install
1. **Check the device.** Join the T2C's Wi-Fi (`AutoKit_…`, factory password `88888888`) and open
   `http://192.168.3.1/cgi-bin/index.cgi?id=host`. `appver` must contain **`.1508.`**. Otherwise
   **do not install.**
2. **Build** on macOS or Linux, with internet access:
   ```
   brew install squashfs                                        # macOS
   sudo apt install git python3 curl rsync squashfs-tools xxd   # Debian/Ubuntu

   git clone https://github.com/Twiederh/cpc200-t2c.git
   cd cpc200-t2c
   ./build-n58.sh
   ```
   If the script says `STOP`, Carlinkit has changed its update and nothing is built.
3. **Flash.** Use a reliable power supply, join the T2C's Wi-Fi again:
   ```
   curl -F 'file=@build/T2C-1508-N58-26123003.img;filename=update.img' \
        'http://192.168.3.1/cgi-bin/index.cgi?id=upload'
   ```
   Expected: `{"code": 0, "msg": "upload successful"}`. **Do not unplug it for five minutes.**
4. **Set up.** Change the Wi-Fi password at `http://192.168.3.1/` (8 to 11 characters), pair the
   iPhone over Bluetooth, join the T2C's Wi-Fi in the Tesla and open `http://101.200.208.6/`.
   For internet through the SIM, switch "Internet over Bluetooth" on the CarPlay page **on** and
   then **off** again and restart the T2C: after a reset it can show "off" although it is on.

`101.200.208.6` is only right inside the T2C's Wi-Fi. On the internet it is someone else's server.

## Android Auto notes
Tested with a Pixel 7a in a Tesla and in a browser on a computer.

- Pair the phone with `AutoKit_…` over Bluetooth, then open the same page as for CarPlay.
- Android Auto needs the **Video** transport. With "Picture" the screen stays black, because the
  transcoder in the T2C cannot handle it. The page changes over by itself after about 10 seconds
  and then stays with Video, for CarPlay too.
- **The T2C restarts when you change between "Video" and "Picture".** Carlinkit's software does that on
  purpose. The Wi-Fi is gone for about half a minute.

## Without the address bar (untested)
In a Tesla the start page shows a "Fullscreen (Park only)" button. It goes through YouTube, needs internet
and, as others report, works only in Park. **It has not been tried in a car yet.**

## If something goes wrong
- **All four lights blink together:** the update was interrupted and the recovery system is running.
  Keep it plugged in, join the Wi-Fi whose name ends in `UDP` (password `88888888`) and repeat
  step 3. The settings are lost afterwards.
- **Back to stock:** step 3 with `official-26110612.img`.
- **No Wi-Fi at all:** PhoenixSuit on Windows, see
  [Carlinkit](https://www.carlinkit.com/faq_detail/145.html) and [README-upstream.md](README-upstream.md).

## Rights
The upstream project has no license, so this fork cannot grant one either. Carlinkit's firmware
belongs to Carlinkit.
