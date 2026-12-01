/* Ícones das 36 cartas do baralho cigano (traço próprio, 60x60).
   Classes: .f = preenchimento suave · .d = ponto cheio (ver css/style.css) */
window.ICONES = {
  1: /* Cavaleiro */ '<path class="f" d="M20 52c2-8 1-14-3-19-3-4-2-9 2-12l6-6 2-6 3 6c8 1 14 8 14 17 0 8-3 14-3 20z"/><path d="M28 14c-3 4-4 9-3 15"/><circle class="d" cx="33" cy="22" r="1.6"/><path d="M17 33l-5 2 3 3"/>',
  2: /* Trevo */ '<circle class="f" cx="30" cy="19" r="7"/><circle class="f" cx="21" cy="29" r="7"/><circle class="f" cx="39" cy="29" r="7"/><path d="M30 32c0 8 2 14 7 20"/>',
  3: /* Navio */ '<path class="f" d="M12 40h36l-5 9H17z"/><path d="M30 40V11"/><path class="f" d="M30 14l13 21H30z"/><path d="M30 11h7l-2 2.5 2 2.5h-7"/><path d="M8 54c4-2 6 2 10 0s6 2 10 0 6 2 10 0 6 2 10 0 4 1 6 0"/>',
  4: /* Casa */ '<path d="M11 30L30 13l19 17"/><path class="f" d="M16 26v24h28V26"/><path d="M26 50V40h8v10"/><circle cx="30" cy="31" r="3"/><path d="M41 19v-7h4v10"/>',
  5: /* Árvore */ '<circle class="f" cx="30" cy="22" r="14"/><path d="M30 52V30M30 40l-6-5M30 36l6-5"/><path d="M18 52h24"/>',
  6: /* Nuvens */ '<path class="f" d="M14 34a7 7 0 0 1 3-13 10 10 0 0 1 19-3 8 8 0 0 1 8 12z"/><path class="f" d="M24 47a5 5 0 0 1 2-9 7 7 0 0 1 13-2 6 6 0 0 1 6 9z"/>',
  7: /* Serpente */ '<path d="M40 14c-8-2-17 2-15 9s15 6 15 14-12 10-18 6-9 4-5 10" stroke-width="4" stroke-opacity=".25"/><path d="M40 14c-8-2-17 2-15 9s15 6 15 14-12 10-18 6-9 4-5 10"/><circle class="f" cx="42" cy="14" r="3.5"/><path d="M45.5 13l4-2M45.5 15l4 1"/>',
  8: /* Caixão */ '<path class="f" d="M24 8h12l6 10-4 34H22l-4-34z"/><path d="M19 22h22"/><circle class="d" cx="30" cy="34" r="1.6"/>',
  9: /* Buquê */ '<path class="f" d="M22 34l8 18 8-18z"/><circle class="f" cx="22" cy="25" r="6"/><circle class="f" cx="38" cy="25" r="6"/><circle class="f" cx="30" cy="17" r="6"/><circle class="d" cx="22" cy="25" r="1.6"/><circle class="d" cx="38" cy="25" r="1.6"/><circle class="d" cx="30" cy="17" r="1.6"/>',
  10: /* Foice */ '<path d="M16 54L40 10"/><path class="f" d="M40 10c9 3 13 11 11 21-4-9-10-13-18-13z"/><path d="M22 46l-5-2M25 40l5 2"/>',
  11: /* Chicote */ '<path d="M12 52l10-12" stroke-width="4"/><path d="M22 40c4-12 18-14 22-6s-6 12-10 6 4-14 14-16"/><path d="M50 18l3-3"/>',
  12: /* Pássaros */ '<path d="M8 46h44"/><path class="f" d="M14 44c0-7 5-11 11-10l4-4 1 6c2 4 0 8-6 8z"/><path class="f" d="M32 44c0-6 4-9 9-8l4-4 1 5c1 4-1 7-6 7z"/><circle class="d" cx="27" cy="34" r="1.2"/><circle class="d" cx="43" cy="35" r="1.2"/><path d="M14 40l-5-3M32 40l-4-2"/>',
  13: /* Criança */ '<circle class="f" cx="30" cy="19" r="6"/><path class="f" d="M23 50l3-18h8l3 18z"/><path d="M26 35l-7 6M34 35l7 6"/><path d="M45 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
  14: /* Raposa */ '<path class="f" d="M15 13l9 13h12l9-13-2 17c0 10-6 17-13 22-7-5-13-12-13-22z"/><circle class="d" cx="24.5" cy="33" r="1.6"/><circle class="d" cx="35.5" cy="33" r="1.6"/><path d="M28 43h4l-2 3z"/>',
  15: /* Urso */ '<circle cx="19" cy="19" r="5"/><circle cx="41" cy="19" r="5"/><circle class="f" cx="30" cy="33" r="16"/><ellipse cx="30" cy="39" rx="6" ry="4.5"/><circle class="d" cx="30" cy="37" r="1.6"/><circle class="d" cx="24" cy="29" r="1.6"/><circle class="d" cx="36" cy="29" r="1.6"/>',
  16: /* Estrela */ '<path class="f" d="M30 8l4 14 14-4-10 10 10 10-14-4-4 14-4-14-14 4 10-10-10-10 14 4z"/><circle class="d" cx="12" cy="46" r="1.4"/><circle class="d" cx="48" cy="48" r="1.4"/><circle class="d" cx="49" cy="12" r="1.2"/>',
  17: /* Cegonha */ '<path class="f" d="M20 34c0-6 9-9 15-6l9 4-9 4c-7 2-15 2-15-2z"/><path d="M35 29c2-6 0-11-3-15"/><circle class="f" cx="31" cy="13" r="3"/><path d="M34 13l11 3"/><path d="M30 37v17M30 46l-4 4"/>',
  18: /* Cachorro */ '<path class="f" d="M20 23c0-7 6-11 12-11h7l6 8-4 6h-7c0 8-2 16-8 22l-6-2c4-7 4-14 0-18z"/><path d="M30 12c-5 4-5 10-3 15"/><circle class="d" cx="37" cy="19" r="1.6"/><circle class="d" cx="45" cy="21" r="1.6"/>',
  19: /* Torre */ '<path class="f" d="M20 54V24h20v30"/><path d="M18 24v-8h6v4h4v-4h4v4h4v-4h6v8z"/><path d="M27 42v-6a3 3 0 0 1 6 0v6"/><path d="M14 54h32"/>',
  20: /* Jardim */ '<path d="M8 52h44"/><path d="M18 52V36M30 52V30M42 52V38"/><path class="f" d="M14 32c0 6 8 6 8 0l-2-5-2 2-2-2z"/><path class="f" d="M26 26c0 6 8 6 8 0l-2-5-2 2-2-2z"/><path class="f" d="M38 34c0 6 8 6 8 0l-2-5-2 2-2-2z"/><path d="M30 44c-4-1-6-3-7-6M18 46c3-1 5-3 5-6"/>',
  21: /* Montanha */ '<path class="f" d="M6 50l18-28 10 15 8-11 12 24z"/><path d="M19 30l5 3 4-4"/><path d="M48 9a6 6 0 1 0 4 10 5 5 0 0 1-4-10z"/>',
  22: /* Caminhos */ '<path d="M30 54V31M30 31L14 10M30 31L46 10"/><path class="f" d="M30 19h11l3 3-3 3H30z"/><path d="M8 54h44"/>',
  23: /* Ratos */ '<path class="f" d="M14 42c0-10 10-15 20-13 7 1 11 6 11 13z"/><circle class="f" cx="33" cy="27" r="4"/><circle class="d" cx="39" cy="35" r="1.4"/><path d="M45 38l4 1"/><path d="M14 42c-6 0-6 7 0 9s8 3 4 5"/>',
  24: /* Coração */ '<path class="f" d="M30 50S10 38 10 24c0-7 5-12 11-12 4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 5 11 12 0 14-20 26-20 26z"/><path d="M48 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
  25: /* Anel */ '<ellipse cx="30" cy="37" rx="14" ry="12"/><ellipse cx="30" cy="37" rx="10" ry="8" stroke-opacity=".4"/><path class="f" d="M24 23l6-10 6 10-6 3z"/><path d="M24 23h12"/>',
  26: /* Livro */ '<path class="f" d="M30 17c-6-4-14-4-20-2v32c6-2 14-2 20 2 6-4 14-4 20-2V15c-6-2-14-2-20 2z"/><path d="M30 17v32"/><path d="M15 24c4-1 8-1 11 1M15 31c4-1 8-1 11 1M34 25c3-2 7-2 11-1M34 32c3-2 7-2 11-1"/>',
  27: /* Carta */ '<rect class="f" x="10" y="18" width="40" height="27" rx="2"/><path d="M10 19l20 15 20-15"/><circle class="d" cx="30" cy="35" r="4.5"/>',
  28: /* Cigano */ '<path d="M17 20h26M22 20l2-8h12l2 8"/><circle class="f" cx="30" cy="26" r="5"/><path class="f" d="M20 54l3-18h14l3 18z"/><path d="M30 36v8"/>',
  29: /* Cigana */ '<path class="f" d="M22 25c0-11 16-11 16 0l2 5H20z"/><circle cx="30" cy="22" r="4.5"/><path class="f" d="M25 32h10l9 22H16z"/><circle class="d" cx="25" cy="27" r="1.3"/><circle class="d" cx="35" cy="27" r="1.3"/><path d="M22 44h16"/>',
  30: /* Lírios */ '<path class="f" d="M30 12c-4 7-4 15 0 22 4-7 4-15 0-22z"/><path class="f" d="M30 34c-8-2-14-8-14-15 7 0 12 7 14 15z"/><path class="f" d="M30 34c8-2 14-8 14-15-7 0-12 7-14 15z"/><path d="M30 34v20M30 46c-4-1-7-4-8-8M30 48c4-1 7-4 8-8"/>',
  31: /* Sol */ '<circle class="f" cx="30" cy="30" r="10"/><path d="M30 8v7M30 45v7M8 30h7M45 30h7M14.5 14.5l5 5M40.5 40.5l5 5M14.5 45.5l5-5M40.5 19.5l5-5"/>',
  32: /* Lua */ '<path class="f" d="M36 10a20 20 0 1 0 14 32 16 16 0 1 1-14-32z"/><path d="M44 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><circle class="d" cx="48" cy="28" r="1.3"/>',
  33: /* Chave */ '<circle class="f" cx="20" cy="20" r="9"/><circle cx="20" cy="20" r="3"/><path d="M26.5 26.5L49 49M41 41l-4 4M45 45l-4 4"/>',
  34: /* Peixes */ '<path class="f" d="M8 31c8-10 22-10 30 0-8 10-22 10-30 0z"/><path class="f" d="M38 31l11-8v16z"/><circle class="d" cx="16" cy="29" r="1.6"/><circle cx="20" cy="14" r="2"/><circle cx="26" cy="9" r="1.4"/>',
  35: /* Âncora */ '<circle cx="30" cy="11" r="4"/><path d="M30 15v37M22 22h16"/><path d="M13 39c2 8 8 13 17 13s15-5 17-13"/><path d="M13 39l-3 5M13 39l5 2M47 39l3 5M47 39l-5 2"/>',
  36: /* Cruz */ '<circle cx="30" cy="22" r="13" stroke-opacity=".35"/><path class="f" d="M27 8h6v12h10v6H33v26h-6V26H17v-6h10z"/>',
};

/* Logo da marca: lua crescente sobre um envelope */
window.LOGO = '<rect class="f" x="8" y="26" width="44" height="26" rx="2"/><path d="M8 27l22 15 22-15"/><path class="f" d="M34 6a12 12 0 1 0 9 20 10 10 0 1 1-9-20z"/>';
window.iconeSVG = (inner, cls) => '<svg class="ico ' + (cls || '') + '" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
