/**
 * Mission CSE : l'Académie SSCT — réception des bilans stagiaires
 * OSD Formation
 *
 * À coller dans le Google Sheet d'archivage : Extensions > Apps Script.
 * Déployer : Déployer > Nouveau déploiement > type « Application Web »
 *   - Exécuter en tant que : Moi
 *   - Qui a accès : Tout le monde
 * Puis copier l'URL de l'application Web (elle finit par /exec).
 *
 * Chaque bilan reçu ajoute :
 *   - une ligne dans l'onglet « Synthèse » (prénom, note /20, note par atelier) ;
 *   - une ligne par question dans l'onglet « Détail » (réponse donnée, attendue, résultat).
 * Les onglets et leurs en-têtes sont créés automatiquement s'ils n'existent pas.
 */

var APP_ID = 'mission-cse-ssct';
var MAX_DETAIL_ROWS = 400;

var SYNTH_NAME = 'Synthèse';
var SYNTH_HEADERS = [
  'Reçu le', 'Prénom', 'Note /20', 'Statut', 'Cas traités', 'Cas total', 'Cas entièrement justes',
  'Atelier 1 (Danger → dommage)', 'Atelier 2 (Prévention, EPC/EPI)', 'Atelier 3 (Indicateurs)',
  'Atelier 4 (AT / trajet)', 'Atelier 5 (Bradley)', 'Points de jeu', 'Date sur l\'appareil', 'Identifiant d\'envoi'
];

var DETAIL_NAME = 'Détail';
var DETAIL_HEADERS = [
  'Reçu le', 'Identifiant d\'envoi', 'Prénom', 'Atelier', 'Cas n°', 'Intitulé du cas',
  'Question', 'Réponse donnée', 'Réponse attendue', 'Résultat'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return json_({ ok: false, error: 'occupé, réessayer' });
  }
  try {
    var data = JSON.parse(e.postData.contents);
    if (!data || data.app !== APP_ID) {
      return json_({ ok: false, error: 'format inconnu' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var synth = sheet_(ss, SYNTH_NAME, SYNTH_HEADERS);
    var detail = sheet_(ss, DETAIL_NAME, DETAIL_HEADERS);
    var now = new Date();
    var id = text_(data.envoiId, 40);
    var prenom = text_(data.prenom, 40);

    // Un même envoi reçu deux fois n'est enregistré qu'une fois
    if (id && synth.getLastRow() > 1) {
      var found = synth.getRange(2, SYNTH_HEADERS.length, synth.getLastRow() - 1, 1)
        .createTextFinder(id).matchEntireCell(true).findNext();
      if (found) return json_({ ok: true, duplicate: true });
    }

    var ateliers = Array.isArray(data.ateliers) ? data.ateliers : [];
    var noteAtelier = function (i) {
      return ateliers[i] ? num_(ateliers[i].note) : '';
    };

    synth.appendRow([
      now, prenom, num_(data.note20), text_(data.statut, 20),
      num_(data.casFaits), num_(data.casTotal), num_(data.casReussis),
      noteAtelier(0), noteAtelier(1), noteAtelier(2), noteAtelier(3), noteAtelier(4),
      num_(data.points), text_(data.dateAppareil, 30), id
    ]);

    var rows = (Array.isArray(data.detail) ? data.detail : []).slice(0, MAX_DETAIL_ROWS).map(function (d) {
      return [
        now, id, prenom, text_(d.atelier, 20), num_(d.cas), text_(d.intitule, 300),
        text_(d.question, 100), text_(d.reponse, 500), text_(d.attendu, 500), text_(d.resultat, 20)
      ];
    });
    if (rows.length) {
      detail.getRange(detail.getLastRow() + 1, 1, rows.length, DETAIL_HEADERS.length).setValues(rows);
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Ouvrir l'URL /exec dans un navigateur affiche ce message : utile pour vérifier le déploiement.
function doGet() {
  return ContentService.createTextOutput('Réception des bilans Mission CSE : service actif.');
}

// Facultatif : exécuter une fois depuis l'éditeur pour créer les onglets et leurs en-têtes.
function installer() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  sheet_(ss, SYNTH_NAME, SYNTH_HEADERS);
  sheet_(ss, DETAIL_NAME, DETAIL_HEADERS);
}

function sheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Texte nettoyé et tronqué ; neutralise les formules (=, +, -, @) envoyées par un tiers
function text_(v, max) {
  var s = v === null || v === undefined ? '' : String(v).slice(0, max || 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function num_(v) {
  var n = Number(v);
  return isFinite(n) ? n : '';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
