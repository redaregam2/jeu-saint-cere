# Stickers dessinés (style C) : réactions, mains du chifoumi, boissons et objets des mini-jeux. viewBox 64x64.
import json, re, sys
INK = '#1c1b3a'; SW = 3.2
def svg(body): return f'<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">{body}</svg>'
def ph(name, fill, x, y, size, rot=0, flip=False):
    d = re.search(r' d="([^"]+)"', open(f'/home/claude/work/web3d/vendor/phosphor/fill/{name}-fill.svg').read()).group(1)
    k = size / 256
    fl = f' translate(256 0) scale(-1 1)' if flip else ''
    return f'<g transform="translate({x} {y}) rotate({rot} {size/2} {size/2}) scale({k}){fl}"><path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{SW/k:.1f}"/></g>'
def face(col, shade, top=None):
    s = f'<circle cx="32" cy="33" r="26" fill="{col}"/>'
    if top: s += f'<path d="M6 33A26 26 0 0 1 58 33A26 16 0 0 0 6 33Z" fill="{top}"/>'
    s += f'<path d="M6 33A26 26 0 0 0 58 33A26 19 0 0 1 6 33Z" fill="{shade}"/>'
    s += f'<ellipse cx="22" cy="17" rx="8" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-28 22 17)"/>'
    return s
RING = f'<circle cx="32" cy="33" r="26" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
def mug(x, y, r=0, s=1, beer='#ffb31a', beer2='#f08a00'):
    # une chope : corps, anse, mousse. Repère local 0..24 x 0..30
    b = (f'<path d="M19 9h4a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-4" fill="none" stroke="{INK}" stroke-width="{SW+3.4}"/>'
         f'<path d="M19 9h4a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-4" fill="none" stroke="#e8eefc" stroke-width="3.4"/>'
         f'<path d="M1 7h20v20a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4Z" fill="{beer}" stroke="{INK}" stroke-width="{SW}"/>'
         f'<path d="M15 9v19h2a2.5 2.5 0 0 0 2.5-2.5V9Z" fill="{beer2}"/>'
         f'<path d="M4.5 11v14" stroke="#fff" stroke-width="2.6" opacity=".75"/>'
         f'<path d="M-1 8a4 4 0 0 1 3.5-5 5 5 0 0 1 8-2 5 5 0 0 1 9 1.5 4 4 0 0 1 3.5 5.5 3.5 3.5 0 0 1-4 3.5H3a3.5 3.5 0 0 1-4-3.5Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>')
    return f'<g transform="translate({x} {y}) rotate({r} 11 16) scale({s})">{b}</g>'
S = {}
# ---------- boissons / objets
S['pinte'] = svg(mug(17, 15, 0, 1.18))
S['pintes'] = svg(f'<path d="M32 4v6M24 6l3 5M40 6l-3 5" stroke="{INK}" stroke-width="3"/>' + mug(4, 18, -16, 1.02) + mug(34, 18, 16, 1.02).replace('rotate(16 11 16)', 'rotate(16 11 16) translate(24 0) scale(-1 1)'))
S['vin'] = svg(f'<path d="M18 6h28c1 11-2 22-14 24C20 28 17 17 18 6Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
               f'<path d="M19.2 15h25.6c-.8 7-4.4 12.6-12.8 13.8C23.6 27.6 20 22 19.2 15Z" fill="#b3123b"/>'
               f'<path d="M38 17c-.6 5-2.6 8.6-6 10" stroke="#e8466c" stroke-width="2.6" fill="none"/>'
               f'<path d="M18 6h28c1 11-2 22-14 24C20 28 17 17 18 6Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
               f'<path d="M32 30v20" stroke="{INK}" stroke-width="{SW+3.4}"/><path d="M32 30v20" stroke="#fff" stroke-width="3.4"/>'
               f'<path d="M19 55c0-4 6-6 13-6s13 2 13 6Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
               f'<path d="M22.5 9.5c0 5 .8 9 2.5 12" stroke="#fff" stroke-width="2.4" opacity=".9" fill="none"/>')
