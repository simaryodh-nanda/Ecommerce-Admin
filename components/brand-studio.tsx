"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DECO_POS, decoStyle, useBrand, type Brand, type DecoPos } from "@/lib/brand";

const PICKS = [["Bone tee", "/products/g-bone.png"], ["Black tee", "/products/g-front.png"], ["Long sleeve", "/products/g-long.png"], ["Graphic tee", "/products/g-tee.png"]] as const;
const TEX: [Brand["tex"], string][] = [["none", "None"], ["linen", "Linen"], ["paper", "Paper"], ["canvas", "Canvas"], ["denim", "Denim"]];

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const UPLOAD = "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12";

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`relative h-[22px] w-[38px] flex-none rounded-[11px] transition-colors ${on ? "bg-pr" : "bg-bd2"}`}>
      <span className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-[left] duration-200 ${on ? "left-[18px]" : "left-0.5"}`} />
    </span>
  );
}

export function BrandStudio() {
  const router = useRouter();
  const { brand: b, set, reset } = useBrand();
  const [confirm, setConfirm] = useState(false);
  const setDeco = (i: number, p: Partial<Brand["decos"][number]>) => set({ decos: b.decos.map((d, j) => (j === i ? { ...d, ...p } : d)) });
  const file = (cb: (u: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) cb(URL.createObjectURL(f)); e.target.value = ""; };
  const initials = b.name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const card = "a-up glass stitch rounded-[22px] p-[18px]";

  return (
    <div className="flex flex-col gap-3">
      <div className="a-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Brand studio</h1>
          <p className="mb-0 mt-[3px] text-[13px] text-tx2">Make the admin feel like your store: your logo, a texture and photos of your products. Changes apply live.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setConfirm(true)} className="h-[34px] cursor-pointer rounded-[17px] border border-bd bg-sf px-3.5 text-[13px] text-tx1 hover:border-bd2">Reset</button>
          <button onClick={() => router.push("/")} className="h-[34px] cursor-pointer rounded-[17px] border-0 bg-pr px-4 text-[13px] text-prt hover:bg-prh">Done</button>
        </div>
      </div>

      <section className={`${card} p-3.5`}>
        <div className="relative z-[2] flex items-center justify-between gap-2.5 px-1 pb-2.5 pt-0.5">
          <h2 className="m-0 text-[15px] text-tx1">Live preview</h2>
          <span className="text-[12px] text-tx2">Updates as you change anything below</span>
        </div>
        <div className="relative z-[2] h-[340px] overflow-hidden rounded-[18px] border border-bd bg-[image:var(--bgimg)] bg-cover">
          {b.tex !== "none" && (
            <div className={`absolute inset-0 ${b.tex === "img" ? "" : `tx-${b.tex}`}`} style={{ opacity: b.texOp / 100 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {b.tex === "img" && b.texImg && <img src={b.texImg} alt="" className="h-full w-full object-cover" />}
            </div>
          )}
          {b.decos.filter((d) => d.src).map((d, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={d.src} alt="" className="absolute drop-shadow-[0_10px_14px_rgba(30,20,10,.3)]" style={{ ...decoStyle(d, 0.42), opacity: b.use ? 1 : 0.35 }} />
          ))}
          <div className={`absolute bottom-3.5 left-3.5 top-14 flex w-[150px] flex-col gap-1.5 rounded-2xl border border-sbb bg-sb p-2.5 backdrop-blur-xl ${b.stitch ? "outline-dashed outline-[1.5px] -outline-offset-[5px] outline-tx1/20" : ""}`}>
            <div className="mb-1 flex items-center gap-2">
              {b.style === "patch"
                ? <span className="brand-patch !py-1 !text-[10px]">{b.name.toUpperCase()}</span>
                : <>
                    <span className="grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-hl text-[10px] font-bold text-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {b.logo ? <img src={b.logo} alt="" className="h-full w-full object-cover" /> : initials}
                    </span>
                    <span className="truncate text-[11px] font-semibold uppercase tracking-[.04em] text-tx1">{b.name}</span>
                  </>}
            </div>
            {["Overview", "Store", "Marketing", "Finance", "Fulfilment", "Analytics"].map((t, i) => (
              <span key={t} className={`flex h-[22px] items-center gap-1.5 rounded-[11px] px-2 text-[10px] ${i === 0 ? "bg-sbact text-sbactc" : "text-sbt"}`}>
                <span className="h-1.5 w-1.5 rounded-full border border-current" />{t}
              </span>
            ))}
          </div>
          <div className="absolute left-[178px] right-3.5 top-3.5 flex flex-col gap-2.5">
            <div className={`flex h-7 items-center justify-end rounded-xl border border-bd bg-sf px-2 backdrop-blur-xl ${b.stitch ? "outline-dashed outline-[1.5px] -outline-offset-[4px] outline-tx1/15" : ""}`}>
              <span className="rounded-full bg-pr px-2 py-0.5 text-[9.5px] text-prt">+ Create</span>
            </div>
            <span className="text-[15px] text-tx1">Good morning, Kiara</span>
            <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-2">
              {[["Total revenue", "₹10.28 L", "bg-sf"], ["Pending", "3", "bg-[color-mix(in_srgb,var(--color-dg)_14%,var(--color-sf))]"], ["In transit", "5", "bg-[color-mix(in_srgb,var(--color-wn)_16%,var(--color-sf))]"], ["Delivered", "9", "bg-[color-mix(in_srgb,var(--color-ok)_14%,var(--color-sf))]"]].map(([t, v, c]) => (
                <div key={t} className={`flex h-14 flex-col justify-center rounded-xl border border-bd px-2.5 backdrop-blur-xl ${c} ${b.stitch ? "outline-dashed outline-[1.5px] -outline-offset-[4px] outline-tx1/20" : ""}`}>
                  <span className="text-[9px] text-tx2">{t}</span><span className="text-[14px] text-tx1">{v}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-[1.6fr_1fr] gap-2">
              <div className={`grid h-[150px] place-items-center rounded-xl border border-bd bg-sf backdrop-blur-xl ${b.stitch ? "outline-dashed outline-[1.5px] -outline-offset-[4px] outline-tx1/20" : ""} ${b.grain ? "bg-[repeating-linear-gradient(0deg,rgba(0,0,0,.03)_0_1px,transparent_1px_3px)]" : ""}`}>
                <span className="grid h-20 w-20 place-items-center rounded-full border border-bd2"><span className="grid h-8 w-8 place-items-center rounded-full border border-bd2 text-[11px] text-tx1">21</span></span>
              </div>
              <div className={`flex h-[150px] flex-col gap-2 rounded-xl border border-bd bg-sf p-2.5 backdrop-blur-xl ${b.stitch ? "outline-dashed outline-[1.5px] -outline-offset-[4px] outline-tx1/20" : ""}`}>
                <span className="text-[10px] text-tx1">Store feed</span>
                {["/products/g-bone.png", "/products/g-front.png", "/products/g-long.png", "/products/g-tee.png"].map((s) => (
                  <span key={s} className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s} alt="" className="h-4 w-4 object-contain" /><span className="h-1.5 flex-1 rounded bg-tx1/10" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-3 lg:grid-cols-3">
        <div className="flex flex-col gap-3">
          <section className={card}>
            <div className="relative z-[2]">
              <h2 className="mb-1 mt-0 text-[15px] text-tx1">Logo</h2>
              <p className="m-0 mb-3.5 text-[12.5px] text-tx2">Shown at the top of the sidebar.</p>
              <div className="flex flex-wrap items-end gap-3">
                <label className="flex min-w-[180px] flex-1 flex-col gap-1.5 text-[12.5px] text-tx2">Store name
                  <input value={b.name} onChange={(e) => set({ name: e.target.value })} className="h-[38px] rounded-[10px] border border-bd2 bg-menu px-3 text-[14px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]" />
                </label>
                <div className="flex flex-col gap-1.5 text-[12.5px] text-tx2">Style
                  <div role="group" className="flex gap-0.5 rounded-xl bg-sf3 p-[3px]">
                    {([["plain", "Plain"], ["patch", "Stitched patch"]] as const).map(([v, t]) => (
                      <button key={v} aria-pressed={b.style === v} onClick={() => set({ style: v })}
                        className={`h-8 cursor-pointer rounded-[10px] border-0 px-3 text-[13px] ${b.style === v ? "bg-sf text-tx1" : "bg-transparent text-tx2 hover:text-tx1"}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3.5 flex items-center gap-3 rounded-2xl border border-bd bg-sf2 p-3">
                <span className="grid h-14 w-14 flex-none place-items-center overflow-hidden rounded-xl bg-sf text-tx2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {b.logo ? <img src={b.logo} alt="" className="h-full w-full object-contain" /> : <Icon d="M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21" size={22} />}
                </span>
                <span className="flex-1 text-[12.5px] text-tx2">Logo image (optional). PNG with a transparent background works best. Without one, your store name is used.</span>
                {b.logo
                  ? <button onClick={() => set({ logo: "" })} className="h-[34px] cursor-pointer rounded-[17px] border-0 bg-transparent px-3 text-[13px] text-dgt">Remove</button>
                  : <label className="relative inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[17px] border border-bd2 bg-sf px-3 text-[13px] text-tx1">
                      <Icon d={UPLOAD} size={15} />Upload<input type="file" accept="image/*" onChange={file((u) => set({ logo: u }))} className="absolute h-px w-px opacity-0" />
                    </label>}
              </div>
            </div>
          </section>
          <section className={card}>
            <div className="relative z-[2]">
              <h2 className="mb-3 mt-0 text-[15px] text-tx1">Finishing touches</h2>
              {([["stitch", "Stitched seams", "A dashed sewn line inside cards, header and sidebar"], ["grain", "Paper grain", "A faint woven texture on every card"]] as const).map(([k, t, s]) => (
                <button key={k} role="switch" aria-checked={b[k]} onClick={() => set({ [k]: !b[k] })}
                  className="mb-2 flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border border-bd bg-sf2 px-3 py-2.5 text-left last:mb-0">
                  <span className="flex flex-col"><span className="text-[13.5px] text-tx1">{t}</span><span className="text-[12px] text-tx2">{s}</span></span>
                  <Switch on={b[k]} />
                </button>
              ))}
            </div>
          </section>
        </div>

        <section className={card}>
          <div className="relative z-[2]">
            <h2 className="mb-1 mt-0 text-[15px] text-tx1">Background texture</h2>
            <p className="m-0 mb-3.5 text-[12.5px] text-tx2">Pick a built-in material or upload a photo of your own fabric, paper or packaging.</p>
            <div className="grid grid-cols-3 gap-2.5">
              {TEX.map(([v, t]) => (
                <button key={v} aria-pressed={b.tex === v} onClick={() => set({ tex: v })}
                  className={`flex cursor-pointer flex-col gap-1.5 rounded-2xl border-2 bg-sf2 p-1.5 text-[12.5px] text-tx1 ${b.tex === v ? "border-pr" : "border-transparent"}`}>
                  <span className={`block h-[60px] rounded-[10px] ${v === "none" ? "bg-sf" : `tx-${v}`}`} />{t}
                </button>
              ))}
              {b.texImg ? (
                <button aria-pressed={b.tex === "img"} onClick={() => set({ tex: "img" })}
                  className={`flex cursor-pointer flex-col gap-1.5 overflow-hidden rounded-2xl border-2 bg-sf2 p-1.5 text-[12.5px] text-tx1 ${b.tex === "img" ? "border-pr" : "border-transparent"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.texImg} alt="" className="h-[60px] w-full rounded-[10px] object-cover" />Your photo
                </button>
              ) : (
                <label className="relative flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-bd2 text-[12.5px] text-tx1 hover:border-pr">
                  <Icon d={UPLOAD} size={18} />Upload photo
                  <input type="file" accept="image/*" onChange={file((u) => set({ tex: "img", texImg: u }))} className="absolute h-px w-px opacity-0" />
                </label>
              )}
            </div>
            <label className="mt-3.5 flex items-center gap-3 text-[12.5px] text-tx2">Strength
              <input type="range" min={5} max={80} value={b.texOp} onChange={(e) => set({ texOp: Number(e.target.value) })} className="max-w-[320px] flex-1 accent-pr" />
              <span className="w-9 text-tx1">{b.texOp}%</span>
            </label>
          </div>
        </section>

        <section className={card}>
          <div className="relative z-[2]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="mb-1 mt-0 text-[15px] text-tx1">Decorations</h2>
                <p className="m-0 text-[12.5px] text-tx2">Up to four images that peek in from the edges of the screen, such as product cut-outs or fabric scraps.</p>
              </div>
              <button role="switch" aria-checked={b.use} onClick={() => set({ use: !b.use })} className="flex flex-none cursor-pointer items-center gap-2 border-0 bg-transparent text-[12.5px] text-tx1">
                Use my images<Switch on={b.use} />
              </button>
            </div>
            <div className={`mt-3.5 flex flex-col gap-2.5 transition-opacity ${b.use ? "" : "opacity-55"}`}>
              {b.decos.map((d, i) => (
                <div key={i} className="flex flex-col gap-2.5 rounded-2xl border border-bd bg-sf2 p-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="grid h-[60px] w-[60px] flex-none place-items-center overflow-hidden rounded-xl bg-sf text-[11px] text-tx3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {d.src ? <img src={d.src} alt="" className="h-full w-full object-contain" /> : "Empty"}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <div className="flex items-center gap-1 text-[11.5px] text-tx2">Quick pick
                        {PICKS.map(([t, src]) => (
                          <button key={src} title={t} aria-label={t} onClick={() => setDeco(i, { src })}
                            className={`h-7 w-6 cursor-pointer overflow-hidden rounded-md border p-0 ${d.src === src ? "border-pr" : "border-transparent"} bg-transparent`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={src} alt="" className="h-full w-full object-contain" />
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-1">
                        <label className="relative inline-flex h-7 cursor-pointer items-center rounded-[14px] border border-bd2 bg-sf px-2.5 text-[12px] text-tx1">
                          Upload<input type="file" accept="image/*" onChange={file((u) => setDeco(i, { src: u }))} className="absolute h-px w-px opacity-0" />
                        </label>
                        {d.src && <button onClick={() => setDeco(i, { src: "" })} className="h-7 cursor-pointer rounded-[14px] border-0 bg-transparent px-2.5 text-[12px] text-dgt">Remove</button>}
                      </div>
                    </div>
                    <label className="flex flex-col gap-1 text-[11.5px] text-tx2">Position
                      <select value={d.pos} onChange={(e) => setDeco(i, { pos: e.target.value as DecoPos })}
                        className="h-[30px] cursor-pointer rounded-[10px] border border-bd2 bg-sf px-2 text-[12.5px] text-tx1">
                        {(Object.keys(DECO_POS) as DecoPos[]).map((p) => <option key={p} value={p}>{DECO_POS[p]}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <label className="flex min-w-[110px] flex-1 flex-col gap-1 text-[11.5px] text-tx2">
                      <span>Size <span className="text-tx1">{d.size}</span> px</span>
                      <input type="range" min={80} max={360} value={d.size} onChange={(e) => setDeco(i, { size: Number(e.target.value) })} className="accent-pr" />
                    </label>
                    <label className="flex min-w-[110px] flex-1 flex-col gap-1 text-[11.5px] text-tx2">
                      <span>Angle <span className="text-tx1">{d.rot}</span>°</span>
                      <input type="range" min={-30} max={30} value={d.rot} onChange={(e) => setDeco(i, { rot: Number(e.target.value) })} className="accent-pr" />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[rgba(16,24,40,.4)] p-4" onClick={() => setConfirm(false)}>
          <div role="dialog" aria-label="Reset brand studio?" onClick={(e) => e.stopPropagation()} className="a-up w-full max-w-[400px] rounded-[20px] border border-bd2 bg-menu p-5 shadow-lg">
            <h2 className="m-0 text-[17px] font-medium text-tx1">Reset brand studio?</h2>
            <p className="mb-4 mt-1.5 text-[13.5px] text-tx2">Your logo, texture and decorations will go back to the defaults.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setConfirm(false)} className="h-9 cursor-pointer rounded-[10px] border border-bd2 bg-sf px-3.5 text-[13.5px] text-tx1">Cancel</button>
              <button onClick={() => { reset(); setConfirm(false); }} className="h-9 cursor-pointer rounded-[10px] border-0 bg-pr px-4 text-[13.5px] font-semibold text-prt">Reset</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
