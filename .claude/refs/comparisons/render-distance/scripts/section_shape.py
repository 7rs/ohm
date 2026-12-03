#!/usr/bin/env python3
"""Count the 16x16x16 chunk sections that the distance tests of Embeddium 0.3.31 and Better FPS - Render
Distance 6.0 keep, for a grid of sections around one camera. Nothing is run from a jar: the two tests are
transcribed from the bytecode (javap) of the jars and from the 1.20.1 source of Better FPS.

Embeddium (OcclusionCuller.isWithinRenderDistance, bytecode): for each section, the nearest point of the
section box to the camera is taken per axis (nearestToZero(dx, dx + 16) - frac); DEFAULT filter
(RenderSectionDistanceFilter.lambda$static$0): x*x + z*z < d*d AND |y| < d. d = renderDistance * 16
(RenderSectionManager.getRenderDistance). Shaders on (Oculus) makes getSearchDistance use exactly this.

Better FPS (Sodiummixin on OcclusionCuller.isWithinRenderDistance, HEAD, cancel when false): section origin
minus player position, rotated by the view yaw, weighted: xStretch * d0^2 + yStretch * d1^2 + d2^2 with
xStretch = horizontalScaling^2 and yStretch = verticalScaling^2; cull when the sum > (rd * 16)^2 + 1.
The yaw is 0 (x is the axis left/right of the view) and the test is repeated for yaw 45 degrees.

Output: TSV with one row per (render distance, setting, camera), counts of sections and the ratio.
Not counted: frustum, occlusion, block-face culling and the world's own section list (only y -64..304).
usage: section_shape.py OUT.tsv
"""
import csv, math, sys

CAMS = {"surface": (0.5, 64.0, 0.5), "cave": (0.5, 20.0, 0.5)}
SETTINGS = {
    "default_v2.0_h1.1": (2.0, 1.1),   # Better FPS 6.0 defaults (VerticalScaling 2.0, horizontal 1.1)
    "dh_advice_v1.0_h1.0": (1.0, 1.0),  # the author's advice for Distant Horizons (vertical 100%, horizontal 0%)
    "vertical_only_v2.0_h1.0": (2.0, 1.0),
}
RENDER_DISTANCES = [8, 12, 16]


def nearest_to_zero(a, b):
    if a > 0:
        return a
    if b < 0:
        return b
    return 0


def embeddium_visible(ox, oy, oz, cam, d):
    cx, cy, cz = cam
    ix, iy, iz = math.floor(cx), math.floor(cy), math.floor(cz)
    fx, fy, fz = cx - ix, cy - iy, cz - iz
    nx = nearest_to_zero(ox - ix, ox - ix + 16) - fx
    ny = nearest_to_zero(oy - iy, oy - iy + 16) - fy
    nz = nearest_to_zero(oz - iz, oz - iz + 16) - fz
    return (nx * nx + nz * nz < d * d) and (abs(ny) < d)


def better_fps_visible(ox, oy, oz, cam, rd, vs, hs, yaw_deg):
    px, py, pz = cam
    maxsq = (rd * 16) ** 2 + 1
    xs, ys = hs * hs, vs * vs
    c, s = math.cos(-math.radians(yaw_deg)), math.sin(-math.radians(yaw_deg))
    dx, dz = ox - px, oz - pz
    x2 = dx * c - dz * s
    z2 = dx * s + dz * c
    d0, d1, d2 = x2, oy - py, z2
    adjusted = xs * d0 * d0 + ys * d1 * d1 + d2 * d2
    return adjusted <= maxsq


def sections():
    for ox in range(-240, 256, 16):
        for oy in range(-64, 304, 16):
            for oz in range(-240, 256, 16):
                yield ox, oy, oz


def main():
    out = sys.argv[1]
    rows = []
    for rd in RENDER_DISTANCES:
        d = rd * 16
        for cname, cam in CAMS.items():
            emb = [s for s in sections() if embeddium_visible(*s, cam, d)]
            n_emb = len(emb)
            for sname, (vs, hs) in SETTINGS.items():
                for yaw in (0, 45):
                    kept = sum(1 for s in emb if better_fps_visible(*s, cam, rd, vs, hs, yaw))
                    rows.append({
                        "render_distance_chunks": rd,
                        "camera": cname,
                        "setting": sname,
                        "yaw_deg": yaw,
                        "embeddium_sections": n_emb,
                        "better_fps_sections": kept,
                        "removed_by_better_fps": n_emb - kept,
                        "removed_share": round((n_emb - kept) / n_emb, 4),
                    })
    with open(out, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()), delimiter="\t")
        w.writeheader()
        w.writerows(rows)
    for r in rows:
        print(r["render_distance_chunks"], r["camera"], r["setting"], "yaw", r["yaw_deg"],
              "embeddium", r["embeddium_sections"], "kept", r["better_fps_sections"],
              "removed", f"{r['removed_share'] * 100:.1f}%")


if __name__ == "__main__":
    main()