S['whisky'] = svg(f'<path d="M12 16h40l-3.5 38a4 4 0 0 1-4 3.6H19.5a4 4 0 0 1-4-3.6Z" fill="#eaf2ff" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M13.6 33h36.8l-1.9 21a3 3 0 0 1-3 2.7H18.5a3 3 0 0 1-3-2.7Z" fill="#e8891a"/>'
                  f'<path d="M15 47.5h34" stroke="#c96a0a" stroke-width="3"/>'
                  f'<rect x="20" y="25" width="13" height="13" rx="2.5" fill="#fff" stroke="{INK}" stroke-width="2.6" transform="rotate(-14 26 31)" opacity=".95"/>'
                  f'<rect x="31" y="27" width="11" height="11" rx="2.5" fill="#fff" stroke="{INK}" stroke-width="2.6" transform="rotate(12 36 32)" opacity=".95"/>'
                  f'<path d="M12 16h40l-3.5 38a4 4 0 0 1-4 3.6H19.5a4 4 0 0 1-4-3.6Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M17 21l2.6 30" stroke="#fff" stroke-width="2.6" opacity=".8"/>')
S['cocktail'] = svg(f'<path d="M41 4l-8 26" stroke="{INK}" stroke-width="{SW+3}"/><path d="M41 4l-8 26" stroke="#ff4fa3" stroke-width="3"/>'
                    f'<path d="M8 14h48L32 40Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
                    f'<path d="M13.5 18.5h37L32 35.5Z" fill="#ff7a45"/><path d="M19 23.5h26L32 35.5Z" fill="#ffb02e"/>'
                    f'<path d="M8 14h48L32 40Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
                    f'<path d="M32 40v13" stroke="{INK}" stroke-width="{SW+3.4}"/><path d="M32 40v13" stroke="#fff" stroke-width="3.4"/>'
                    f'<path d="M20 58c0-4 5-5.6 12-5.6s12 1.6 12 5.6Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
                    f'<circle cx="50" cy="14" r="8" fill="#9be15d" stroke="{INK}" stroke-width="{SW}"/><path d="M50 7v14M43 14h14M45 9l10 10M55 9l-10 10" stroke="#5aa02c" stroke-width="1.6"/><circle cx="50" cy="14" r="8" fill="none" stroke="{INK}" stroke-width="{SW}"/>')
S['lait'] = svg(f'<path d="M16 22l8-12h16l8 12v34a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
                f'<path d="M24 10l-8 12h32l-8-12Z" fill="#dfe8ff" stroke="{INK}" stroke-width="{SW}"/><rect x="24" y="4" width="16" height="7" rx="2" fill="#4c8dff" stroke="{INK}" stroke-width="{SW}"/>'
                f'<path d="M16.8 33h30.4v14H16.8Z" fill="#4c8dff"/><path d="M22 40c3-3 5 3 8 0s5 3 8 0 5 3 7 0" stroke="#fff" stroke-width="2.6" fill="none"/>'
                f'<path d="M16 22l8-12h16l8 12v34a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="none" stroke="{INK}" stroke-width="{SW}"/><path d="M21 26v26" stroke="#e9eefb" stroke-width="3"/>')
S['flic'] = svg(face('#ffc98b', '#f3a866') + RING +
                f'<path d="M8 25c2-12 13-19 24-19s22 7 24 19c-7 2-15 3-24 3s-17-1-24-3Z" fill="#2a4fd0" stroke="{INK}" stroke-width="{SW}"/>'
                f'<path d="M6 27c8 3 17 4 26 4s18-1 26-4l-2 6c-7 2-15 3-24 3s-17-1-24-3Z" fill="#1a2160" stroke="{INK}" stroke-width="{SW}"/>'
                f'<path d="M32 9l3 4.5h5l-4 3.5 1.5 5L32 19l-5.5 3 1.5-5-4-3.5h5Z" fill="#ffd23f" stroke="{INK}" stroke-width="2.2"/>'
                f'<circle cx="23" cy="42" r="3" fill="{INK}"/><circle cx="41" cy="42" r="3" fill="{INK}"/><path d="M19 37l7 1.5M45 37l-7 1.5" stroke="{INK}" stroke-width="3"/>'
                f'<path d="M25 52c4-3 10-3 14 0" stroke="{INK}" stroke-width="3" fill="none"/>')
