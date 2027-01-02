"use strict";

// Translations. The key is the Ukrainian text from the page; values follow the order of LANGS.
const LANGS = ["en", "pl", "de", "es", "fr"];
const I18N = {
  // Page
  "Dark List Sign: підпис і фон для тату-ескізів онлайн": ["Dark List Sign: add a signature and background to tattoo sketches online", "Dark List Sign: podpis i tło do szkiców tatuaży online", "Dark List Sign: Signatur und Hintergrund für Tattoo-Skizzen online", "Dark List Sign: firma y fondo para bocetos de tatuajes en línea", "Dark List Sign : signature et fond pour croquis de tatouage en ligne"],
  "Мої ескізи": ["My sketches", "Moje szkice", "Meine Skizzen", "Mis bocetos", "Mes croquis"],
  "Додати папку": ["Add folder", "Dodaj folder", "Ordner hinzufügen", "Añadir carpeta", "Ajouter un dossier"],
  "Додати фото": ["Add photos", "Dodaj zdjęcia", "Fotos hinzufügen", "Añadir fotos", "Ajouter des photos"],
  "Прибрати цей": ["Remove this", "Usuń ten", "Diese entfernen", "Quitar este", "Retirer celui-ci"],
  "Прибрати всі": ["Remove all", "Usuń wszystkie", "Alle entfernen", "Quitar todos", "Tout retirer"],
  "Зберегти вибрані": ["Save selected", "Zapisz wybrane", "Auswahl speichern", "Guardar selección", "Enregistrer la sélection"],
  "Видалити вибрані": ["Delete selected", "Usuń wybrane", "Auswahl löschen", "Eliminar selección", "Supprimer la sélection"],
  "Попередній перегляд. Стрілки рухають ескіз, Shift зі стрілками рухає підпис.": ["Preview. Arrow keys move the sketch, Shift with arrow keys moves the signature.", "Podgląd. Strzałki przesuwają szkic, Shift ze strzałkami przesuwa podpis.", "Vorschau. Pfeiltasten bewegen die Skizze, Umschalt mit Pfeiltasten bewegt die Signatur.", "Vista previa. Las flechas mueven el boceto; Mayús con las flechas mueve la firma.", "Aperçu. Les flèches déplacent le croquis, Maj avec les flèches déplace la signature."],
  "Попередній ескіз": ["Previous sketch", "Poprzedni szkic", "Vorherige Skizze", "Boceto anterior", "Croquis précédent"],
  "Наступний ескіз": ["Next sketch", "Następny szkic", "Nächste Skizze", "Boceto siguiente", "Croquis suivant"],
  "Мова": ["Language", "Język", "Sprache", "Idioma", "Langue"],

  // Background and look
  "Фон і формат": ["Background and format", "Tło i format", "Hintergrund und Format", "Fondo y formato", "Fond et format"],
  "Завантажити свій фон": ["Upload your background", "Dodaj własne tło", "Eigenen Hintergrund laden", "Subir tu fondo", "Importer ton fond"],
  "Змінити фон": ["Change background", "Zmień tło", "Hintergrund ändern", "Cambiar fondo", "Changer le fond"],
  "Прибрати фон": ["Remove background", "Usuń tło", "Hintergrund entfernen", "Quitar fondo", "Retirer le fond"],
  "Формат": ["Format", "Format", "Format", "Formato", "Format"],
  "Сторіс, 9:16": ["Story, 9:16", "Relacja, 9:16", "Story, 9:16", "Historia, 9:16", "Story, 9:16"],
  "Пост, 4:5": ["Post, 4:5", "Post, 4:5", "Beitrag, 4:5", "Publicación, 4:5", "Publication, 4:5"],
  "Квадрат, 1:1": ["Square, 1:1", "Kwadrat, 1:1", "Quadrat, 1:1", "Cuadrado, 1:1", "Carré, 1:1"],
  "Вигляд ескізу": ["Sketch look", "Wygląd szkicu", "Aussehen der Skizze", "Aspecto del boceto", "Aspect du croquis"],
  "Як накласти на фон": ["How to place it on the background", "Jak nałożyć na tło", "Wie auf den Hintergrund legen", "Cómo ponerlo sobre el fondo", "Comment le poser sur le fond"],
  "Прибрати білий папір": ["Remove white paper", "Usuń biały papier", "Weißes Papier entfernen", "Quitar el papel blanco", "Retirer le papier blanc"],
  "Білі лінії для темного фону": ["White lines for a dark background", "Białe linie na ciemne tło", "Weiße Linien für dunklen Hintergrund", "Líneas blancas para fondo oscuro", "Lignes blanches pour fond sombre"],
  "Залишити фото як є": ["Keep the photo as it is", "Zostaw zdjęcie bez zmian", "Foto unverändert lassen", "Dejar la foto como está", "Garder la photo telle quelle"],
  "Сила очищення паперу": ["Paper removal strength", "Siła usuwania papieru", "Stärke der Papierentfernung", "Intensidad de limpieza del papel", "Intensité du nettoyage du papier"],

  // Signature
  "Підпис": ["Signature", "Podpis", "Signatur", "Firma", "Signature"],
  "Назва або ім'я": ["Studio or artist name", "Nazwa lub imię", "Studio oder Name", "Nombre o estudio", "Nom ou studio"],
  "Наприклад, Ink Studio": ["For example, Ink Studio", "Na przykład Ink Studio", "Zum Beispiel Ink Studio", "Por ejemplo, Ink Studio", "Par exemple, Ink Studio"],
  "Нік": ["Username", "Nick", "Nutzername", "Usuario", "Pseudo"],
  "@твій_нік": ["@your_username", "@twoj_nick", "@dein_name", "@tu_usuario", "@ton_pseudo"],
  "Шрифт назви": ["Name font", "Czcionka nazwy", "Schrift des Namens", "Fuente del nombre", "Police du nom"],
  "Кирилиця і латиниця": ["Cyrillic and Latin", "Cyrylica i alfabet łaciński", "Kyrillisch und Lateinisch", "Cirílico y latino", "Cyrillique et latin"],
  "Лише латиниця": ["Latin only", "Tylko alfabet łaciński", "Nur Lateinisch", "Solo latino", "Latin uniquement"],
  "Класичний": ["Classic", "Klasyczna", "Klassisch", "Clásica", "Classique"],
  "Простий": ["Simple", "Prosta", "Schlicht", "Sencilla", "Simple"],
  "Готичний": ["Gothic", "Gotycka", "Gotisch", "Gótica", "Gothique"],
  "Цей шрифт має лише латинські літери. Для кирилиці використано класичний.": ["This font has Latin letters only. The classic font is used for Cyrillic.", "Ta czcionka ma tylko litery łacińskie. Dla cyrylicy użyto klasycznej.", "Diese Schrift hat nur lateinische Buchstaben. Für Kyrillisch wird die klassische verwendet.", "Esta fuente solo tiene letras latinas. Para el cirílico se usa la clásica.", "Cette police n'a que des lettres latines. La police classique est utilisée pour le cyrillique."],
  "Не вдалося завантажити цей шрифт. Перевір інтернет або вибери інший.": ["Couldn't load this font. Check your connection or choose another one.", "Nie udało się wczytać tej czcionki. Sprawdź internet lub wybierz inną.", "Diese Schrift konnte nicht geladen werden. Prüfe das Internet oder wähle eine andere.", "No se pudo cargar esta fuente. Revisa la conexión o elige otra.", "Impossible de charger cette police. Vérifie ta connexion ou choisis-en une autre."],
  "Колір": ["Color", "Kolor", "Farbe", "Color", "Couleur"],

  // Size and position
  "Розмір і розташування": ["Size and position", "Rozmiar i położenie", "Größe und Position", "Tamaño y posición", "Taille et position"],
  "Розмір малюнка": ["Drawing size", "Rozmiar rysunku", "Größe der Zeichnung", "Tamaño del dibujo", "Taille du dessin"],
  "Розмір напису": ["Signature size", "Rozmiar podpisu", "Größe der Signatur", "Tamaño de la firma", "Taille de la signature"],
  "Показувати лінії центру під час руху": ["Show center lines while moving", "Pokazuj linie środka podczas przesuwania", "Mittellinien beim Bewegen anzeigen", "Mostrar líneas de centro al mover", "Afficher les lignes centrales pendant le déplacement"],
  "Повернути все на місце": ["Reset size and position", "Przywróć rozmiar i położenie", "Größe und Position zurücksetzen", "Restablecer tamaño y posición", "Réinitialiser taille et position"],
  "Ескіз: вліво і вправо": ["Sketch: left and right", "Szkic: w lewo i w prawo", "Skizze: links und rechts", "Boceto: izquierda y derecha", "Croquis : gauche et droite"],
  "Ескіз: вгору і вниз": ["Sketch: up and down", "Szkic: w górę i w dół", "Skizze: hoch und runter", "Boceto: arriba y abajo", "Croquis : haut et bas"],
  "Підпис: вліво і вправо": ["Signature: left and right", "Podpis: w lewo i w prawo", "Signatur: links und rechts", "Firma: izquierda y derecha", "Signature : gauche et droite"],
  "Підпис: вгору і вниз": ["Signature: up and down", "Podpis: w górę i w dół", "Signatur: hoch und runter", "Firma: arriba y abajo", "Signature : haut et bas"],
  "По центру": ["Center", "Wyśrodkuj", "Zentrieren", "Centrar", "Centrer"],
  "{0}: поставити по центру": ["{0}: center", "{0}: wyśrodkuj", "{0}: zentrieren", "{0}: centrar", "{0} : centrer"],
  "по центру": ["centered", "na środku", "zentriert", "centrado", "centré"],
  "на {0} ліворуч": ["{0} to the left", "{0} w lewo", "{0} nach links", "{0} a la izquierda", "{0} vers la gauche"],
  "на {0} праворуч": ["{0} to the right", "{0} w prawo", "{0} nach rechts", "{0} a la derecha", "{0} vers la droite"],
  "на {0} вище": ["{0} higher", "{0} wyżej", "{0} höher", "{0} más arriba", "{0} plus haut"],
  "на {0} нижче": ["{0} lower", "{0} niżej", "{0} tiefer", "{0} más abajo", "{0} plus bas"],
  "Перетягуй малюнок або напис. Щоб змінити розмір, потягни за червону точку.": ["Drag the drawing or the signature. To resize, pull the red dot.", "Przeciągaj rysunek lub podpis. Aby zmienić rozmiar, pociągnij czerwoną kropkę.", "Ziehe die Zeichnung oder die Signatur. Zum Ändern der Größe am roten Punkt ziehen.", "Arrastra el dibujo o la firma. Para cambiar el tamaño, tira del punto rojo.", "Fais glisser le dessin ou la signature. Pour changer la taille, tire le point rouge."],
  "Додай ескіз, щоб почати": ["Add a sketch to start", "Dodaj szkic, aby zacząć", "Füge eine Skizze hinzu, um zu beginnen", "Añade un boceto para empezar", "Ajoute un croquis pour commencer"],

  // Gallery
  "Ескіз: {0}": ["Sketch: {0}", "Szkic: {0}", "Skizze: {0}", "Boceto: {0}", "Croquis : {0}"],
  "Вибрати: {0}": ["Select: {0}", "Wybierz: {0}", "Auswählen: {0}", "Seleccionar: {0}", "Sélectionner : {0}"],
  "Вибрано: {0} з {1}": ["Selected: {0} of {1}", "Wybrano: {0} z {1}", "Ausgewählt: {0} von {1}", "Seleccionadas: {0} de {1}", "Sélection : {0} sur {1}"],
  "Познач потрібні фото": ["Tick the photos you need", "Zaznacz potrzebne zdjęcia", "Markiere die gewünschten Fotos", "Marca las fotos que necesites", "Coche les photos voulues"],
  "Зняти вибір": ["Clear selection", "Odznacz", "Auswahl aufheben", "Quitar selección", "Désélectionner"],
  "Вибрати всі": ["Select all", "Zaznacz wszystkie", "Alle auswählen", "Seleccionar todo", "Tout sélectionner"],
  "Видалити вибрані фото з галереї ({0})? Файли на твоєму пристрої залишаться.": ["Delete the selected photos from the gallery ({0})? The files on your device will stay.", "Usunąć wybrane zdjęcia z galerii ({0})? Pliki na twoim urządzeniu zostaną.", "Ausgewählte Fotos aus der Galerie löschen ({0})? Die Dateien auf deinem Gerät bleiben erhalten.", "¿Eliminar las fotos seleccionadas de la galería ({0})? Los archivos de tu dispositivo se conservarán.", "Supprimer les photos sélectionnées de la galerie ({0}) ? Les fichiers sur ton appareil resteront."],
  "Прибрати всі ескізи з галереї ({0})? Файли на твоєму пристрої залишаться.": ["Remove all sketches from the gallery ({0})? The files on your device will stay.", "Usunąć wszystkie szkice z galerii ({0})? Pliki na twoim urządzeniu zostaną.", "Alle Skizzen aus der Galerie entfernen ({0})? Die Dateien auf deinem Gerät bleiben erhalten.", "¿Quitar todos los bocetos de la galería ({0})? Los archivos de tu dispositivo se conservarán.", "Retirer tous les croquis de la galerie ({0}) ? Les fichiers sur ton appareil resteront."],
  "Видалено: {0}.": ["Deleted: {0}.", "Usunięto: {0}.", "Gelöscht: {0}.", "Eliminadas: {0}.", "Supprimées : {0}."],
  "Не вдалося відкрити: {0}": ["Couldn't open: {0}", "Nie udało się otworzyć: {0}", "Konnte nicht geöffnet werden: {0}", "No se pudo abrir: {0}", "Impossible d'ouvrir : {0}"],
  "У цій папці немає картинок.": ["There are no images in this folder.", "W tym folderze nie ma obrazów.", "In diesem Ordner sind keine Bilder.", "No hay imágenes en esta carpeta.", "Il n'y a pas d'images dans ce dossier."],
  "Додаю {0} з {1}…": ["Adding {0} of {1}…", "Dodaję {0} z {1}…", "Füge {0} von {1} hinzu…", "Añadiendo {0} de {1}…", "Ajout {0} sur {1}…"],
  "Додано: {0}.": ["Added: {0}.", "Dodano: {0}.", "Hinzugefügt: {0}.", "Añadidas: {0}.", "Ajoutées : {0}."],
  "Уже були: {0}.": ["Already there: {0}.", "Już były: {0}.", "Schon vorhanden: {0}.", "Ya estaban: {0}.", "Déjà présentes : {0}."],
  "Не відкрилися: {0}. Спробуй JPG або PNG.": ["Couldn't open: {0}. Try JPG or PNG.", "Nie otwarto: {0}. Spróbuj JPG lub PNG.", "Nicht geöffnet: {0}. Versuche JPG oder PNG.", "No se abrieron: {0}. Prueba con JPG o PNG.", "Non ouvertes : {0}. Essaie JPG ou PNG."],
  "{0} та ще {1}": ["{0} and {1} more", "{0} i jeszcze {1}", "{0} und {1} weitere", "{0} y {1} más", "{0} et {1} de plus"],
  "Браузер не зміг зберегти галерею, після закриття сторінки її треба буде додати знову.": ["The browser couldn't store the gallery, so you will need to add it again after closing the page.", "Przeglądarka nie mogła zapisać galerii, po zamknięciu strony trzeba będzie dodać ją ponownie.", "Der Browser konnte die Galerie nicht speichern. Nach dem Schließen der Seite musst du sie neu hinzufügen.", "El navegador no pudo guardar la galería; tendrás que añadirla de nuevo tras cerrar la página.", "Le navigateur n'a pas pu enregistrer la galerie ; il faudra la rajouter après avoir fermé la page."],

  // Background question
  "Не вдалося відкрити фон. Спробуй JPG або PNG.": ["Couldn't open the background. Try JPG or PNG.", "Nie udało się otworzyć tła. Spróbuj JPG lub PNG.", "Der Hintergrund konnte nicht geöffnet werden. Versuche JPG oder PNG.", "No se pudo abrir el fondo. Prueba con JPG o PNG.", "Impossible d'ouvrir le fond. Essaie JPG ou PNG."],
  "Застосувати цей фон для всіх фото?": ["Use this background for all photos?", "Użyć tego tła do wszystkich zdjęć?", "Diesen Hintergrund für alle Fotos verwenden?", "¿Usar este fondo en todas las fotos?", "Utiliser ce fond pour toutes les photos ?"],
  "У галереї {0} фото. Якщо вибрати «для всіх», новий фон замінить і ті, що були додані окремо.": ["Photos in the gallery: {0}. If you choose “for all”, the new background also replaces those added separately.", "Zdjęcia w galerii: {0}. Jeśli wybierzesz „dla wszystkich”, nowe tło zastąpi też te dodane osobno.", "Fotos in der Galerie: {0}. Mit „für alle“ ersetzt der neue Hintergrund auch die einzeln hinzugefügten.", "Fotos en la galería: {0}. Si eliges «para todas», el nuevo fondo sustituirá también los añadidos por separado.", "Photos dans la galerie : {0}. Si tu choisis « pour toutes », le nouveau fond remplacera aussi ceux ajoutés séparément."],
  "Так, для всіх": ["Yes, for all", "Tak, dla wszystkich", "Ja, für alle", "Sí, para todas", "Oui, pour toutes"],
  "Прибрати фон з усіх фото?": ["Remove the background from all photos?", "Usunąć tło ze wszystkich zdjęć?", "Hintergrund von allen Fotos entfernen?", "¿Quitar el fondo de todas las fotos?", "Retirer le fond de toutes les photos ?"],
  "Можна прибрати його всюди або лише з відкритого фото.": ["You can remove it everywhere or only from the open photo.", "Możesz usunąć je wszędzie lub tylko z otwartego zdjęcia.", "Du kannst ihn überall oder nur beim geöffneten Foto entfernen.", "Puedes quitarlo en todas o solo en la foto abierta.", "Tu peux le retirer partout ou seulement de la photo ouverte."],
  "Так, з усіх": ["Yes, from all", "Tak, ze wszystkich", "Ja, von allen", "Sí, de todas", "Oui, de toutes"],
  "Лише це фото": ["Only this photo", "Tylko to zdjęcie", "Nur dieses Foto", "Solo esta foto", "Seulement cette photo"],
  "Скасувати": ["Cancel", "Anuluj", "Abbrechen", "Cancelar", "Annuler"],

  // Saving
  "Зберегти картинку": ["Save picture", "Zapisz obraz", "Bild speichern", "Guardar imagen", "Enregistrer l'image"],
  "Зберегти всі": ["Save all", "Zapisz wszystkie", "Alle speichern", "Guardar todas", "Tout enregistrer"],
  "Зберегти всі ({0})": ["Save all ({0})", "Zapisz wszystkie ({0})", "Alle speichern ({0})", "Guardar todas ({0})", "Tout enregistrer ({0})"],
  "Фото обробляються і зберігаються лише на твоєму пристрої.": ["Photos are processed and stored only on your device.", "Zdjęcia są przetwarzane i przechowywane tylko na twoim urządzeniu.", "Fotos werden nur auf deinem Gerät verarbeitet und gespeichert.", "Las fotos se procesan y guardan solo en tu dispositivo.", "Les photos sont traitées et conservées uniquement sur ton appareil."],
  "Готую…": ["Preparing…", "Przygotowuję…", "Wird vorbereitet…", "Preparando…", "Préparation…"],
  "Готую {0} з {1}…": ["Preparing {0} of {1}…", "Przygotowuję {0} z {1}…", "{0} von {1} wird vorbereitet…", "Preparando {0} de {1}…", "Préparation {0} sur {1}…"],
  "Готово": ["Done", "Gotowe", "Fertig", "Listo", "Terminé"],
  "Збережено: {0}": ["Saved: {0}", "Zapisano: {0}", "Gespeichert: {0}", "Guardadas: {0}", "Enregistrées : {0}"],
  "Картинку збережено": ["Picture saved", "Obraz zapisany", "Bild gespeichert", "Imagen guardada", "Image enregistrée"],
  "Не вдалося зберегти. Спробуй ще раз.": ["Couldn't save. Try again.", "Nie udało się zapisać. Spróbuj ponownie.", "Speichern fehlgeschlagen. Versuche es noch einmal.", "No se pudo guardar. Inténtalo de nuevo.", "Échec de l'enregistrement. Réessaie."],
  "Зберегти картинки окремими файлами ({0})?": ["Save the pictures as separate files ({0})?", "Zapisać obrazy jako osobne pliki ({0})?", "Bilder als einzelne Dateien speichern ({0})?", "¿Guardar las imágenes como archivos separados ({0})?", "Enregistrer les images en fichiers séparés ({0}) ?"],

  // Home screen
  "Додати на головний екран": ["Add to Home Screen", "Dodaj do ekranu głównego", "Zum Startbildschirm hinzufügen", "Añadir a pantalla de inicio", "Ajouter à l'écran d'accueil"],
  "Сховати підказку": ["Hide this tip", "Ukryj podpowiedź", "Hinweis ausblenden", "Ocultar este aviso", "Masquer ce conseil"],
  "Зрозуміло": ["Got it", "Rozumiem", "Verstanden", "Entendido", "Compris"],
  "Відкрий цей сайт у Safari.": ["Open this site in Safari.", "Otwórz tę stronę w Safari.", "Öffne diese Seite in Safari.", "Abre este sitio en Safari.", "Ouvre ce site dans Safari."],
  "Натисни «Поширити»: квадрат зі стрілкою вгору. Якщо його не видно, спершу відкрий меню «•••».": ["Tap Share: the square with an up arrow. If you don't see it, open the ••• menu first.", "Stuknij „Udostępnij”: kwadrat ze strzałką w górę. Jeśli go nie widać, najpierw otwórz menu •••.", "Tippe auf „Teilen“: das Quadrat mit dem Pfeil nach oben. Falls es nicht zu sehen ist, öffne zuerst das Menü •••.", "Toca «Compartir»: el cuadrado con una flecha hacia arriba. Si no lo ves, abre antes el menú •••.", "Touche « Partager » : le carré avec une flèche vers le haut. S'il n'est pas visible, ouvre d'abord le menu •••."],
  "Прокрути список і вибери «На початковий екран».": ["Scroll down and choose “Add to Home Screen”.", "Przewiń listę i wybierz „Do ekranu początkowego”.", "Scrolle nach unten und wähle „Zum Home-Bildschirm“.", "Baja por la lista y elige «Añadir a pantalla de inicio».", "Fais défiler la liste et choisis « Sur l'écran d'accueil »."],
  "Натисни «Додати».": ["Tap “Add”.", "Stuknij „Dodaj”.", "Tippe auf „Hinzufügen“.", "Toca «Añadir».", "Touche « Ajouter »."],
  "Відкрий цей сайт у Chrome.": ["Open this site in Chrome.", "Otwórz tę stronę w Chrome.", "Öffne diese Seite in Chrome.", "Abre este sitio en Chrome.", "Ouvre ce site dans Chrome."],
  "Натисни меню ⋮ угорі праворуч.": ["Tap the ⋮ menu at the top right.", "Stuknij menu ⋮ w prawym górnym rogu.", "Tippe oben rechts auf das Menü ⋮.", "Toca el menú ⋮ arriba a la derecha.", "Touche le menu ⋮ en haut à droite."],
  "Вибери «Додати на головний екран» або «Установити додаток».": ["Choose “Add to Home screen” or “Install app”.", "Wybierz „Dodaj do ekranu głównego” lub „Zainstaluj aplikację”.", "Wähle „Zum Startbildschirm hinzufügen“ oder „App installieren“.", "Elige «Añadir a pantalla de inicio» o «Instalar aplicación».", "Choisis « Ajouter à l'écran d'accueil » ou « Installer l'application »."],
  "Підтвердь додавання.": ["Confirm.", "Potwierdź.", "Bestätige.", "Confirma.", "Confirme."]
};

