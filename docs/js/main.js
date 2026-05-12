// LOCALSTORAGE 

// Salva ogni variabile nel localStorage (una voce per variabile)
function salvaDati() {
  localStorage.setItem('nb_risolto0', risolto0);
  localStorage.setItem('nb_risolto1', risolto1);
  localStorage.setItem('nb_risolto2', risolto2);
  localStorage.setItem('nb_indiziUsati', indiziUsati);
  localStorage.setItem('nb_indiziPuzzle0', indiziPuzzle0);
  localStorage.setItem('nb_indiziPuzzle1', indiziPuzzle1);
  localStorage.setItem('nb_indiziPuzzle2', indiziPuzzle2);
  localStorage.setItem('nb_tempoInizio', tempoInizio);
  localStorage.setItem('nb_naOk', naOk);
  localStorage.setItem('nb_nbOk', nbOk);
  localStorage.setItem('nb_bcOk', bcOk);
  localStorage.setItem('nb_passo0', passo0);
  localStorage.setItem('nb_passo1', passo1);
  localStorage.setItem('nb_passo2', passo2);
  localStorage.setItem('nb_passo3', passo3);
  localStorage.setItem('nb_passo4', passo4);
  localStorage.setItem('nb_cacheArpPulita', cacheArpPulita);
  localStorage.setItem('nb_domanda1Ok', domanda1Ok);
  localStorage.setItem('nb_domanda2Ok', domanda2Ok);
  localStorage.setItem('nb_domanda3Ok', domanda3Ok);
  localStorage.setItem('nb_pannello', pannelloCorrente);
}

// Legge ogni voce dal localStorage e aggiorna le variabili globali.
// Restituisce true se esisteva un salvataggio, false se non c'era nulla.
function caricaDati() {
  if (localStorage.getItem('nb_risolto0') === null) return false;
  risolto0 = localStorage.getItem('nb_risolto0') === 'true';
  risolto1 = localStorage.getItem('nb_risolto1') === 'true';
  risolto2 = localStorage.getItem('nb_risolto2') === 'true';
  indiziUsati = parseInt(localStorage.getItem('nb_indiziUsati')) || 0;
  indiziPuzzle0 = parseInt(localStorage.getItem('nb_indiziPuzzle0')) || 0;
  indiziPuzzle1 = parseInt(localStorage.getItem('nb_indiziPuzzle1')) || 0;
  indiziPuzzle2 = parseInt(localStorage.getItem('nb_indiziPuzzle2')) || 0;
  tempoInizio = parseInt(localStorage.getItem('nb_tempoInizio')) || Date.now();
  naOk = localStorage.getItem('nb_naOk') === 'true';
  nbOk = localStorage.getItem('nb_nbOk') === 'true';
  bcOk = localStorage.getItem('nb_bcOk') === 'true';
  passo0 = localStorage.getItem('nb_passo0') === 'true';
  passo1 = localStorage.getItem('nb_passo1') === 'true';
  passo2 = localStorage.getItem('nb_passo2') === 'true';
  passo3 = localStorage.getItem('nb_passo3') === 'true';
  passo4 = localStorage.getItem('nb_passo4') === 'true';
  cacheArpPulita = localStorage.getItem('nb_cacheArpPulita') === 'true';
  domanda1Ok = localStorage.getItem('nb_domanda1Ok') === 'true';
  domanda2Ok = localStorage.getItem('nb_domanda2Ok') === 'true';
  domanda3Ok = localStorage.getItem('nb_domanda3Ok') === 'true';
  pannelloCorrente = parseInt(localStorage.getItem('nb_pannello')) || 0;
  return true;
}

// Cancella tutti i dati salvati (chiamata a fine partita)
function eliminaDati() {
  localStorage.clear();
}


// VARIABILI GLOBALI DI STATO 

// Enigmi risolti (una variabile per enigma invece di un array)
let risolto0 = false, risolto1 = false, risolto2 = false;

let indiziUsati = 0;

// Indizi usati per enigma (una variabile per enigma)
let indiziPuzzle0 = 0, indiziPuzzle1 = 0, indiziPuzzle2 = 0;

// Usa lo stesso timestamp di inizio usato da common.js per tutto il percorso
let tempoInizio = parseInt(localStorage.getItem('escapeRoomStartTime')) || Date.now();
let timerFermo = false;

// Subnetting
let naOk = false, nbOk = false, bcOk = false;

// Passi CMD (una variabile per passo)
let passo0 = false, passo1 = false, passo2 = false, passo3 = false, passo4 = false;

