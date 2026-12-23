import random, math, sys
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 7)
W,H=2400,150
BAND=22
shapes=[]
# wavy band bottom: build polygon top edge 0, bottom edge wavy via sum of sines
pts=[]
for x in range(0,W+1,20):
    y=BAND+3*math.sin(x/97)+2.2*math.sin(x/41+1.3)
    pts.append((x,y))
band="M0,-4 L%d,-4 "%W+" ".join("L%d,%.1f"%(x,y) for x,y in reversed(pts))+" Z"
shapes.append(f'<path d="{band}"/>')
x=random.uniform(10,40)
LEFT=1150   # the left of the screen on every width (the image is cropped from the centre): more drips here
while x<W-20:
    w=random.uniform(14,24)                    # thinner drips
    kind=random.random()
    if kind<0.25: L=random.uniform(8,14)      # small bump
    elif kind<0.7: L=random.uniform(24,50)
    elif kind<0.9: L=random.uniform(60,92)    # long drip
    else: L=random.uniform(100,128)           # a few extra-long ones
    stem=w*random.uniform(0.55,0.68)
    rx=stem/2*random.uniform(1.12,1.28)       # tip only a little wider than the stem...
    ry=rx*random.uniform(1.3,1.5)             # ...and longer than it is wide: less round
    yb=BAND-3
    cy=BAND+L-ry
    shapes.append(f'<rect x="{x-stem/2:.1f}" y="{yb:.1f}" width="{stem:.1f}" height="{max(1,cy-yb):.1f}" rx="{stem/2:.1f}"/>')
    shapes.append(f'<ellipse cx="{x:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}"/>')
    x+=random.uniform(30,72) if x<LEFT else random.uniform(60,140)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
  <defs>
    <filter id="icing" x="-2%" y="-20%" width="104%" height="160%" color-interpolation-filters="sRGB">
      <!-- merge the band and drips into one soft, organic shape -->
      <feGaussianBlur in="SourceAlpha" stdDeviation="3.6" result="blur"/>
      <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -9" result="goo"/>
      <!-- base colour -->
      <feFlood flood-color="#e6bfe2" result="col"/>
      <feComposite in="col" in2="goo" operator="in" result="base"/>
      <!-- height map for lighting: thicker in the middle of each drip -->
      <feGaussianBlur in="goo" stdDeviation="4.5" result="bump"/>
      <feDiffuseLighting in="bump" surfaceScale="6" diffuseConstant="1.08" lighting-color="#ffffff" result="diffuse">
        <feDistantLight azimuth="235" elevation="50"/>
      </feDiffuseLighting>
      <feComponentTransfer in="diffuse" result="diffuseSoft"><feFuncR type="linear" slope="0.42" intercept="0.62"/><feFuncG type="linear" slope="0.42" intercept="0.62"/><feFuncB type="linear" slope="0.42" intercept="0.62"/></feComponentTransfer>
      <feComposite in="diffuseSoft" in2="goo" operator="in" result="diffuseIn"/>
      <feBlend in="base" in2="diffuseIn" mode="multiply" result="shaded"/>
      <!-- glossy highlights -->
      <feSpecularLighting in="bump" surfaceScale="7" specularConstant="1.5" specularExponent="38" lighting-color="#ffffff" result="spec">
        <feDistantLight azimuth="250" elevation="38"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="goo" operator="in" result="specIn"/>
      <feComposite in="shaded" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.9" k4="0" result="lit"/>
      <!-- cast shadow on the page below -->
      <feGaussianBlur in="goo" stdDeviation="4" result="sblur"/>
      <feOffset in="sblur" dy="5" result="soff"/>
      <feFlood flood-color="#3f1454" flood-opacity="0.25"/>
      <feComposite in2="soff" operator="in" result="shadow"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="lit"/></feMerge>
    </filter>
  </defs>
  <g filter="url(#icing)" fill="#000">
    {chr(10).join("    "+s for s in shapes)}
  </g>
</svg>'''
open("icing-drip.svg","w").write(svg)