S['panier'] = svg(f'<path d="M14 26c0-12 8-20 18-20s18 8 18 20" fill="none" stroke="{INK}" stroke-width="{SW+3.4}"/><path d="M14 26c0-12 8-20 18-20s18 8 18 20" fill="none" stroke="#c98a3a" stroke-width="3.4"/>'
                  f'<path d="M5 26h54l-6 30a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3Z" fill="#d99b4a" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M9 36h46M10.5 46h43M22 27l2 31M32 27v31M42 27l-2 31" stroke="#a8692a" stroke-width="2.6"/>'
                  f'<rect x="3" y="22" width="58" height="8" rx="3" fill="#e9b26a" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M5 26h54l-6 30a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>')
S['maillet'] = svg(f'<path d="M33 30L14 57" stroke="{INK}" stroke-width="{SW+5}"/><path d="M33 30L14 57" stroke="#e0a25a" stroke-width="5"/>'
                   f'<g transform="rotate(35 38 22)"><rect x="18" y="12" width="40" height="20" rx="5" fill="#e23d3d" stroke="{INK}" stroke-width="{SW}"/><rect x="18" y="12" width="9" height="20" rx="3" fill="#ff7a6e" stroke="{INK}" stroke-width="{SW}"/><rect x="49" y="12" width="9" height="20" rx="3" fill="#ff7a6e" stroke="{INK}" stroke-width="{SW}"/><path d="M30 16h15" stroke="#fff" stroke-width="2.6" opacity=".7"/></g>')
S['cowboy'] = svg(face('#ffc98b', '#f3a866') + RING +
                  f'<path d="M2 24c8 5 18 6 30 6s22-1 30-6c-3 7-14 10-30 10S5 31 2 24Z" fill="#a8692a" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M15 25c-1-9 3-19 9-19 3 0 5 3 8 3s5-3 8-3c6 0 10 10 9 19-5 1.6-11 2.4-17 2.4S20 26.6 15 25Z" fill="#c98a3a" stroke="{INK}" stroke-width="{SW}"/>'
                  f'<path d="M16 21c5 1.5 10.5 2.2 16 2.2S43 22.5 48 21" stroke="{INK}" stroke-width="4" fill="none"/>'
                  f'<path d="M20 41l7 2M44 41l-7 2" stroke="{INK}" stroke-width="3.4"/><path d="M23 51c5 3 13 3 18-1" stroke="{INK}" stroke-width="3" fill="none"/>')
S['gobelet'] = svg(f'<path d="M12 12h40l-6 44a4 4 0 0 1-4 3.4H22a4 4 0 0 1-4-3.4Z" fill="#e23d3d" stroke="{INK}" stroke-width="{SW}"/>'
                   f'<path d="M13.4 22h37.2M15.6 38h32.8" stroke="#b5222a" stroke-width="3"/><path d="M19 17l4.4 36" stroke="#fff" stroke-width="3" opacity=".55"/>'
                   f'<rect x="9" y="8" width="46" height="8" rx="3" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>')
