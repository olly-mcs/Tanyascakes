# Makes src/images/icing-drip.svg: the cream menu colour flows down in a few big, soft, uneven waves,
# edged with a flat band of lilac icing. Flat colours, no shading. Drawn 1:1 in px and anchored to the
# left of the screen (see .icing-drip in site.css).
# Run: python3 scripts/icing-drip.py > src/images/icing-drip.svg
W, H = 2600, 180
CREAM, ICING = "#fcf8f2", "#e6bfe2"

# Where the bottom of the cream sits (x, y). Few points, big differences = fewer, bolder hills and dips.
CREAM_PTS = [(-80, 40), (0, 46), (210, 12), (440, 92), (650, 30), (880, 150), (1090, 20), (1300, 82), (1510, 8), (1760, 136), (2010, 34), (2250, 100), (2480, 14), (2680, 60)]
# How thick the lilac edge is at those same points (it swells and thins a little, like poured icing).
BAND = [13, 13, 10, 16, 11, 21, 10, 15, 9, 20, 11, 17, 10, 13]

def smooth(pts):
    """Catmull-Rom spline through the points, as cubic Bezier commands."""
    out = []
    for i in range(len(pts) - 1):
        p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, len(pts) - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        out.append("C%.1f,%.1f %.1f,%.1f %.1f,%.1f" % (c1 + c2 + p2))
    return " ".join(out)

def shape(pts):
    first, last = pts[0], pts[-1]
    return "M%.1f,-2 L%.1f,-2 L%.1f,%.1f %s Z" % (last[0], first[0], first[0], first[1], smooth(pts)) if False else \
           "M%.1f,-2 L%.1f,%.1f %s L%.1f,-2 Z" % (first[0], first[0], first[1], smooth(pts), last[0])

icing_pts = [(x, y + b) for (x, y), b in zip(CREAM_PTS, BAND)]
print(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
  <path d="{shape(icing_pts)}" fill="{ICING}"/>
  <path d="{shape(CREAM_PTS)}" fill="{CREAM}"/>
</svg>''')