const LANG_STORE = "darklist-lang";
let lang = (() => {
  const known = l => l === "uk" || LANGS.includes(l);
  const asked = new URLSearchParams(location.search).get("lang");
  if (known(asked)) return asked;
  try { const l = localStorage.getItem(LANG_STORE); if (known(l)) return l; } catch (e) { /* storage may be unavailable */ }
  if (/bot|crawl|spider/i.test(navigator.userAgent)) return "uk"; // search engines see the page's own language
  for (const l of navigator.languages || []) {
    const code = l.slice(0, 2).toLowerCase();
    if (code === "ru" || code === "be") return "uk";
    if (known(code)) return code;
  }
  return "en";
})();

function T(text, ...args) {
  const t = lang === "uk" ? text : I18N[text]?.[LANGS.indexOf(lang)] ?? text;
  return t.replace(/\{(\d)\}/g, (_, i) => args[i]);
}

// Remember every translatable text and attribute of the page while it is still in Ukrainian.
const pageTexts = [];
function collectTexts() {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode, raw = n.nodeValue, key = raw.trim();
    if (key && Object.hasOwn(I18N, key)) pageTexts.push(() => { n.nodeValue = raw.replace(key, () => T(key)); });
  }
  for (const a of ["aria-label", "placeholder", "label"])
    for (const el of document.querySelectorAll(`[${a}]`)) {
      const key = el.getAttribute(a);
      if (Object.hasOwn(I18N, key)) pageTexts.push(() => el.setAttribute(a, T(key)));
    }
  const title = document.title;
  pageTexts.push(() => { document.title = T(title); document.documentElement.lang = lang; });
}
function translatePage() { for (const f of pageTexts) f(); }