S['balle'] = svg(f'<circle cx="32" cy="32" r="22" fill="#fff" stroke="{INK}" stroke-width="{SW}"/><path d="M12 38A22 22 0 0 0 52 38A22 15 0 0 1 12 38Z" fill="#dfe4f2"/><ellipse cx="24" cy="22" rx="6" ry="3.6" fill="#fff" transform="rotate(-30 24 22)"/><circle cx="32" cy="32" r="22" fill="none" stroke="{INK}" stroke-width="{SW}"/>')
S['vent'] = svg(f'<path d="M6 24h30a8 8 0 1 0-8-8M6 36h44a8 8 0 1 1-8 8M6 48h20" fill="none" stroke="{INK}" stroke-width="{SW+4}"/><path d="M6 24h30a8 8 0 1 0-8-8M6 36h44a8 8 0 1 1-8 8M6 48h20" fill="none" stroke="#bfe3ff" stroke-width="4"/>')
# ---------- réactions
S['r-sante'] = S['pintes']
S['r-mdr'] = svg(face('#ffd23f', '#f5a623') + RING +
    f'<path d="M15 25l9 4.5-9 4.5M49 25l-9 4.5 9 4.5" stroke="{INK}" stroke-width="3.6" fill="none"/>'
    f'<path d="M14 38c6 2 12 3 18 3s12-1 18-3c-1 11-8 17-18 17S15 49 14 38Z" fill="#7a1530" stroke="{INK}" stroke-width="{SW}"/>'
    f'<path d="M16 39.3c5 1.5 10.5 2.3 16 2.3s11-.8 16-2.3l-.6 3.4c-5 1.4-10 2-15.4 2s-10.4-.6-15.4-2Z" fill="#fff"/>'
    f'<path d="M23 51c3-3.4 15-3.4 18 0-3 2.6-6 3.6-9 3.6s-6-1-9-3.6Z" fill="#ff6f8e"/>'
    f'<path d="M14 38c6 2 12 3 18 3s12-1 18-3c-1 11-8 17-18 17S15 49 14 38Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
    f'<path d="M7 31c-4 3-6 7-4 10s7 1 7-3-1-5-3-7Z" fill="#5ec8ff" stroke="{INK}" stroke-width="2.6"/><path d="M57 31c4 3 6 7 4 10s-7 1-7-3 1-5 3-7Z" fill="#5ec8ff" stroke="{INK}" stroke-width="2.6"/>')
S['r-choc'] = svg(face('#ffd23f', '#f5a623', top='#9fb8ff') + RING +
    f'<circle cx="22" cy="31" r="7" fill="#fff" stroke="{INK}" stroke-width="2.8"/><circle cx="42" cy="31" r="7" fill="#fff" stroke="{INK}" stroke-width="2.8"/>'
    f'<circle cx="22" cy="32" r="2.4" fill="{INK}"/><circle cx="42" cy="32" r="2.4" fill="{INK}"/>'
    f'<path d="M14 20c3-3 7-4 11-3M50 20c-3-3-7-4-11-3" stroke="{INK}" stroke-width="3" fill="none"/>'
    f'<ellipse cx="32" cy="47.5" rx="6.5" ry="8.5" fill="#7a1530" stroke="{INK}" stroke-width="{SW}"/>'
    f'<path d="M53 12c3 4 4 7 2 9s-5 1-5-2 1-5 3-7Z" fill="#5ec8ff" stroke="{INK}" stroke-width="2.4"/>')
S['r-vener'] = svg(face('#ff8a4c', '#e2582a') + RING +
    f'<path d="M14 25l11 5M50 25l-11 5" stroke="{INK}" stroke-width="4"/>'
    f'<circle cx="22" cy="34" r="3.2" fill="{INK}"/><circle cx="42" cy="34" r="3.2" fill="{INK}"/>'
    f'<path d="M23 48c3-3 15-3 18 0" stroke="{INK}" stroke-width="3.4" fill="none"/>'
    f'<path d="M4 50c-3-1-3-6 1-6 0-4 6-5 7-1 3-2 7 1 5 4 2 2 0 6-3 5-1 3-7 3-7 0-1 1-3 0-3-2Z" fill="#fff" stroke="{INK}" stroke-width="2.4"/>'
    f'<path d="M60 50c3-1 3-6-1-6 0-4-6-5-7-1-3-2-7 1-5 4-2 2 0 6 3 5 1 3 7 3 7 0 1 1 3 0 3-2Z" fill="#fff" stroke="{INK}" stroke-width="2.4"/>')
S['r-feu'] = svg(f'<path d="M32 3c4 12 19 18 19 37 0 13-9 21-19 21S13 53 13 41c0-9 5-14 9-19 1 7 4 10 7 11-2-11 0-21 3-30Z" fill="#ff6a1a" stroke="{INK}" stroke-width="{SW}"/>'
    f'<path d="M32 27c3 8 11 11 11 21 0 7-5 12-11 12s-11-5-11-11c0-5 3-7 5-10 1 4 3 6 5 6-1-5-1-11 1-18Z" fill="#ffd23f"/>'
    f'<path d="M32 42c2 4 5 6 5 10 0 3-2 5-5 5s-5-2-5-5c0-3 3-6 5-10Z" fill="#fff6c8"/>'
    f'<path d="M20 40c0-5 2-8 4-11" stroke="#fff" stroke-width="2.6" opacity=".7" fill="none"/>'
    f'<path d="M32 3c4 12 19 18 19 37 0 13-9 21-19 21S13 53 13 41c0-9 5-14 9-19 1 7 4 10 7 11-2-11 0-21 3-30Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>')
