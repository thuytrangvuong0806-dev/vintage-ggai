// ==UserScript==
// @name         Chronicles Of The Lost — GGAI Vintage Theme
// @namespace    https://github.com/thuytrangvuong0806-dev/vintage-ggai
// @version      2.8.0
// @description  Theme Vintage · Rustic · Whimsical cho Google AI Studio.
// @author       thuytrangvuong0806-dev
// @match        https://aistudio.google.com/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM.getValue
// @grant        GM.setValue
// @connect      api.github.com
// @connect      raw.githubusercontent.com
// @connect      *
// @updateURL    https://raw.githubusercontent.com/thuytrangvuong0806-dev/vintage-ggai/main/chronicles-of-the-lost.user.js
// @downloadURL  https://raw.githubusercontent.com/thuytrangvuong0806-dev/vintage-ggai/main/chronicles-of-the-lost.user.js
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window.self) return;
  if (window.__vwV13Loaded) return;
  window.__vwV13Loaded = true;

  /* =========================================================================
   * 1. 15 CHỦ ĐỀ & 15 BẢNG MÀU PHỐI RIÊNG (ĐÃ XÓA SẠCH ẢNH CŨ!)
   * ========================================================================= */
  const THEME_ORDER = [
    'briarwood-manor',
    'swan-sanctuary',
    'gothic-cloister',
    'grand-archives',
    'rainy-boulevard',
    'chapter-one',
    'twilight-study',
    'ivy-sonnet',
    'sunken-ruins',
    'misty-estate',
    'candlelit-vanity',
    'crimson-nocturne',
    'starlight-curtain',
    'lavender-cherub',
    'meadow-fable'
  ];

  const THEMES = {
    'briarwood-manor': {
      num: '01', name: 'Briarwood Manor', sub: 'Pine Forest & Daisies', mode: 'dark',
      baseColor: '#111510', baseGrad: 'linear-gradient(160deg, #161c14 0%, #0d100c 100%)', tintRgb: '14, 18, 13',
      cardRgb: '17, 21, 16', cardUserRgb: '25, 31, 23',
      topGrad: 'linear-gradient(180deg, rgba(13,17,12,0.72) 0%, rgba(13,17,12,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(13,17,12,0.04) 0%, rgba(13,17,12,0.78) 100%)',
      sidebarBg: 'rgba(17, 21, 16, 0.98)', menuBg: 'rgba(18, 22, 17, 0.96)', ribbonBg: 'rgba(28, 34, 26, 0.98)',
      text: '#ECEAE0', textMuted: '#AEB5A4', accent: '#C9CAA4', accentSoft: 'rgba(201, 202, 164, 0.16)',
      border: 'rgba(198, 199, 163, 0.34)', borderSoft: 'rgba(198, 199, 163, 0.18)',
      btnBg: 'rgba(40, 48, 37, 0.80)', btnHover: '#A9AA84', btnHoverText: '#121611',
      warnBg: 'rgba(182, 114, 72, 0.28)', warnBorder: '#D48E60', warnText: '#F6D3BA',
      coverText: '#F7F6EC', coverScrim: 'linear-gradient(180deg, rgba(12,16,11,0.12) 0%, rgba(12,16,11,0.76) 100%)'
    },
    'swan-sanctuary': {
      num: '02', name: 'Swan Sanctuary', sub: 'Emerald Lake & White Swan', mode: 'dark',
      baseColor: '#0A130F', baseGrad: 'linear-gradient(160deg, #102019 0%, #070e0b 100%)', tintRgb: '9, 18, 14',
      cardRgb: '12, 22, 17', cardUserRgb: '19, 32, 26',
      topGrad: 'linear-gradient(180deg, rgba(9,18,14,0.74) 0%, rgba(9,18,14,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(9,18,14,0.04) 0%, rgba(9,18,14,0.80) 100%)',
      sidebarBg: 'rgba(11, 20, 16, 0.98)', menuBg: 'rgba(12, 21, 17, 0.96)', ribbonBg: 'rgba(20, 34, 27, 0.98)',
      text: '#E6F0EA', textMuted: '#9FB6A9', accent: '#BED6C7', accentSoft: 'rgba(190, 214, 199, 0.15)',
      border: 'rgba(182, 208, 192, 0.34)', borderSoft: 'rgba(182, 208, 192, 0.18)',
      btnBg: 'rgba(28, 46, 38, 0.80)', btnHover: '#9BB9A7', btnHoverText: '#0A130F',
      warnBg: 'rgba(180, 120, 76, 0.28)', warnBorder: '#D29262', warnText: '#F6D4BA',
      coverText: '#F4FAF6', coverScrim: 'linear-gradient(180deg, rgba(8,16,12,0.12) 0%, rgba(8,16,12,0.76) 100%)'
    },
    'gothic-cloister': {
      num: '03', name: 'Gothic Cloister', sub: 'Stone Arches & Overcast Mist', mode: 'dark',
      baseColor: '#121415', baseGrad: 'linear-gradient(160deg, #1b1e20 0%, #0e1011 100%)', tintRgb: '16, 18, 19',
      cardRgb: '20, 22, 23', cardUserRgb: '29, 32, 33',
      topGrad: 'linear-gradient(180deg, rgba(16,18,19,0.72) 0%, rgba(16,18,19,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(16,18,19,0.04) 0%, rgba(16,18,19,0.78) 100%)',
      sidebarBg: 'rgba(19, 21, 22, 0.98)', menuBg: 'rgba(20, 22, 23, 0.96)', ribbonBg: 'rgba(31, 34, 35, 0.98)',
      text: '#E7E9E6', textMuted: '#A6ACA7', accent: '#BFC6BE', accentSoft: 'rgba(191, 198, 190, 0.15)',
      border: 'rgba(184, 192, 184, 0.34)', borderSoft: 'rgba(184, 192, 184, 0.18)',
      btnBg: 'rgba(42, 46, 45, 0.80)', btnHover: '#9FA89E', btnHoverText: '#131516',
      warnBg: 'rgba(182, 114, 78, 0.28)', warnBorder: '#D48E66', warnText: '#F6D3BE',
      coverText: '#F5F7F4', coverScrim: 'linear-gradient(180deg, rgba(14,16,17,0.12) 0%, rgba(14,16,17,0.76) 100%)'
    },
    'grand-archives': {
      num: '04', name: 'Grand Archives', sub: 'Carved Oak & Gilded Shelves', mode: 'dark',
      baseColor: '#130F0B', baseGrad: 'linear-gradient(160deg, #211912 0%, #0d0a07 100%)', tintRgb: '18, 13, 9',
      cardRgb: '22, 17, 13', cardUserRgb: '32, 25, 19',
      topGrad: 'linear-gradient(180deg, rgba(18,13,9,0.74) 0%, rgba(18,13,9,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(18,13,9,0.04) 0%, rgba(18,13,9,0.80) 100%)',
      sidebarBg: 'rgba(21, 16, 12, 0.98)', menuBg: 'rgba(22, 17, 13, 0.96)', ribbonBg: 'rgba(35, 27, 20, 0.98)',
      text: '#EFE4D0', textMuted: '#B8A68C', accent: '#CEB282', accentSoft: 'rgba(206, 178, 130, 0.16)',
      border: 'rgba(202, 174, 126, 0.36)', borderSoft: 'rgba(202, 174, 126, 0.18)',
      btnBg: 'rgba(54, 42, 30, 0.80)', btnHover: '#B49666', btnHoverText: '#15100B',
      warnBg: 'rgba(192, 102, 66, 0.28)', warnBorder: '#D8825E', warnText: '#F8D2C0',
      coverText: '#FAF0DC', coverScrim: 'linear-gradient(180deg, rgba(16,12,8,0.12) 0%, rgba(16,12,8,0.76) 100%)'
    },
    'rainy-boulevard': {
      num: '05', name: 'Rainy Boulevard', sub: 'Old Europe Tram & Gaslamp', mode: 'dark',
      baseColor: '#151310', baseGrad: 'linear-gradient(160deg, #221e18 0%, #0f0d0b 100%)', tintRgb: '20, 17, 14',
      cardRgb: '24, 21, 17', cardUserRgb: '34, 30, 24',
      topGrad: 'linear-gradient(180deg, rgba(20,17,14,0.72) 0%, rgba(20,17,14,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(20,17,14,0.04) 0%, rgba(20,17,14,0.78) 100%)',
      sidebarBg: 'rgba(23, 20, 16, 0.98)', menuBg: 'rgba(24, 21, 17, 0.96)', ribbonBg: 'rgba(36, 32, 26, 0.98)',
      text: '#EEE7DA', textMuted: '#B6AC9A', accent: '#CEB894', accentSoft: 'rgba(206, 184, 148, 0.16)',
      border: 'rgba(200, 180, 146, 0.35)', borderSoft: 'rgba(200, 180, 146, 0.18)',
      btnBg: 'rgba(52, 46, 38, 0.80)', btnHover: '#B29C78', btnHoverText: '#161310',
      warnBg: 'rgba(186, 108, 68, 0.28)', warnBorder: '#D68A62', warnText: '#F7D2BC',
      coverText: '#FAF4E7', coverScrim: 'linear-gradient(180deg, rgba(18,15,12,0.12) 0%, rgba(18,15,12,0.76) 100%)'
    },
    'chapter-one': {
      num: '06', name: 'Chapter One', sub: 'Lantern, Dried Rose & Script', mode: 'dark',
      baseColor: '#150F0A', baseGrad: 'linear-gradient(160deg, #24190f 0%, #0e0a06 100%)', tintRgb: '21, 14, 9',
      cardRgb: '25, 18, 12', cardUserRgb: '36, 26, 18',
      topGrad: 'linear-gradient(180deg, rgba(21,14,9,0.74) 0%, rgba(21,14,9,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(21,14,9,0.04) 0%, rgba(21,14,9,0.80) 100%)',
      sidebarBg: 'rgba(24, 17, 11, 0.98)', menuBg: 'rgba(25, 18, 12, 0.96)', ribbonBg: 'rgba(40, 29, 19, 0.98)',
      text: '#F3E5CF', textMuted: '#C2AA8C', accent: '#DFB076', accentSoft: 'rgba(223, 176, 118, 0.16)',
      border: 'rgba(218, 172, 116, 0.36)', borderSoft: 'rgba(218, 172, 116, 0.18)',
      btnBg: 'rgba(62, 45, 30, 0.80)', btnHover: '#C6965C', btnHoverText: '#17100A',
      warnBg: 'rgba(198, 96, 66, 0.28)', warnBorder: '#DB7A5C', warnText: '#FAD0C0',
      coverText: '#FCF2E0', coverScrim: 'linear-gradient(180deg, rgba(20,13,8,0.12) 0%, rgba(20,13,8,0.76) 100%)'
    },
    'twilight-study': {
      num: '07', name: 'Twilight Study', sub: 'Rainy Window & Brass Lamp', mode: 'dark',
      baseColor: '#14100C', baseGrad: 'linear-gradient(160deg, #211b14 0%, #0e0b08 100%)', tintRgb: '19, 15, 11',
      cardRgb: '23, 19, 14', cardUserRgb: '33, 27, 20',
      topGrad: 'linear-gradient(180deg, rgba(19,15,11,0.72) 0%, rgba(19,15,11,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(19,15,11,0.04) 0%, rgba(19,15,11,0.78) 100%)',
      sidebarBg: 'rgba(22, 18, 13, 0.98)', menuBg: 'rgba(23, 19, 14, 0.96)', ribbonBg: 'rgba(36, 30, 22, 0.98)',
      text: '#EFE4D3', textMuted: '#BAA88F', accent: '#D4B485', accentSoft: 'rgba(212, 180, 133, 0.16)',
      border: 'rgba(208, 176, 130, 0.36)', borderSoft: 'rgba(208, 176, 130, 0.18)',
      btnBg: 'rgba(56, 46, 34, 0.80)', btnHover: '#B9986A', btnHoverText: '#15110C',
      warnBg: 'rgba(190, 102, 66, 0.28)', warnBorder: '#D8825E', warnText: '#F8D2C0',
      coverText: '#FAF1E1', coverScrim: 'linear-gradient(180deg, rgba(18,14,10,0.12) 0%, rgba(18,14,10,0.76) 100%)'
    },
    'ivy-sonnet': {
      num: '08', name: 'Ivy & Sonnet', sub: 'Pressed Leaves & Old Pages', mode: 'dark',
      baseColor: '#12120F', baseGrad: 'linear-gradient(160deg, #1d1d17 0%, #0c0c0a 100%)', tintRgb: '17, 17, 14',
      cardRgb: '21, 21, 18', cardUserRgb: '30, 30, 25',
      topGrad: 'linear-gradient(180deg, rgba(17,17,14,0.72) 0%, rgba(17,17,14,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(17,17,14,0.04) 0%, rgba(17,17,14,0.78) 100%)',
      sidebarBg: 'rgba(20, 20, 17, 0.98)', menuBg: 'rgba(21, 21, 18, 0.96)', ribbonBg: 'rgba(32, 32, 27, 0.98)',
      text: '#EAE6DC', textMuted: '#AEAA9D', accent: '#C0BCA5', accentSoft: 'rgba(192, 188, 165, 0.15)',
      border: 'rgba(186, 182, 160, 0.34)', borderSoft: 'rgba(186, 182, 160, 0.18)',
      btnBg: 'rgba(46, 46, 39, 0.80)', btnHover: '#A39F88', btnHoverText: '#131310',
      warnBg: 'rgba(180, 110, 74, 0.28)', warnBorder: '#D28B62', warnText: '#F6D2BC',
      coverText: '#F7F4EC', coverScrim: 'linear-gradient(180deg, rgba(15,15,12,0.12) 0%, rgba(15,15,12,0.76) 100%)'
    },
    'sunken-ruins': {
      num: '09', name: 'Sunken Ruins', sub: 'Sunlit Columns & Jade Pool', mode: 'dark',
      baseColor: '#121510', baseGrad: 'linear-gradient(160deg, #1d2318 0%, #0d0f0b 100%)', tintRgb: '16, 20, 14',
      cardRgb: '20, 24, 18', cardUserRgb: '29, 34, 25',
      topGrad: 'linear-gradient(180deg, rgba(16,20,14,0.70) 0%, rgba(16,20,14,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(16,20,14,0.04) 0%, rgba(16,20,14,0.76) 100%)',
      sidebarBg: 'rgba(19, 23, 17, 0.98)', menuBg: 'rgba(20, 24, 18, 0.96)', ribbonBg: 'rgba(31, 37, 27, 0.98)',
      text: '#F0ECDA', textMuted: '#B8B89F', accent: '#DACB96', accentSoft: 'rgba(218, 203, 150, 0.16)',
      border: 'rgba(212, 198, 146, 0.36)', borderSoft: 'rgba(212, 198, 146, 0.18)',
      btnBg: 'rgba(48, 54, 39, 0.80)', btnHover: '#BEB07C', btnHoverText: '#131710',
      warnBg: 'rgba(186, 118, 68, 0.28)', warnBorder: '#D6905A', warnText: '#F8D4B6',
      coverText: '#FBF7E8', coverScrim: 'linear-gradient(180deg, rgba(14,18,12,0.12) 0%, rgba(14,18,12,0.74) 100%)'
    },
    'misty-estate': {
      num: '10', name: 'Misty Rose Estate', sub: 'Light · Fog & White Roses', mode: 'light',
      baseColor: '#E7EAE3', baseGrad: 'linear-gradient(160deg, #eef1ea 0%, #d8ddd2 100%)', tintRgb: '240, 243, 236',
      cardRgb: '250, 251, 247', cardUserRgb: '240, 243, 236',
      topGrad: 'linear-gradient(180deg, rgba(246,248,242,0.84) 0%, rgba(246,248,242,0.22) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(246,248,242,0.06) 0%, rgba(246,248,242,0.86) 100%)',
      sidebarBg: 'rgba(247, 249, 244, 0.98)', menuBg: 'rgba(248, 250, 245, 0.96)', ribbonBg: 'rgba(232, 236, 227, 0.98)',
      text: '#293027', textMuted: '#5D685A', accent: '#5C6B57', accentSoft: 'rgba(92, 107, 87, 0.14)',
      border: 'rgba(96, 112, 91, 0.42)', borderSoft: 'rgba(96, 112, 91, 0.22)',
      btnBg: 'rgba(232, 237, 227, 0.92)', btnHover: '#5C6B57', btnHoverText: '#FAFBF8',
      warnBg: 'rgba(166, 92, 66, 0.18)', warnBorder: '#A65C42', warnText: '#7D3922',
      coverText: '#FBFDF9', coverScrim: 'linear-gradient(180deg, rgba(28,34,26,0.14) 0%, rgba(28,34,26,0.72) 100%)'
    },
    'candlelit-vanity': {
      num: '11', name: 'Candlelit Vanity', sub: 'Taper Flame, Mirror & Wine', mode: 'dark',
      baseColor: '#191312', baseGrad: 'linear-gradient(160deg, #291f1d 0%, #110d0c 100%)', tintRgb: '24, 18, 17',
      cardRgb: '29, 22, 21', cardUserRgb: '40, 31, 29',
      topGrad: 'linear-gradient(180deg, rgba(24,18,17,0.72) 0%, rgba(24,18,17,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(24,18,17,0.04) 0%, rgba(24,18,17,0.78) 100%)',
      sidebarBg: 'rgba(28, 21, 20, 0.98)', menuBg: 'rgba(29, 22, 21, 0.96)', ribbonBg: 'rgba(43, 33, 31, 0.98)',
      text: '#F2E7E1', textMuted: '#BFAEA7', accent: '#D4B0A8', accentSoft: 'rgba(212, 176, 168, 0.16)',
      border: 'rgba(208, 172, 164, 0.36)', borderSoft: 'rgba(208, 172, 164, 0.18)',
      btnBg: 'rgba(62, 48, 46, 0.80)', btnHover: '#B9948C', btnHoverText: '#1A1312',
      warnBg: 'rgba(194, 96, 82, 0.28)', warnBorder: '#DA7E70', warnText: '#FAD0CA',
      coverText: '#FCF3EE', coverScrim: 'linear-gradient(180deg, rgba(22,16,15,0.12) 0%, rgba(22,16,15,0.74) 100%)'
    },
    'crimson-nocturne': {
      num: '12', name: 'Crimson Nocturne', sub: 'Red Candles, Velvet & Pearls', mode: 'dark',
      baseColor: '#170A0D', baseGrad: 'linear-gradient(160deg, #2b1117 0%, #0f0608 100%)', tintRgb: '24, 9, 13',
      cardRgb: '28, 12, 16', cardUserRgb: '42, 18, 24',
      topGrad: 'linear-gradient(180deg, rgba(24,9,13,0.74) 0%, rgba(24,9,13,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(24,9,13,0.04) 0%, rgba(24,9,13,0.80) 100%)',
      sidebarBg: 'rgba(27, 11, 15, 0.98)', menuBg: 'rgba(28, 12, 16, 0.96)', ribbonBg: 'rgba(45, 19, 25, 0.98)',
      text: '#F5E7E5', textMuted: '#C7A6A8', accent: '#E2ACA6', accentSoft: 'rgba(226, 172, 166, 0.16)',
      border: 'rgba(214, 140, 138, 0.38)', borderSoft: 'rgba(214, 140, 138, 0.20)',
      btnBg: 'rgba(68, 28, 36, 0.82)', btnHover: '#C88D88', btnHoverText: '#180A0D',
      warnBg: 'rgba(206, 98, 72, 0.28)', warnBorder: '#E4846A', warnText: '#FFD4C8',
      coverText: '#FDF2F0', coverScrim: 'linear-gradient(180deg, rgba(22,8,11,0.12) 0%, rgba(22,8,11,0.76) 100%)'
    },
    'starlight-curtain': {
      num: '13', name: 'Starlight Curtain', sub: 'Twilight Lace & Crescent Moon', mode: 'dark',
      baseColor: '#191418', baseGrad: 'linear-gradient(160deg, #292028 0%, #110d10 100%)', tintRgb: '24, 19, 23',
      cardRgb: '28, 22, 27', cardUserRgb: '39, 31, 38',
      topGrad: 'linear-gradient(180deg, rgba(24,19,23,0.70) 0%, rgba(24,19,23,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(24,19,23,0.04) 0%, rgba(24,19,23,0.78) 100%)',
      sidebarBg: 'rgba(27, 21, 26, 0.98)', menuBg: 'rgba(28, 22, 27, 0.96)', ribbonBg: 'rgba(42, 33, 40, 0.98)',
      text: '#F3E8EA', textMuted: '#C2AEB4', accent: '#E0BAC2', accentSoft: 'rgba(224, 186, 194, 0.16)',
      border: 'rgba(218, 178, 188, 0.36)', borderSoft: 'rgba(218, 178, 188, 0.18)',
      btnBg: 'rgba(58, 45, 55, 0.80)', btnHover: '#C49CA6', btnHoverText: '#1A1419',
      warnBg: 'rgba(196, 108, 86, 0.28)', warnBorder: '#DF8E78', warnText: '#FCD5CA',
      coverText: '#FDF4F6', coverScrim: 'linear-gradient(180deg, rgba(22,17,21,0.12) 0%, rgba(22,17,21,0.74) 100%)'
    },
    'lavender-cherub': {
      num: '14', name: 'Lavender Cherub', sub: 'Light · Lilac Roses & Mirror', mode: 'light',
      baseColor: '#EFE7E1', baseGrad: 'linear-gradient(160deg, #f5eee9 0%, #dfd2d8 100%)', tintRgb: '246, 239, 234',
      cardRgb: '253, 249, 246', cardUserRgb: '245, 237, 235',
      topGrad: 'linear-gradient(180deg, rgba(250,245,241,0.84) 0%, rgba(250,245,241,0.22) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(250,245,241,0.06) 0%, rgba(250,245,241,0.86) 100%)',
      sidebarBg: 'rgba(250, 246, 243, 0.98)', menuBg: 'rgba(251, 247, 244, 0.96)', ribbonBg: 'rgba(238, 229, 228, 0.98)',
      text: '#382C38', textMuted: '#726073', accent: '#7E668D', accentSoft: 'rgba(126, 102, 141, 0.14)',
      border: 'rgba(130, 106, 144, 0.40)', borderSoft: 'rgba(130, 106, 144, 0.22)',
      btnBg: 'rgba(239, 230, 235, 0.92)', btnHover: '#7E668D', btnHoverText: '#FDFBFE',
      warnBg: 'rgba(168, 88, 78, 0.18)', warnBorder: '#A8584E', warnText: '#7D342C',
      coverText: '#FDF8FA', coverScrim: 'linear-gradient(180deg, rgba(44,32,46,0.14) 0%, rgba(44,32,46,0.72) 100%)'
    },
    'meadow-fable': {
      num: '15', name: 'Meadow Fable', sub: 'Sunlit Book & Pink Blossoms', mode: 'dark',
      baseColor: '#18150E', baseGrad: 'linear-gradient(160deg, #272216 0%, #100e09 100%)', tintRgb: '23, 19, 12',
      cardRgb: '26, 22, 15', cardUserRgb: '37, 31, 21',
      topGrad: 'linear-gradient(180deg, rgba(23,19,12,0.70) 0%, rgba(23,19,12,0.12) 100%)',
      botGrad: 'linear-gradient(180deg, rgba(23,19,12,0.04) 0%, rgba(23,19,12,0.78) 100%)',
      sidebarBg: 'rgba(25, 21, 14, 0.98)', menuBg: 'rgba(26, 22, 15, 0.96)', ribbonBg: 'rgba(40, 34, 23, 0.98)',
      text: '#F5EDDC', textMuted: '#C4B79C', accent: '#E3C38C', accentSoft: 'rgba(227, 195, 140, 0.16)',
      border: 'rgba(222, 190, 136, 0.36)', borderSoft: 'rgba(222, 190, 136, 0.18)',
      btnBg: 'rgba(58, 50, 34, 0.80)', btnHover: '#C6A670', btnHoverText: '#19150E',
      warnBg: 'rgba(194, 114, 72, 0.28)', warnBorder: '#DA8E60', warnText: '#FAD5BA',
      coverText: '#FCF7E8', coverScrim: 'linear-gradient(180deg, rgba(20,16,10,0.12) 0%, rgba(20,16,10,0.74) 100%)'
    }
  };

  const CHAT_FONTS = [
    { id: 'Lora', label: 'Lora — Văn học cổ điển' },
    { id: 'Cormorant Garamond', label: 'Cormorant Garamond — Thanh mảnh' },
    { id: 'EB Garamond', label: 'EB Garamond — Bản thảo cũ' },
    { id: 'Crimson Pro', label: 'Crimson Pro — Sách tiểu thuyết' },
    { id: 'Newsreader', label: 'Newsreader — Sách in cổ' },
    { id: 'Spectral', label: 'Spectral — Kỳ ảo cổ tích' },
    { id: 'Playfair Display', label: 'Playfair Display — Quý tộc' },
    { id: 'Bitter', label: 'Bitter — Khắc gỗ mộc' },
    { id: 'Philosopher', label: 'Philosopher — Mộng mơ' },
    { id: 'Be Vietnam Pro', label: 'Be Vietnam Pro — Gọn rõ' }
  ];

  const PLACEHOLDER_PRESETS = [
    'O ancient tome, awaken thee…',
    'Whisper unto these forgotten pages…',
    'Speak, O chronicle of shadows…',
    'Inscribe thy tale by candlelight…',
    'Unseal the lost manuscript…'
  ];

  /* =========================================================================
   * 2. CẤU HÌNH (CỠ CHỮ 14px + AUTO SYNC REPO GITHUB + CHRONICLES OF THE LOST)
   * ========================================================================= */
  const FIXED_MENU_TITLE = 'Chronicles of the Lost';
  const STORAGE_KEY = 'vw_chronicles_aistudio_v13';
  const GH_CACHE_KEY = 'vw_chronicles_gh_cache_v13';
  const DEFAULT_CFG = {
    theme: 'briarwood-manor',
    githubRepo: 'thuytrangvuong0806-dev/theme',
    useCustomBg: false,
    bgUrl: '',
    bgBlur: 0,
    bgTint: 12,
    cardOpacity: 78,
    chatWidth: 860,
    chatFont: 'Lora',
    customChatFont: '',
    fontSize: 14,
    lineHeight: 1.72,
    btnIdle: 'Unseal',
    btnRunning: 'Ancient words awaken…',
    placeholder: 'O ancient tome, awaken thee…',
    antiMisclick: true,
    hideThinking: true,
    showTurnStats: true,
    showFloatStats: false,
    userLabel: 'LỜI DẪN',
    aiPrefix: 'Chương',
    useCustomCover: false,
    coverUrl: '',
    orbPos: null,
    menuPos: null
  };

  let cfg = (() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? { ...DEFAULT_CFG, ...JSON.parse(s) } : { ...DEFAULT_CFG };
    } catch {
      return { ...DEFAULT_CFG };
    }
  })();

  async function gmGet(key, fallback = '') {
    try {
      if (typeof GM !== 'undefined' && typeof GM.getValue === 'function') return await GM.getValue(key, fallback);
      if (typeof GM_getValue === 'function') return GM_getValue(key, fallback);
    } catch {}
    return fallback;
  }

  function gmSet(key, val) {
    try {
      if (typeof GM !== 'undefined' && typeof GM.setValue === 'function') { GM.setValue(key, val); return; }
      if (typeof GM_setValue === 'function') { GM_setValue(key, val); }
    } catch {}
  }

  async function loadPersistedCfg() {
    try {
      const gmRaw = await gmGet(STORAGE_KEY, '');
      const lsRaw = localStorage.getItem(STORAGE_KEY) || '';
      const raw = gmRaw || lsRaw;
      if (raw) {
        cfg = { ...DEFAULT_CFG, ...JSON.parse(raw) };
        if (!gmRaw) gmSet(STORAGE_KEY, raw);
        if (!lsRaw) try { localStorage.setItem(STORAGE_KEY, raw); } catch {}
      }
    } catch {}
  }

  const saveCfg = () => {
    const json = JSON.stringify(cfg);
    try { localStorage.setItem(STORAGE_KEY, json); } catch {}
    gmSet(STORAGE_KEY, json);
  };

  const themeImages = {};
  const githubThemeUrls = {};
  let githubGallery = [];
  let media = { bgData: '', coverData: '' };
  const IDB_NAME = 'vw_chronicles_media_v13';

  function openDB() {
    return new Promise((res, rej) => {
      if (!window.indexedDB) return rej();
      const r = indexedDB.open(IDB_NAME, 1);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains('img')) r.result.createObjectStore('img');
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej();
    });
  }

  async function dbGet(k) {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const req = db.transaction('img', 'readonly').objectStore('img').get(k);
        req.onsuccess = () => res(req.result || '');
        req.onerror = () => res('');
      });
    } catch { return ''; }
  }

  async function dbSet(k, v) {
    try {
      const db = await openDB();
      return await new Promise((res) => {
        const tx = db.transaction('img', 'readwrite');
        tx.objectStore('img').put(v, k);
        tx.oncomplete = () => res(true);
        tx.onerror = () => res(false);
      });
    } catch { return false; }
  }

  async function loadAllSavedLocalImages() {
    media.bgData = await dbGet('bgData');
    media.coverData = await dbGet('coverData');
    await Promise.all(THEME_ORDER.map(async (id) => {
      const d = await dbGet('theme_' + id);
      if (d) themeImages[id] = d;
    }));
  }

  function resizeDataUrl(dataUrl, maxW = 1440, quality = 0.88) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        let w = im.width, h = im.height;
        if (w <= maxW) return resolve(dataUrl);
        h = Math.round((h * maxW) / w);
        w = maxW;
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(im, 0, 0, w, h);
        try { resolve(cv.toDataURL('image/jpeg', quality)); } catch { resolve(dataUrl); }
      };
      im.onerror = () => resolve(dataUrl);
      im.src = dataUrl;
    });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
  }

  function fileToDataUrl(file, maxW = 1440) {
    return blobToDataUrl(file).then((d) => resizeDataUrl(d, maxW, 0.88));
  }

  function gmRequest(opts) {
    return new Promise((resolve, reject) => {
      const fn = (typeof GM !== 'undefined' && typeof GM.xmlHttpRequest === 'function')
        ? GM.xmlHttpRequest
        : (typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest : null);
      if (!fn) return reject(new Error('NO_GM'));
      let done = false;
      const fin = (ok, v) => { if (!done) { done = true; ok ? resolve(v) : reject(v); } };
      try {
        const p = fn({
          timeout: 14000,
          ...opts,
          onload: (res) => fin(true, res),
          onerror: (err) => fin(false, err),
          ontimeout: () => fin(false, new Error('TIMEOUT'))
        });
        if (p && typeof p.then === 'function') p.then((res) => fin(true, res), (err) => fin(false, err));
      } catch (e) { fin(false, e); }
    });
  }

  async function fetchJsonCrossOrigin(url) {
    try {
      const res = await gmRequest({ method: 'GET', url, headers: { Accept: 'application/vnd.github+json' } });
      if (res && res.status >= 200 && res.status < 300 && res.responseText) {
        return JSON.parse(res.responseText);
      }
    } catch {}
    const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  }

  /* =========================================================================
   * 3. TỰ ĐỘNG ĐỒNG BỘ ẢNH TỪ REPO GITHUB (thuytrangvuong0806-dev/theme)
   * ========================================================================= */
  function parseGithubSpec(raw) {
    const s = (raw || '').trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const m = s.match(/^(?:(?:raw\.)?github(?:usercontent)?\.com\/)?([^/\s]+)\/([^/\s]+)(?:\/(?:tree|blob)\/[^/]+)?(?:\/(.+))?$/i);
    if (!m) return null;
    return { owner: m[1], repo: m[2].replace(/\.git$/i, ''), path: (m[3] || '').replace(/^\/+|\/+$/g, '') };
  }

  function applyGithubGallery(items) {
    githubGallery = items || [];
    THEME_ORDER.forEach((id) => delete githubThemeUrls[id]);
    githubGallery.forEach((item, idx) => {
      if (idx < THEME_ORDER.length) githubThemeUrls[THEME_ORDER[idx]] = item.url;
    });
  }

  function loadGithubCache() {
    try {
      const raw = localStorage.getItem(GH_CACHE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.repo === cfg.githubRepo && Array.isArray(parsed.items) && parsed.items.length > 0) {
        applyGithubGallery(parsed.items);
        return true;
      }
    } catch {}
    return false;
  }

  async function syncGithubRepo(forceNotify = false) {
    const spec = parseGithubSpec(cfg.githubRepo);
    if (!spec) {
      if (forceNotify) toast('Link GitHub chưa đúng dạng owner/repo');
      return;
    }

    setStatus(`Đang đồng bộ ảnh từ GitHub (${spec.owner}/${spec.repo})…`);
    const isImgFile = (name) => /\.(jpe?g|png|webp|gif|avif)$/i.test(name || '');
    const collect = [];

    try {
      const baseApi = `https://api.github.com/repos/${spec.owner}/${spec.repo}/contents${spec.path ? '/' + spec.path : ''}`;
      const list = await fetchJsonCrossOrigin(baseApi);
      if (!Array.isArray(list)) throw new Error('EMPTY');

      const dirs = [];
      for (const entry of list) {
        if (entry.type === 'file' && isImgFile(entry.name) && entry.download_url) {
          collect.push({ name: entry.name, url: entry.download_url });
        } else if (entry.type === 'dir' && dirs.length < 4) {
          dirs.push(entry.url);
        }
      }

      if (collect.length < THEME_ORDER.length && dirs.length > 0) {
        for (const dUrl of dirs) {
          try {
            const sub = await fetchJsonCrossOrigin(dUrl);
            if (Array.isArray(sub)) {
              for (const entry of sub) {
                if (entry.type === 'file' && isImgFile(entry.name) && entry.download_url) {
                  collect.push({ name: entry.name, url: entry.download_url });
                }
              }
            }
          } catch {}
        }
      }

      collect.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

      if (collect.length > 0) {
        applyGithubGallery(collect);
        try {
          localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ repo: cfg.githubRepo, items: collect, ts: Date.now() }));
        } catch {}
        currentBgUrl = '';
        renderGithubBgChips();
        refreshAllThumbnails();
        applyTheme();
        setStatus(`Đã nạp ${collect.length} ảnh từ GitHub (${spec.owner}/${spec.repo}) ✓`);
        if (forceNotify) toast(`Đã đồng bộ ${collect.length} ảnh từ GitHub ✓`);
      } else {
        setStatus('Repo GitHub chưa có file ảnh (.jpg/.png/.webp) nào.');
        if (forceNotify) toast('Không tìm thấy file ảnh trong repo GitHub');
      }
    } catch {
      setStatus('Không đọc được repo GitHub (kiểm tra repo đã đặt Public chưa).');
      if (forceNotify) toast('Không đọc được repo GitHub — kiểm tra chế độ Public nhé');
    }
  }

  function loadIntoImg(imgEl, url, onDone) {
    if (!imgEl) return;
    if (!url) {
      imgEl.style.opacity = '0';
      imgEl.removeAttribute('src');
      if (onDone) onDone(false);
      return;
    }

    const reqId = String(Date.now() + Math.random());
    imgEl.dataset.reqId = reqId;
    imgEl.referrerPolicy = 'no-referrer';

    const finish = (ok) => {
      if (imgEl.dataset.reqId !== reqId) return;
      imgEl.style.opacity = ok ? '1' : '0';
      if (onDone) onDone(ok);
    };

    if (url.startsWith('data:') || url.startsWith('blob:')) {
      imgEl.onload = () => finish(true);
      imgEl.onerror = () => finish(false);
      imgEl.src = url;
      if (imgEl.complete && imgEl.naturalWidth > 0) finish(true);
      return;
    }

    imgEl.style.opacity = '1';
    imgEl.onload = () => finish(true);
    imgEl.onerror = async () => {
      if (imgEl.dataset.reqId !== reqId) return;
      imgEl.style.opacity = '0';
      try {
        const cached = await dbGet('cache_' + url);
        if (cached) {
          imgEl.onload = () => finish(true);
          imgEl.onerror = () => finish(false);
          imgEl.src = cached;
          return;
        }
        const res = await gmRequest({ method: 'GET', url, responseType: 'blob' });
        let dataUrl = '';
        if (res && res.status >= 200 && res.status < 400) {
          if (res.response instanceof Blob && res.response.size > 150) {
            dataUrl = await blobToDataUrl(res.response);
          } else if (res.response instanceof ArrayBuffer && res.response.byteLength > 150) {
            dataUrl = await blobToDataUrl(new Blob([res.response], { type: 'image/jpeg' }));
          }
        }
        if (dataUrl && dataUrl.startsWith('data:image/')) {
          const compact = await resizeDataUrl(dataUrl, 1360, 0.86);
          dbSet('cache_' + url, compact);
          imgEl.onload = () => finish(true);
          imgEl.onerror = () => finish(false);
          imgEl.src = compact;
          return;
        }
      } catch {}
      finish(false);
    };

    imgEl.src = url;
    if (imgEl.complete && imgEl.naturalWidth > 0) finish(true);
  }

  /* =========================================================================
   * 4. NẠP FONT (MONSIEUR LA DOULAISE BAY LƯỢN CHO TIÊU ĐỀ MENU + CORMORANT)
   * ========================================================================= */
  const SINGLE_WEIGHT_SCRIPTS = new Set([
    'Monsieur La Doulaise', 'Great Vibes', 'Pinyon Script', 'Italianno', 'Alex Brush', 'Mrs Saint Delafield', 'Dancing Script'
  ]);
  const loadedFonts = new Set();

  function loadFont(name) {
    const clean = (name || '').trim();
    if (!clean || loadedFonts.has(clean)) return;
    loadedFonts.add(clean);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const enc = encodeURIComponent(clean).replace(/%20/g, '+');
    link.href = SINGLE_WEIGHT_SCRIPTS.has(clean)
      ? `https://fonts.googleapis.com/css2?family=${enc}&display=swap`
      : `https://fonts.googleapis.com/css2?family=${enc}:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap`;
    document.head.appendChild(link);
  }

  /* =========================================================================
   * 5. STYLESHEET — FIX TRIỆT ĐỂ SIDEBAR TRONG SUỐT + ĐỒNG BỘ TRANG HISTORY
   * ========================================================================= */
  function injectStyles() {
    if (document.getElementById('vw-v13-style')) return;
    const style = document.createElement('style');
    style.id = 'vw-v13-style';
    style.textContent = `
      /* 1) TRIỆT TIÊU Ô ĐÓNG BĂNG */
      ms-frozen-lake-overlay,
      .ms-frozen-lake-overlay {
        display: none !important;
        pointer-events: none !important;
      }


      /* 2) ẨN SẠCH THINKING */
      body.vw-hide-thinking [data-vw-is-thought="1"],
      body.vw-hide-thinking ms-thought-chunk,
      body.vw-hide-thinking .thought-container,
      body.vw-hide-thinking .thoughts-container,
      body.vw-hide-thinking .thought-panel,
      body.vw-hide-thinking ms-chat-turn[data-vw-thought-only="1"] {
        display: none !important;
      }

      /* 3) CHỈ TẮT BACKDROP-FILTER TRÊN CÁC VỎ CHÍNH (HẾT GIẬT KHI CUỘN) */
      html, body, app-root, ms-app, ms-playground, ms-chunk-editor,
      section.chunk-editor, section.chunk-editor-main, ms-chat-session,
      ms-autoscroll-container, mat-sidenav-container, mat-sidenav-content,
      .mat-drawer-container, .mat-drawer-content, .chat-view-container {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }

      /* 4) BIẾN THEME CHỈ ĐẶT TRÊN :root */
      :root {
        --vw-base: #111510;
        --vw-base-grad: linear-gradient(160deg, #161c14 0%, #0d100c 100%);
        --vw-wash: radial-gradient(ellipse at center, rgba(14,18,13,0.12) 38%, rgba(10,13,9,0.38) 100%);
        --vw-card: rgba(17, 21, 16, 0.78);
        --vw-card-user: rgba(25, 31, 23, 0.82);
        --vw-top-grad: linear-gradient(180deg, rgba(13,17,12,0.72) 0%, rgba(13,17,12,0.12) 100%);
        --vw-bot-grad: linear-gradient(180deg, rgba(13,17,12,0.04) 0%, rgba(13,17,12,0.78) 100%);
        --vw-sidebar-bg: rgba(17, 21, 16, 0.98);
        --vw-menu-bg: rgba(18, 22, 17, 0.96);
        --vw-ribbon: rgba(28, 34, 26, 0.98);
        --vw-text: #ECEAE0;
        --vw-muted: #AEB5A4;
        --vw-accent: #C9CAA4;
        --vw-accent-soft: rgba(201, 202, 164, 0.16);
        --vw-border: rgba(198, 199, 163, 0.34);
        --vw-border-soft: rgba(198, 199, 163, 0.18);
        --vw-btn-bg: rgba(40, 48, 37, 0.80);
        --vw-btn-hover: #A9AA84;
        --vw-btn-hover-text: #121611;
        --vw-warn-bg: rgba(182, 114, 72, 0.28);
        --vw-warn-border: #D48E60;
        --vw-warn-text: #F6D3BA;
        --vw-cover-text: #F7F6EC;
        --vw-cover-scrim: linear-gradient(180deg, rgba(12,16,11,0.12), rgba(12,16,11,0.76));
        --vw-chat-font: 'Lora', Georgia, serif;
--vw-user-font: 'Nunito', sans-serif;
        --vw-chat-size: 14px;
        --vw-chat-lh: 1.72;
        --vw-chat-width: 860px;
        --vw-menu-script: 'Monsieur La Doulaise', cursive;
        --vw-menu-font: 'Cormorant Garamond', Georgia, serif;
      }

      /* 5) XUYÊN NỀN TOÀN BỘ BIẾN MATERIAL 3 & AI STUDIO CHO VÙNG NỘI DUNG */
      :root, html, body, .dark-theme, .light-theme, app-root {
        --color-surface: transparent !important;
        --color-surface-dim: transparent !important;
        --color-surface-bright: transparent !important;
        --color-surface-container-lowest: transparent !important;
        --color-surface-container-low: transparent !important;
        --color-surface-container: transparent !important;
        --color-surface-container-high: transparent !important;
        --color-surface-container-highest: transparent !important;
        --color-background: transparent !important;
        --color-v3-surface: transparent !important;
        --color-v3-surface-container: transparent !important;
        --color-v3-surface-container-low: transparent !important;
        --color-v3-surface-container-lowest: transparent !important;
        --mat-app-background-color: transparent !important;
        --mat-sidenav-content-background-color: transparent !important;
        --mat-sys-background: transparent !important;
        --mat-sys-surface: transparent !important;
        --mat-sys-surface-container: transparent !important;
        --mat-sys-surface-container-low: transparent !important;
        --mat-sys-surface-container-lowest: transparent !important;
        --mat-sys-surface-container-high: transparent !important;
        --mat-sys-surface-container-highest: transparent !important;
        --gm3-sys-color-background: transparent !important;
        --gm3-sys-color-surface: transparent !important;
        --gm3-sys-color-surface-container-lowest: transparent !important;
        --gm3-sys-color-surface-container-low: transparent !important;
      }

      html, body {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        color: var(--vw-text) !important;
        transform: none !important;
      }

      /* 6) SÂN KHẤU ẢNH NỀN TÁCH LỚP GPU RIÊNG */
      #vw-bg-stage {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        z-index: 0 !important;
        pointer-events: none !important;
        overflow: hidden !important;
        background: var(--vw-base-grad) !important;
        transform: translateZ(0);
        will-change: transform;
contain: strict;
      }
      #vw-bg-img {
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        z-index: 1 !important;
        object-fit: cover !important;
        object-position: center center !important;
        display: block !important;
        opacity: 0;
        pointer-events: none !important;
        transition: opacity 0.28s ease;
      }
      #vw-bg-wash {
        position: absolute !important;
        inset: 0 !important;
        z-index: 2 !important;
        background: var(--vw-wash) !important;
        pointer-events: none !important;
      }

      /* 7) XUYÊN NỀN KHUNG CHÍNH (KHÔNG ĐỤNG MENU TRÁI/PHẢI!) */
      body > app-root,
      ms-app, ms-console-app, ms-playground, ms-playground-page,
      mat-sidenav-container, mat-sidenav-content,
      .mat-drawer-container, .mat-drawer-content,
      .banner-and-app-container, .makersuite-layout, .overall-container,
      .layout-wrapper, .router-outlet-wrapper, .content-container,
      .page-content-wrapper,
      ms-chunk-editor, ms-chunk-editor > section,
      section.chunk-editor, section.chunk-editor-main,
      ms-prompt-renderer, ms-prompt-switcher, ms-bidi-chat,
      ms-chat-session, ms-autoscroll-container,
      cdk-virtual-scroll-viewport, .cdk-virtual-scroll-content-wrapper,
      .multiturn-editor, .main-content, .chat-view-container,
      .chat-container, .conversation-container, .turns-container,
      .chat-session-content, .turn-wrapper,
      ms-library, ms-my-library, ms-history,
      ms-zero-state, .zero-state-container, ms-hallucinations-disclaimer, main {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      app-root { position: relative !important; z-index: 1 !important; }
      .cdk-overlay-container { z-index: 9000 !important; }

      /* 8) FIX TRIỆT ĐỂ 100% MENU BÊN TRÁI (≡) & BẢNG CÀI ĐẶT PHẢI (⚙️) — KHÔNG BAO GIỜ TRONG SUỐT! */
      /* Khi menu trái đang ĐÓNG -> tắt sạch viền & bóng đổ gốc để không thò ra mép trái */
      ms-navbar, ms-navbar > *, ms-sidenav, ms-nav-rail, ms-navigation,
      ms-console-sidenav, mat-sidenav, .mat-sidenav, .mat-drawer, nav {
        border: none !important;
        box-shadow: none !important;
      }
      /* Chỉ bật nền đặc & viền khi menu trái/phải ĐANG MỞ */
      [data-vw-sidebar="1"], .mat-drawer-opened,
      ms-navbar, ms-sidenav, ms-nav-rail, ms-navigation, ms-console-sidenav,
      mat-sidenav, .mat-sidenav, .mat-drawer, .mat-drawer-inner-container, nav,
      ms-run-settings, ms-right-side-panel {
        --color-surface: var(--vw-sidebar-bg) !important;
        --color-surface-container-lowest: var(--vw-sidebar-bg) !important;
        --color-surface-container-low: var(--vw-sidebar-bg) !important;
        --color-surface-container: var(--vw-sidebar-bg) !important;
        --color-surface-container-high: var(--vw-sidebar-bg) !important;
        --color-background: var(--vw-sidebar-bg) !important;
        --color-sidebars-background: var(--vw-sidebar-bg) !important;
        --color-v3-surface: var(--vw-sidebar-bg) !important;
        --color-v3-surface-container: var(--vw-sidebar-bg) !important;
        --color-v3-surface-container-low: var(--vw-sidebar-bg) !important;
        --mat-sys-surface: var(--vw-sidebar-bg) !important;
        --mat-sys-surface-container: var(--vw-sidebar-bg) !important;
        --mat-sys-surface-container-low: var(--vw-sidebar-bg) !important;
        --gm3-sys-color-surface: var(--vw-sidebar-bg) !important;
        background: var(--vw-sidebar-bg) !important;
        background-color: var(--vw-sidebar-bg) !important;
        color: var(--vw-text) !important;
        z-index: 85 !important;
      }
      [data-vw-sidebar="1"], .mat-drawer-opened {
        box-shadow: 8px 0 36px rgba(0, 0, 0, 0.58) !important;
        border-right: 1px solid var(--vw-border) !important;
      }
      [data-vw-sidebar="right"], ms-run-settings, ms-right-side-panel {
        box-shadow: -8px 0 36px rgba(0, 0, 0, 0.58) !important;
        border-left: 1px solid var(--vw-border) !important;
        border-right: none !important;
      }
      .mat-drawer-backdrop.mat-drawer-shown {
        background-color: rgba(0, 0, 0, 0.56) !important;
        z-index: 75 !important;
      }
      [data-vw-sidebar="1"] a, [data-vw-sidebar="1"] button, [data-vw-sidebar="1"] span,
      ms-navbar a, ms-navbar button, ms-navbar span,
      nav a, nav button, nav span,
      mat-sidenav a, mat-sidenav button, mat-sidenav span,
      .mat-drawer a, .mat-drawer button, .mat-drawer span,
      ms-run-settings label, ms-run-settings span, ms-run-settings button {
        color: var(--vw-text) !important;
      }
      [data-vw-sidebar="1"] a.active,
      [data-vw-sidebar="1"] [aria-current="page"],
      ms-navbar a.active, nav a.active, .mat-drawer a.active {
        background: var(--vw-accent-soft) !important;
        border: 1px solid var(--vw-border-soft) !important;
        border-radius: 6px !important;
      }

      /* 9) ĐỒNG BỘ TRỌN BỘ TRANG HISTORY / LIBRARY THEO THEME */
      [data-vw-history-card="1"],
      ms-library mat-card, ms-my-library mat-card,
      ms-library .mat-mdc-card, ms-my-library .mat-mdc-card,
      ms-prompt-card, .prompt-card, .library-card {
        background: var(--vw-card) !important;
        background-color: var(--vw-card) !important;
        border: 1px solid var(--vw-border) !important;
        border-radius: 8px !important;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.24), inset 0 0 0 3px transparent, inset 0 0 0 4px var(--vw-border-soft) !important;
        color: var(--vw-text) !important;
        transition: border-color 0.18s ease, transform 0.16s ease !important;
      }
      [data-vw-history-card="1"]:hover {
        border-color: var(--vw-accent) !important;
      }
      [data-vw-history-card="1"] *,
      ms-prompt-card * {
        color: var(--vw-text) !important;
      }
      [data-vw-history-card="1"] a,
      [data-vw-history-card="1"] h2,
      [data-vw-history-card="1"] h3,
      [data-vw-history-card="1"] .title,
      [data-vw-history-card="1"] .name {
        font-family: var(--vw-chat-font) !important;
      }
      [data-vw-history-search="1"] {
        background: var(--vw-card) !important;
        border: 1px solid var(--vw-border) !important;
        border-radius: 6px !important;
        color: var(--vw-text) !important;
      }
      [data-vw-history-search="1"] input {
        color: var(--vw-text) !important;
        font-family: var(--vw-chat-font) !important;
      }
      [data-vw-history-search="1"] input::placeholder {
        color: var(--vw-muted) !important;
        font-style: italic !important;
      }
      [data-vw-history-tabs="1"] {
        background: var(--vw-card) !important;
        border: 1px solid var(--vw-border) !important;
        border-radius: 999px !important;
      }
      [data-vw-history-tabs="1"] button,
      [data-vw-history-tabs="1"] a {
        color: var(--vw-text) !important;
        font-family: var(--vw-menu-font) !important;
        font-style: italic !important;
      }
      [data-vw-history-tabs="1"] [aria-selected="true"],
      [data-vw-history-tabs="1"] [aria-pressed="true"],
      [data-vw-history-tabs="1"] .active,
      [data-vw-history-tabs="1"] .selected {
        background: var(--vw-accent-soft) !important;
        color: var(--vw-accent) !important;
        border: 1px solid var(--vw-border) !important;
      }
      [data-vw-history-heading="1"] {
        font-family: var(--vw-menu-font) !important;
        font-style: italic !important;
        color: var(--vw-text) !important;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);
      }

      /* 10) THANH TIÊU ĐỀ TRÊN CÙNG */
      ms-playground-toolbar, ms-toolbar, ms-header, header, .toolbar-container {
        background: var(--vw-top-grad) !important;
        border-bottom: 1px solid var(--vw-border-soft) !important;
        color: var(--vw-text) !important;
      }
      ms-playground-toolbar > *, ms-toolbar > *, ms-header > *, header > *, .toolbar-container > * {
        background-color: transparent !important;
      }
      ms-playground-toolbar h1, ms-toolbar h1, ms-toolbar .title, ms-toolbar input {
        font-family: var(--vw-menu-font) !important;
        font-style: italic !important;
        color: var(--vw-text) !important;
      }
      ms-playground-toolbar button, ms-toolbar button,
      ms-prompt-input-wrapper button:not(.vw-run-btn) {
        color: var(--vw-text) !important;
      }
      ms-playground-toolbar button, ms-toolbar button {
        background: var(--vw-accent-soft) !important;
      }
      ms-app, ms-playground-toolbar, ms-toolbar, ms-chat-turn, ms-prompt-input-wrapper, ms-prompt-box {
        color: var(--vw-text) !important;
      }
      .material-symbols-outlined, .material-icons, .google-symbols, mat-icon {
        font-family: 'Material Symbols Outlined', 'Material Icons', 'Google Symbols' !important;
        font-style: normal !important;
      }

      /* 11) NÚT 3 CHẤM (DELETE / BRANCH / EDIT / RERUN) SẮC NÉT CẢ LIGHT & DARK */
      /* Xóa sạch nền viên thuốc đen xám bọc quanh 2 nút ✓✓ và ⋮ */
      ms-chat-turn-options,
      ms-chat-turn-options > div,
      ms-chat-turn .actions-container,
      ms-chat-turn .actions,
      ms-chat-turn .turn-options,
      ms-chat-turn .chat-turn-options,
      ms-chat-turn .hover-actions,
      ms-chat-turn .turn-actions,
      ms-chat-turn .turn-footer {
        background: transparent !important;
        background-color: transparent !important;
        box-shadow: none !important;
        border: none !important;
      }
      ms-chat-turn-options button,
      ms-chat-turn .actions-container button,
      ms-chat-turn .turn-options button,
      ms-chat-turn button.toggle-edit-button,
      ms-chat-turn button.rerun-button,
      ms-chat-turn button[aria-haspopup="menu"],
      [data-vw-history-card="1"] button[aria-haspopup="menu"] {
        color: var(--vw-text) !important;
        background: var(--vw-btn-bg) !important;
        border: 1px solid var(--vw-border) !important;
        border-radius: 5px !important;
        opacity: 0.95 !important;
      }
      ms-chat-turn-options button:hover,
      ms-chat-turn .actions-container button:hover,
      ms-chat-turn button[aria-haspopup="menu"]:hover {
        background: var(--vw-btn-hover) !important;
        color: var(--vw-btn-hover-text) !important;
        opacity: 1 !important;
      }
      ms-chat-turn-options button .material-symbols-outlined,
      ms-chat-turn-options button mat-icon,
      ms-chat-turn-options button span,
      ms-chat-turn-options button svg,
      ms-chat-turn .actions-container button .material-symbols-outlined,
      ms-chat-turn .actions-container button mat-icon,
      ms-chat-turn button[aria-haspopup="menu"] .material-symbols-outlined,
      ms-chat-turn button[aria-haspopup="menu"] mat-icon {
        color: inherit !important;
        fill: currentColor !important;
        opacity: 1 !important;
      }

      .mat-mdc-menu-panel, .mat-mdc-select-panel, .mat-mdc-dialog-surface, .mdc-dialog__surface {
        background: var(--vw-menu-bg) !important;
        color: var(--vw-text) !important;
        border: 1px solid var(--vw-border) !important;
        border-radius: 4px !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.38) !important;
      }
      .mat-mdc-menu-item, .mat-mdc-option,
      .mat-mdc-menu-item .mdc-list-item__primary-text,
      .mat-mdc-menu-item .material-symbols-outlined,
      .mat-mdc-menu-item mat-icon,
      .mat-mdc-menu-item span {
        color: var(--vw-text) !important;
        opacity: 1 !important;
      }
      .mat-mdc-menu-item:hover, .mat-mdc-option:hover {
        background: var(--vw-accent-soft) !important;
      }

      /* 12) KHUNG TIN NHẮN */
      /* Giữ cuộn sát dưới thanh Playground, KHÔNG bung rộng 2 bên */
      ms-chunk-editor, section.chunk-editor, section.chunk-editor-main,
      ms-prompt-renderer, ms-chat-session, ms-autoscroll-container,
      .chat-view-container, .chat-container, .conversation-container,
      .turns-container, .chat-session-content {
        padding-top: 0 !important;
        margin-top: 0 !important;
      }
      ms-playground-toolbar, ms-toolbar {
        position: relative !important;
        z-index: 25 !important;
      }

      /* Khung đọc giữ nguyên tỉ lệ gọn đẹp + tối ưu mượt 60fps */
      ms-chat-turn {
        display: block !important;
        max-width: var(--vw-chat-width) !important;
        margin: 16px auto !important;
        padding: 0 10px 0px 8px !important;
        box-sizing: border-box !important;
        background: transparent !important;
        contain: layout style;
      }
      ms-chat-turn > div {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      ms-chat-turn .chat-turn-container {
        display: block !important;
        background: var(--vw-card) !important;
        border: 1px solid var(--vw-border) !important;
        outline: 1px solid var(--vw-border-soft) !important;
        outline-offset: -5px !important;
        border-radius: 10px !important;
        box-shadow: none !important;
        padding: 15px 18px !important;
        position: relative !important;
      }
      ms-chat-turn[data-vw-role="user"] .chat-turn-container {
        background: var(--vw-card-user) !important;
        border-left: 2.5px solid var(--vw-accent) !important;
      }
      ms-chat-turn .chat-turn-container > div:not(.vw-turn-bar),
      ms-chat-turn .turn-content,
      ms-chat-turn .model-prompt-container,
      ms-chat-turn .user-prompt-container,
      ms-chat-turn .prompt-container,
      ms-chat-turn ms-prompt-chunk,
      ms-chat-turn ms-text-chunk {
        background: transparent !important;
        background-color: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }

      ms-chat-turn ms-text-chunk,
      ms-chat-turn ms-cmark-node,
      ms-chat-turn .turn-content,
      ms-chat-turn p,
      ms-chat-turn li,
      ms-chat-turn blockquote,
      ms-chat-turn td,
      ms-chat-turn th {
        font-family: var(--vw-chat-font) !important;
        font-size: var(--vw-chat-size) !important;
        line-height: var(--vw-chat-lh) !important;
        color: var(--vw-text) !important;
      }
/* Font riêng cho khung tin nhắn của User để tách biệt rõ với AI */
      ms-chat-turn[data-vw-role="user"] ms-text-chunk,
      ms-chat-turn[data-vw-role="user"] ms-cmark-node,
      ms-chat-turn[data-vw-role="user"] .turn-content,
      ms-chat-turn[data-vw-role="user"] p,
      ms-chat-turn[data-vw-role="user"] li {
        font-family: var(--vw-user-font) !important;
        font-size: calc(var(--vw-chat-size) - 1.5px) !important;
        font-weight: 600 !important;
        line-height: 1.62 !important;
      }
      ms-chat-turn h1, ms-chat-turn h2, ms-chat-turn h3 {
        font-family: var(--vw-chat-font) !important;
        color: var(--vw-accent) !important;
        font-weight: 600 !important;
      }
      ms-chat-turn blockquote {
        border-left: 2px solid var(--vw-accent) !important;
        background: var(--vw-accent-soft) !important;
        padding: 8px 14px !important;
        font-style: italic !important;
        margin: 10px 0 !important;
      }
      ms-chat-turn hr { border: none !important; height: 1px !important; background: var(--vw-border) !important; margin: 16px 0 !important; }
      /* Chữ code ngắn trong dòng (vd: /start) */
      ms-chat-turn :not(pre) > code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
        background: rgba(128, 128, 128, 0.14) !important;
        color: var(--vw-text) !important;
        padding: 1px 5px !important;
        border-radius: 3px !important;
      }
      /* Khối Code Block (Markdown / Code): nền trầm nhẹ tiệp với thẻ chat, không bị highlight chồng màu */
      ms-chat-turn ms-code-block,
      ms-chat-turn .code-block-container {
        background: rgba(128, 128, 128, 0.08) !important;
        border: 1px solid var(--vw-border-soft) !important;
        border-radius: 6px !important;
      }
      ms-chat-turn pre,
      ms-chat-turn pre code,
      ms-chat-turn pre code * {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
        background: transparent !important;
        background-color: transparent !important;
      }
      ms-chat-turn pre,
      ms-chat-turn pre code {
        color: var(--vw-text) !important;
      }

      /* 13) BỘ ĐẾM TỪNG LƯỢT */
      .vw-turn-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
        margin-bottom: 10px;
        padding-bottom: 6px;
        border-bottom: 1px solid var(--vw-border-soft);
        font-family: var(--vw-menu-font) !important;
        user-select: none;
      }
      body.vw-hide-turn-stats .vw-turn-bar { display: none !important; }
      .vw-meta-left {
        font-size: 13px;
        font-style: italic;
        color: var(--vw-muted);
        padding: 1px 9px;
        border: 1px dashed var(--vw-border-soft);
        border-radius: 999px;
      }
      .vw-meta-right {
        font-size: 13.5px;
        font-style: italic;
        font-weight: 600;
        color: var(--vw-accent);
        padding: 1px 11px;
        border: 1px solid var(--vw-border);
        border-radius: 999px;
        background: var(--vw-accent-soft);
      }
      .vw-user-tag {
        font-size: 12px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--vw-accent);
        font-weight: 600;
      }

      /* 14) Ô NHẬP PROMPT & NÚT RUN */
      ms-prompt-input-wrapper, ms-prompt-box, section.chunk-editor-main > footer {
        position: sticky !important;
        bottom: 0 !important;
        z-index: 30 !important;
        background: var(--vw-bot-grad) !important;
        padding-top: 4px !important;
      }
/* Khi đang sửa output trong thẻ chat -> ẩn thanh prompt để không trồi lên che giữa màn hình */
      body.vw-editing-turn ms-prompt-input-wrapper,
      body.vw-editing-turn ms-prompt-box,
      body.vw-editing-turn section.chunk-editor-main > footer {
        display: none !important;
      }
      .vw-prompt-filigree {
        max-width: var(--vw-chat-width);
        margin: 0 auto 2px auto;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--vw-accent);
        opacity: 0.84;
        pointer-events: none;
      }
      ms-prompt-input-wrapper .prompt-input-wrapper-container,
      ms-prompt-box .prompt-box-container {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        max-width: var(--vw-chat-width) !important;
        margin: 0 auto 4px auto !important;
      }
      /* Chỉ áp dụng font bay bổng cho ô nhập prompt dưới đáy */
      ms-prompt-input-wrapper ms-autosize-textarea,
      ms-prompt-box ms-autosize-textarea,
      ms-prompt-input-wrapper .text-wrapper {
        position: relative !important;
        width: 100% !important;
        min-height: 44px !important;
      }
      ms-prompt-input-wrapper textarea,
      ms-prompt-box textarea {
        position: relative !important;
        z-index: 2 !important;
        background: transparent !important;
        font-family: 'Dancing Script', 'Cormorant Garamond', cursive !important;
        font-size: 22px !important;
        line-height: 1.45 !important;
        min-height: 42px !important;
        width: 100% !important;
        padding: 4px 4px !important;
        color: var(--vw-text) !important;
        caret-color: var(--vw-accent) !important;
      }
      /* Ô khi bấm chỉnh sửa output / tin nhắn trong chat -> dùng Nunito gọn rõ dễ nhìn */
      ms-chat-turn ms-autosize-textarea,
      ms-chat-turn textarea {
        font-family: 'Nunito', sans-serif !important;
        font-size: var(--vw-chat-size) !important;
        font-weight: 500 !important;
        line-height: 1.65 !important;
        color: var(--vw-text) !important;
        caret-color: var(--vw-accent) !important;
        background: transparent !important;
      }
      ms-chat-turn .vw-custom-ph {
        display: none !important;
      }
      /* Ẩn placeholder gốc chỉ ở ô nhập prompt dưới đáy */
      ms-prompt-input-wrapper textarea::placeholder,
      ms-prompt-box textarea::placeholder {
        color: transparent !important;
        opacity: 0 !important;
      }
      /* Placeholder thư pháp riêng (HTML thật -> phóng bự bao nhiêu cũng nét 100%, không bao giờ mất chữ!) */
      .vw-custom-ph {
        position: absolute !important;
        left: 4px !important;
        right: 4px !important;
        top: 0 !important;
        bottom: 0 !important;
        z-index: 1 !important;
        display: flex !important;
        align-items: center !important;
        pointer-events: none !important;
        user-select: none !important;
        font-family: 'Great Vibes', 'Dancing Script', cursive !important;
        font-size: 25px !important;
        line-height: 1.35 !important;
        color: var(--vw-muted) !important;
        opacity: 0.92;
        transition: opacity 0.12s ease;
        white-space: nowrap;
        overflow: visible;
      }
      ms-prompt-input-wrapper button:not(.vw-run-btn) {
        background: var(--vw-accent-soft) !important;
        border: 1px solid var(--vw-border-soft) !important;
      }

      button.vw-run-btn {
        position: relative !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        min-width: 106px !important;
        height: 36px !important;
        padding: 0 16px !important;
        border-radius: 999px !important;
        background: var(--vw-btn-bg) !important;
        border: 1px solid var(--vw-border) !important;
        font-size: 0 !important;
        line-height: 1 !important;
        overflow: hidden !important;
      }
      button.vw-run-btn > * {
        position: absolute !important;
        opacity: 0 !important;
        width: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
      }
      button.vw-run-btn::after {
        content: attr(data-vw-label);
        font-family: var(--vw-menu-font) !important;
        font-style: italic !important;
        font-size: 15.5px !important;
        font-weight: 600 !important;
        letter-spacing: 0.03em !important;
        color: var(--vw-text) !important;
        white-space: nowrap !important;
        pointer-events: none !important;
      }
      button.vw-run-btn:hover:not(:disabled) {
        background: var(--vw-btn-hover) !important;
        border-color: var(--vw-btn-hover) !important;
      }
      button.vw-run-btn:hover:not(:disabled)::after { color: var(--vw-btn-hover-text) !important; }
      button.vw-run-btn[data-vw-state="running"] {
        background: var(--vw-warn-bg) !important;
        border: 1px dashed var(--vw-warn-border) !important;
        animation: vwSoftBreath 2s ease-in-out infinite !important;
      }
      button.vw-run-btn[data-vw-state="running"]::after { color: var(--vw-warn-text) !important; }
      button.vw-run-btn[data-vw-armed="1"] { border-style: solid !important; }
      @keyframes vwSoftBreath { 0%, 100% { opacity: 0.88; } 50% { opacity: 1; } }

      /* 15) THANH ĐẾM NỔI, NÚT MỞ & MENU CHRONICLES OF THE LOST */
      #vw-float-stats {
        position: fixed;
        top: 60px;
        right: 14px;
        z-index: 9500;
        display: none;
        align-items: center;
        gap: 9px;
        padding: 5px 12px;
        border-radius: 3px;
        background: var(--vw-menu-bg);
        border: 1px solid var(--vw-border);
        color: var(--vw-text);
        font-family: var(--vw-menu-font);
        font-style: italic;
        font-size: 13.5px;
        user-select: none;
      }
      #vw-float-stats.vw-show { display: inline-flex; }
      #vw-float-stats b { color: var(--vw-accent); font-weight: 600; font-style: normal; }

      #vw-orb {
        position: fixed;
        top: 14px;
        left: 192px;
        z-index: 9990;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: var(--vw-menu-bg);
        border: 1px solid var(--vw-border);
        box-shadow: 0 3px 12px rgba(0, 0, 0, 0.30), inset 0 0 0 3px var(--vw-border-soft);
        color: var(--vw-accent);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        touch-action: none;
        user-select: none;
        font-family: var(--vw-menu-font);
        font-size: 17px;
      }
      #vw-orb:hover { background: var(--vw-btn-hover); color: var(--vw-btn-hover-text); }
      #vw-orb.vw-dragging { cursor: grabbing; }

      #vw-menu {
        position: fixed;
        z-index: 9995;
        width: min(382px, 93vw);
        max-height: min(83vh, 720px);
        display: none;
        flex-direction: column;
        border-radius: 4px;
        overflow: hidden;
        background: var(--vw-menu-bg);
        border: 1px solid var(--vw-border);
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.48);
        color: var(--vw-text);
        font-family: var(--vw-menu-font) !important;
      }
      #vw-menu.vw-open { display: flex; }
      #vw-menu * { font-family: var(--vw-menu-font); box-sizing: border-box; }

      #vw-cover {
        position: relative;
        height: 158px;
        flex-shrink: 0;
        overflow: hidden;
        background: var(--vw-base-grad);
        cursor: grab;
        touch-action: none;
        user-select: none;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 12px 16px 11px;
      }
      #vw-cover.vw-dragging { cursor: grabbing; }
      #vw-cover-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 40%;
        z-index: 0;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.28s ease;
      }
      #vw-cover::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        background: var(--vw-cover-scrim);
        pointer-events: none;
      }
      .vw-cover-tools {
        position: absolute;
        top: 8px;
        right: 10px;
        z-index: 3;
        display: flex;
        gap: 6px;
      }
      .vw-cover-tools button {
        width: 24px;
        height: 24px;
        border-radius: 2px;
        border: 1px solid rgba(255, 250, 240, 0.42);
        background: rgba(20, 15, 11, 0.48);
        color: #FAF4E8;
        font-size: 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
      .vw-cover-tools button:hover { background: rgba(20, 15, 11, 0.80); }

      .vw-cover-caption {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
      }
      /* Font thư pháp bay lượn Monsieur La Doulaise cho Chronicles Of The Lost */
      #vw-cover-title {
        font-family: var(--vw-menu-script) !important;
        font-size: 40px;
        line-height: 0.92;
        font-weight: 400;
        letter-spacing: 0.01em;
        color: var(--vw-cover-text);
        text-shadow: 0 2px 12px rgba(0, 0, 0, 0.48);
        padding-top: 4px;
      }
      #vw-cover-stat {
        font-size: 12px;
        font-style: italic;
        color: var(--vw-cover-text);
        opacity: 0.90;
        letter-spacing: 0.04em;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
      }

      .vw-ribbon {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        background: var(--vw-ribbon);
        border-top: 1px solid var(--vw-border);
        border-bottom: 1px solid var(--vw-border);
        box-shadow: inset 0 1px 0 var(--vw-border-soft), inset 0 -1px 0 var(--vw-border-soft);
        flex-shrink: 0;
      }
      .vw-tab {
        border: none;
        border-right: 1px solid var(--vw-border-soft);
        background: transparent;
        color: var(--vw-muted);
        font-size: 13.5px;
        font-style: italic;
        font-weight: 600;
        letter-spacing: 0.04em;
        padding: 8px 4px;
        cursor: pointer;
      }
      .vw-tab:last-child { border-right: none; }
      .vw-tab:hover { color: var(--vw-text); background: var(--vw-accent-soft); }
      .vw-tab.vw-active {
        color: var(--vw-text);
        background: var(--vw-accent-soft);
        box-shadow: inset 0 -2px 0 var(--vw-accent);
      }

      .vw-body {
        padding: 13px 15px 16px;
        overflow-y: auto;
        flex: 1;
        scrollbar-width: thin;
        scrollbar-color: var(--vw-border) transparent;
      }
      .vw-pane { display: none; }
      .vw-pane.vw-active { display: block; }

      .vw-sec {
        margin-bottom: 14px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--vw-border-soft);
      }
      .vw-sec:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }

      .vw-sec-title {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        font-size: 15px;
        font-style: italic;
        font-weight: 600;
        color: var(--vw-text);
        margin-bottom: 8px;
      }
      .vw-sec-title small { font-size: 12.5px; font-weight: 400; color: var(--vw-muted); }

      .vw-theme-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .vw-theme-card {
        position: relative;
        border: 1px solid var(--vw-border);
        border-radius: 3px;
        background: var(--vw-card);
        overflow: hidden;
        cursor: pointer;
        text-align: left;
      }
      .vw-theme-card:hover { border-color: var(--vw-accent); }
      .vw-theme-card.vw-selected {
        border: 1.5px solid var(--vw-accent);
        box-shadow: 0 0 0 2px var(--vw-accent-soft);
      }
      .vw-theme-thumb {
        position: relative;
        height: 54px;
        background: var(--vw-accent-soft);
        overflow: hidden;
        border-bottom: 1px solid var(--vw-border-soft);
      }
      .vw-theme-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 40%;
        display: block;
        opacity: 0;
        transition: opacity 0.22s ease;
      }
      .vw-theme-num {
        position: absolute;
        top: 4px;
        left: 5px;
        font-size: 10.5px;
        font-style: italic;
        padding: 1px 5px;
        background: rgba(15, 12, 10, 0.62);
        color: #F7F1E4;
        border-radius: 2px;
        pointer-events: none;
      }
      .vw-theme-pick {
        position: absolute;
        bottom: 4px;
        right: 4px;
        padding: 1px 6px;
        font-size: 11px;
        font-style: italic;
        border: 1px solid rgba(255, 248, 236, 0.45);
        border-radius: 2px;
        background: rgba(18, 14, 11, 0.68);
        color: #FAF4E8;
        cursor: pointer;
      }
      .vw-theme-pick:hover { background: rgba(18, 14, 11, 0.92); }
      .vw-theme-info { padding: 5px 8px 6px; }
      .vw-theme-name { font-size: 13.5px; font-weight: 600; color: var(--vw-text); line-height: 1.15; }
      .vw-theme-sub { font-size: 11.5px; font-style: italic; color: var(--vw-muted); }

      .vw-chips { display: flex; flex-wrap: wrap; gap: 5px; }
      .vw-chip {
        padding: 4px 9px;
        border: 1px solid var(--vw-border);
        border-radius: 2px;
        background: var(--vw-card);
        color: var(--vw-text);
        font-size: 13px;
        font-style: italic;
        cursor: pointer;
      }
      .vw-chip:hover { border-color: var(--vw-accent); background: var(--vw-accent-soft); }
      .vw-chip.vw-selected {
        background: var(--vw-btn-hover);
        color: var(--vw-btn-hover-text);
        border-color: var(--vw-btn-hover);
      }

      .vw-input, .vw-select {
        width: 100%;
        padding: 6px 9px;
        border: 1px solid var(--vw-border);
        border-radius: 2px;
        background: var(--vw-card);
        color: var(--vw-text);
        font-size: 14px;
        outline: none;
      }
      .vw-input:focus, .vw-select:focus { border-color: var(--vw-accent); }
      @media (max-width: 600px) { .vw-input, .vw-select { font-size: 15.5px; } }
      .vw-row { display: flex; gap: 6px; align-items: center; }
      .vw-btn {
        padding: 6px 11px;
        border: 1px solid var(--vw-border);
        border-radius: 2px;
        background: var(--vw-btn-bg);
        color: var(--vw-text);
        font-size: 13.5px;
        font-style: italic;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }
      .vw-btn:hover {
        background: var(--vw-btn-hover);
        color: var(--vw-btn-hover-text);
        border-color: var(--vw-btn-hover);
      }

      .vw-range { width: 100%; accent-color: var(--vw-accent); height: 4px; cursor: pointer; }
      .vw-check-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 5px 0;
        font-size: 14px;
      }
      .vw-check-row small { display: block; font-size: 12px; font-style: italic; color: var(--vw-muted); }
      .vw-check-row input[type="checkbox"] { width: 17px; height: 17px; accent-color: var(--vw-accent); cursor: pointer; flex-shrink: 0; }

      .vw-stat-strip {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        border: 1px solid var(--vw-border);
        border-radius: 2px;
        background: var(--vw-card);
      }
      .vw-stat-cell { padding: 9px 6px; text-align: center; border-right: 1px solid var(--vw-border-soft); }
      .vw-stat-cell:last-child { border-right: none; }
      .vw-stat-cell b { display: block; font-size: 17px; color: var(--vw-accent); }
      .vw-stat-cell span { font-size: 12px; font-style: italic; color: var(--vw-muted); }

      #vw-img-status { font-size: 12px; font-style: italic; color: var(--vw-muted); margin-top: 6px; }

      #vw-toast {
        position: fixed;
        bottom: 22px;
        left: 50%;
        transform: translateX(-50%) translateY(16px);
        z-index: 9999;
        padding: 7px 16px;
        border: 1px solid var(--vw-border);
        border-radius: 2px;
        background: var(--vw-menu-bg);
        color: var(--vw-text);
        font-family: var(--vw-menu-font);
        font-style: italic;
        font-size: 14px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34);
        opacity: 0;
        pointer-events: none;
        transition: all 0.22s ease;
      }
      #vw-toast.vw-show { opacity: 1; transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(style);
  }

  let toastTimer = null;
  function toast(msg) {
    let el = document.getElementById('vw-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vw-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('vw-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('vw-show'), 2500);
  }

  /* =========================================================================
   * 6. NHẬN DIỆN TỰ ĐỘNG SIDEBAR TRÁI/PHẢI & TRANG HISTORY ĐỂ ĐỒNG BỘ 100%
   * ========================================================================= */
  function tagSidebarsAndHistory() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 1) Chỉ gắn nền & viền cho Sidebar trái KHI ĐANG MỞ (đóng lại thì gỡ để không thò viền mép trái)
    document.querySelectorAll('[data-vw-sidebar="1"]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right <= 60 || r.width < 120) el.removeAttribute('data-vw-sidebar');
    });
    const navAnchor = document.querySelector(
      'a[href*="/library"], a[href*="/history"], a[href*="/prompts/new_chat"], a[href*="/apps"]'
    );
    if (navAnchor && !navAnchor.closest('#vw-menu')) {
      let cur = navAnchor.parentElement;
      let best = null;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const r = cur.getBoundingClientRect();
        if (r.height >= vh * 0.65 && r.width >= 150 && r.width <= Math.min(340, vw - 40) && r.left >= -20 && r.right > 60) {
          best = cur;
        }
        cur = cur.parentElement;
      }
      if (best) {
        best.setAttribute('data-vw-sidebar', '1');
        best.style.removeProperty('background');
        best.style.removeProperty('background-color');
      }
    }

    // 3) Đồng bộ trang History / Library (thẻ chat lịch sử, ô Search, thanh All/My files/Shared, tiêu đề History)
    const isHistoryPage = /\/(library|history)/i.test(location.pathname) || !!document.querySelector('ms-library, ms-my-library, ms-history');
    if (isHistoryPage || document.querySelector('input[placeholder*="Search" i]')) {
      // Tiêu đề History
      document.querySelectorAll('h1, h2').forEach((h) => {
        if (h.closest('#vw-menu, [data-vw-sidebar]')) return;
        const txt = (h.textContent || '').trim();
        if (/^(history|my library|library)$/i.test(txt)) {
          h.setAttribute('data-vw-history-heading', '1');
        }
      });

      // Ô Search trên trang History
      document.querySelectorAll('input[placeholder*="Search" i], input[aria-label*="Search" i]').forEach((inp) => {
        if (inp.closest('#vw-menu, [data-vw-sidebar]')) return;
        const box = inp.closest('.mat-mdc-form-field, .search-bar, .search-container, [class*="search" i]') || inp.parentElement;
        if (box && !box.closest('[data-vw-sidebar]')) box.setAttribute('data-vw-history-search', '1');
      });

      // Thanh lọc All | My files | Shared
      document.querySelectorAll('button, a').forEach((btn) => {
        if (btn.closest('#vw-menu, [data-vw-sidebar]')) return;
        const txt = (btn.textContent || '').trim();
        if (/^my files$/i.test(txt)) {
          const grp = btn.parentElement && btn.parentElement.parentElement && btn.parentElement.children.length >= 2
            ? btn.parentElement
            : btn.closest('[role="tablist"], mat-button-toggle-group');
          if (grp) grp.setAttribute('data-vw-history-tabs', '1');
        }
      });

      // Các thẻ cuộc trò chuyện trong History ("Created by you" / "Updated" / link mở prompt)
      const candidates = document.querySelectorAll('a[href*="/prompts/"], tr, mat-card, .mat-mdc-card, [class*="card" i], [class*="item" i]');
      candidates.forEach((node) => {
        if (node.closest('#vw-menu, [data-vw-sidebar], ms-chat-turn, ms-toolbar, ms-playground-toolbar')) return;
        const txt = node.textContent || '';
        if (!/(updated|created by|ago|yesterday|days|weeks|months|hours|minutes)/i.test(txt)) return;
        const card = node.closest('mat-card, .mat-mdc-card, ms-prompt-card, li, tr') || node;
        if (card.hasAttribute('data-vw-history-card') || card.closest('[data-vw-history-card]')) return;
        const r = card.getBoundingClientRect();
        if (r.width >= 220 && r.width <= vw - 12 && r.height >= 64 && r.height <= 260) {
          card.setAttribute('data-vw-history-card', '1');
        }
      });
    }
  }

  function snipeBackgroundBlockers() {
    tagSidebarsAndHistory();
    if (!document.elementsFromPoint) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pts = [
      [10, Math.round(h * 0.35)],
      [10, Math.round(h * 0.65)],
      [w - 10, Math.round(h * 0.35)],
      [Math.round(w * 0.5), 115]
    ];
    const skipSel = [
      '#vw-bg-stage', '#vw-bg-stage *',
      '#vw-menu', '#vw-menu *',
      '#vw-orb', '#vw-float-stats', '#vw-toast',
      '.chat-turn-container', '.chat-turn-container *',
      '[data-vw-sidebar]', '[data-vw-sidebar] *',
      '[data-vw-history-card]', '[data-vw-history-card] *',
      '[data-vw-history-search]', '[data-vw-history-search] *',
      '[data-vw-history-tabs]', '[data-vw-history-tabs] *',
      'ms-playground-toolbar', 'ms-toolbar', 'header',
      'ms-navbar', 'ms-navbar *',
      'ms-sidenav', 'ms-sidenav *',
      'ms-nav-rail', 'ms-nav-rail *',
      'nav', 'nav *',
      'aside', 'aside *',
      'ms-left-panel', 'ms-left-panel *',
      'ms-right-side-panel', 'ms-right-side-panel *',
      'ms-run-settings', 'ms-run-settings *',
      'mat-sidenav', 'mat-sidenav *',
      '.mat-drawer', '.mat-drawer *',
      '.mat-drawer-backdrop',
      '[class*="navbar" i]', '[class*="navbar" i] *',
      '[class*="drawer" i]:not(.mat-drawer-container):not(.mat-drawer-content)',
      '[class*="sidebar" i]', '[class*="sidebar" i] *',
      'ms-prompt-input-wrapper', 'ms-prompt-box',
      '.cdk-overlay-container', '.cdk-overlay-container *',
      'button', 'textarea', 'input'
    ].join(', ');

    const seen = new Set();
    pts.forEach(([x, y]) => {
      const stack = document.elementsFromPoint(x, y);
      for (let i = 0; i < stack.length; i++) {
        const el = stack[i];
        if (!el || seen.has(el) || el === document.documentElement) continue;
        seen.add(el);
        if (el.matches && el.matches(skipSel)) continue;

        const cs = getComputedStyle(el);
        if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') {
          el.style.setProperty('background', 'transparent', 'important');
          el.style.setProperty('background-color', 'transparent', 'important');
        }
        if (cs.backgroundImage && cs.backgroundImage !== 'none') {
          el.style.setProperty('background-image', 'none', 'important');
        }
        if ((cs.backdropFilter && cs.backdropFilter !== 'none') || (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none')) {
          el.style.setProperty('backdrop-filter', 'none', 'important');
          el.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
        }
        if (cs.filter && cs.filter !== 'none') {
          el.style.setProperty('filter', 'none', 'important');
        }
      }
    });
  }

  function syncBgStageSize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const stage = document.getElementById('vw-bg-stage');
    const img = document.getElementById('vw-bg-img');
    if (stage) {
      stage.style.setProperty('width', `${w}px`, 'important');
      stage.style.setProperty('height', `${h}px`, 'important');
    }
    if (img) {
      const pad = 16;
      img.style.setProperty('top', `-${pad}px`, 'important');
      img.style.setProperty('left', `-${pad}px`, 'important');
      img.style.setProperty('width', `${w + pad * 2}px`, 'important');
      img.style.setProperty('height', `${h + pad * 2}px`, 'important');
      img.style.setProperty('max-width', `${w + pad * 2}px`, 'important');
      img.style.setProperty('max-height', `${h + pad * 2}px`, 'important');
    }
  }

  function nukeFrozenLake() {
    const list = document.querySelectorAll('ms-frozen-lake-overlay, .ms-frozen-lake-overlay');
    for (let i = 0; i < list.length; i++) list[i].remove();
  }

  function syncCustomPlaceholders() {
    const tas = document.querySelectorAll('ms-prompt-input-wrapper textarea, ms-prompt-box textarea');
    for (let i = 0; i < tas.length; i++) {
      const ta = tas[i];
      if (ta.closest('ms-chat-turn')) continue;
      const host = ta.parentElement;
      if (!host) continue;
      let ph = host.querySelector(':scope > .vw-custom-ph');
      if (!ph) {
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        ph = document.createElement('div');
        ph.className = 'vw-custom-ph';
        host.appendChild(ph);
      }
      const txt = cfg.placeholder || '';
      if (ph.textContent !== txt) ph.textContent = txt;
      const wantOp = ta.value && ta.value.length > 0 ? '0' : '0.92';
      if (ph.style.opacity !== wantOp) ph.style.opacity = wantOp;

      if (!ta.dataset.vwPhBound) {
        ta.dataset.vwPhBound = '1';
        const toggle = () => { ph.style.opacity = ta.value.length > 0 ? '0' : '0.92'; };
        ta.addEventListener('input', toggle);
        ta.addEventListener('change', toggle);
      }
    }
  }

  function enhancePromptBar() {
    syncCustomPlaceholders();
    const wrapper = document.querySelector('ms-prompt-input-wrapper, ms-prompt-box');
    if (wrapper && !wrapper.querySelector(':scope > .vw-prompt-filigree')) {
      const f = document.createElement('div');
      f.className = 'vw-prompt-filigree';
      f.innerHTML = `<svg viewBox="0 0 600 22" width="100%" height="20" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 13 Q155 3 275 11 M325 11 Q445 3 582 13" stroke-opacity="0.55"/><path d="M110 10 L110 17 M195 8 L195 15 M405 8 L405 15 M490 10 L490 17" stroke-opacity="0.35"/><circle cx="300" cy="11" r="7" stroke-opacity="0.78"/><path d="M301.8 6.5 A4.4 4.4 0 1 0 303.5 14.8 A3.5 3.5 0 1 1 301.8 6.5 Z" fill="currentColor" stroke="none"/><path d="M22 8 L24 12 L28 13 L24 14 L22 18 L20 14 L16 13 L20 12 Z" fill="currentColor" stroke="none" opacity="0.72"/><path d="M578 8 L580 12 L584 13 L580 14 L578 18 L576 14 L572 13 L576 12 Z" fill="currentColor" stroke="none" opacity="0.72"/></svg>`;
      wrapper.prepend(f);
    }
  }

  /* =========================================================================
   * 7. ÁP DỤNG THEME (CHỈ DÙNG ẢNH TỪ GITHUB HOẶC MÁY — KHÔNG CÒN ẢNH CŨ!)
   * ========================================================================= */
  let currentBgUrl = '';

  function getThemeImage(themeId) {
    return themeImages[themeId] || githubThemeUrls[themeId] || '';
  }

  function getTargetCoverUrl(themeId) {
    if (cfg.useCustomCover) {
      if (media.coverData) return media.coverData;
      if (cfg.coverUrl.trim()) return cfg.coverUrl.trim();
    }
    return getThemeImage(themeId);
  }

  function setStatus(txt) {
    const el = document.getElementById('vw-img-status');
    if (el) el.textContent = txt;
  }

  function applyTheme() {
    const themeId = THEMES[cfg.theme] ? cfg.theme : 'briarwood-manor';
    const t = THEMES[themeId];
    const r = document.documentElement;
    const cardAlpha = Math.max(0.45, Math.min(0.95, cfg.cardOpacity / 100));
    const tint = Math.max(0, Math.min(0.75, cfg.bgTint / 100));
    const edgeAlpha = Math.min(0.84, tint + (t.mode === 'dark' ? 0.22 : 0.12));

    r.style.setProperty('--vw-base', t.baseColor);
    r.style.setProperty('--vw-base-grad', t.baseGrad);
    r.style.setProperty('--vw-wash', `radial-gradient(ellipse at center, rgba(${t.tintRgb}, ${tint.toFixed(2)}) 38%, rgba(${t.tintRgb}, ${edgeAlpha.toFixed(2)}) 100%)`);
    r.style.setProperty('--vw-card', `rgba(${t.cardRgb}, ${cardAlpha.toFixed(2)})`);
    r.style.setProperty('--vw-card-user', `rgba(${t.cardUserRgb}, ${Math.min(0.95, cardAlpha + 0.04).toFixed(2)})`);
    r.style.setProperty('--vw-top-grad', t.topGrad);
    r.style.setProperty('--vw-bot-grad', t.botGrad);
    r.style.setProperty('--vw-sidebar-bg', t.sidebarBg);
    r.style.setProperty('--vw-menu-bg', t.menuBg);
    r.style.setProperty('--vw-ribbon', t.ribbonBg);
    r.style.setProperty('--vw-text', t.text);
    r.style.setProperty('--vw-muted', t.textMuted);
    r.style.setProperty('--vw-accent', t.accent);
    r.style.setProperty('--vw-accent-soft', t.accentSoft);
    r.style.setProperty('--vw-border', t.border);
    r.style.setProperty('--vw-border-soft', t.borderSoft);
    r.style.setProperty('--vw-btn-bg', t.btnBg);
    r.style.setProperty('--vw-btn-hover', t.btnHover);
    r.style.setProperty('--vw-btn-hover-text', t.btnHoverText);
    r.style.setProperty('--vw-warn-bg', t.warnBg);
    r.style.setProperty('--vw-warn-border', t.warnBorder);
    r.style.setProperty('--vw-warn-text', t.warnText);
    r.style.setProperty('--vw-cover-text', t.coverText);
    r.style.setProperty('--vw-cover-scrim', t.coverScrim);

    const chatFont = cfg.customChatFont.trim() || cfg.chatFont;
    loadFont(chatFont);
    r.style.setProperty('--vw-chat-font', `'${chatFont}', Georgia, serif`);
    r.style.setProperty('--vw-chat-size', `${cfg.fontSize}px`);
    r.style.setProperty('--vw-chat-lh', `${cfg.lineHeight}`);
    r.style.setProperty('--vw-chat-width', `${cfg.chatWidth}px`);

    document.body.classList.toggle('vw-hide-turn-stats', !cfg.showTurnStats);
    document.body.classList.toggle('vw-hide-thinking', !!cfg.hideThinking);

    const fs = document.getElementById('vw-float-stats');
    if (fs) fs.classList.toggle('vw-show', !!cfg.showFloatStats);

    const coverSrc = getTargetCoverUrl(themeId);
    const coverImg = document.getElementById('vw-cover-img');
    if (coverImg && coverImg.dataset.targetUrl !== coverSrc) {
      coverImg.dataset.targetUrl = coverSrc;
      loadIntoImg(coverImg, coverSrc);
    }

    let bgSrc = getThemeImage(themeId);
    if (cfg.useCustomBg && (media.bgData || cfg.bgUrl.trim())) {
      bgSrc = media.bgData || cfg.bgUrl.trim();
    }

    const bgImg = document.getElementById('vw-bg-img');
    if (bgImg) {
      bgImg.style.filter = cfg.bgBlur > 0 ? `blur(${cfg.bgBlur}px)` : 'none';
      if (bgSrc !== currentBgUrl) {
        currentBgUrl = bgSrc;
        loadIntoImg(bgImg, bgSrc);
      }
    }

    syncBgStageSize();
    tagSidebarsAndHistory();
    snipeBackgroundBlockers();
    nukeFrozenLake();
    enhancePromptBar();
    updateRunButtons();
    refreshCounters(true);
  }

  function refreshAllThumbnails() {
    THEME_ORDER.forEach((id) => {
      const img = document.querySelector(`.vw-theme-card[data-theme="${id}"] .vw-theme-thumb img`);
      const pickBtn = document.querySelector(`.vw-theme-card[data-theme="${id}"] .vw-theme-pick`);
      if (img) {
        const src = getThemeImage(id);
        if (img.dataset.targetUrl !== src) {
          img.dataset.targetUrl = src;
          loadIntoImg(img, src);
        }
      }
      if (pickBtn) {
        pickBtn.textContent = (themeImages[id] || githubThemeUrls[id]) ? 'Đổi ảnh' : '+ Ảnh';
      }
    });
  }

  function renderGithubBgChips() {
    const wrap = document.getElementById('vw-gh-chips');
    if (!wrap) return;
    if (!githubGallery.length) {
      wrap.innerHTML = `<span style="font-size:12.5px; color:var(--vw-muted); font-style:italic;">Chưa có ảnh từ GitHub — hãy bấm "Đồng bộ" ở tab Chủ đề.</span>`;
      return;
    }
    wrap.innerHTML = githubGallery.map((it, idx) => {
      const themeId = THEME_ORDER[idx];
      const themeName = themeId && THEMES[themeId] ? THEMES[themeId].name : '';
      const rawName = it.name.replace(/\.[^.]+$/, '');
      const isUglyFile = /^(img|dsc|pxl|screenshot|photo|image|pic|file|untitled)[_\-\s\d]*$/i.test(rawName) || /^[a-f0-9_\-]{8,}$/i.test(rawName);
      const label = themeName || (isUglyFile ? `Folio ${String(idx + 1).padStart(2, '0')}` : rawName.slice(0, 22));
      const selected = cfg.useCustomBg && cfg.bgUrl === it.url ? ' vw-selected' : '';
      return `<button class="vw-chip${selected}" data-url="${it.url.replace(/"/g, '&quot;')}">${String(idx + 1).padStart(2, '0')} · ${label}</button>`;
    }).join('');
  }

  /* =========================================================================
   * 8. BỘ ĐẾM TOÀN BỘ CHƯƠNG & ẨN SẠCH THINKING
   * ========================================================================= */
  const turnCache = new WeakMap();
  const knownKindById = new Map();
  const seenStatsById = new Map();
  let lastPath = location.pathname;
  let sawSeparateThought = false;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function detectAndMarkThought(turn) {
    let found = false;
    const direct = turn.querySelectorAll('ms-thought-chunk, .thought-container, .thoughts-container, .thought-panel');
    for (let i = 0; i < direct.length; i++) {
      direct[i].setAttribute('data-vw-is-thought', '1');
      found = true;
    }

    const panels = turn.querySelectorAll('mat-expansion-panel, details');
    for (let i = 0; i < panels.length; i++) {
      const p = panels[i];
      const hdr = p.querySelector('mat-expansion-panel-header, .mat-expansion-panel-header, summary, button') || p;
      const clean = (hdr.textContent || '')
        .replace(/\b(auto_awesome|spark|sparkles|expand_more|expand_less|keyboard_arrow_down|keyboard_arrow_up|chevron_right|chevron_down)\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (/^(thought|thoughts|thinking|thinking process|suy nghĩ)(\s*\(?[\d.,]+\s*s\)?)?$/i.test(clean)) {
        p.setAttribute('data-vw-is-thought', '1');
        found = true;
      }
    }
    return found;
  }

  function detectRawRole(turn) {
    const r = (turn.getAttribute('data-turn-role') || '').toLowerCase();
    if (r === 'user') return 'user';
    if (r === 'model' || r === 'assistant') return 'model';
    if (turn.classList.contains('user') || turn.querySelector('[data-turn-role="User"], .chat-turn-container.user, .user-prompt-container')) return 'user';
    if (turn.classList.contains('model') || turn.querySelector('[data-turn-role="Model"], .chat-turn-container.model, .model-prompt-container')) return 'model';
    return 'virtual';
  }

  function extractProseText(turn, rawRole) {
    const thoughtSel = '[data-vw-is-thought="1"], ms-thought-chunk, .thought-container, .thoughts-container, .thought-panel';
    const chunks = turn.querySelectorAll('ms-text-chunk, ms-cmark-node, ms-code-chunk');
    const parts = [];
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      if (c.closest(thoughtSel)) continue;
      if (c.tagName === 'MS-CMARK-NODE' && c.closest('ms-text-chunk')) continue;
      const t = (c.textContent || '').trim();
      if (t) parts.push(t);
    }
    if (parts.length > 0) return parts.join(' ').trim();

    if (rawRole === 'user') {
      const uc = turn.querySelector('.user-prompt-container .turn-content, .user-prompt-container');
      if (uc) return (uc.textContent || '').trim();
    }
    return '';
  }

  function estimateCounts(text) {
    if (!text) return { words: 0, tokens: 0 };
    const words = text.split(/\s+/).filter(Boolean).length;
    const vn = (text.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/gi) || []).length;
    const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
    const tokens = Math.max(words, Math.round(words * 1.24 + vn * 0.24 + cjk * 1.1));
    return { words, tokens };
  }

  function readPageNativeTokens() {
    const el = document.querySelector('ms-token-count, .token-count');
    if (!el) return '';
    const m = (el.textContent || '').trim().match(/([\d.,]+)\s*(?:\/\s*[\d.,]+)?\s*tokens?/i);
    return (m && m[1]) ? m[1] : '';
  }

  function refreshCounters(force = false) {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      knownKindById.clear();
      seenStatsById.clear();
      sawSeparateThought = false;
      setTimeout(() => { tagSidebarsAndHistory(); snipeBackgroundBlockers(); }, 500);
    }

    const allTurns = Array.from(document.querySelectorAll('ms-chat-turn'));
    const navBtns = Array.from(document.querySelectorAll('ms-prompt-scrollbar button, ms-items-scrollbar button'));

    const lastIdx = allTurns.length - 1;
    const meta = allTurns.map((turn, idx) => {
      const tid = turn.id || turn.getAttribute('data-turn-id') || `idx_${idx}`;
      const cached = turnCache.get(turn);

      // Siêu nhanh O(1): Các lượt cũ (không phải 2 lượt cuối đang stream) đã gắn thanh đếm ổn định -> KHÔNG đọc turn.textContent!
      if (!force && cached && idx < lastIdx - 1) {
        if (cached.kind === 'thought' && turn.hasAttribute('data-vw-thought-only')) {
          return { turn, idx, tid, rawLen: cached.rawLen, rawRole: cached.rawRole, hasThought: true, prose: '', kind: 'thought', skipRender: true };
        }
        if (cached.bar && cached.bar.isConnected && cached.bar.firstElementChild) {
          return { turn, idx, tid, rawLen: cached.rawLen, rawRole: cached.rawRole, hasThought: cached.hasThought, prose: cached.prose, kind: cached.kind, skipRender: true };
        }
      }

      const rawLen = (turn.textContent || '').length;
      if (!force && cached && cached.rawLen === rawLen && cached.kind) {
        return { turn, idx, tid, rawLen, rawRole: cached.rawRole, hasThought: cached.hasThought, prose: cached.prose, kind: cached.kind, skipRender: false };
      }

      const rawRole = detectRawRole(turn);
      const hasThought = rawRole !== 'user' ? detectAndMarkThought(turn) : false;
      const prose = extractProseText(turn, rawRole);

      let kind = '';
      if (rawRole === 'user') {
        kind = 'user';
      } else if (hasThought && prose.length === 0) {
        kind = 'thought';
        sawSeparateThought = true;
      } else if (prose.length > 0) {
        kind = 'reply';
      } else if (knownKindById.has(tid)) {
        kind = knownKindById.get(tid);
      }

      if (kind) knownKindById.set(tid, kind);
      return { turn, idx, tid, rawLen, rawRole, hasThought, prose, kind, skipRender: false };
    });

    let virtualUnclassified = 0;
    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];
      if (m.kind) continue;
      if (m.rawRole === 'model') {
        const next = meta[i + 1];
        if (next && (next.rawRole === 'model' || next.kind === 'reply')) m.kind = 'thought';
        else m.kind = 'reply';
      } else {
        const stride = sawSeparateThought ? 3 : 2;
        const pos = virtualUnclassified % stride;
        if (pos === 0) m.kind = 'user';
        else if (stride === 3 && pos === 1) m.kind = 'thought';
        else m.kind = 'reply';
        virtualUnclassified++;
      }
    }

    let totalReplies = 0;
    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];
      const { turn, kind, prose, tid } = m;

      if (kind === 'thought') {
        if (!m.skipRender) {
          turnCache.set(turn, { rawLen: m.rawLen, rawRole: m.rawRole, hasThought: true, prose: '', kind: 'thought', bar: null });
          if (turn.getAttribute('data-vw-role') !== 'model') turn.setAttribute('data-vw-role', 'model');
          if (!turn.hasAttribute('data-vw-thought-only')) turn.setAttribute('data-vw-thought-only', '1');
          turn.querySelectorAll('.vw-turn-bar').forEach((b) => b.remove());
        }
        continue;
      }

      if (kind === 'reply') totalReplies++;

      // Nếu lượt cũ đã có thanh đếm & đúng số chương -> bỏ qua toàn bộ thao tác DOM!
      const cached = turnCache.get(turn);
      const key = `${kind}|${totalReplies}|${prose.length}|${cfg.userLabel}|${cfg.aiPrefix}`;
      if (m.skipRender && cached && cached.key === key) continue;

      const wantRole = kind === 'user' ? 'user' : 'model';
      if (turn.getAttribute('data-vw-role') !== wantRole) turn.setAttribute('data-vw-role', wantRole);
      if (turn.hasAttribute('data-vw-thought-only')) turn.removeAttribute('data-vw-thought-only');

      if (prose.length === 0) {
        if (turn.querySelector('.vw-turn-bar')) turn.querySelectorAll('.vw-turn-bar').forEach((b) => b.remove());
        continue;
      }

      const box = turn.querySelector('.chat-turn-container') || turn.firstElementChild || turn;
      let bar = (cached && cached.bar && cached.bar.isConnected) ? cached.bar : null;
      if (!bar) {
        const bars = turn.querySelectorAll('.vw-turn-bar');
        bar = bars[0] || null;
        for (let b = 1; b < bars.length; b++) bars[b].remove();
        if (!bar) {
          bar = document.createElement('div');
          bar.className = 'vw-turn-bar';
          box.prepend(bar);
        } else if (bar.parentElement !== box) {
          box.prepend(bar);
        }
      }

      let st;
      if (!force && cached && cached.key === key && bar.firstElementChild) {
        st = cached.st;
      } else {
        st = estimateCounts(prose);
        turnCache.set(turn, { key, st, bar, rawLen: m.rawLen, rawRole: m.rawRole, hasThought: m.hasThought, prose, kind });
        if (kind === 'reply') {
          bar.innerHTML = `
            <span class="vw-meta-left">✦ ~${st.tokens.toLocaleString('en-US')} tok · ${st.words.toLocaleString('en-US')} words</span>
            <span class="vw-meta-right">✦ ${esc(cfg.aiPrefix || 'Chương')} ${totalReplies}</span>
          `;
        } else {
          bar.innerHTML = `
            <span class="vw-user-tag">✦ ${esc(cfg.userLabel || 'LỜI DẪN')}</span>
            <span class="vw-meta-left">${st.words.toLocaleString('en-US')} words · ~${st.tokens.toLocaleString('en-US')} tok</span>
          `;
        }
      }

      seenStatsById.set(tid, { words: st.words, tokens: st.tokens });
    } {
      const m = meta[i];
      if (m.kind) continue;
      if (m.rawRole === 'model') {
        const next = meta[i + 1];
        if (next && (next.rawRole === 'model' || next.kind === 'reply')) m.kind = 'thought';
        else m.kind = 'reply';
      } else {
        const stride = sawSeparateThought ? 3 : 2;
        const pos = virtualUnclassified % stride;
        if (pos === 0) m.kind = 'user';
        else if (stride === 3 && pos === 1) m.kind = 'thought';
        else m.kind = 'reply';
        virtualUnclassified++;
      }
    }

    let totalReplies = 0;
    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];
      const { turn, kind, prose, tid } = m;

      turn.setAttribute('data-vw-role', kind === 'user' ? 'user' : 'model');

      if (kind === 'thought') {
        turnCache.set(turn, { rawLen: m.rawLen, rawRole: m.rawRole, hasThought: true, prose: '', kind: 'thought' });
        turn.setAttribute('data-vw-thought-only', '1');
        turn.querySelectorAll('.vw-turn-bar').forEach((b) => b.remove());
        continue;
      }
      turn.removeAttribute('data-vw-thought-only');

      if (kind === 'reply') totalReplies++;

      if (prose.length === 0) {
        turn.querySelectorAll('.vw-turn-bar').forEach((b) => b.remove());
        continue;
      }

      const box = turn.querySelector('.chat-turn-container') || turn.firstElementChild || turn;
      const bars = turn.querySelectorAll('.vw-turn-bar');
      let bar = bars[0] || null;
      for (let b = 1; b < bars.length; b++) bars[b].remove();
      if (!bar) {
        bar = document.createElement('div');
        bar.className = 'vw-turn-bar';
        box.prepend(bar);
      } else if (bar.parentElement !== box) {
        box.prepend(bar);
      }

      const key = `${kind}|${totalReplies}|${prose.length}|${cfg.userLabel}|${cfg.aiPrefix}`;
      const cached = turnCache.get(turn);
      let st;
      if (!force && cached && cached.key === key && bar.firstElementChild) {
        st = cached.st;
      } else {
        st = estimateCounts(prose);
        turnCache.set(turn, { key, st, rawLen: m.rawLen, rawRole: m.rawRole, hasThought: m.hasThought, prose, kind });
        if (kind === 'reply') {
          bar.innerHTML = `
            <span class="vw-meta-left">✦ ~${st.tokens.toLocaleString('en-US')} tok · ${st.words.toLocaleString('en-US')} words</span>
            <span class="vw-meta-right">✦ ${esc(cfg.aiPrefix || 'Chương')} ${totalReplies}</span>
          `;
        } else {
          bar.innerHTML = `
            <span class="vw-user-tag">✦ ${esc(cfg.userLabel || 'LỜI DẪN')}</span>
            <span class="vw-meta-left">${st.words.toLocaleString('en-US')} words · ~${st.tokens.toLocaleString('en-US')} tok</span>
          `;
        }
      }

      seenStatsById.set(tid, { words: st.words, tokens: st.tokens });
    }

    if (navBtns.length > allTurns.length) {
      const fromNav = Math.floor(navBtns.length / (sawSeparateThought ? 3 : 2));
      totalReplies = Math.max(totalReplies, fromNav);
    }

    let seenWords = 0, seenTokens = 0;
    seenStatsById.forEach((v) => { seenWords += v.words; seenTokens += v.tokens; });

    const nativeTokStr = readPageNativeTokens();
    const nativeTokNum = nativeTokStr ? parseInt(nativeTokStr.replace(/[.,\s]/g, ''), 10) : 0;
    const tokDisplay = nativeTokStr || `~${seenTokens.toLocaleString('en-US')}`;

    let wordsDisplay = seenWords.toLocaleString('en-US');
    if (nativeTokNum > 0 && seenTokens > 0 && nativeTokNum > seenTokens * 1.45) {
      wordsDisplay = `~${Math.round(nativeTokNum * 0.72).toLocaleString('en-US')}`;
    }

    const coverStat = document.getElementById('vw-cover-stat');
    if (coverStat) coverStat.textContent = `${totalReplies} phản hồi · ${wordsDisplay} từ`;

    const floatStats = document.getElementById('vw-float-stats');
    if (floatStats) {
      floatStats.innerHTML = `<span>Phản hồi AI: <b>${totalReplies}</b></span><span>·</span><span>Words: <b>${wordsDisplay}</b></span><span>·</span><span>Tok: <b>${tokDisplay}</b></span>`;
    }

    const sAi = document.getElementById('vw-s-ai');
    const sW = document.getElementById('vw-s-words');
    const sT = document.getElementById('vw-s-tok');
    if (sAi) sAi.textContent = totalReplies.toLocaleString('en-US');
    if (sW) sW.textContent = wordsDisplay;
    if (sT) sT.textContent = tokDisplay;
  }

  /* =========================================================================
   * 9. NÚT RUN + CHỐNG BẤM NHẦM KHI ĐANG GEN
   * ========================================================================= */
  function isGeneratingBtn(btn) {
    const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
    const txt = (btn.textContent || '').toLowerCase();
    if (/\b(stop|cancel|abort|dừng|hủy)\b/.test(aria) || /\b(stop|cancel|dừng)\b/.test(txt)) return true;
    if (btn.classList.contains('stoppable') || btn.classList.contains('running') || btn.closest('ms-run-button.stoppable, ms-run-button.running')) return true;
    if (btn.querySelector('mat-progress-spinner, mat-spinner, .spin, .stop-icon')) return true;
    const ics = btn.querySelectorAll('.material-symbols-outlined, .material-icons, mat-icon');
    for (let i = 0; i < ics.length; i++) {
      const t = (ics[i].textContent || '').trim().toLowerCase();
      if (t === 'stop' || t === 'stop_circle' || t === 'cancel') return true;
    }
    return false;
  }

  function updateRunButtons() {
    syncCustomPlaceholders();
const btns = document.querySelectorAll('ms-run-button button, run-button button, button.run-button, ms-prompt-input-wrapper button[type="submit"]');
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      if (btn.closest('ms-chat-turn')) continue;
      btn.classList.add('vw-run-btn');
      const running = isGeneratingBtn(btn);
      const nextState = running ? 'running' : 'idle';
      if (btn.getAttribute('data-vw-state') !== nextState) btn.setAttribute('data-vw-state', nextState);
      if (running) {
        if (btn.getAttribute('data-vw-armed') !== '1') {
          const lbl = cfg.btnRunning || 'đang chép lời…';
          if (btn.getAttribute('data-vw-label') !== lbl) btn.setAttribute('data-vw-label', lbl);
        }
      } else {
        btn.removeAttribute('data-vw-armed');
        const lbl = cfg.btnIdle || 'khai bút';
        if (btn.getAttribute('data-vw-label') !== lbl) btn.setAttribute('data-vw-label', lbl);
      }
    }
  }

  let armTimer = null;
  function initAntiMisclick() {
    document.addEventListener('click', (e) => {
      if (!cfg.antiMisclick) return;
      const btn = e.target.closest && e.target.closest('button.vw-run-btn');
      if (!btn || btn.getAttribute('data-vw-state') !== 'running') return;
      if (btn.getAttribute('data-vw-armed') === '1') {
        btn.removeAttribute('data-vw-armed');
        clearTimeout(armTimer);
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      btn.setAttribute('data-vw-armed', '1');
      btn.setAttribute('data-vw-label', 'chạm nữa để dừng');
      toast('AI đang viết — chạm thêm lần nữa trong 2.5s để dừng');
      clearTimeout(armTimer);
      armTimer = setTimeout(() => {
        btn.removeAttribute('data-vw-armed');
        if (btn.getAttribute('data-vw-state') === 'running') {
          btn.setAttribute('data-vw-label', cfg.btnRunning || 'đang chép lời…');
        }
      }, 2500);
    }, true);
  }

  /* =========================================================================
   * 10. KÉO THẢ MƯỢT CHO NÚT MỞ & Ô MENU
   * ========================================================================= */
  function makeDraggable(handle, target, onDrop, onTap) {
    let sx = 0, sy = 0, ol = 0, ot = 0, down = false, moved = false;

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (handle !== target && e.target.closest('button, input, select')) return;
      const r = target.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ol = r.left; ot = r.top;
      down = true; moved = false;
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        handle.classList.add('vw-dragging');
      }
      if (!moved) return;
      const r = target.getBoundingClientRect();
      const nx = Math.max(8, Math.min(window.innerWidth - Math.min(r.width, window.innerWidth - 16) - 8, ol + dx));
      const ny = Math.max(8, Math.min(window.innerHeight - 54, ot + dy));
      target.style.left = `${Math.round(nx)}px`;
      target.style.top = `${Math.round(ny)}px`;
      target.style.right = 'auto';
      target.style.bottom = 'auto';
    });

    const end = (e) => {
      if (!down) return;
      down = false;
      handle.classList.remove('vw-dragging');
      try { handle.releasePointerCapture(e.pointerId); } catch {}
      if (moved) {
        const r = target.getBoundingClientRect();
        if (onDrop) onDrop({ x: Math.round(r.left), y: Math.round(r.top) });
      } else if (onTap) {
        onTap();
      }
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function clampBox(el, saved, fallback) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    const pos = saved && typeof saved.x === 'number' ? saved : fallback(vw, vh, r);
    el.style.left = `${Math.max(8, Math.min(Math.max(8, vw - (r.width || 40) - 8), pos.x))}px`;
    el.style.top = `${Math.max(8, Math.min(Math.max(8, vh - 56), pos.y))}px`;
  }

  /* =========================================================================
   * 11. GIAO DIỆN MENU CHRONICLES OF THE LOST
   * ========================================================================= */
  function buildUI() {
    if (!document.getElementById('vw-bg-stage')) {
      const stage = document.createElement('div');
      stage.id = 'vw-bg-stage';
      stage.innerHTML = `<img id="vw-bg-img" decoding="async" referrerpolicy="no-referrer" alt=""><div id="vw-bg-wash"></div>`;
      document.body.prepend(stage);
    }

    if (!document.getElementById('vw-float-stats')) {
      const fs = document.createElement('div');
      fs.id = 'vw-float-stats';
      document.body.appendChild(fs);
    }

    let orb = document.getElementById('vw-orb');
    if (!orb) {
      orb = document.createElement('div');
      orb.id = 'vw-orb';
      orb.title = 'Chronicles Of The Lost (Giữ kéo để dời)';
      orb.textContent = '✦';
      document.body.appendChild(orb);
    }

    let menu = document.getElementById('vw-menu');
    if (!menu) {
      menu = document.createElement('div');
      menu.id = 'vw-menu';
      menu.innerHTML = `
        <div id="vw-cover" title="Giữ ảnh bìa để kéo di chuyển Menu">
          <img id="vw-cover-img" referrerpolicy="no-referrer" alt="">
          <div class="vw-cover-tools">
            <button id="vw-btn-center" title="Đưa menu về giữa">⌖</button>
            <button id="vw-btn-close" title="Đóng menu">✕</button>
          </div>
          <div class="vw-cover-caption">
            <div id="vw-cover-title">${FIXED_MENU_TITLE}</div>
            <div id="vw-cover-stat"></div>
          </div>
        </div>

        <div class="vw-ribbon">
          <button class="vw-tab vw-active" data-tab="themes">Chủ đề</button>
          <button class="vw-tab" data-tab="bg">Ảnh nền</button>
          <button class="vw-tab" data-tab="type">Chữ & Nút</button>
          <button class="vw-tab" data-tab="stats">Hiển thị</button>
        </div>

        <div class="vw-body">
          <!-- TAB 1: 15 CHỦ ĐỀ + ĐỒNG BỘ GITHUB REPO -->
          <div class="vw-pane vw-active" data-pane="themes">
            <div class="vw-sec">
              <div class="vw-sec-title">Kho ảnh GitHub <small>tự đồng bộ 01→15</small></div>
              <div class="vw-row" style="margin-bottom:7px;">
                <input class="vw-input" id="vw-in-gh-repo" placeholder="owner/repo (vd: thuytrangvuong0806-dev/theme)">
                <button class="vw-btn" id="vw-act-gh-sync">Đồng bộ</button>
              </div>
              <div class="vw-row" style="margin-bottom:9px;">
                <button class="vw-btn" id="vw-act-batch-up" style="flex:1;">Hoặc chọn nhiều ảnh từ máy (01→15)</button>
              </div>
              <input type="file" id="vw-file-batch" accept="image/*" multiple style="display:none">
              <input type="file" id="vw-file-single-theme" accept="image/*" style="display:none">
              <div class="vw-theme-grid" id="vw-theme-grid"></div>
              <div id="vw-img-status"></div>
            </div>

            <div class="vw-sec">
              <div class="vw-sec-title">Ảnh bìa Cover riêng (nếu muốn khác nền)</div>
              <input class="vw-input" id="vw-in-cover-url" placeholder="Dán link ảnh bìa riêng (https://…)" style="margin-bottom:6px;">
              <div class="vw-row">
                <button class="vw-btn" id="vw-act-cover-url">Dùng link</button>
                <button class="vw-btn" id="vw-act-cover-up">Tải từ máy</button>
                <button class="vw-btn" id="vw-act-cover-reset">Theo chủ đề</button>
                <input type="file" id="vw-file-cover" accept="image/*" style="display:none">
              </div>
            </div>
          </div>

          <!-- TAB 2: ẢNH NỀN & ĐỘ TRONG SUỐT -->
          <div class="vw-pane" data-pane="bg">
            <div class="vw-sec">
              <div class="vw-sec-title">Chọn nhanh ảnh từ repo GitHub của bạn</div>
              <div class="vw-chips" id="vw-gh-chips"></div>
            </div>

            <div class="vw-sec">
              <div class="vw-sec-title">Hoặc dán link / tải ảnh nền lẻ</div>
              <input class="vw-input" id="vw-in-bg-url" placeholder="Dán link ảnh nền (https://…)" style="margin-bottom:6px;">
              <div class="vw-row">
                <button class="vw-btn" id="vw-act-bg-url">Áp dụng</button>
                <button class="vw-btn" id="vw-act-bg-up">Tải từ máy</button>
                <button class="vw-btn" id="vw-act-bg-clear">Theo chủ đề</button>
                <input type="file" id="vw-file-bg" accept="image/*" style="display:none">
              </div>
            </div>

            <div class="vw-sec">
              <div class="vw-sec-title">Lớp phủ dịu nền <small id="vw-v-tint"></small></div>
              <input type="range" class="vw-range" id="vw-r-tint" min="0" max="75" step="2">

              <div class="vw-sec-title" style="margin-top:8px;">Độ mờ ảnh nền <small id="vw-v-blur"></small></div>
              <input type="range" class="vw-range" id="vw-r-blur" min="0" max="12" step="1">

              <div class="vw-sec-title" style="margin-top:8px;">Độ đục khung tin nhắn <small id="vw-v-card"></small></div>
              <input type="range" class="vw-range" id="vw-r-card" min="45" max="95" step="2">

              <div class="vw-sec-title" style="margin-top:8px;">Bề rộng khung đọc <small id="vw-v-width"></small></div>
              <input type="range" class="vw-range" id="vw-r-width" min="640" max="1200" step="20">
            </div>
          </div>

          <!-- TAB 3: FONT ĐỌC & NÚT RUN -->
          <div class="vw-pane" data-pane="type">
            <div class="vw-sec">
              <div class="vw-sec-title">Font chữ khung chat <small>chuẩn tiếng Việt</small></div>
              <select class="vw-select" id="vw-sel-font" style="margin-bottom:7px;"></select>
              <div class="vw-row">
                <input class="vw-input" id="vw-in-cfont" placeholder="Hoặc nhập tên Google Font bất kỳ…">
                <button class="vw-btn" id="vw-act-cfont">Nạp</button>
              </div>
              <div class="vw-sec-title" style="margin-top:9px;">Cỡ chữ <small id="vw-v-size"></small></div>
              <input type="range" class="vw-range" id="vw-r-size" min="11" max="22" step="0.5">
              <div class="vw-sec-title" style="margin-top:8px;">Giãn dòng <small id="vw-v-lh"></small></div>
              <input type="range" class="vw-range" id="vw-r-lh" min="1.45" max="2.05" step="0.05">
            </div>

            <div class="vw-sec">
              <div class="vw-sec-title">Tùy biến ô nút Run & dòng gợi ý</div>
              <div style="font-size:12.5px; color:var(--vw-muted); font-style:italic; margin-bottom:4px;">Chữ khi sẵn sàng gửi:</div>
              <input class="vw-input" id="vw-in-idle" style="margin-bottom:6px;">
              <div class="vw-chips" id="vw-idle-chips" style="margin-bottom:9px;"></div>

              <div style="font-size:12.5px; color:var(--vw-muted); font-style:italic; margin-bottom:4px;">Chữ khi AI đang gen câu trả lời:</div>
              <input class="vw-input" id="vw-in-run" style="margin-bottom:6px;">
              <div class="vw-chips" id="vw-run-chips" style="margin-bottom:9px;"></div>

              <div style="font-size:12.5px; color:var(--vw-muted); font-style:italic; margin-bottom:4px;">Chữ gợi ý trong ô nhập prompt:</div>
              <input class="vw-input" id="vw-in-ph" style="margin-bottom:6px;">
              <div class="vw-chips" id="vw-ph-chips" style="margin-bottom:9px;"></div>

              <label class="vw-check-row">
                <div>Chống bấm nhầm khi đang gen<small>Chạm lần 1 cảnh báo, chạm lần 2 mới dừng</small></div>
                <input type="checkbox" id="vw-chk-misclick">
              </label>
            </div>
          </div>

          <!-- TAB 4: BỘ ĐẾM & ẨN THINKING -->
          <div class="vw-pane" data-pane="stats">
            <div class="vw-sec">
              <div class="vw-sec-title">Thống kê cuộc trò chuyện</div>
              <div class="vw-stat-strip">
                <div class="vw-stat-cell"><b id="vw-s-ai">0</b><span>Phản hồi AI</span></div>
                <div class="vw-stat-cell"><b id="vw-s-words">0</b><span>Words</span></div>
                <div class="vw-stat-cell"><b id="vw-s-tok">0</b><span>Tokens</span></div>
              </div>
            </div>

            <div class="vw-sec">
              <label class="vw-check-row">
                <div>Ẩn khối Thinking (Thought)<small>Ẩn hoàn toàn khung suy nghĩ & dòng Model trống</small></div>
                <input type="checkbox" id="vw-chk-thinking">
              </label>
              <label class="vw-check-row">
                <div>Hiện bộ đếm trên từng tin nhắn<small>Token · Words · Số chương / phản hồi</small></div>
                <input type="checkbox" id="vw-chk-turn">
              </label>
              <label class="vw-check-row">
                <div>Hiện thanh đếm nổi góc màn hình<small>Góc trên bên phải trang chat</small></div>
                <input type="checkbox" id="vw-chk-float">
              </label>

              <div class="vw-row" style="margin-top:8px;">
                <div style="flex:1">
                  <div style="font-size:12px; color:var(--vw-muted); font-style:italic; margin-bottom:3px;">Nhãn User</div>
                  <input class="vw-input" id="vw-in-ulabel">
                </div>
                <div style="flex:1">
                  <div style="font-size:12px; color:var(--vw-muted); font-style:italic; margin-bottom:3px;">Tiền tố AI</div>
                  <input class="vw-input" id="vw-in-aprefix">
                </div>
              </div>
            </div>

            <div class="vw-sec">
              <div class="vw-row">
                <button class="vw-btn" id="vw-act-reset-pos">Đặt lại vị trí</button>
                <button class="vw-btn" id="vw-act-reset-all" style="color:var(--vw-warn-text); border-color:var(--vw-warn-border);">Khôi phục mặc định</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(menu);
    }

    wireEvents(orb, menu);
    clampBox(orb, cfg.orbPos, (vw) => ({ x: Math.min(194, vw - 56), y: 14 }));
    syncBgStageSize();
  }

  function wireEvents(orb, menu) {
    makeDraggable(orb, orb, (p) => { cfg.orbPos = p; saveCfg(); }, () => {
      const open = !menu.classList.contains('vw-open');
      menu.classList.toggle('vw-open', open);
      if (open) {
        refreshCounters();
        syncControls();
        renderGithubBgChips();
        refreshAllThumbnails();
        clampBox(menu, cfg.menuPos, (vw, vh, r) => ({
          x: Math.round((vw - (r.width || 376)) / 2),
          y: Math.max(24, Math.round((vh - Math.min(640, vh * 0.8)) / 2))
        }));
      }
    });

    makeDraggable(document.getElementById('vw-cover'), menu, (p) => { cfg.menuPos = p; saveCfg(); });

    document.getElementById('vw-btn-close').addEventListener('click', () => menu.classList.remove('vw-open'));
    document.getElementById('vw-btn-center').addEventListener('click', () => {
      cfg.menuPos = null; saveCfg();
      clampBox(menu, null, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      toast('Đã đưa ô menu về giữa màn hình');
    });

    menu.querySelectorAll('.vw-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.tab;
        menu.querySelectorAll('.vw-tab').forEach((b) => b.classList.toggle('vw-active', b === btn));
        menu.querySelectorAll('.vw-pane').forEach((p) => p.classList.toggle('vw-active', p.dataset.pane === k));
      });
    });

    document.getElementById('vw-act-gh-sync').addEventListener('click', () => {
      cfg.githubRepo = document.getElementById('vw-in-gh-repo').value.trim() || DEFAULT_CFG.githubRepo;
      saveCfg();
      syncGithubRepo(true);
    });

    document.getElementById('vw-gh-chips').addEventListener('click', async (e) => {
      const c = e.target.closest('.vw-chip');
      if (!c || !c.dataset.url) return;
      cfg.bgUrl = c.dataset.url;
      cfg.useCustomBg = true;
      media.bgData = '';
      await dbSet('bgData', '');
      saveCfg();
      currentBgUrl = '';
      applyTheme();
      renderGithubBgChips();
      syncControls();
    });

    const tGrid = document.getElementById('vw-theme-grid');
    tGrid.innerHTML = THEME_ORDER.map((id) => {
      const t = THEMES[id];
      return `
        <div class="vw-theme-card" data-theme="${id}">
          <div class="vw-theme-thumb" style="background:${t.baseGrad}">
            <img referrerpolicy="no-referrer" alt="">
            <span class="vw-theme-num">${t.num}</span>
            <button type="button" class="vw-theme-pick" data-pick="${id}">+ Ảnh</button>
          </div>
          <div class="vw-theme-info">
            <div class="vw-theme-name">${t.name}</div>
            <div class="vw-theme-sub">${t.sub}</div>
          </div>
        </div>
      `;
    }).join('');

    let pendingSingleTheme = null;
    const singleFileIn = document.getElementById('vw-file-single-theme');

    tGrid.addEventListener('click', (e) => {
      const pickBtn = e.target.closest('.vw-theme-pick');
      if (pickBtn) {
        e.stopPropagation();
        pendingSingleTheme = pickBtn.dataset.pick;
        singleFileIn.click();
        return;
      }
      const card = e.target.closest('.vw-theme-card');
      if (!card) return;
      cfg.theme = card.dataset.theme;
      cfg.useCustomBg = false;
      saveCfg();
      currentBgUrl = '';
      applyTheme();
      syncControls();
      toast(`Đã chuyển sang ${THEMES[cfg.theme].name}`);
    });

    singleFileIn.addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f || !pendingSingleTheme) return;
      const targetId = pendingSingleTheme;
      const dataUrl = await fileToDataUrl(f, 1440);
      themeImages[targetId] = dataUrl;
      await dbSet('theme_' + targetId, dataUrl);
      cfg.theme = targetId;
      cfg.useCustomBg = false;
      saveCfg();
      currentBgUrl = '';
      refreshAllThumbnails();
      applyTheme();
      syncControls();
      toast(`Đã gắn ảnh cho ${THEMES[targetId].num} · ${THEMES[targetId].name} ✓`);
      e.target.value = '';
    });

    const batchFileIn = document.getElementById('vw-file-batch');
    document.getElementById('vw-act-batch-up').addEventListener('click', () => batchFileIn.click());
    batchFileIn.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      const limit = Math.min(files.length, THEME_ORDER.length);
      toast(`Đang lưu ${limit} ảnh vào các chủ đề…`);
      for (let i = 0; i < limit; i++) {
        const id = THEME_ORDER[i];
        const dataUrl = await fileToDataUrl(files[i], 1440);
        themeImages[id] = dataUrl;
        await dbSet('theme_' + id, dataUrl);
      }
      cfg.useCustomBg = false;
      saveCfg();
      currentBgUrl = '';
      refreshAllThumbnails();
      applyTheme();
      syncControls();
      toast(`Đã nạp xong ${limit} ảnh từ máy ✓`);
      e.target.value = '';
    });

    document.getElementById('vw-act-cover-url').addEventListener('click', async () => {
      const u = document.getElementById('vw-in-cover-url').value.trim();
      if (!u) return toast('Hãy dán link ảnh bìa trước');
      cfg.coverUrl = u; cfg.useCustomCover = true; media.coverData = '';
      await dbSet('coverData', ''); saveCfg(); applyTheme();
      toast('Đang nạp ảnh bìa mới…');
    });
    document.getElementById('vw-act-cover-up').addEventListener('click', () => document.getElementById('vw-file-cover').click());
    document.getElementById('vw-file-cover').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      media.coverData = await fileToDataUrl(f, 1000);
      await dbSet('coverData', media.coverData);
      cfg.useCustomCover = true; saveCfg(); applyTheme();
      toast('Đã gắn ảnh bìa riêng'); e.target.value = '';
    });
    document.getElementById('vw-act-cover-reset').addEventListener('click', async () => {
      cfg.useCustomCover = false; cfg.coverUrl = ''; media.coverData = '';
      await dbSet('coverData', ''); saveCfg(); applyTheme(); syncControls();
      toast('Ảnh bìa đã đồng bộ theo chủ đề');
    });

    document.getElementById('vw-act-bg-url').addEventListener('click', async () => {
      const u = document.getElementById('vw-in-bg-url').value.trim();
      if (!u) return toast('Hãy dán link ảnh nền trước');
      cfg.bgUrl = u; cfg.useCustomBg = true; media.bgData = '';
      await dbSet('bgData', ''); saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips();
      toast('Đang nạp ảnh nền mới…');
    });
    document.getElementById('vw-act-bg-up').addEventListener('click', () => document.getElementById('vw-file-bg').click());
    document.getElementById('vw-file-bg').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      media.bgData = await fileToDataUrl(f, 1500);
      await dbSet('bgData', media.bgData);
      cfg.useCustomBg = true; saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips();
      toast('Đã gắn ảnh nền riêng'); e.target.value = '';
    });
    document.getElementById('vw-act-bg-clear').addEventListener('click', async () => {
      cfg.useCustomBg = false; cfg.bgUrl = ''; media.bgData = '';
      await dbSet('bgData', ''); saveCfg(); currentBgUrl = ''; applyTheme(); renderGithubBgChips(); syncControls();
      toast('Đã quay về ảnh của chủ đề đang chọn');
    });

    const bindRng = (id, key, parse = Number) => {
      document.getElementById(id).addEventListener('input', (e) => {
        cfg[key] = parse(e.target.value); saveCfg(); applyTheme(); syncControls();
      });
    };
    bindRng('vw-r-tint', 'bgTint');
    bindRng('vw-r-blur', 'bgBlur');
    bindRng('vw-r-card', 'cardOpacity');
    bindRng('vw-r-width', 'chatWidth');
    bindRng('vw-r-size', 'fontSize', parseFloat);
    bindRng('vw-r-lh', 'lineHeight', parseFloat);

    const selFont = document.getElementById('vw-sel-font');
    selFont.innerHTML = CHAT_FONTS.map((f) => `<option value="${f.id}">${f.label}</option>`).join('');
    selFont.addEventListener('change', () => {
      cfg.chatFont = selFont.value; cfg.customChatFont = ''; saveCfg(); applyTheme(); syncControls();
    });
    document.getElementById('vw-act-cfont').addEventListener('click', () => {
      cfg.customChatFont = document.getElementById('vw-in-cfont').value.trim();
      saveCfg(); applyTheme();
      toast(cfg.customChatFont ? `Đã nạp font ${cfg.customChatFont}` : 'Dùng lại font trong danh sách');
    });

    const idleList = ['Unseal', 'Summon', 'Turn the page', 'Enchant', 'Inscribe'];
    const runList = ['Ancient words awaken…', 'The pages whisper…', 'The lost tale unfolds…', 'The ink is flowing…'];
    const idleWrap = document.getElementById('vw-idle-chips');
    idleWrap.innerHTML = idleList.map((s) => `<button class="vw-chip" data-t="${s}">${s}</button>`).join('');
    idleWrap.addEventListener('click', (e) => {
      const c = e.target.closest('.vw-chip'); if (!c) return;
      cfg.btnIdle = c.dataset.t; saveCfg(); applyTheme(); syncControls();
    });
    const runWrap = document.getElementById('vw-run-chips');
    runWrap.innerHTML = runList.map((s) => `<button class="vw-chip" data-t="${s}">${s}</button>`).join('');
    runWrap.addEventListener('click', (e) => {
      const c = e.target.closest('.vw-chip'); if (!c) return;
      cfg.btnRunning = c.dataset.t; saveCfg(); applyTheme(); syncControls();
    });
    const phWrap = document.getElementById('vw-ph-chips');
    phWrap.innerHTML = PLACEHOLDER_PRESETS.map((s) => `<button class="vw-chip" data-t="${s}">${s}</button>`).join('');
    phWrap.addEventListener('click', (e) => {
      const c = e.target.closest('.vw-chip'); if (!c) return;
      cfg.placeholder = c.dataset.t; saveCfg(); applyTheme(); syncControls();
    });

    const bindIn = (id, key) => {
      document.getElementById(id).addEventListener('input', (e) => {
        cfg[key] = e.target.value; saveCfg(); applyTheme();
      });
    };
    bindIn('vw-in-idle', 'btnIdle');
    bindIn('vw-in-run', 'btnRunning');
    bindIn('vw-in-ph', 'placeholder');
    bindIn('vw-in-ulabel', 'userLabel');
    bindIn('vw-in-aprefix', 'aiPrefix');

    const bindChk = (id, key) => {
      document.getElementById(id).addEventListener('change', (e) => {
        cfg[key] = e.target.checked; saveCfg(); applyTheme();
      });
    };
    bindChk('vw-chk-misclick', 'antiMisclick');
    bindChk('vw-chk-thinking', 'hideThinking');
    bindChk('vw-chk-turn', 'showTurnStats');
    bindChk('vw-chk-float', 'showFloatStats');

    document.getElementById('vw-act-reset-pos').addEventListener('click', () => {
      cfg.orbPos = null; cfg.menuPos = null; saveCfg();
      clampBox(orb, null, (vw) => ({ x: Math.min(194, vw - 56), y: 14 }));
      clampBox(menu, null, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      toast('Đã đặt lại vị trí nút & menu');
    });
    document.getElementById('vw-act-reset-all').addEventListener('click', async () => {
      if (!confirm('Khôi phục toàn bộ cài đặt mặc định?')) return;
      cfg = { ...DEFAULT_CFG };
      media = { bgData: '', coverData: '' };
      await dbSet('bgData', '');
      await dbSet('coverData', '');
      for (const id of THEME_ORDER) {
        delete themeImages[id];
        await dbSet('theme_' + id, '');
      }
      try { localStorage.removeItem(GH_CACHE_KEY); } catch {}
      saveCfg();
      currentBgUrl = '';
      applyTheme();
      syncControls();
      syncGithubRepo(false);
      toast('Đã khôi phục mặc định');
    });

    window.addEventListener('resize', () => {
      syncBgStageSize();
      clampBox(orb, cfg.orbPos, (vw) => ({ x: Math.min(194, vw - 56), y: 14 }));
      if (menu.classList.contains('vw-open')) {
        clampBox(menu, cfg.menuPos, (vw, vh, r) => ({ x: Math.round((vw - r.width) / 2), y: Math.max(24, Math.round((vh - r.height) / 2)) }));
      }
    });
  }

  function syncControls() {
    document.querySelectorAll('.vw-theme-card').forEach((el) => {
      el.classList.toggle('vw-selected', el.dataset.theme === cfg.theme);
    });

    const v = (id, val) => { const e = document.getElementById(id); if (e) e.value = val; };
    const t = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
    const c = (id, chk) => { const e = document.getElementById(id); if (e) e.checked = !!chk; };

    v('vw-in-gh-repo', cfg.githubRepo);
    v('vw-in-cover-url', cfg.coverUrl);
    v('vw-in-bg-url', cfg.bgUrl);
    v('vw-r-tint', cfg.bgTint); t('vw-v-tint', `${cfg.bgTint}%`);
    v('vw-r-blur', cfg.bgBlur); t('vw-v-blur', `${cfg.bgBlur}px`);
    v('vw-r-card', cfg.cardOpacity); t('vw-v-card', `${cfg.cardOpacity}%`);
    v('vw-r-width', cfg.chatWidth); t('vw-v-width', `${cfg.chatWidth}px`);

    v('vw-sel-font', cfg.chatFont);
    v('vw-in-cfont', cfg.customChatFont);
    v('vw-r-size', cfg.fontSize); t('vw-v-size', `${cfg.fontSize}px`);
    v('vw-r-lh', cfg.lineHeight); t('vw-v-lh', `${cfg.lineHeight}`);

    v('vw-in-idle', cfg.btnIdle);
    v('vw-in-run', cfg.btnRunning);
    v('vw-in-ph', cfg.placeholder);
    v('vw-in-ulabel', cfg.userLabel);
    v('vw-in-aprefix', cfg.aiPrefix);

    c('vw-chk-misclick', cfg.antiMisclick);
    c('vw-chk-thinking', cfg.hideThinking);
    c('vw-chk-turn', cfg.showTurnStats);
    c('vw-chk-float', cfg.showFloatStats);
  }

  /* =========================================================================
   * 12. QUAN SÁT DOM SIÊU NHẸ (0 LAG — TỰ ĐỒNG BỘ SIDEBAR & HISTORY)
   * ========================================================================= */
  function startObserver() {
    let timer = null;
    let scrollTimer = null;
    let lastScrollTs = 0;

    const runLight = () => {
      timer = null;
      if (performance.now() - lastScrollTs < 420) {
        timer = setTimeout(runLight, 450);
        return;
      }
      nukeFrozenLake();
      enhancePromptBar();
      refreshCounters(false);
    };

    const mo = new MutationObserver(() => {
      if (timer || performance.now() - lastScrollTs < 420) return;
      timer = setTimeout(runLight, 600);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const checkScrollEnd = () => {
      const gap = performance.now() - lastScrollTs;
      if (gap < 400) {
        scrollTimer = setTimeout(checkScrollEnd, 420 - gap);
        return;
      }
      scrollTimer = null;
      refreshCounters(false);
    };
    document.addEventListener('scroll', () => {
      lastScrollTs = performance.now();
      if (!scrollTimer) scrollTimer = setTimeout(checkScrollEnd, 420);
    }, { passive: true, capture: true });

    // Kiểm tra Sidebar & History mỗi khi bấm nút/link (không chạy lúc cuộn -> vẫn 0 lag!)
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('button, a')) {
        setTimeout(tagSidebarsAndHistory, 80);
        setTimeout(tagSidebarsAndHistory, 320);
      }
    }, { passive: true });
// Tự ẩn thanh prompt khi đang mở bàn phím sửa output, đóng bàn phím/lưu xong là hiện lại ngay
    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.closest && e.target.closest('ms-chat-turn textarea, ms-chat-turn [contenteditable]')) {
        document.body.classList.add('vw-editing-turn');
      }
    }, true);
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        const ae = document.activeElement;
        if (!ae || !ae.closest || !ae.closest('ms-chat-turn textarea, ms-chat-turn [contenteditable]')) {
          document.body.classList.remove('vw-editing-turn');
        }
      }, 60);
    }, true);

    setInterval(() => {
      if (performance.now() - lastScrollTs < 500) return;
      updateRunButtons();
    }, 900);
  }

  async function init() {
    await loadPersistedCfg();
    loadFont('Monsieur La Doulaise');
    loadFont('Cormorant Garamond');
    loadFont('Great Vibes');
    loadFont('Dancing Script');
    loadFont('Nunito');
    loadFont(cfg.customChatFont || cfg.chatFont);
    injectStyles();
    nukeFrozenLake();
    await loadAllSavedLocalImages();
    const hadCache = loadGithubCache();
    buildUI();
    initAntiMisclick();
    applyTheme();
    syncControls();
    renderGithubBgChips();
    startObserver();
    setTimeout(() => { snipeBackgroundBlockers(); refreshCounters(true); }, 900);
    setTimeout(() => { snipeBackgroundBlockers(); refreshCounters(true); }, 2400);
    // Chỉ tự gọi lại GitHub khi chưa có cache (muốn cập nhật ảnh mới thì bấm nút Đồng bộ trong menu)
    if (!hadCache) syncGithubRepo(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
