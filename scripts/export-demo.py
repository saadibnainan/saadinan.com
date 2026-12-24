"""Writes src/data/plotaviz-demo.json: what the released PlotaViz really does with its own sample files.

Nothing in the site's demo is imitated. PlotaViz loads the file, ranks the charts, words the reasons, draws
the matplotlib figure and writes the script; this only reads the finished figure back as shapes the page can draw.

    uv venv /tmp/pv && uv pip install --python /tmp/pv/bin/python plotaviz
    /tmp/pv/bin/python scripts/export-demo.py ~/Projects/plotaviz/samples
"""
import json
import os
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.collections import PathCollection, PolyCollection
from matplotlib.colors import to_hex
from matplotlib.patches import PathPatch, Rectangle
from plotaviz import __version__
from plotaviz.core.analysis import Analysis

OUT = Path(__file__).resolve().parent.parent / "src/data/plotaviz-demo.json"
FILES = ["sales_timeseries.csv", "iris_like.csv", "sensor_readings.csv"]
KINDS = {"line", "scatter", "histogram", "bar", "box"}  # the shapes the page can draw
W, H = 1000, 600  # the drawing's own units; the page stretches them to fit


def read_figure(fig):
    fig.canvas.draw()
    ax = fig.axes[0]
    inv = ax.transAxes.inverted()

    def pts(xy, trans):
        p = inv.transform(trans.transform(np.asarray(xy, dtype=float)))
        return [(round(x * W), round((1 - y) * H)) for x, y in p if np.isfinite(x) and np.isfinite(y)]

    def path(p, close=False):
        out = [q for i, q in enumerate(p) if i == 0 or q != p[i - 1]]
        return "M" + "L".join(f"{x} {y}" for x, y in out) + ("Z" if close else "")

    colours = []

    def series(c):
        c = to_hex(c)
        if c not in colours:
            colours.append(c)
        return colours.index(c)

    marks = []
    for coll in ax.collections:
        if isinstance(coll, PathCollection):
            cells = sorted(set(pts(coll.get_offsets(), coll.get_offset_transform())))
            marks.append({"k": "dots", "s": series(coll.get_facecolor()[0]), "d": "".join(f"M{x} {y}h0" for x, y in cells)})
        elif isinstance(coll, PolyCollection):
            for pa in coll.get_paths():
                marks.append({"k": "area", "s": series(coll.get_facecolor()[0]), "d": path(pts(pa.vertices, coll.get_transform()), True)})
    for pa in ax.patches:
        if isinstance(pa, Rectangle):
            (x0, y0), (x1, y1) = pts([(pa.get_x(), pa.get_y()), (pa.get_x() + pa.get_width(), pa.get_y() + pa.get_height())], ax.transData)
            top, foot = max(0, min(y0, y1)), min(H, max(y0, y1))
            marks.append({"k": "bar", "s": series(pa.get_facecolor()), "d": f"M{x0} {foot}V{top}H{x1}V{foot}Z"})
        elif isinstance(pa, PathPatch):
            marks.append({"k": "box", "s": series(pa.get_facecolor()), "d": path(pts(pa.get_path().vertices, ax.transData), True)})
    boxes = any(isinstance(p, PathPatch) for p in ax.patches)
    for ln in ax.lines:
        xy = np.column_stack([ln.get_xdata(orig=False), ln.get_ydata(orig=False)])
        p = pts(xy, ln.get_transform())
        if not p:
            continue
        if ln.get_marker() not in (None, "None", "", " "):
            marks.append({"k": "dots", "s": -1 if boxes else series(ln.get_color()), "d": "".join(f"M{x} {y}h0" for x, y in sorted(set(p)))})
        elif boxes or ln.get_linestyle() != "-":
            marks.append({"k": "rule", "s": -1, "d": path(p)})
        else:
            marks.append({"k": "line", "s": series(ln.get_color()), "d": path(p)})

    def ticks(axis, horizontal):
        lo, hi = sorted(ax.get_xlim() if horizontal else ax.get_ylim())
        out = []
        for t in axis.get_major_ticks():
            v = t.get_loc()
            label = t.label1.get_text()
            if label and lo <= v <= hi:
                x, y = inv.transform(ax.transData.transform((v, 1) if horizontal else (ax.get_xlim()[0], v)))
                out.append([round(float(x if horizontal else 1 - y) * 100, 2), label.replace("$\\mathdefault{", "").replace("}$", "")])
        return out

    handles, labels = ax.get_legend_handles_labels()
    legend = []
    for h, l in zip(handles, labels):
        c = h.get_facecolor()[0] if isinstance(h, PathCollection) else h.get_color() if hasattr(h, "get_color") else h.get_facecolor()
        if to_hex(c) in colours and not l.startswith("_"):
            legend.append([colours.index(to_hex(c)), l])
    joined = {}  # one path per shape and series: fewer nodes, and bars grow together
    for m in marks:
        joined.setdefault((m["k"], m["s"]), []).append(m["d"])
    marks = [{"k": k, "s": s, "d": "".join(d)} for (k, s), d in joined.items()]
    return {"title": ax.get_title(), "x": ax.get_xlabel(), "y": ax.get_ylabel(), "xt": ticks(ax.xaxis, True), "yt": ticks(ax.yaxis, False), "legend": legend, "marks": marks}


def main(samples):
    os.chdir(samples)  # so the generated script reads "sales_timeseries.csv", not a path on this machine
    sets = []
    for name in FILES:
        a = Analysis.from_file(name)
        types = {n: c.role for n, c in a.profile.columns.items() if not n.endswith("__outlier")}
        seen, charts = set(), []
        for spec in a.recommendations:
            if spec.chart in seen or spec.chart not in KINDS:
                continue
            a.choose(spec)
            fig = a.figure_matplotlib()
            drawn = read_figure(fig)
            if not drawn["yt"]:  # a log axis between two powers of ten has no labels to show
                plt.close(fig)
                continue
            seen.add(spec.chart)
            uses = [c for c in (spec.x, spec.y, spec.color) if c]
            charts.append({"chart": spec.chart, "score": round(spec.score * 100), "uses": uses, "why": spec.why, "code": a.generate_code().replace(str(Path(name).resolve()), name), **drawn})
            plt.close(fig)
        sets.append({"file": name, "types": types, "charts": charts[:3]})
    OUT.write_text(json.dumps({"version": __version__, "sets": sets}, ensure_ascii=False, separators=(",", ":")))
    for s in sets:
        print(s["file"], s["types"])
        for c in s["charts"]:
            print("  ", c["chart"], c["score"], c["title"], "|", c["legend"], c["xt"][:3], c["yt"][:3], [(m["k"], m["s"], len(m["d"])) for m in c["marks"]][:8], len(c["marks"]))
    print(OUT.stat().st_size, "bytes")


main(sys.argv[1])