let cacheArpPulita = false;
let terminaleFatto = false;

// Domande enigma 1
let domanda1Ok = false, domanda2Ok = false, domanda3Ok = false;

let pannelloCorrente = 0;
let $terminale;


// restituisce true quando tutti e 3 gli enigmi sono risolti
function checkCompletion() {
  return risolto0 && risolto1 && risolto2;
}

$(document).ready(function () {

  $terminale = $('#schermo-terminale');


  //RIPRISTINA UI DA SALVATAGGIO 

  function ripristinaUI() {
    $('#contatore-indizi').text(indiziUsati + '/3');
    $('#indizi-rimasti').text(3 - indiziUsati);

    // Enigma 1: domande già risposta
    if (domanda1Ok) {
      $('#domanda1 .scelta').prop('disabled', true);
      $('#domanda1 .scelta[data-v="c"]').addClass('corretta');
      $('#blocco-domanda2').css({ opacity: '1', pointerEvents: 'auto' });
    }
    if (domanda2Ok) {
      $('#domanda2 .scelta').prop('disabled', true);
      $('#domanda2 .scelta[data-v="c"]').addClass('corretta');
      $('#blocco-domanda3').css({ opacity: '1', pointerEvents: 'auto' });
    }
    if (domanda3Ok) {
      $('#domanda3 .scelta').prop('disabled', true);
      $('#domanda3 .scelta[data-v="c"]').addClass('corretta');
    }

    // Enigma 2: step già completati
    if (naOk) {
      $('#risultato-na').text('192.168.10.0 ✓').removeClass('sconosciuto');
      $('#input-network-a').prop('disabled', true);
      $('#indicatore1').attr('class', 'indicatore-step completato').text('✓');
      $('#step2').css({ opacity: '1', pointerEvents: 'auto' });
    }
    if (nbOk) {
      $('#risultato-nb').text('192.168.10.0 ✓').removeClass('sconosciuto');
      $('#input-network-b').prop('disabled', true);
      $('#indicatore2').attr('class', 'indicatore-step completato').text('✓');
      $('#step3').css({ opacity: '1', pointerEvents: 'auto' });
    }
    if (bcOk) {
      $('#risultato-bc').text('192.168.10.255 ✓').removeClass('sconosciuto');
      $('#input-broadcast').prop('disabled', true);
      $('#indicatore3').attr('class', 'indicatore-step completato').text('✓');
      $('#step4').css({ opacity: '1', pointerEvents: 'auto' });
    }

    // Enigma 3: obiettivi CMD già completati
    if (passo0) $('#passo1').addClass('completato'); else { $('#passo1').addClass('attivo'); }
    if (passo0 && passo1) $('#passo2').addClass('completato'); else if (passo0) $('#passo2').addClass('attivo');
    if (passo1 && passo2) $('#passo3').addClass('completato'); else if (passo1) $('#passo3').addClass('attivo');
    if (passo2 && passo3) $('#passo4').addClass('completato'); else if (passo2) $('#passo4').addClass('attivo');
    if (passo3 && passo4) $('#passo5').addClass('completato'); else if (passo3) $('#passo5').addClass('attivo');

    aggiornaProgresso();
    vaiAlPannello(pannelloCorrente);
  }


  //LORE, MODALI 

  let sfidaAccettata = false;

  let timerModale = null;

  $('#schermata-lore').on('scroll', function () {
    let el = this;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 40) {
      $('#lore-scroll-hint').addClass('nascosta');
      // Aspetta 3 secondi prima di mostrare la modale
      if (!sfidaAccettata && timerModale === null) {
        timerModale = setTimeout(function () {
          $('#modal-sfida').addClass('attivo');
        }, 5000);
      }
    }
  });

  $('#btn-sfida-si').on('click', function () {
    sfidaAccettata = true;
    $('#modal-sfida').removeClass('attivo');

    let salvataggioTrovato = caricaDati();

    $('#schermata-lore').fadeOut(400, function () {
      if (salvataggioTrovato) {
        // Partita salvata trovata: ripristina senza boot
        $('#contenitore-app').show();
        ripristinaUI();
      } else {
        // Nuova partita: usa il tempo globale dell'escape room
        tempoInizio = parseInt(localStorage.getItem('escapeRoomStartTime')) || Date.now();
        $('#schermata-avvio').show();
        setTimeout(mostraLineaBoot, 400);
      }
    });
  });

  $('#btn-sfida-no').on('click', function () {
    $('#modal-sfida').removeClass('attivo');
    $('#modal-rifiuto').addClass('attivo');
  });

  $('#btn-riconnetti').on('click', function () {
    $('#modal-rifiuto').removeClass('attivo');
    $('#modal-sfida').addClass('attivo');
  });


  // BOOT

  let righeAvvio = [
    { testo: 'Verifica credenziali operativo...', tipo: 'ok' },
    { testo: 'Caricamento dossier NB-2024-007...', tipo: 'ok' },
    { testo: '[WARN] Anomalia ARP rilevata su eth0', tipo: 'warn' },
    { testo: '[CRIT] Possibile attacco MitM in corso', tipo: 'err' },
    { testo: 'Inizializzazione moduli escape room...', tipo: 'ok' },
    { testo: 'Accesso autorizzato.', tipo: 'ok' },
  ];
  let indiceAvvio = 0;

  function mostraLineaBoot() {
    if (indiceAvvio >= righeAvvio.length) {
      $('#barra-riempimento').css('width', '100%');
      $('#testo-stato').text('SISTEMA PRONTO');
      setTimeout(function () {
        $('#schermata-avvio').addClass('nascosta');
        setTimeout(function () {
          $('#schermata-avvio').hide();
          $('#contenitore-app').show();
        }, 550);
      }, 600);
      return;
    }
    let riga = righeAvvio[indiceAvvio];
    let colore = '#3a5a3a';
    if (riga.tipo === 'warn') colore = '#cc8833';
    if (riga.tipo === 'err') colore = '#cc4455';
    $('<div>').css('color', colore).text(riga.testo).appendTo('#log-avvio');
    let pct = Math.round((indiceAvvio + 1) / righeAvvio.length * 100);
    $('#barra-riempimento').css('width', pct + '%');
    $('#testo-stato').text('CARICAMENTO ' + pct + '%');
    indiceAvvio++;
    setTimeout(mostraLineaBoot, 160 + Math.random() * 120);
  }


  //  TIMER

  setInterval(function () {
    if (timerFermo) return;
    let sec = Math.floor((Date.now() - tempoInizio) / 1000);
    let mm = String(Math.floor(sec / 60)).padStart(2, '0');
    let ss = String(sec % 60).padStart(2, '0');
    $('#contatore-tempo').text(mm + ':' + ss);
  }, 1000);


  //  NAVIGAZIONE 

  let titoliPannelli = [
    'ENIGMA 01 — ARP CACHE FORENSICS',
    'ENIGMA 02 — SUBNETTING',
    'ENIGMA 03 — CMD TERMINAL',
  ];

  function aggiornaLucchetti() {
    // Enigma 0: sempre accessibile
    $('#nav0').removeClass('bloccata accessibile completata');
    $('#spunta0').text(risolto0 ? '✓' : '◻');
    $('#nav0').addClass(risolto0 ? 'completata' : 'accessibile');

    // Enigma 1: accessibile solo se enigma 0 risolto
    $('#nav1').removeClass('bloccata accessibile completata');
    if (risolto1) {
      $('#spunta1').text('✓');
      $('#nav1').addClass('completata');
    } else if (risolto0) {
      $('#spunta1').text('◻');
      $('#nav1').addClass('accessibile');
    } else {
      $('#spunta1').text('◼');
      $('#nav1').addClass('bloccata');
    }

    // Enigma 2: accessibile solo se enigma 1 risolto
    $('#nav2').removeClass('bloccata accessibile completata');
    if (risolto2) {
      $('#spunta2').text('✓');
      $('#nav2').addClass('completata');
    } else if (risolto1) {
      $('#spunta2').text('◻');
      $('#nav2').addClass('accessibile');
    } else {
      $('#spunta2').text('◼');
      $('#nav2').addClass('bloccata');
    }
  }

  function vaiAlPannello(n) {
    if (n === 1 && !risolto0) return;
    if (n === 2 && !risolto1) return;
    $('.pannello').removeClass('attivo');
    $('#pannello' + n).addClass('attivo');
    $('.voce-navigazione').removeClass('attiva');
    $('#nav' + n).addClass('attiva');
    $('#titolo-barra').text(titoliPannelli[n]);
    let risoltoN = (n === 0) ? risolto0 : (n === 1) ? risolto1 : risolto2;
    if (risoltoN) {
      $('#stato-barra').text('COMPLETATO').removeClass('in-corso').addClass('completato');
    } else {
      $('#stato-barra').text('IN CORSO').removeClass('completato').addClass('in-corso');
    }
    $('#area-enigmi').scrollTop(0);
    pannelloCorrente = n;
  }

  $('.voce-navigazione').on('click', function () {
    vaiAlPannello(parseInt($(this).attr('id').replace('nav', '')));
  });

  aggiornaLucchetti();


  // PROGRESSO ENIGMI

  function aggiornaProgresso() {
    let n = (risolto0 ? 1 : 0) + (risolto1 ? 1 : 0) + (risolto2 ? 1 : 0);
    $('#contatore-enigmi').text(n + '/3');
    $('#barra-progresso').css('width', (n / 3 * 100) + '%');
    $('#percentuale-progresso').text(Math.round(n / 3 * 100) + '%');
    if (risolto0) $('#nav0').addClass('completata');
    if (risolto1) $('#nav1').addClass('completata');
    if (risolto2) $('#nav2').addClass('completata');
    aggiornaLucchetti();
    if (risolto0 && risolto1 && risolto2) vittoria();
  }

  function risolvi(i, messaggio) {
    // Controlla se già risolto
    if (i === 0 && risolto0) return;
    if (i === 1 && risolto1) return;
    if (i === 2 && risolto2) return;
    // Segna come risolto
    if (i === 0) risolto0 = true;
    if (i === 1) risolto1 = true;
    if (i === 2) risolto2 = true;
    salvaDati();
    mostraFeedback('feedback' + (i + 1), messaggio, 'ok');
    $('#stato-barra').text('COMPLETATO').removeClass('in-corso').addClass('completato');
    aggiornaProgresso();
    if (i < 2) setTimeout(function () { vaiAlPannello(i + 1); }, 1500);
  }

  function mostraFeedback(id, messaggio, tipo) {
    let prefisso = tipo === 'ok' ? '✓ ' : '✗ ';
    $('#' + id).html(prefisso + messaggio).attr('class', 'messaggio-risposta ' + tipo);
    if (tipo === 'err') {
      setTimeout(function () { $('#' + id).attr('class', 'messaggio-risposta'); }, 4000);
    }
  }


  // INDIZI

  let INDIZI = {
    0: [
      'Osserva la colonna <strong>MAC ADDRESS</strong>. In una rete sana ogni MAC è univoco. Cerca duplicati.',
      'Ci sono due voci con MAC <strong>00:0C:29:AA:BB:CC</strong>: una su 192.168.10.1, l\'altra su 192.168.10.30. Chi ha interesse a spacciarsi per il gateway?',
      'Il gateway <strong>192.168.10.1</strong> è la vittima. L\'attaccante è <strong>192.168.10.30</strong>. Sulla domanda 3: se forwarda il traffico in modo trasparente, nessuno si accorge di nulla.',
    ],
    1: [
      'AND bit a bit: IP AND mask. Con /24 la mask è 255.255.255.0. AND con 11111111 lascia invariato. AND con 00000000 azzera.',
      'Con /24 i primi tre ottetti restano uguali, l\'ultimo diventa 0. Host A: 192.168.10.<strong>30</strong> → Network: 192.168.10.<strong>0</strong>.',
      'Network Address di entrambi: <strong>192.168.10.0</strong>. Broadcast: <strong>192.168.10.255</strong>. Stesso network → stessa subnet.',
    ],
    2: [
      'Guarda il boot log: cache ARP avvelenata. Usa comandi per vedere la tua configurazione IP e la cache ARP prima di fare ping.',
      'Prima <code>ipconfig</code>, poi <code>arp -a</code> (cerca il MAC duplicato), poi <code>ping 192.168.10.1</code> — fallirà. Il messaggio ti dice cosa fare.',
      'Sequenza: <code>ipconfig</code> → <code>arp -a</code> → <code>ping 192.168.10.1</code> (fallisce) → <code>arp -d 192.168.10.1</code> → <code>ping 192.168.10.1</code> (funziona).',
    ],
  };

  function rilevaEnigmaAttivo() {
    let prog0 = (!risolto0) ? (domanda1Ok ? 1 : 0) + (domanda2Ok ? 1 : 0) : -1;
    let prog1 = (!risolto1) ? (naOk ? 1 : 0) + (nbOk ? 1 : 0) + (bcOk ? 1 : 0) : -1;
    let prog2 = (!risolto2) ? (passo0 ? 1 : 0) + (passo1 ? 1 : 0) + (passo2 ? 1 : 0) + (passo3 ? 1 : 0) + (passo4 ? 1 : 0) : -1;
    if (prog0 >= prog1 && prog0 >= prog2 && prog0 >= 0) return 0;
    if (prog1 >= prog2 && prog1 >= 0) return 1;
    if (prog2 >= 0) return 2;
    if (!risolto0) return 0;
    if (!risolto1) return 1;
    return 2;
  }

  function mostraIndizio() {
    let pIdx = rilevaEnigmaAttivo();
    if (indiziUsati >= 3) {
      mostraMessaggioIndizio(pIdx, '<span style="color:#ff4455">✗ Indizi esauriti.</span> Ragiona con i tuoi compagni!', 4000);
      return;
    }
    let usati = (pIdx === 0) ? indiziPuzzle0 : (pIdx === 1) ? indiziPuzzle1 : indiziPuzzle2;
    if (usati >= 3) {
      mostraMessaggioIndizio(pIdx, '<span style="color:#ff8800">⚠ Hai già tutti gli indizi per questo enigma.</span> Rileggi quelli precedenti.', 5000);
      return;
    }
    indiziUsati++;
    if (pIdx === 0) indiziPuzzle0++;
    else if (pIdx === 1) indiziPuzzle1++;
    else indiziPuzzle2++;
    salvaDati();
    $('#contatore-indizi').text(indiziUsati + '/3');
    $('#indizi-rimasti').text(3 - indiziUsati);
    let livelli = ['1/3 ORIENTAMENTO', '2/3 DETTAGLIO', '3/3 SOLUZIONE'];
    let pallini = ['◉○○', '◉◉○', '◉◉◉'];
    let html =
      '<div class="intestazione-indizio">' +
      '<span class="etichetta-indizio">INDIZIO ' + livelli[usati] + '</span>' +
      '<span class="pallini-indizio">' + pallini[usati] + '</span>' +
      '</div>' + INDIZI[pIdx][usati];
    mostraMessaggioIndizio(pIdx, html, 18000);
    if (pannelloCorrente !== pIdx) vaiAlPannello(pIdx);
  }

  function mostraMessaggioIndizio(pIdx, html, durata) {
    $('.riquadro-indizio').each(function () {
      clearTimeout($(this).data('timer'));
      $(this).removeClass('visibile');
    });
    let $r = $('#indizio' + pIdx);
    $r.html(html).addClass('visibile');
    $r.data('timer', setTimeout(function () { $r.removeClass('visibile'); }, durata));
  }

  $('.pulsante-indizio').on('click', mostraIndizio);


  // ARP

  function sbloccaDomanda(n) {
    let $el = $('#blocco-domanda' + n);
    $el.css({ opacity: '1', pointerEvents: 'auto' });
    setTimeout(function () { $el[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 50);
  }

  $('#domanda1').on('click', '.scelta', function () {
    let $btn = $(this);
    if ($btn.prop('disabled')) return;
    if ($btn.data('v') === 'c') {
      $('#domanda1 .scelta').prop('disabled', true);
      $btn.addClass('corretta');
      domanda1Ok = true;
      salvaDati();
      sbloccaDomanda(2);
    } else {
      $btn.addClass('sbagliata');
      setTimeout(function () { $btn.removeClass('sbagliata'); }, 800);
    }
  });

  $('#domanda2').on('click', '.scelta', function () {
    let $btn = $(this);
    if ($btn.prop('disabled')) return;
    if ($btn.data('v') === 'c') {
      $('#domanda2 .scelta').prop('disabled', true);
      $btn.addClass('corretta');
      domanda2Ok = true;
      salvaDati();
      sbloccaDomanda(3);
    } else {
      $btn.addClass('sbagliata');
      setTimeout(function () { $btn.removeClass('sbagliata'); }, 800);
    }
  });

  $('#domanda3').on('click', '.scelta', function () {
    let $btn = $(this);
    if ($btn.prop('disabled')) return;
    if ($btn.data('v') === 'c') {
      $('#domanda3 .scelta').prop('disabled', true);
      $btn.addClass('corretta');
      domanda3Ok = true;
      salvaDati();
      setTimeout(function () {
        risolvi(0, 'ARP Poisoning analizzato. Attaccante: 192.168.10.30 — MAC clonato dal gateway.');
      }, 400);
    } else {
      $btn.addClass('sbagliata');
      setTimeout(function () { $btn.removeClass('sbagliata'); }, 800);
    }
  });


  //SUBNETTING

  function sbloccaStep(n) {
    let $el = $('#step' + n);
    $el.css({ opacity: '1', pointerEvents: 'auto' });
    $('#indicatore' + n).attr('class', 'indicatore-step attivo');
    setTimeout(function () { $el[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 50);
  }

  function completaStep(n) {
    $('#indicatore' + n).attr('class', 'indicatore-step completato').text('✓');
  }

  function verificaNetworkA() {
    if ($('#input-network-a').val().trim() === '192.168.10.0') {
      $('#risultato-na').text('192.168.10.0 ✓').removeClass('sconosciuto');
      mostraFeedback('feedback-na', 'Corretto! 192.168.10.30 AND 255.255.255.0 = 192.168.10.0', 'ok');
      completaStep(1); sbloccaStep(2);
      naOk = true; salvaDati();
      $('#input-network-a').prop('disabled', true);
    } else {
      mostraFeedback('feedback-na', 'Sbagliato. Con /24 fai AND tra ogni ottetto. 30 AND 255 = ?', 'err');
    }
  }

  function verificaNetworkB() {
    if ($('#input-network-b').val().trim() === '192.168.10.0') {
      $('#risultato-nb').text('192.168.10.0 ✓').removeClass('sconosciuto');
      mostraFeedback('feedback-nb', 'Corretto! 192.168.10.100 AND 255.255.255.0 = 192.168.10.0', 'ok');
      completaStep(2); sbloccaStep(3);
      nbOk = true; salvaDati();
      $('#input-network-b').prop('disabled', true);
    } else {
      mostraFeedback('feedback-nb', 'Sbagliato. 100 in binario è 01100100. AND con 11111111 = ?', 'err');
    }
  }

  function verificaBroadcast() {
    if ($('#input-broadcast').val().trim() === '192.168.10.255') {
      $('#risultato-bc').text('192.168.10.255 ✓').removeClass('sconosciuto');
      mostraFeedback('feedback-bc', 'Corretto! Network 192.168.10.0/24 → broadcast = 192.168.10.255', 'ok');
      completaStep(3); sbloccaStep(4);
      bcOk = true; salvaDati();
      $('#input-broadcast').prop('disabled', true);
    } else {
      mostraFeedback('feedback-bc', "Sbagliato. Con /24 l'ultimo ottetto del broadcast diventa 255.", 'err');
    }
  }

  $('#step4').on('click', '.scelta', function () {
    let $btn = $(this);
    if ($btn.prop('disabled')) return;
    if ($btn.data('v') === 'c') {
      $btn.addClass('corretta');
      $('#step4 .scelta').prop('disabled', true);
      completaStep(4);
      setTimeout(function () {
        risolvi(1, 'Subnetting completato. Entrambi in 192.168.10.0/24 — regola ACL applicabile.');
      }, 300);
    } else {
      $btn.addClass('sbagliata');
      setTimeout(function () { $btn.removeClass('sbagliata'); }, 800);
      mostraFeedback('feedback-sottorete', 'Sbagliato. Stesso network address = stessa subnet.', 'err');
    }
  });

  $('#input-network-a').on('keydown', function (e) { if (e.key === 'Enter') verificaNetworkA(); });
  $('#input-network-b').on('keydown', function (e) { if (e.key === 'Enter') verificaNetworkB(); });
  $('#input-broadcast').on('keydown', function (e) { if (e.key === 'Enter') verificaBroadcast(); });
  $('#btn-verifica-na').on('click', verificaNetworkA);
  $('#btn-verifica-nb').on('click', verificaNetworkB);
  $('#btn-verifica-bc').on('click', verificaBroadcast);


  //TERMINALE CMD 

  function creaRiga(classe, testo) {
    return $('<div class="riga-terminale">').append($('<span>').addClass(classe).text(testo));
  }
  function rigaVuota() { return creaRiga('testo-normale', ''); }

  function aggiungiRiga($riga) {
    $riga.appendTo($terminale);
    $terminale.scrollTop($terminale[0].scrollHeight);
  }

  function aggiungiComando(testo) {
    $('<div class="riga-terminale">')
      .append($('<span class="testo-verde">').text('root@breach-lab:~# '))
      .append($('<span class="testo-verde">').text(testo))
      .appendTo($terminale);
    $terminale.scrollTop($terminale[0].scrollHeight);
  }

  function aggiungiPrompt() {
    let $riga = $('<div class="riga-terminale riga-input">').attr('id', 'riga-input-attiva');
    let $prompt = $('<span class="prompt-testo">').text('root@breach-lab:~# ');
    let $input = $('<input>').attr({ type: 'text', id: 'campo-comando', autocomplete: 'off', spellcheck: false, autocapitalize: 'off' }).addClass('campo-testo-terminale');
    let $cursore = $('<span class="cursore-terminale">');
    $input.on('keydown', function (e) { if (e.key === 'Enter') eseguiComando($input.val().trim()); });
    $riga.append($prompt, $input, $cursore).appendTo($terminale);
    $terminale.scrollTop($terminale[0].scrollHeight);
    setTimeout(function () { $('#campo-comando').focus(); }, 50);
  }

  function rimuoviPrompt() { $('#riga-input-attiva').remove(); }

  function segnaPassoCMD(idx) {
    $('#passo' + (idx + 1)).addClass('completato');
    if (idx === 0) passo0 = true;
    else if (idx === 1) passo1 = true;
    else if (idx === 2) passo2 = true;
    else if (idx === 3) passo3 = true;
    else passo4 = true;
    salvaDati();
    $('#passo' + (idx + 2)).addClass('attivo');
  }

  function stampaRigheInSequenza(righe, idx) {
    if (idx >= righe.length) { aggiungiPrompt(); return; }
    aggiungiRiga(righe[idx]);
    setTimeout(function () { stampaRigheInSequenza(righe, idx + 1); }, 28);
  }

  function righeHelp() {
    return [
      creaRiga('testo-info', 'Comandi:'),
      creaRiga('testo-comando', '  ipconfig'),
      creaRiga('testo-comando', '  arp -a'),
      creaRiga('testo-comando', '  arp -d [IP]'),
      creaRiga('testo-comando', '  ping [IP]'),
      creaRiga('testo-comando', '  traceroute [IP]'),
      creaRiga('testo-comando', '  netstat -rn'),
      creaRiga('testo-comando', '  clear / cls'),
    ];
  }
  function righeIpconfig() {
    return [
      creaRiga('testo-info', 'eth0:'),
      creaRiga('testo-verde', '  IPv4  : 192.168.10.50'),
      creaRiga('testo-verde', '  Mask  : 255.255.255.0'),
      creaRiga('testo-verde', '  GW    : 192.168.10.1'),
      creaRiga('testo-verde', '  MAC   : F0:18:98:DD:EE:FF'),
      rigaVuota(),
      creaRiga('testo-avviso', '  [!] Cache ARP: voci non verificate'),
    ];
  }
  function righeArpA() {
    return [
      creaRiga('testo-info', 'Cache ARP (eth0):'),
      creaRiga('testo-verde', '  192.168.10.1   → 00:0C:29:AA:BB:CC [dynamic]'),
      creaRiga('testo-errore', '  192.168.10.30  → 00:0C:29:AA:BB:CC [dynamic] ← DUPLICATO!'),
      creaRiga('testo-verde', '  192.168.10.10  → B8:27:EB:44:55:66 [dynamic]'),
      creaRiga('testo-verde', '  192.168.10.20  → DC:A6:32:77:88:99 [dynamic]'),
      rigaVuota(),
      creaRiga('testo-avviso', '  [!] MAC duplicato — possibile ARP Poisoning.'),
    ];
  }
  function righePingFallito() {
    return [
      creaRiga('testo-info', 'PING 192.168.10.1:'),
      creaRiga('testo-errore', '  Risposta da 192.168.10.30: Unreachable'),
      creaRiga('testo-errore', '  Risposta da 192.168.10.30: Unreachable'),
      creaRiga('testo-errore', '  Risposta da 192.168.10.30: Unreachable'),
      creaRiga('testo-errore', '  Risposta da 192.168.10.30: Unreachable'),
      rigaVuota(),
      creaRiga('testo-errore', '  Persi: 4/4 (100%)'),
      creaRiga('testo-avviso', '  [!] Traffico intercettato da 192.168.10.30.'),
    ];
  }
  function righePingOk() {
    return [
      creaRiga('testo-info', 'PING 192.168.10.1:'),
      creaRiga('testo-verde', '  Risposta da 192.168.10.1: 1ms TTL=64'),
      creaRiga('testo-verde', '  Risposta da 192.168.10.1: 1ms TTL=64'),
      creaRiga('testo-verde', '  Risposta da 192.168.10.1: 2ms TTL=64'),
      creaRiga('testo-verde', '  Risposta da 192.168.10.1: 2ms TTL=64'),
      rigaVuota(),
      creaRiga('testo-verde', '  Ricevuti: 4/4 (0% persi)'),
      creaRiga('testo-verde', '  ✓ Gateway raggiungibile. Cache ARP ripristinata.'),
    ];
  }
  function righeArpD() {
    return [
      creaRiga('testo-avviso', 'Rimozione voce: 192.168.10.1...'),
      creaRiga('testo-verde', '  Voce eliminata dalla cache.'),
      creaRiga('testo-avviso', '  [!] Ora riesegui il ping per verificare.'),
    ];
  }
  function righeNetstat() {
    return [
      creaRiga('testo-info', 'Routing table:'),
      creaRiga('testo-verde', '  0.0.0.0      → 192.168.10.1  eth0'),
      creaRiga('testo-verde', '  192.168.10.0 → 0.0.0.0       eth0'),
    ];
  }
  function righeTraceroute() {
    return [
      creaRiga('testo-info', 'traceroute:'),
      creaRiga('testo-errore', '  1  192.168.10.30 ← ATTACCANTE!'),
      creaRiga('testo-avviso', "  [!] Traffico passa dall'attaccante."),
    ];
  }
  function righeManArp() {
    return [creaRiga('testo-info', 'arp: -a (mostra) -d [IP] (elimina) -s [IP] [MAC] (aggiunge)')];
  }
  function righeBoot() {
    return [
      creaRiga('testo-normale', 'Linux 5.15.0-91-generic'),
      rigaVuota(),
      creaRiga('testo-errore', '[CRIT] ARP anomaly on eth0'),
      creaRiga('testo-errore', '[CRIT] Possible MitM — MAC mismatch'),
      creaRiga('testo-avviso', '[WARN] Gateway unreachable'),
      rigaVuota(),
      creaRiga('testo-info', 'Emergency shell. Type "help".'),
    ];
  }

  function eseguiComando(raw) {
    if (!raw) return;
    let cmd = raw.trim().toLowerCase();
    rimuoviPrompt();
    aggiungiComando(raw.trim());
    if (cmd === 'cls' || cmd === 'clear') { $terminale.empty(); setTimeout(aggiungiPrompt, 30); return; }
    if (cmd === 'ping 192.168.10.1') {
      let elenco = cacheArpPulita ? righePingOk() : righePingFallito();
      function stampaPing(i) {
        if (i >= elenco.length) {
          if (cacheArpPulita && !terminaleFatto) {
            terminaleFatto = true;
            segnaPassoCMD(4);
            setTimeout(function () { risolvi(2, 'Rete ripristinata. Cache ARP pulita.'); }, 300);
          } else {
            if (!cacheArpPulita) segnaPassoCMD(2);
            aggiungiPrompt();
          }
          return;
        }
        aggiungiRiga(elenco[i]);
        setTimeout(function () { stampaPing(i + 1); }, 260);
      }
      setTimeout(function () { stampaPing(0); }, 70);
      return;
    }
    if (cmd === 'arp -d 192.168.10.1') {
      cacheArpPulita = true;
      salvaDati();
      segnaPassoCMD(3);
      stampaRigheInSequenza(righeArpD(), 0);
      return;
    }
    if (cmd === 'help') { stampaRigheInSequenza(righeHelp(), 0); return; }
    if (cmd === 'ipconfig') { segnaPassoCMD(0); stampaRigheInSequenza(righeIpconfig(), 0); return; }
    if (cmd === 'arp -a') { segnaPassoCMD(1); stampaRigheInSequenza(righeArpA(), 0); return; }
    if (cmd === 'netstat -rn') { stampaRigheInSequenza(righeNetstat(), 0); return; }
    if (cmd === 'traceroute 192.168.10.1') { stampaRigheInSequenza(righeTraceroute(), 0); return; }
    if (cmd === 'man arp' || cmd === 'arp --help') { stampaRigheInSequenza(righeManArp(), 0); return; }
    if (cmd.indexOf('ping ') === 0) { aggiungiRiga(creaRiga('testo-errore', 'Host non raggiungibile. Target: 192.168.10.1.')); setTimeout(aggiungiPrompt, 60); return; }
    if (cmd.indexOf('arp -d ') === 0) { aggiungiRiga(creaRiga('testo-errore', 'Voce non trovata. Usa arp -a prima.')); setTimeout(aggiungiPrompt, 60); return; }
    aggiungiRiga(creaRiga('testo-errore', "bash: '" + cmd.split(' ')[0] + "': not found. Digita 'help'."));
    setTimeout(aggiungiPrompt, 60);
  }

  let righeAvvioTerminale = righeBoot();
  righeAvvioTerminale.forEach(function (riga, i) {
    setTimeout(function () { aggiungiRiga(riga); }, i * 55);
  });
  setTimeout(function () {
    aggiungiRiga(rigaVuota());
    aggiungiPrompt();
    $('#passo1').addClass('attivo');
  }, righeAvvioTerminale.length * 55 + 80);

  $terminale.on('click', function () { $('#campo-comando').focus(); });


  // VITTORIA

  function vittoria() {
    timerFermo = true;
    eliminaDati();
    $(".success-message").fadeIn();
    checkAndProceed();
  }

});
