import type { Locale } from './translations';

export interface FlashGuideLocaleCopy {
  postPatchRenameLinkText: string;
  postPatchRenameJumpHint: string;
  preFlashWarningTitle: string;
  preFlashDisclaimer: string;
  preFlashRiskBullets: string[];
  preFlashPrepTitle: string;
  preFlashBootloaderTitle: string;
  preFlashBootloaderBody: string;
  preFlashMediaTitle: string;
  preFlashMediaBody: string;
  sectionKicker: string;
  sectionTitle: string;
  attributionNote: string;
  steps: string[];
  macSetupTitle: string;
  macSetupBody: string;
  troubleshootTitle: string;
  troubleshootBodyBeforeLink: string;
  readmeLinkLabel: string;
  readmeLinkSubnote: string;
}

export const FLASH_GUIDE_TRANSLATIONS: Record<Locale, FlashGuideLocaleCopy> = {
  en: {
    postPatchRenameLinkText: 'Rename to X1600FW.BIN, then follow the flashing guide below',
    postPatchRenameJumpHint: 'Jump to Denon Updater Flashing Guide ↓',
    preFlashWarningTitle: 'Flashing Firmware Can Permanently Brick Your Mixer',
    preFlashDisclaimer:
      'Proceed strictly at your own risk. Provided "as-is" with no warranty—the authors accept no responsibility for bricked mixers or any damage.',
    preFlashRiskBullets: [
      'Full flash erase (~30s): losing power mid-write prevents reboot and requires an external flash programmer to recover.',
      'Settings & presets reset to factory defaults—write them down or take photos beforehand.',
      'Pioneer note (whatmeansgithub): the original USB fix was tested on one DN-X1700 (macOS / Windows) and reported working by a DN-X1600 owner (the pioneer author does not own a DN-X1600).',
    ],
    preFlashPrepTitle: 'Resilient Bootloader & Pre-Flash Prep',
    preFlashBootloaderTitle: 'Strong Bootloader — Save Official Firmware Now',
    preFlashBootloaderBody:
      'The DN-X1600 bootloader is very resilient: even if the mixer freezes on the DENON opening screen after flashing and rebooting, you can still enter update mode and re-flash the official stock X1600FW.BIN. Download and keep a safe backup of Denon’s official firmware now before starting.',
    preFlashMediaTitle: 'Use Clean, Bad-Sector-Free Storage',
    preFlashMediaBody:
      'Always use a clean, reliable USB stick or SD card (via reader) with zero bad sectors—freshly formatted as FAT32 (MBR).',
    sectionKicker: 'Pioneer Guide · Courtesy of whatmeansgithub',
    sectionTitle: 'Flash with Denon’s Built-In Updater',
    attributionNote:
      'The flashing steps, Mac setup notes, and recovery warnings below are based on the original guide written by pioneer whatmeansgithub. The README link below opens whatmeansgithub’s GitHub repository.',
    steps: [
      'Copy the patched file to the root of a FAT32 USB stick (MBR partition table; a small-capacity stick is safest) and rename it strictly to X1600FW.BIN.',
      'Mixer OFF. Plug the USB stick into the rear USB-A port.',
      'Hold MIC 2 and DUCKING, turn the mixer ON, and keep holding until the display reads "Ver. UP".',
      'Press UTILITY. The display reads "Ver. UP PushClk" and scrolls between the old and new versions (both show 2000: the version number does not change). To cancel safely, power off the mixer here—nothing has been written yet.',
      'Press MIDI CLK. The display reads "Keep ON Ready" and a percentage. Do NOT touch anything until it displays "Complete" (~30 seconds). Use stable mains power.',
      'Power the mixer OFF, then back ON, and re-enter your personal settings.',
    ],
    macSetupTitle: 'Next: Configure for Mac',
    macSetupBody:
      'In Utility settings, set PC/MAC to MAC, USB Mode to USB B, and pick your sampling frequency (44.1, 48, or 96 kHz). Power-cycle the mixer (OFF then ON) every time you change PC/MAC or the sample rate. macOS follows the mixer’s sample rate automatically.',
    troubleshootTitle: 'If Something Goes Wrong',
    troubleshootBodyBeforeLink:
      'If an error code appears on the display, write it down and do NOT turn off the mixer immediately—the updater retries automatically. To revert to stock firmware, flash Denon’s original firmware named X1600FW.BIN using the exact same procedure. If the mixer displays nothing when powered on after an update, the flash chip must be reprogrammed with an external programmer—see pioneer whatmeansgithub’s README:',
    readmeLinkLabel: 'Open whatmeansgithub’s README (GitHub)',
    readmeLinkSubnote: 'External link to pioneer whatmeansgithub’s repository documentation',
  },

  ja: {
    postPatchRenameLinkText: '【X1600FW.BIN に改名して、後はこちらのガイドに従って】',
    postPatchRenameJumpHint: '下のフラッシュ手順ガイドへ移動 ↓',
    preFlashWarningTitle: 'ファームウェアのフラッシュはミキサーを永久に破壊する可能性があります',
    preFlashDisclaimer:
      'すべて自己責任で行ってください。本プロジェクトは無保証・現状渡しで提供され、文鎮化やその他の損傷について作成者は一切の責任を負いません。',
    preFlashRiskBullets: [
      '書き込み中（約30秒）にフラッシュ全体が消去されます。途中で電源が切れると再起動できなくなり、外部フラッシュプログラマーでの復旧が必要になります。',
      '本体設定やプリセットは工場出荷状態にリセットされます。事前にメモや写真で控えておいてください。',
      '先人（whatmeansgithub 氏）の検証記録：元の修正は DN-X1700（macOS / Windows）1台で検証され、DN-X1600 所有者1名から動作報告があります（先人著者は DN-X1600 実機を所有していません。技術詳細は下の README 参照）。',
    ],
    preFlashPrepTitle: '事前準備と安心ポイント',
    preFlashBootloaderTitle: '強力なブートローダー ＆ 公式パッチの事前保存',
    preFlashBootloaderBody:
      'DN-X1600 のブートローダーは非常に強力で、万が一書き換え後の再起動で DENON のオープニング画面から進まなくなっても、もう一度アップデートモードから公式ファームウェア（X1600FW.BIN）を書き戻せます。念のため、今のうちに公式パッチを手元に保存しておいてください。',
    preFlashMediaTitle: 'クリーンで不良セクターのないメディアを使用',
    preFlashMediaBody:
      '書き換えには、キレイにフォーマットされた故障セクター（不良セクター）のない USB メモリや SD カード（FAT32 / MBR）を使用してください。',
    sectionKicker: '先人ガイド · whatmeansgithub 氏の注意書きより引用',
    sectionTitle: 'デノンのアップデーターでフラッシュしてください',
    attributionNote:
      '以下のフラッシュ手順・Mac設定・トラブル時の注意書きは、先人 whatmeansgithub 氏がまとめてくださったガイドに基づいています。文末の README リンクも先人 whatmeansgithub 氏の GitHub リポジトリへ移動します。',
    steps: [
      'FAT32 USB スティック（MBR パーティションテーブル；小容量のスティックが最も安全です）のルートにコピーし、ファイル名を必ず X1600FW.BIN に改名してそのまま置いておきます。',
      'ミキサーを電源オフにし、USB スティックを背面の USB-A ポートに差し込みます。',
      'MIC 2 と DUCKING ボタンを押したままミキサーの電源を入れ、ディスプレイに「Ver. UP」と表示されるまで押し続けます。',
      'UTILITY を押します。ディスプレイに「Ver. UP PushClk」と表示され、旧バージョンと新バージョンが交互にスクロール表示されます（どちらも 2000 表示で番号は変わりません）。安全にキャンセルしたい場合はここで電源を切ってください（この時点ではまだ何も書き込まれていません）。',
      'MIDI CLK を押します。ディスプレイに「Keep ON Ready」とパーセンテージが表示されます。「Complete（完了）」と表示されるまで何も触らないでください！（約30秒）。安定した主電源を使用してください。',
      'ミキサーの電源をオフにしてから再度オンにし、各種設定を再入力します。',
    ],
    macSetupTitle: '次に、Mac 用に設定します',
    macSetupBody:
      'ユーティリティ設定で PC/MAC を MAC、USB モードを USB B に設定し、サンプリング周波数（44.1 / 48 / 96 kHz）を選択します。PC/MAC またはサンプルレートを変更するたびにミキサーの電源を入れ直してください。macOS はミキサーのサンプルレートに自動で追従します。',
    troubleshootTitle: '■ 何か問題が起こったら',
    troubleshootBodyBeforeLink:
      'ディスプレイにエラーコードが表示された場合はそれを書き留め、すぐにミキサーの電源を切らないでください（アップデーターが自動的に再試行します）。オリジナルのファームウェアに戻すには、Denon の公式オリジナルを X1600FW.BIN にして同じ方法でフラッシュします。アップデート後の電源投入時にミキサーに何も表示されない場合は、フラッシュチップを外部プログラマーで再プログラムする必要があります。先人 whatmeansgithub 氏の README を参照してください：',
    readmeLinkLabel: '先人 whatmeansgithub 氏の README を開く（GitHub）',
    readmeLinkSubnote: '※先人 whatmeansgithub 氏の公式リポジトリ内 README への外部リンクです',
  },

  es: {
    postPatchRenameLinkText: 'Renombra el archivo a X1600FW.BIN y sigue esta guía de flasheo',
    postPatchRenameJumpHint: 'Ir a la guía de actualización Denon ↓',
    preFlashWarningTitle: 'Flashear el firmware puede dañar permanentemente tu mixer',
    preFlashDisclaimer:
      'Hazlo estrictamente bajo tu propia responsabilidad. Este proyecto se ofrece «tal cual» sin garantía y los autores no asumen responsabilidad por equipos dañados.',
    preFlashRiskBullets: [
      'Borrado completo (~30 s): perder la corriente durante la escritura impide el arranque y exige un programador flash externo para recuperarlo.',
      'Los ajustes y presets vuelven a valores de fábrica; anótalos o toma fotos antes de empezar.',
      'Nota del pionero (whatmeansgithub): la corrección original se probó en un DN-X1700 (macOS / Windows) y un propietario de DN-X1600 confirmó su funcionamiento (el autor original no posee un DN-X1600).',
    ],
    preFlashPrepTitle: 'Bootloader resistente y preparación previa',
    preFlashBootloaderTitle: 'Bootloader sólido — Guarda el firmware oficial ahora',
    preFlashBootloaderBody:
      'El bootloader del DN-X1600 es muy resistente: incluso si tras flashear el mixer se queda congelado en la pantalla de inicio DENON, todavía puedes volver a flashear el firmware oficial X1600FW.BIN. Descarga y guarda desde ahora una copia del firmware oficial.',
    preFlashMediaTitle: 'Usa medios limpios y sin sectores defectuosos',
    preFlashMediaBody:
      'Utiliza siempre una memoria USB o tarjeta SD limpia, saludable y sin sectores defectuosos (formateada en FAT32 / MBR).',
    sectionKicker: 'Guía del pionero · Cortesía de whatmeansgithub',
    sectionTitle: 'Flashea con el actualizador integrado de Denon',
    attributionNote:
      'Las instrucciones de flasheo, configuración de Mac y advertencias de recuperación provienen de la guía original del pionero whatmeansgithub. El enlace README abre el repositorio GitHub de whatmeansgithub.',
    steps: [
      'Copia el archivo parcheado en la raíz de una memoria USB FAT32 (tabla MBR; una unidad pequeña es más segura) y renómbralo exactamente a X1600FW.BIN.',
      'Mixer APAGADO. Conecta el USB en el puerto USB-A trasero.',
      'Mantén pulsados MIC 2 y DUCKING, enciende el mixer y suéltalos cuando la pantalla muestre "Ver. UP".',
      'Pulsa UTILITY. La pantalla mostrará "Ver. UP PushClk" y alternará la versión antigua y nueva (ambas 2000: el número no cambia). Para cancelar sin riesgo, apaga el mixer aquí; aún no se ha escrito nada.',
      'Pulsa MIDI CLK. Verás "Keep ON Ready" y un porcentaje. ¡No toques nada hasta que muestre "Complete" (~30 s)! Usa corriente eléctrica estable.',
      'Apaga el mixer, vuelve a encenderlo y configura tus ajustes de nuevo.',
    ],
    macSetupTitle: 'Después: configurar para Mac',
    macSetupBody:
      'En Utility, ajusta PC/MAC a MAC, USB Mode a USB B y elige la frecuencia (44.1, 48 o 96 kHz). Apaga y enciende el mixer cada vez que cambies PC/MAC o la frecuencia. macOS sigue automáticamente la frecuencia del mixer.',
    troubleshootTitle: 'Si ocurre algún problema',
    troubleshootBodyBeforeLink:
      'Si aparece un código de error, anótalo y NO apagues el mixer de inmediato; el actualizador reintenta automáticamente. Para volver al firmware original, flashea el archivo original de Denon renombrado como X1600FW.BIN con el mismo método. Si la pantalla queda en blanco al encender tras actualizar, habrá que reprogramar el chip flash con un programador externo — consulta el README del pionero whatmeansgithub:',
    readmeLinkLabel: 'Abrir el README de whatmeansgithub (GitHub)',
    readmeLinkSubnote: 'Enlace externo a la documentación original del pionero whatmeansgithub',
  },

  de: {
    postPatchRenameLinkText: 'In X1600FW.BIN umbenennen und dann dieser Flash-Anleitung folgen',
    postPatchRenameJumpHint: 'Zur Denon-Updater-Anleitung springen ↓',
    preFlashWarningTitle: 'Das Flashen der Firmware kann den Mixer dauerhaft beschädigen',
    preFlashDisclaimer:
      'Nutzung ausschließlich auf eigenes Risiko. Dieses Projekt wird ohne Gewährleistung „wie besehen“ bereitgestellt; die Autoren übernehmen keine Haftung für defekte Mixer oder sonstige Schäden.',
    preFlashRiskBullets: [
      'Komplette Flash-Löschung (~30 Sek.): Ein Stromausfall während des Schreibens verhindert den Neustart — Rettung nur per externem Flash-Programmer.',
      'Alle Einstellungen und Presets werden auf Werkseinstellungen zurückgesetzt — vorher notieren oder fotografieren.',
      'Pionier-Hinweis (whatmeansgithub): Der ursprüngliche Fix wurde an einem DN-X1700 (macOS / Windows) getestet und von einem DN-X1600-Besitzer als funktionierend gemeldet (der Pionier-Autor besitzt keinen DN-X1600).',
    ],
    preFlashPrepTitle: 'Robuster Bootloader & Vorbereitung',
    preFlashBootloaderTitle: 'Starker Bootloader — Original-Firmware jetzt sichern',
    preFlashBootloaderBody:
      'Der Bootloader des DN-X1600 ist äußerst robust: Selbst wenn der Mixer nach dem Flashen beim DENON-Startbildschirm hängen bleibt, lässt sich die offizielle Original-Firmware (X1600FW.BIN) erneut flashen. Speichere dir unbedingt jetzt schon eine Kopie der offiziellen Firmware.',
    preFlashMediaTitle: 'Saubere Medien ohne defekte Sektoren verwenden',
    preFlashMediaBody:
      'Verwende ausschließlich einen sauberen, zuverlässigen USB-Stick oder eine SD-Karte ohne defekte Sektoren (frisch als FAT32 / MBR formatiert).',
    sectionKicker: 'Pionier-Anleitung · Von whatmeansgithub',
    sectionTitle: 'Mit dem eingebauten Denon-Updater flashen',
    attributionNote:
      'Die folgenden Flash-Schritte, Mac-Einstellungen und Sicherheitshinweise stammen ursprünglich vom Pionier whatmeansgithub. Der README-Link unten führt direkt zum GitHub-Repository von whatmeansgithub.',
    steps: [
      'Kopiere die gepatchte Datei ins Hauptverzeichnis eines FAT32-USB-Sticks (MBR-Partitionstabelle; kleine Sticks sind am sichersten) und benenne sie exakt in X1600FW.BIN um.',
      'Mixer AUS. Stecke den USB-Stick in den hinteren USB-A-Anschluss.',
      'Halte MIC 2 und DUCKING gedrückt, schalte den Mixer EIN und halte weiter, bis im Display „Ver. UP“ erscheint.',
      'Drücke UTILITY. Das Display zeigt „Ver. UP PushClk“ und wechselt zwischen alter und neuer Version (beide 2000: die Versionsnummer ändert sich nicht). Zum sicheren Abbrechen hier ausschalten — noch wurde nichts geschrieben.',
      'Drücke MIDI CLK. Das Display zeigt „Keep ON Ready“ und eine Prozentzahl. Nichts berühren, bis „Complete“ erscheint (~30 Sekunden)! Stabile Stromversorgung verwenden.',
      'Mixer ausschalten, wieder einschalten und deine Einstellungen neu eingeben.',
    ],
    macSetupTitle: 'Danach: Für Mac einrichten',
    macSetupBody:
      'In den Utility-Einstellungen PC/MAC auf MAC, USB-Modus auf USB B stellen und die Abtastrate wählen (44,1 / 48 / 96 kHz). Bei jeder Änderung von PC/MAC oder Abtastrate den Mixer aus- und wieder einschalten. macOS folgt der Mixer-Rate automatisch.',
    troubleshootTitle: 'Falls ein Problem auftritt',
    troubleshootBodyBeforeLink:
      'Falls ein Fehlercode erscheint, notiere ihn und schalte den Mixer NICHT sofort aus — der Updater versucht es automatisch erneut. Zur Rückkehr zur Original-Firmware flashe die originale Denon-Datei als X1600FW.BIN auf demselben Weg. Bleibt das Display nach dem Update komplett dunkel, muss der Flash-Chip extern neu programmiert werden — siehe das README des Pioniers whatmeansgithub:',
    readmeLinkLabel: 'whatmeansgithub README öffnen (GitHub)',
    readmeLinkSubnote: 'Externer Link zur Original-Dokumentation des Pioniers whatmeansgithub',
  },

  fr: {
    postPatchRenameLinkText: 'Renommez en X1600FW.BIN puis suivez le guide de flash ci-dessous',
    postPatchRenameJumpHint: 'Aller au guide de mise à jour Denon ↓',
    preFlashWarningTitle: 'Flasher le firmware peut rendre votre table définitivement inutilisable',
    preFlashDisclaimer:
      'Procédez uniquement à vos risques et périls. Ce projet est fourni « tel quel » sans garantie ; les auteurs déclinent toute responsabilité en cas de panne ou de dommage.',
    preFlashRiskBullets: [
      'Effacement complet (~30 s) : toute coupure de courant pendant l’écriture empêche le redémarrage et impose un programmateur flash externe.',
      'Vos réglages et presets sont réinitialisés aux paramètres d’usine : notez-les ou prenez-les en photo avant.',
      'Note du pionnier (whatmeansgithub) : le correctif initial a été testé sur un DN-X1700 (macOS / Windows) et confirmé fonctionnel par un propriétaire de DN-X1600 (l’auteur initial ne possède pas de DN-X1600).',
    ],
    preFlashPrepTitle: 'Bootloader robuste & préparation',
    preFlashBootloaderTitle: 'Bootloader résilient — Sauvegardez le firmware officiel dès maintenant',
    preFlashBootloaderBody:
      'Le bootloader du DN-X1600 est très solide : même si la table reste bloquée sur l’écran d’accueil DENON après redémarrage, vous pouvez toujours reflasher le firmware officiel X1600FW.BIN. Conservez dès maintenant une sauvegarde du fichier officiel Denon.',
    preFlashMediaTitle: 'Utilisez un support sain, sans secteurs défectueux',
    preFlashMediaBody:
      'Utilisez impérativement une clé USB ou une carte SD propre et fiable, sans secteurs défectueux (formatée en FAT32 / MBR).',
    sectionKicker: 'Guide du pionnier · Grâce à whatmeansgithub',
    sectionTitle: 'Flasher avec l’utilitaire intégré de Denon',
    attributionNote:
      'Les étapes de flash, le réglage Mac et les consignes de secours ci-dessous reprennent le guide original rédigé par le pionnier whatmeansgithub. Le lien README ouvre directement le dépôt GitHub de whatmeansgithub.',
    steps: [
      'Copiez le fichier patché à la racine d’une clé USB FAT32 (table MBR ; une petite clé est plus sûre) et renommez-le exactement en X1600FW.BIN.',
      'Table ÉTEINTE. Branchez la clé sur le port USB-A arrière.',
      'Maintenez MIC 2 et DUCKING, allumez la table et maintenez jusqu’à ce que l’écran affiche « Ver. UP ».',
      'Appuyez sur UTILITY. L’écran affiche « Ver. UP PushClk » puis fait défiler l’ancienne et la nouvelle version (toutes deux 2000 : le numéro ne change pas). Pour annuler sans risque, éteignez ici : rien n’a encore été écrit.',
      'Appuyez sur MIDI CLK. L’écran affiche « Keep ON Ready » et un pourcentage. Ne touchez à rien jusqu’à « Complete » (~30 secondes) ! Utilisez une alimentation secteur stable.',
      'Éteignez puis rallumez la table et saisissez à nouveau vos réglages.',
    ],
    macSetupTitle: 'Ensuite : configurer pour Mac',
    macSetupBody:
      'Dans Utility, réglez PC/MAC sur MAC, le mode USB sur USB B et choisissez la fréquence (44,1 / 48 / 96 kHz). Redémarrez la table (OFF puis ON) à chaque changement de PC/MAC ou de fréquence. macOS suit automatiquement la fréquence de la table.',
    troubleshootTitle: 'En cas de problème',
    troubleshootBodyBeforeLink:
      'Si un code d’erreur s’affiche, notez-le et n’éteignez PAS la table immédiatement : le programme réessaie automatiquement. Pour revenir au firmware d’origine, flashez l’original Denon renommé en X1600FW.BIN de la même manière. Si rien ne s’affiche au redémarrage après la mise à jour, la puce flash devra être reprogrammée avec un programmateur externe — consultez le README du pionnier whatmeansgithub :',
    readmeLinkLabel: 'Ouvrir le README de whatmeansgithub (GitHub)',
    readmeLinkSubnote: 'Lien externe vers la documentation originale du pionnier whatmeansgithub',
  },

  zh: {
    postPatchRenameLinkText: '【请重命名为 X1600FW.BIN，然后按下方刷机指南操作】',
    postPatchRenameJumpHint: '跳转到下方 Denon 刷机步骤 ↓',
    preFlashWarningTitle: '刷写固件可能会导致混音台永久损坏（变砖）',
    preFlashDisclaimer:
      '请完全自担风险进行操作。本项目按“现状”提供且无任何担保，作者对设备变砖或其他损坏不承担任何责任。',
    preFlashRiskBullets: [
      '刷写过程（约 30 秒）会擦除整个闪存芯片；若中途断电将无法开机，只能使用外部编程器救砖。',
      '所有设置和预设都会恢复出厂默认，请提前记录或拍照保存。',
      '先驱验证说明（whatmeansgithub）：原版修复已在 1 台 DN-X1700（macOS / Windows）上测试通过，并有 1 位 DN-X1600 机主反馈可用（先驱作者本人没有 DN-X1600 实机）。',
    ],
    preFlashPrepTitle: '刷机前准备与安心提示',
    preFlashBootloaderTitle: '强健的引导程序 · 请立刻备份官方原版固件',
    preFlashBootloaderBody:
      'DN-X1600 的 Bootloader 非常强健：即使刷写重启后卡在 DENON 开机画面无法继续，依然可以再次进入更新模式刷回官方固件（X1600FW.BIN）。请务必趁现在先保存好 Denon 官方原版固件备份。',
    preFlashMediaTitle: '使用干净、无坏道的存储介质',
    preFlashMediaBody:
      '请务必使用状态良好、无坏扇区的干净 U 盘或 SD 卡（配合读卡器），并格式化为 FAT32（MBR）。',
    sectionKicker: '先驱指南 · 引自 whatmeansgithub 的原始说明',
    sectionTitle: '使用 Denon 内置更新程序刷入',
    attributionNote:
      '以下刷机步骤、Mac 设置及故障提醒均整理自先驱 whatmeansgithub 撰写的原版说明，文末的 README 链接直接指向 whatmeansgithub 的 GitHub 仓库。',
    steps: [
      '将打好补丁的文件复制到 FAT32 格式 U 盘根目录（MBR 分区表；小容量 U 盘最稳妥），并将文件名严格改名为 X1600FW.BIN。',
      '关闭混音台电源，将 U 盘插入背面 USB-A 接口。',
      '同时按住 MIC 2 和 DUCKING 键打开电源，一直按住直到屏幕显示 “Ver. UP”。',
      '按下 UTILITY。屏幕显示 “Ver. UP PushClk” 并滚动显示新旧版本号（两者均显示 2000，版本号不变）。若想安全取消，可在此处直接关机，此时尚未写入任何数据。',
      '按下 MIDI CLK。屏幕显示 “Keep ON Ready” 和进度百分比。显示 “Complete” 之前切勿触碰任何按键！（约 30 秒），请确保市电稳定。',
      '关闭混音台电源再重新开机，重新输入个人设置即可。',
    ],
    macSetupTitle: '接下来：为 Mac 进行设置',
    macSetupBody:
      '在 Utility 设置中将 PC/MAC 设为 MAC，USB 模式设为 USB B，并选择采样率（44.1 / 48 / 96 kHz）。每次更改 PC/MAC 或采样率后，请关闭并重启混音台电源。macOS 会自动跟随混音台的采样率。',
    troubleshootTitle: '■ 如果发生异常',
    troubleshootBodyBeforeLink:
      '如果屏幕出现错误代码，请先记下并不要立刻关机，更新程序会自动重试。如需恢复原厂固件，将 Denon 官方原版改名为 X1600FW.BIN 按同样步骤刷入即可。若更新后开机屏幕无任何显示，则需要使用外部编程器重新烧录闪存芯片，请参阅先驱 whatmeansgithub 的 README：',
    readmeLinkLabel: '打开先驱 whatmeansgithub 的 README（GitHub）',
    readmeLinkSubnote: '指向先驱 whatmeansgithub 仓库说明文档的外部链接',
  },

  ko: {
    postPatchRenameLinkText: '【X1600FW.BIN 으로 이름을 바꾼 뒤 아래 가이드를 따라주세요】',
    postPatchRenameJumpHint: '아래 Denon 플래싱 가이드로 이동 ↓',
    preFlashWarningTitle: '펌웨어 플래싱은 믹서를 영구적으로 손상시킬 수 있습니다',
    preFlashDisclaimer:
      '모든 과정은 본인 책임하에 진행하세요. 본 프로젝트는 보증 없이 있는 그대로 제공되며, 벽돌 현상이나 기타 손상에 대해 제작자는 책임을 지지 않습니다.',
    preFlashRiskBullets: [
      '플래싱 중(약 30초) 플래시 칩 전체가 지워집니다. 도중에 전원이 끊기면 부팅되지 않으며 외부 플래시 프로그래머로만 복구할 수 있습니다.',
      '모든 설정과 프리셋이 공장 초기화되므로 미리 메모하거나 사진으로 기록해 두세요.',
      '선구자 검증 기록(whatmeansgithub): 원래 수정은 DN-X1700 1대(macOS / Windows)에서 테스트되었으며, DN-X1600 소유자 1명이 정상 작동을 보고했습니다(선구자 작성자는 DN-X1600 실기를 보유하고 있지 않습니다).',
    ],
    preFlashPrepTitle: '튼튼한 부트로더 & 사전 준비',
    preFlashBootloaderTitle: '강력한 부트로더 — 지금 공식 펌웨어를 백업해 두세요',
    preFlashBootloaderBody:
      'DN-X1600의 부트로더는 매우 강력해서, 플래싱 후 재부팅 시 DENON 오프닝 화면에서 멈추더라도 다시 업데이트 모드로 들어가 공식 순정 펌웨어(X1600FW.BIN)를 덮어쓸 수 있습니다. 만약을 대비해 지금 미리 공식 펌웨어를 안전하게 보관해 두세요.',
    preFlashMediaTitle: '깨끗하고 배드 섹터가 없는 저장 매체 사용',
    preFlashMediaBody:
      '반드시 깨끗하게 포맷되고 배드 섹터(불량 섹터)가 없는 정상적인 USB 메모리나 SD 카드(FAT32 / MBR)를 사용하세요.',
    sectionKicker: '선구자 가이드 · whatmeansgithub 님의 안내 인용',
    sectionTitle: 'Denon 내장 업데이터로 플래싱하세요',
    attributionNote:
      '아래 플래싱 절차, Mac 설정 및 문제 해결 안내는 선구자 whatmeansgithub 님이 작성한 원문 가이드를 바탕으로 하며, 하단 README 링크 역시 whatmeansgithub 님의 GitHub 저장소로 연결됩니다.',
    steps: [
      '패치된 파일을 FAT32 USB 메모리(MBR 파티션 테이블; 저용량 USB가 가장 안전함)의 루트에 복사하고, 파일 이름을 반드시 X1600FW.BIN 으로 변경해 둡니다.',
      '믹서 전원을 끈 상태에서 후면 USB-A 포트에 USB를 꽂습니다.',
      'MIC 2 와 DUCKING 버튼을 누른 채 전원을 켜고, 디스플레이에 "Ver. UP"이 표시될 때까지 유지합니다.',
      'UTILITY 를 누릅니다. 화면에 "Ver. UP PushClk"가 표시되며 이전/새 버전이 스크롤됩니다(둘 다 2000으로 버전 번호는 바뀌지 않습니다). 안전하게 취소하려면 여기서 전원을 끄세요 — 아직 아무것도 기록되지 않았습니다.',
      'MIDI CLK 를 누릅니다. 화면에 "Keep ON Ready"와 퍼센트가 표시됩니다. "Complete"가 나올 때까지 아무것도 만지지 마세요!(약 30초). 안정적인 전원을 사용하세요.',
      '믹서 전원을 껐다가 다시 켠 뒤 개인 설정을 다시 입력합니다.',
    ],
    macSetupTitle: '다음: Mac용 설정',
    macSetupBody:
      'Utility 설정에서 PC/MAC을 MAC으로, USB 모드를 USB B로 설정하고 샘플레이트(44.1 / 48 / 96 kHz)를 선택하세요. PC/MAC이나 샘플레이트를 바꿀 때마다 믹서 전원을 껐다 켜야 합니다. macOS는 믹서의 샘플레이트를 자동으로 따릅니다.',
    troubleshootTitle: '■ 문제가 발생했을 때',
    troubleshootBodyBeforeLink:
      '화면에 오류 코드가 나타나면 적어 두고 즉시 전원을 끄지 마세요(업데이터가 자동으로 재시도합니다). 순정 펌웨어로 되돌리려면 Denon 공식 원본을 X1600FW.BIN 이름으로 동일하게 플래싱하면 됩니다. 업데이트 후 전원을 켰을 때 화면에 아무것도 표시되지 않으면 외부 프로그래머로 플래시 칩을 재프로그래밍해야 합니다. 선구자 whatmeansgithub 님의 README를 참고하세요:',
    readmeLinkLabel: '선구자 whatmeansgithub 님의 README 열기 (GitHub)',
    readmeLinkSubnote: '선구자 whatmeansgithub 님의 공식 저장소 README 외부 링크',
  },
};
