"""Icons from one drawing, cover from the running game."""
import os
from playwright.sync_api import sync_playwright
r=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
H=lambda pad:f'''<body style="margin:0;width:512px;height:512px"><svg width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1230"/><stop offset=".62" stop-color="#7c2f55"/><stop offset="1" stop-color="#ff9a55"/></linearGradient><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13"/></filter></defs><rect width="512" height="512" fill="url(#g)"/><g transform="translate(256 256) scale({pad}) translate(-256 -256)"><path d="M0 512V372h52v-60h58v44h40v-92h62v122h52v-60h46v36h54v-120h58v96h40v-44h50v218z" fill="#160d26" opacity=".85" transform="translate(0 24)"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path id="n" d="M146 352V150l134 202V150" stroke="#ff8a3c" stroke-width="40" filter="url(#b)"/><path d="M146 352V150l134 202V150" stroke="#ffe9cf" stroke-width="20"/><path d="M394 176c-16-24-72-24-72 14c0 44 80 28 80 80c0 48-70 50-88 14" stroke="#ff2f80" stroke-width="40" filter="url(#b)" transform="translate(0 52)"/><path d="M394 176c-16-24-72-24-72 14c0 44 80 28 80 80c0 48-70 50-88 14" stroke="#ffe3ef" stroke-width="20" transform="translate(0 52)"/></g></g></svg></body>'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':512,'height':512})
    for n,pad,s in(('icon-512',1,512),('icon-192',1,192),('icon-maskable-512',.78,512)):
        g.set_content(H(pad));g.screenshot(path=f'{r}/icons/{n}.png')
        if s!=512:
            import cv2;cv2.imwrite(f'{r}/icons/{n}.png',cv2.resize(cv2.imread(f'{r}/icons/{n}.png'),(s,s),interpolation=3))