S['r-bravo'] = svg(f'<path d="M32 3v7M20 6l3.5 6M44 6l-3.5 6" stroke="{INK}" stroke-width="5.4"/><path d="M32 3v7M20 6l3.5 6M44 6l-3.5 6" stroke="#ffd23f" stroke-width="2.6"/>' + ph('hand-palm', '#ffc98b', -1, 12, 46, -22) + ph('hand-palm', '#ffd9ae', 19, 12, 46, 22, True))
S['r-clown'] = svg(f'<circle cx="9" cy="24" r="8" fill="#ff9a2e" stroke="{INK}" stroke-width="{SW}"/><circle cx="8" cy="36" r="7" fill="#22c55e" stroke="{INK}" stroke-width="{SW}"/>'
    f'<circle cx="55" cy="24" r="8" fill="#ff9a2e" stroke="{INK}" stroke-width="{SW}"/><circle cx="56" cy="36" r="7" fill="#22c55e" stroke="{INK}" stroke-width="{SW}"/>'
    + face('#ffffff', '#dde3f3') + RING +
    f'<path d="M22 22v14M15 29h14M42 22v14M35 29h14" stroke="#6a48f0" stroke-width="2.6"/>'
    f'<circle cx="22" cy="29" r="3" fill="{INK}"/><circle cx="42" cy="29" r="3" fill="{INK}"/>'
    f'<path d="M14 41c5 9 11 12 18 12s13-3 18-12c-6 3-12 4-18 4s-12-1-18-4Z" fill="#e23d3d" stroke="{INK}" stroke-width="{SW}"/>'
    f'<circle cx="32" cy="38" r="6" fill="#e23d3d" stroke="{INK}" stroke-width="{SW}"/><circle cx="30" cy="36" r="1.8" fill="#fff"/>')
S['r-mort'] = svg(f'<path d="M32 6C17 6 8 16 8 29c0 8 4 13 10 16v9a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-9c6-3 10-8 10-16C56 16 47 6 32 6Z" fill="#f4f1ea" stroke="{INK}" stroke-width="{SW}"/>'
    f'<path d="M46 45c6-3 10-8 10-16 0-6-2-11-5-14 1 10-2 22-12 26v16h4a3 3 0 0 0 3-3Z" fill="#d7d2c4"/>'
    f'<ellipse cx="22" cy="31" rx="7" ry="7.5" fill="{INK}"/><ellipse cx="42" cy="31" rx="7" ry="7.5" fill="{INK}"/>'
    f'<circle cx="24" cy="29" r="2" fill="#fff"/><circle cx="44" cy="29" r="2" fill="#fff"/>'
    f'<path d="M32 38l-3.6 6h7.2Z" fill="{INK}"/><path d="M26 50v7M32 50v7M38 50v7" stroke="{INK}" stroke-width="2.6"/>'
    f'<path d="M32 6C17 6 8 16 8 29c0 8 4 13 10 16v9a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-9c6-3 10-8 10-16C56 16 47 6 32 6Z" fill="none" stroke="{INK}" stroke-width="{SW}"/>'
    f'<ellipse cx="20" cy="15" rx="6" ry="3.4" fill="#fff" transform="rotate(-30 20 15)"/>')
# ---------- mains du chifoumi
S['pierre'] = svg(ph('hand-fist', '#ffc98b', 5, 5, 54))
S['feuille'] = svg(ph('hand-palm', '#ffc98b', 4, 3, 56))
S['ciseaux'] = svg(ph('hand-peace', '#ffc98b', 4, 3, 56))
json.dump(S, open(sys.argv[1], 'w'), ensure_ascii=False)
print(len(S), 'stickers', sum(len(v) for v in S.values()) // 1024, 'Ko')
