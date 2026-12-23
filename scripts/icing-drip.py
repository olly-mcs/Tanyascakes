# Makes src/images/icing-drip.svg: the cream menu colour comes down in a soft wave, with a glossy band of
# lilac icing following it and a single drip near the left. Drawn 1:1 in px and anchored to the left of the
# screen (see .icing-drip in site.css), so the drip always sits in the left-hand column.
# Run: python3 scripts/icing-drip.py > src/images/icing-drip.svg
import math
W, H = 2600, 124
CREAM, ICING = "#fcf8f2", "#e6bfe2"
DRIP_X, DRIP_L = 96, 58                  # drip position from the left, and how far it hangs below the band
TAU = 2 * math.pi

def cream(x):
    # an uneven wave: a few sine waves of different lengths laid over each other
    return (17 + 8 * math.sin(TAU * x / 290 + 0.6) + 3.2 * math.sin(TAU * x / 127 + 2.1)
            + 1.1 * math.sin(TAU * x / 61 + 4.0))

def thickness(x):
    # the icing runs thicker and thinner along the edge, and pools a little around the drip
    t = 12 + 5.5 * math.sin(TAU * x / 340 + 1.2) + 3.5 * math.sin(TAU * x / 151 + 0.3) + 2 * math.sin(TAU * x / 71 + 5.1)
    t += 9 * math.exp(-((x - DRIP_X) / 55) ** 2)
    return max(5, t)

def icing_top(x): return cream(x) - 4
def icing_bottom(x): return cream(x) + thickness(x)

def band_path(top, bottom):
    xs = range(-30, W + 31, 6)   # run past both edges so the soft blur doesn't round off the ends
    d = "M-30,%.1f " % top(-30) + " ".join("L%d,%.1f" % (x, top(x)) for x in xs)
    d += " " + " ".join("L%d,%.1f" % (x, bottom(x)) for x in reversed(xs)) + " Z"
    return d

cream_d = "M-30,-2 L%d,-2 " % (W + 30) + " ".join("L%d,%.1f" % (x, cream(x)) for x in range(W + 30, -31, -6)) + " Z"
yb = icing_bottom(DRIP_X) - 6
stem, rx = 17, 11
ry = rx * 1.3
cy = icing_bottom(DRIP_X) + DRIP_L - ry

print(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
  <defs>
    <filter id="icing" filterUnits="userSpaceOnUse" x="-40" y="-10" width="{W + 80}" height="{H + 20}" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/>
      <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -9" result="goo"/>
      <feFlood flood-color="{ICING}"/>
      <feComposite in2="goo" operator="in" result="base"/>
      <feGaussianBlur in="goo" stdDeviation="3.5" result="bump"/>
      <feDiffuseLighting in="bump" surfaceScale="5" diffuseConstant="1.08" lighting-color="#fff" result="diffuse">
        <feDistantLight azimuth="235" elevation="50"/>
      </feDiffuseLighting>
      <feComponentTransfer in="diffuse" result="diffuseSoft"><feFuncR type="linear" slope="0.42" intercept="0.62"/><feFuncG type="linear" slope="0.42" intercept="0.62"/><feFuncB type="linear" slope="0.42" intercept="0.62"/></feComponentTransfer>
      <feComposite in="diffuseSoft" in2="goo" operator="in" result="diffuseIn"/>
      <feBlend in="base" in2="diffuseIn" mode="multiply" result="shaded"/>
      <feSpecularLighting in="bump" surfaceScale="6" specularConstant="1.4" specularExponent="34" lighting-color="#fff" result="spec">
        <feDistantLight azimuth="250" elevation="38"/>
      </feSpecularLighting>
      <feComposite in="spec" in2="goo" operator="in" result="specIn"/>
      <feComposite in="shaded" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.9" k4="0" result="lit"/>
      <feGaussianBlur in="goo" stdDeviation="3.5" result="sblur"/>
      <feOffset in="sblur" dy="4" result="soff"/>
      <feFlood flood-color="#3f1454" flood-opacity="0.22"/>
      <feComposite in2="soff" operator="in" result="shadow"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="lit"/></feMerge>
    </filter>
    <filter id="creamEdge" x="-1%" y="-30%" width="102%" height="170%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" flood-color="#3f1454" flood-opacity="0.12"/>
    </filter>
  </defs>
  <g filter="url(#icing)">
    <path d="{band_path(icing_top, icing_bottom)}"/>
    <path d="M{DRIP_X - stem / 2 - 7:.1f},{yb:.1f} Q{DRIP_X - stem / 2:.1f},{yb + 8:.1f} {DRIP_X - stem / 2 + 1:.1f},{yb + 22:.1f} L{DRIP_X - stem / 2 + 0.5:.1f},{cy:.1f} L{DRIP_X + stem / 2 - 0.5:.1f},{cy:.1f} L{DRIP_X + stem / 2 - 1:.1f},{yb + 18:.1f} Q{DRIP_X + stem / 2:.1f},{yb + 6:.1f} {DRIP_X + stem / 2 + 9:.1f},{yb:.1f} Z"/>
    <ellipse cx="{DRIP_X + 0.5}" cy="{cy:.1f}" rx="{rx}" ry="{ry:.1f}"/>
  </g>
  <path d="{cream_d}" fill="{CREAM}" filter="url(#creamEdge)"/>
</svg>''')
