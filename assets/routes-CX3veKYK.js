import {a as e, i as t, n, o as r, r as i, t as a} from "./index-BgPOfu_P.js";
var o = r(t(), 1)
  , s = i()
  , c = [{
    id: `fist`,
    name: `Unarmed`,
    damage: 16,
    rate: .42,
    range: 2.6,
    melee: !0,
    clip: 0,
    ammo: 0,
    maxClip: 0
}, {
    id: `pistol`,
    name: `Pistol`,
    damage: 28,
    rate: .2,
    range: 95,
    spread: .012,
    clip: 12,
    ammo: 96,
    maxClip: 12,
    reload: 1.1
}, {
    id: `smg`,
    name: `Micro SMG`,
    damage: 16,
    rate: .075,
    range: 70,
    spread: .028,
    clip: 30,
    ammo: 240,
    maxClip: 30,
    reload: 1.4
}, {
    id: `rifle`,
    name: `Carbine Rifle`,
    damage: 34,
    rate: .11,
    range: 160,
    spread: .016,
    clip: 30,
    ammo: 180,
    maxClip: 30,
    reload: 1.6
}, {
    id: `shotgun`,
    name: `Pump Shotgun`,
    damage: 17,
    pellets: 8,
    rate: .9,
    range: 42,
    spread: .09,
    clip: 8,
    ammo: 48,
    maxClip: 8,
    reload: 2
}, {
    id: `sniper`,
    name: `Heavy Sniper`,
    damage: 165,
    rate: 1.5,
    range: 320,
    spread: 8e-4,
    clip: 5,
    ammo: 25,
    maxClip: 5,
    reload: 2.4
}, {
    id: `rpg`,
    name: `RPG`,
    damage: 320,
    rate: 2.2,
    range: 240,
    spread: .004,
    clip: 1,
    ammo: 5,
    maxClip: 1,
    reload: 2.8,
    explosive: !0
}, {
    id: `grenade`,
    name: `Grenade`,
    damage: 260,
    rate: 1.1,
    range: 70,
    clip: 1,
    ammo: 8,
    maxClip: 1,
    reload: 1,
    throwable: !0
}]
  , l = [{
    id: `michael`,
    name: `Michael`,
    role: `The Retired Professional`,
    quote: `I'm retired. Mostly.`,
    shirt: 8134431,
    pants: 2304566,
    skin: 14264452,
    hair: 4863268,
    health: 100,
    speed: 5.2,
    accuracy: 1,
    cash: 1542
}, {
    id: `franklin`,
    name: `Franklin`,
    role: `The Wheelman`,
    quote: `I need to get out of this city.`,
    shirt: 2051978,
    pants: 2830131,
    skin: 9067067,
    hair: 1314830,
    health: 95,
    speed: 5.9,
    accuracy: .9,
    cash: 1250
}, {
    id: `trevor`,
    name: `Trevor`,
    role: `The Wildcard`,
    quote: `You want chaos? I'll give you chaos.`,
    shirt: 12108484,
    pants: 3884112,
    skin: 13803642,
    hair: 7031338,
    health: 130,
    speed: 4.9,
    accuracy: .82,
    cash: 980
}]
  , u = {
    health: 1,
    armor: .3,
    special: 1,
    money: 1542,
    wanted: 0,
    weapon: {
        id: `pistol`,
        name: `Pistol`,
        clip: 12,
        ammo: 96,
        melee: !1
    },
    inVehicle: !1,
    speed: 0,
    prompt: ``,
    mission: ``,
    banner: null,
    blips: [],
    player: {
        x: 0,
        z: 0,
        angle: 0
    },
    wasted: !1,
    weapons: c.map(e => ({
        id: e.id,
        name: e.name,
        clip: e.clip,
        ammo: e.ammo,
        melee: !!e.melee
    })),
    weaponIndex: 1,
    reloading: !1,
    aiming: !1,
    hit: !1,
    stats: {
        kills: 0,
        copKills: 0,
        carsStolen: 0
    },
    missions: [],
    clockText: `SUNDAY 08:00`
}
  , d = [90, 270, 315, 0, 135, 45, 180, 225];
function f(e, t) {
    let n = e => (e % 360 + 360) % 360
      , r = Math.atan2(t, e) * 180 / Math.PI
      , i = 0
      , a = 999;
    return d.forEach( (e, t) => {
        let o = Math.abs((n(r - e) + 540) % 360 - 180);
        o < a && (a = o,
        i = t)
    }
    ),
    i
}
var p = {
    sensitivity: 1,
    fov: 64,
    distance: 6.6,
    invertY: !1,
    volume: 80,
    showHud: !0,
    showRadar: !0
}
  , m = null
  , h = null
  , g = .8;
function _(e) {
    g = Math.max(0, Math.min(1, e)),
    h && (h.gain.value = g)
}
function v() {
    if (typeof window > `u`)
        return;
    let e = window.AudioContext || window.webkitAudioContext;
    if (e) {
        if (!m)
            try {
                m = new e
            } catch {
                m = null;
                return
            }
        h || (h = m.createGain(),
        h.gain.value = g,
        h.connect(m.destination)),
        m.state === `suspended` && m.resume()
    }
}
function y(e) {
    let t = Math.floor(m.sampleRate * e)
      , n = m.createBuffer(1, t, m.sampleRate)
      , r = n.getChannelData(0);
    for (let e = 0; e < t; e++)
        r[e] = (Math.random() * 2 - 1) * (1 - e / t);
    let i = m.createBufferSource();
    return i.buffer = n,
    i
}
function b(e=.4) {
    if (!m)
        return;
    let t = m.currentTime
      , n = y(.16)
      , r = m.createBiquadFilter();
    r.type = `lowpass`,
    r.frequency.value = 2200;
    let i = m.createGain();
    i.gain.setValueAtTime(e, t),
    i.gain.exponentialRampToValueAtTime(.001, t + .18),
    n.connect(r),
    r.connect(i),
    i.connect(h),
    n.start(t);
    let a = m.createOscillator();
    a.type = `sine`,
    a.frequency.setValueAtTime(150, t),
    a.frequency.exponentialRampToValueAtTime(45, t + .12);
    let o = m.createGain();
    o.gain.setValueAtTime(e * .9, t),
    o.gain.exponentialRampToValueAtTime(.001, t + .14),
    a.connect(o),
    o.connect(h),
    a.start(t),
    a.stop(t + .16)
}
function x() {
    if (!m)
        return;
    let e = m.currentTime
      , t = y(.08)
      , n = m.createGain();
    n.gain.setValueAtTime(.22, e),
    n.gain.exponentialRampToValueAtTime(.001, e + .09);
    let r = m.createBiquadFilter();
    r.type = `bandpass`,
    r.frequency.value = 420,
    t.connect(r),
    r.connect(n),
    n.connect(h),
    t.start(e)
}
function S() {
    if (!m)
        return;
    let e = m.currentTime
      , t = m.createOscillator();
    t.type = `triangle`,
    t.frequency.setValueAtTime(240, e),
    t.frequency.exponentialRampToValueAtTime(90, e + .09);
    let n = m.createGain();
    n.gain.setValueAtTime(.12, e),
    n.gain.exponentialRampToValueAtTime(.001, e + .1),
    t.connect(n),
    n.connect(h),
    t.start(e),
    t.stop(e + .12)
}
function C() {
    if (!m)
        return;
    let e = m.currentTime
      , t = y(.7)
      , n = m.createBiquadFilter();
    n.type = `lowpass`,
    n.frequency.setValueAtTime(1400, e),
    n.frequency.exponentialRampToValueAtTime(120, e + .6);
    let r = m.createGain();
    r.gain.setValueAtTime(.5, e),
    r.gain.exponentialRampToValueAtTime(.001, e + .7),
    t.connect(n),
    n.connect(r),
    r.connect(h),
    t.start(e)
}
function w() {
    if (!m)
        return;
    let e = m.currentTime;
    [0, .12].forEach(t => {
        let n = y(.05)
          , r = m.createGain();
        r.gain.setValueAtTime(.1, e + t),
        r.gain.exponentialRampToValueAtTime(.001, e + t + .06),
        n.connect(r),
        r.connect(h),
        n.start(e + t)
    }
    )
}
var T = `https://base44.app/api/apps/6b243aace25b19f7756ed144/files/mp/public/6b243aace25b19f7756ed144/8fa1b257e82850be160c0d9b542e796a_loading-intro.mp4`
  , E = [`Loading Story Mode...`, `Press TAB to open the weapon wheel.`, `Right click with the Heavy Sniper to look down the scope.`, `Hit three stars and the LSPD will send everything it has.`, `Shoot the cruisers, not just the officers.`, `Los Santos rewards the bold and buries the careless.`];
function D({onDone: e}) {
    let[t,n] = (0,
    o.useState)(0)
      , [r,i] = (0,
    o.useState)(0);
    return (0,
    o.useEffect)( () => {
        let t = setInterval( () => n(e => (e + 1) % E.length), 3200)
          , r = setInterval( () => i(e => Math.min(100, e + 1.4 + Math.random() * 1.8)), 180)
          , a = t => {
            (t.type !== `keydown` || [`Space`, `Enter`, `Escape`].includes(t.code)) && e()
        }
        ;
        window.addEventListener(`keydown`, a);
        let o = setTimeout(e, 45e3);
        return () => {
            clearInterval(t),
            clearInterval(r),
            clearTimeout(o),
            window.removeEventListener(`keydown`, a)
        }
    }
    , [e]),
    (0,
    s.jsxs)(`div`, {
        onClick: e,
        className: `relative h-full w-full overflow-hidden bg-black`,
        children: [(0,
        s.jsx)(`video`, {
            src: T,
            className: `absolute inset-0 h-full w-full object-cover`,
            autoPlay: !0,
            muted: !0,
            playsInline: !0,
            onEnded: e,
            onError: e
        }), (0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40`
        }), (0,
        s.jsx)(`div`, {
            className: `absolute right-4 top-4 font-hud text-[10px] uppercase tracking-[0.25em] text-white/45`,
            children: `Click or press Space to skip`
        }), (0,
        s.jsxs)(`div`, {
            className: `absolute bottom-0 left-0 right-0 p-5 md:p-9`,
            children: [(0,
            s.jsx)(`div`, {
                className: `font-gta text-4xl leading-none text-white md:text-6xl`,
                style: {
                    textShadow: `0 4px 0 rgba(0,0,0,.55), 0 0 40px rgba(0,0,0,.8)`
                },
                children: `Grand Theft Auto V`
            }), (0,
            s.jsx)(`div`, {
                className: `mt-3 font-hud text-[11px] uppercase tracking-[0.3em] text-white/65`,
                children: E[t]
            }), (0,
            s.jsx)(`div`, {
                className: `mt-2 h-[6px] w-full max-w-[420px] bg-white/15`,
                children: (0,
                s.jsx)(`div`, {
                    className: `h-full bg-white/90 transition-[width] duration-200 ease-linear`,
                    style: {
                        width: `${r}%`
                    }
                })
            })]
        })]
    })
}
var ee = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()
  , O = (...e) => e.filter( (e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim()
  , te = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`
}
  , k = (0,
o.forwardRef)( ({color: e=`currentColor`, size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: i=``, children: a, iconNode: s, ...c}, l) => (0,
o.createElement)(`svg`, {
    ref: l,
    ...te,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: O(`lucide`, i),
    ...c
}, [...s.map( ([e,t]) => (0,
o.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]))
  , A = (e, t) => {
    let n = (0,
    o.forwardRef)( ({className: n, ...r}, i) => (0,
    o.createElement)(k, {
        ref: i,
        iconNode: t,
        className: O(`lucide-${ee(e)}`, n),
        ...r
    }));
    return n.displayName = `${e}`,
    n
}
  , j = A(`Car`, [[`path`, {
    d: `M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2`,
    key: `5owen`
}], [`circle`, {
    cx: `7`,
    cy: `17`,
    r: `2`,
    key: `u2ysq9`
}], [`path`, {
    d: `M9 17h6`,
    key: `r8uit2`
}], [`circle`, {
    cx: `17`,
    cy: `17`,
    r: `2`,
    key: `axvx0g`
}]])
  , M = A(`Crosshair`, [[`circle`, {
    cx: `12`,
    cy: `12`,
    r: `10`,
    key: `1mglay`
}], [`line`, {
    x1: `22`,
    x2: `18`,
    y1: `12`,
    y2: `12`,
    key: `l9bcsi`
}], [`line`, {
    x1: `6`,
    x2: `2`,
    y1: `12`,
    y2: `12`,
    key: `13hhkx`
}], [`line`, {
    x1: `12`,
    x2: `12`,
    y1: `6`,
    y2: `2`,
    key: `10w3f3`
}], [`line`, {
    x1: `12`,
    x2: `12`,
    y1: `22`,
    y2: `18`,
    key: `15g9kq`
}]])
  , N = A(`MousePointer2`, [[`path`, {
    d: `M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z`,
    key: `edeuup`
}]])
  , ne = A(`Play`, [[`polygon`, {
    points: `6 3 20 12 6 21 6 3`,
    key: `1oa8hb`
}]])
  , re = A(`RotateCcw`, [[`path`, {
    d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,
    key: `1357e3`
}], [`path`, {
    d: `M3 3v5h5`,
    key: `1xhq8a`
}]])
  , P = A(`Shield`, [[`path`, {
    d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
    key: `oel41y`
}]])
  , F = A(`Star`, [[`path`, {
    d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
    key: `r04s7s`
}]])
  , ie = {
    "media.base44.com": `/images/public/`,
    "static.wixstatic.com": `/media/`,
    "media.base44.com": `/images/public/`
}
  , I = {
    OPTIMIZED: `optimized`,
    ORIGINAL: `original`,
    FALLBACK: `fallback`
}
  , ae = [1, 2, 3]
  , oe = 6e3;
function se(e) {
    let t = {}
      , n = {};
    for (let[r,i] of Object.entries(e))
        r.startsWith(`data-`) ? t[r] = i : n[r] = i;
    return {
        wrapperProps: t,
        imageProps: n
    }
}
function ce(e, t, n) {
    let r = new Set((e || ``).split(/\s+/))
      , i = new Set(n.split(/\s+/));
    return t.split(/\s+/).filter(e => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e)).join(` `)
}
function le(e) {
    try {
        let t = new URL(e);
        if (t.protocol !== `https:` || t.username || t.password || t.port && t.port !== `443`)
            return null;
        let n = ie[t.hostname];
        if (!n)
            return null;
        let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i)
          , i = r ? r[1] : t.pathname
          , a = i.split(`/`).pop();
        return !i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a) ? null : {
            baseUrl: `${t.origin}${i}`,
            filename: a
        }
    } catch {
        return null
    }
}
var ue = e => Math.min(Math.max(Math.round(e), 1), oe)
  , L = e => Math.min(1, Math.max(0, e));
function R({baseUrl: e, filename: t}, {width: n, height: r, crop: i, focalPoint: a, quality: o}) {
    let s = [`w_${ue(n)}`, `h_${ue(r || n)}`];
    i && s.push(a ? `fp_${L(a.x).toFixed(2)}_${L(a.y).toFixed(2)}` : `al_c`);
    let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
    return s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
}
function de(e, t) {
    return ae.map(n => `${R(e, {
        ...t,
        width: t.width * n,
        height: t.height ? t.height * n : void 0
    })} ${n}x`).join(`, `)
}
function fe(e, t) {
    return t?.baseUrl || e
}
function pe(e) {
    return e === I.OPTIMIZED ? I.ORIGINAL : I.FALLBACK
}
function me(e) {
    let[t,n] = o.useState(null);
    return o.useLayoutEffect( () => {
        let t = e.current;
        if (!t)
            return;
        let r = t.getBoundingClientRect();
        n({
            width: r.width,
            height: r.height
        });
        let i = new ResizeObserver( ([e]) => {
            let {width: t, height: r} = e.contentRect;
            n({
                width: t,
                height: r
            })
        }
        );
        return i.observe(t),
        () => i.disconnect()
    }
    , [e]),
    t
}
function he({parsed: e, fittingType: t, focalPoint: r, quality: i, className: a, onLoad: s, onSourceChange: c}, l) {
    let u = o.useRef(null)
      , d = o.useRef(null)
      , f = me(u)
      , [p,m] = o.useState(!1);
    o.useImperativeHandle(l, () => d.current),
    o.useEffect( () => m(!1), [e.baseUrl]),
    o.useEffect( () => {
        let e = u.current
          , t = t => c(t.detail.src, ce(a, e.className, n(`inline-block relative`, a)));
        return e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
    }
    , [a, c]);
    let h = t !== `fit`;
    return {
        wrapperRef: u,
        imgRef: d,
        loaded: p,
        options: f && {
            width: f.width || 1024,
            height: f.height || void 0,
            crop: h,
            focalPoint: h ? r : void 0,
            quality: i
        },
        handleLoad: e => {
            m(!0),
            s?.(e)
        }
    }
}
var z = o.forwardRef( ({src: e, parsed: t, fittingType: r, focalPoint: i, quality: a, className: o, style: c, aspectRatio: l, onLoad: u, onSourceChange: d, ...f}, p) => {
    let {wrapperRef: m, imgRef: h, loaded: g, options: _, handleLoad: v} = he({
        parsed: t,
        fittingType: r,
        focalPoint: i,
        quality: a,
        className: o,
        onLoad: u,
        onSourceChange: d
    }, p)
      , {wrapperProps: y, imageProps: b} = se(f);
    return (0,
    s.jsx)(`span`, {
        ref: m,
        className: n(`inline-block relative`, o),
        style: {
            aspectRatio: l,
            ...c
        },
        ...y,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0,
        s.jsxs)(`span`, {
            "data-source-location": void 0,
            className: `block relative w-full h-full overflow-hidden`,
            children: [_ && !g && (0,
            s.jsx)(`img`, {
                "data-source-location": void 0,
                src: R(t, {
                    ..._,
                    width: 20,
                    height: _.height ? Math.max(1, Math.round(20 * _.height / _.width)) : void 0,
                    quality: 20
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                    objectFit: r === `fit` ? `contain` : `cover`,
                    filter: `blur(10px)`,
                    transform: `scale(1.1)`
                }
            }), _ && (0,
            s.jsx)(`img`, {
                "data-source-location": void 0,
                ref: h,
                src: R(t, _),
                srcSet: de(t, _),
                loading: `lazy`,
                className: n(`w-full h-full inset-0 absolute`, r === `fit` ? `object-contain` : `object-cover`),
                onLoad: v,
                ...b
            })]
        })
    })
}
);
z.displayName = `ResponsiveImage`;
var B = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`
  , V = o.forwardRef( ({src: e, fittingType: t=`fill`, originWidth: n, originHeight: r, focalPointX: i, focalPointY: a, quality: c=90, onError: l, ...u}, d) => {
    let[f,p] = o.useState(null)
      , m = f?.source === e ? f : null
      , h = m ? m.value : e
      , g = (t, n) => p({
        source: e,
        value: t,
        className: n,
        sourceClassName: u.className
    });
    o.useEffect( () => p(null), [e]);
    let _ = h && h !== B ? le(h) : null
      , v = _ ? I.OPTIMIZED : I.ORIGINAL
      , [y,b] = o.useState({
        src: h,
        mode: v
    })
      , x = y.src === h ? y.mode : v;
    o.useEffect( () => {
        b({
            src: h,
            mode: v
        })
    }
    , [h, v]);
    let S = e => {
        if (x === I.FALLBACK)
            return;
        let t = pe(x);
        b({
            src: h,
            mode: t
        }),
        t === I.FALLBACK && l?.(e)
    }
      , C = {
        ...u,
        className: m && m.sourceClassName === u.className ? m.className : u.className,
        onError: S
    };
    if (!h)
        return (0,
        s.jsx)(`img`, {
            ref: d,
            src: B,
            ...C,
            "data-empty-image": !0
        });
    let w = x === I.OPTIMIZED ? _ : null;
    if (!w) {
        let e = x === I.FALLBACK
          , t = e ? B : fe(h, _);
        return (0,
        s.jsx)(`img`, {
            ref: d,
            src: t,
            ...C,
            "data-error-image": e || void 0
        })
    }
    let T = typeof i == `number` && typeof a == `number` ? {
        x: i,
        y: a
    } : void 0
      , E = n && r ? `${n} / ${r}` : void 0;
    return (0,
    s.jsx)(z, {
        ref: d,
        src: h,
        parsed: w,
        onSourceChange: g,
        fittingType: t,
        focalPoint: T,
        quality: c,
        aspectRatio: E,
        ...C
    })
}
);
V.displayName = `Image`;
var H = {
    cover: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/6021d9a20ca31d3bcb301ca82cae7271_image.png`,
    crew: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/89af7962712218ca19d554e96c8ccb08_image.png`,
    heist: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/aa4a7423547b05af0cb054fc73d25cb3_image.png`,
    police: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/371fb7a73fcd7cc390d6bec44e9d047a_image.png`,
    pier: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/3560bbdc9dcaed9a4457736cd69720cb_image.png`,
    guns: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/76a689ee18af15062a15c05c5352490a_image.png`,
    wheel: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/99a9f745b100f5dd4221125146ea4c87_image.png`,
    drive: `https://media.base44.com/images/public/user_6af71a75791173d9e67c2bcc/480b0d5feba59862088edccabf2b1d32_image.png`
}
  , ge = [{
    icon: M,
    label: `Aim / Fire`,
    keys: `Mouse`
}, {
    icon: j,
    label: `Enter / Exit car`,
    keys: `F`
}, {
    icon: re,
    label: `Reload`,
    keys: `R`
}, {
    icon: P,
    label: `Sprint`,
    keys: `Shift`
}];
function U({label: e, value: t}) {
    return (0,
    s.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [(0,
        s.jsx)(`span`, {
            className: `w-[42px] text-[9px] uppercase tracking-[0.16em] text-white/35`,
            children: e
        }), (0,
        s.jsx)(`div`, {
            className: `h-[3px] flex-1 bg-white/10`,
            children: (0,
            s.jsx)(`div`, {
                className: `h-full bg-[#7ddc63]`,
                style: {
                    width: `${t * 100}%`
                }
            })
        })]
    })
}
function _e({onPlay: e}) {
    let[t,r] = (0,
    o.useState)(l[0].id)
      , i = l.find(e => e.id === t) || l[0];
    return (0,
    s.jsxs)(`div`, {
        className: `relative h-full w-full overflow-hidden bg-black`,
        children: [(0,
        s.jsx)(V, {
            src: H.crew,
            alt: `Los Santos`,
            fittingType: `fill`,
            className: `absolute inset-0 h-full w-full opacity-70`
        }), (0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30`
        }), (0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50`
        }), (0,
        s.jsxs)(`div`, {
            className: `relative z-10 flex h-full w-full flex-col overflow-y-auto`,
            children: [(0,
            s.jsxs)(`div`, {
                className: `mx-auto flex w-full max-w-[1280px] flex-1 flex-col-reverse gap-6 px-5 py-6 md:flex-row md:items-center md:gap-10 md:px-10 md:py-10`,
                children: [(0,
                s.jsxs)(`div`, {
                    className: `flex-1`,
                    children: [(0,
                    s.jsxs)(`div`, {
                        className: `mb-2 flex items-center gap-3`,
                        children: [(0,
                        s.jsx)(`span`, {
                            className: `h-[1px] w-8 bg-[#7ddc63]`
                        }), (0,
                        s.jsx)(`span`, {
                            className: `font-hud text-[10px] uppercase tracking-[0.45em] text-white/55`,
                            children: `Los Santos · San Andreas`
                        })]
                    }), (0,
                    s.jsxs)(`div`, {
                        className: `flex items-end gap-3`,
                        children: [(0,
                        s.jsxs)(`h1`, {
                            className: `font-gta leading-[0.78] text-white`,
                            style: {
                                fontSize: `clamp(2.6rem, 7.6vw, 6rem)`,
                                textShadow: `0 6px 0 rgba(0,0,0,.5), 0 0 60px rgba(0,0,0,.85)`
                            },
                            children: [`GRAND`, (0,
                            s.jsx)(`br`, {}), `THEFT`, (0,
                            s.jsx)(`br`, {}), `AUTO`]
                        }), (0,
                        s.jsxs)(`div`, {
                            className: `relative pb-3`,
                            children: [(0,
                            s.jsx)(`span`, {
                                className: `font-gta leading-none text-white`,
                                style: {
                                    fontSize: `clamp(3.4rem, 9vw, 7.4rem)`,
                                    textShadow: `0 6px 0 rgba(0,0,0,.5)`
                                },
                                children: `V`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `absolute inset-x-0 bottom-0 mx-auto w-fit bg-[#1f7a3a] px-[6px] py-[1px] font-hud text-[9px] tracking-[0.35em] text-white`,
                                children: `FIVE`
                            })]
                        })]
                    }), (0,
                    s.jsx)(`p`, {
                        className: `mt-4 max-w-[460px] font-hud text-[13px] leading-relaxed text-white/55 md:text-[14px]`,
                        children: `Three criminals, one city, no way out. Drive the boulevards of Los Santos, run the jobs, and outlast the LSPD when the stars light up.`
                    }), (0,
                    s.jsx)(`div`, {
                        className: `mt-6 flex flex-col gap-2 sm:flex-row`,
                        children: l.map(e => (0,
                        s.jsxs)(`button`, {
                            onClick: () => r(e.id),
                            className: n(`group w-full border p-3 text-left transition sm:w-[150px]`, t === e.id ? `border-[#7ddc63]/80 bg-black/75` : `border-white/10 bg-black/40 hover:border-white/30`),
                            children: [(0,
                            s.jsx)(`div`, {
                                className: `font-hud text-[9px] uppercase tracking-[0.2em] text-white/40`,
                                children: e.role
                            }), (0,
                            s.jsx)(`div`, {
                                className: `font-gta text-[17px] leading-tight text-white`,
                                children: e.name
                            }), (0,
                            s.jsxs)(`div`, {
                                className: `mt-2 space-y-[5px]`,
                                children: [(0,
                                s.jsx)(U, {
                                    label: `Health`,
                                    value: e.health / 140
                                }), (0,
                                s.jsx)(U, {
                                    label: `Speed`,
                                    value: e.speed / 6.4
                                }), (0,
                                s.jsx)(U, {
                                    label: `Aim`,
                                    value: e.accuracy
                                })]
                            })]
                        }, e.id))
                    }), (0,
                    s.jsxs)(`div`, {
                        className: `mt-6 flex flex-wrap items-center gap-4`,
                        children: [(0,
                        s.jsxs)(`button`, {
                            onClick: () => e(i),
                            className: `group flex items-center gap-3 bg-[#0d1a10] px-7 py-3 font-gta text-xl tracking-wide text-white ring-1 ring-[#7ddc63]/50 transition hover:bg-[#12240f] hover:ring-[#7ddc63]`,
                            children: [(0,
                            s.jsx)(ne, {
                                className: `h-4 w-4 fill-[#7ddc63] text-[#7ddc63] transition group-hover:scale-110`
                            }), `PLAY`]
                        }), (0,
                        s.jsx)(`span`, {
                            className: `font-hud text-[11px] uppercase tracking-[0.25em] text-white/35`,
                            children: `Keyboard + mouse`
                        })]
                    }), (0,
                    s.jsxs)(`div`, {
                        className: `mt-6 grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-2 border-t border-white/10 pt-4`,
                        children: [ge.map(e => (0,
                        s.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [(0,
                            s.jsx)(e.icon, {
                                className: `h-3.5 w-3.5 text-[#7ddc63]`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `font-hud text-[11px] text-white/55`,
                                children: e.label
                            }), (0,
                            s.jsx)(`span`, {
                                className: `ml-auto font-hud text-[10px] uppercase tracking-[0.16em] text-white/30`,
                                children: e.keys
                            })]
                        }, e.label)), (0,
                        s.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [(0,
                            s.jsx)(N, {
                                className: `h-3.5 w-3.5 text-[#7ddc63]`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `font-hud text-[11px] text-white/55`,
                                children: `Weapon wheel`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `ml-auto font-hud text-[10px] uppercase tracking-[0.16em] text-white/30`,
                                children: `Tab`
                            })]
                        }), (0,
                        s.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [(0,
                            s.jsx)(P, {
                                className: `h-3.5 w-3.5 text-[#7ddc63]`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `font-hud text-[11px] text-white/55`,
                                children: `Pause`
                            }), (0,
                            s.jsx)(`span`, {
                                className: `ml-auto font-hud text-[10px] uppercase tracking-[0.16em] text-white/30`,
                                children: `Esc`
                            })]
                        })]
                    })]
                }), (0,
                s.jsxs)(`div`, {
                    className: `hidden w-[320px] shrink-0 grid-cols-2 gap-[6px] md:grid lg:w-[380px]`,
                    children: [(0,
                    s.jsx)(V, {
                        src: H.cover,
                        alt: ``,
                        fittingType: `fill`,
                        className: `col-span-2 h-[210px] w-full`
                    }), (0,
                    s.jsx)(V, {
                        src: H.police,
                        alt: ``,
                        fittingType: `fill`,
                        className: `h-[130px] w-full`
                    }), (0,
                    s.jsx)(V, {
                        src: H.pier,
                        alt: ``,
                        fittingType: `fill`,
                        className: `h-[130px] w-full`
                    }), (0,
                    s.jsx)(V, {
                        src: H.drive,
                        alt: ``,
                        fittingType: `fill`,
                        className: `h-[110px] w-full`
                    }), (0,
                    s.jsx)(V, {
                        src: H.guns,
                        alt: ``,
                        fittingType: `fill`,
                        className: `h-[110px] w-full`
                    }), (0,
                    s.jsx)(V, {
                        src: H.heist,
                        alt: ``,
                        fittingType: `fill`,
                        className: `col-span-2 h-[120px] w-full`
                    })]
                })]
            }), (0,
            s.jsxs)(`div`, {
                className: `relative z-10 flex items-center justify-between border-t border-white/10 px-5 py-2 font-hud text-[9px] uppercase tracking-[0.3em] text-white/25 md:px-10`,
                children: [(0,
                s.jsx)(`span`, {
                    children: `Los Santos · Blaine County`
                }), (0,
                s.jsx)(`span`, {
                    children: `A Base44 production`
                })]
            })]
        })]
    })
}
var ve = 200;
function ye({player: e={
    x: 0,
    z: 0,
    angle: 0
}, blips: t=[]}) {
    let n = (0,
    o.useRef)(null);
    return (0,
    o.useEffect)( () => {
        let r = n.current;
        if (!r)
            return;
        let i = r.getContext(`2d`)
          , a = r.width
          , o = a / 2
          , s = a / ve
          , c = e.x || 0
          , l = e.z || 0;
        i.clearRect(0, 0, a, a),
        i.save(),
        i.beginPath(),
        i.arc(o, o, o - 2, 0, Math.PI * 2),
        i.clip(),
        i.fillStyle = `#0b1310`,
        i.fillRect(0, 0, a, a),
        i.fillStyle = `#2c3833`;
        for (let e = -7; e <= 7; e++) {
            let t = o + (e * 90 - c) * s;
            t > -30 && t < a + 30 && i.fillRect(t - 11 * s, 0, 22 * s, a);
            let n = o + (e * 90 - l) * s;
            n > -30 && n < a + 30 && i.fillRect(0, n - 11 * s, a, 22 * s)
        }
        for (let e of t) {
            let t = o + (e.x - c) * s
              , n = o + (e.z - l) * s
              , r = t - o
              , a = n - o
              , u = Math.hypot(r, a)
              , d = o - 10;
            u > d && (t = o + r / u * d,
            n = o + a / u * d),
            i.fillStyle = e.color || `#e0453a`,
            i.beginPath(),
            i.arc(t, n, e.size || 4, 0, Math.PI * 2),
            i.fill(),
            i.strokeStyle = `rgba(0,0,0,.6)`,
            i.lineWidth = 1,
            i.stroke()
        }
        i.translate(o, o),
        i.rotate(Math.PI - (e.angle || 0)),
        i.fillStyle = `#ffffff`,
        i.beginPath(),
        i.moveTo(0, -8),
        i.lineTo(6, 7),
        i.lineTo(0, 3.5),
        i.lineTo(-6, 7),
        i.closePath(),
        i.fill(),
        i.restore(),
        i.strokeStyle = `rgba(255,255,255,.22)`,
        i.lineWidth = 2,
        i.beginPath(),
        i.arc(o, o, o - 2, 0, Math.PI * 2),
        i.stroke()
    }
    , [e, t]),
    (0,
    s.jsx)(`canvas`, {
        ref: n,
        width: 220,
        height: 220,
        className: `h-[128px] w-[128px] rounded-full shadow-[0_6px_24px_rgba(0,0,0,.65)] md:h-[156px] md:w-[156px]`
    })
}
function be() {
    return (0,
    s.jsxs)(`div`, {
        className: `pointer-events-none absolute inset-0 z-40 overflow-hidden`,
        children: [(0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-white`,
            style: {
                animation: `wasted-flash 0.85s ease-out forwards`
            }
        }), (0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-black/25 backdrop-grayscale backdrop-contrast-125`,
            style: {
                animation: `wasted-fade 4.4s linear forwards`
            }
        }), (0,
        s.jsx)(`div`, {
            className: `absolute left-0 right-0 top-1/2 h-[24vh] bg-gradient-to-r from-black/65 via-white/30 to-black/65`,
            style: {
                animation: `wasted-band 0.45s ease-out forwards`
            }
        }), (0,
        s.jsx)(`div`, {
            className: `absolute inset-0 grid place-items-center`,
            children: (0,
            s.jsx)(`div`, {
                className: `font-gta text-[15vw] leading-none md:text-[150px]`,
                style: {
                    color: `#e01f26`,
                    textTransform: `lowercase`,
                    textShadow: `0 6px 28px rgba(0,0,0,0.85)`,
                    animation: `wasted-text 0.7s ease-out forwards`
                },
                children: `wasted`
            })
        })]
    })
}
function W({value: e, color: t}) {
    return (0,
    s.jsx)(`div`, {
        className: `h-[6px] w-[96px] overflow-hidden bg-black/60 ring-1 ring-white/15 md:w-[118px]`,
        children: (0,
        s.jsx)(`div`, {
            className: `h-full transition-[width] duration-200 ease-out`,
            style: {
                width: `${Math.max(0, Math.min(1, e || 0)) * 100}%`,
                background: t
            }
        })
    })
}
function xe({hud: e, settings: t}) {
    let n = t || {
        showHud: !0,
        showRadar: !0
    };
    if (e.wasted)
        return (0,
        s.jsx)(be, {});
    if (!n.showHud)
        return null;
    let r = e.weapon || {}
      , i = r.melee ? `` : `${r.clip} / ${r.ammo}`
      , a = !!e.aiming && r.id === `sniper` && !e.inVehicle;
    return (0,
    s.jsxs)(`div`, {
        className: `pointer-events-none absolute inset-0 select-none font-hud text-white`,
        children: [(0,
        s.jsxs)(`div`, {
            className: `absolute right-3 top-2 flex flex-col items-end gap-1 md:right-6 md:top-4`,
            children: [!e.inVehicle && (0,
            s.jsxs)(`div`, {
                className: `flex items-baseline gap-2`,
                children: [(0,
                s.jsx)(`span`, {
                    className: `text-[10px] uppercase tracking-[0.22em] text-white/55 md:text-[11px]`,
                    children: r.name
                }), (0,
                s.jsx)(`span`, {
                    className: `text-[22px] font-semibold leading-none md:text-[26px]`,
                    children: i
                })]
            }), e.inVehicle && (0,
            s.jsxs)(`div`, {
                className: `flex items-baseline gap-1`,
                children: [(0,
                s.jsx)(`span`, {
                    className: `text-[26px] font-semibold leading-none md:text-[32px]`,
                    children: e.speed || 0
                }), (0,
                s.jsx)(`span`, {
                    className: `text-[10px] uppercase tracking-[0.2em] text-white/50`,
                    children: `mph`
                })]
            }), (0,
            s.jsxs)(`div`, {
                className: `text-[24px] font-semibold leading-none tracking-wide md:text-[28px]`,
                style: {
                    color: `#cbe8a4`,
                    textShadow: `0 2px 6px rgba(0,0,0,.95)`
                },
                children: [`$`, (e.money || 0).toLocaleString(`en-US`)]
            }), (0,
            s.jsx)(`div`, {
                className: `mt-[3px] flex gap-[3px]`,
                children: [0, 1, 2, 3, 4].map(t => (0,
                s.jsx)(F, {
                    size: 14,
                    className: t < (e.wanted || 0) ? `fill-white text-white` : `text-white/20`,
                    style: {
                        filter: t < (e.wanted || 0) ? `drop-shadow(0 0 5px rgba(255,60,60,.95))` : `none`
                    }
                }, t))
            })]
        }), (0,
        s.jsxs)(`div`, {
            className: `absolute bottom-3 left-3 flex items-end gap-3 md:bottom-5 md:left-5`,
            children: [n.showRadar !== !1 && (0,
            s.jsx)(ye, {
                player: e.player,
                blips: e.blips
            }), (0,
            s.jsxs)(`div`, {
                className: `mb-2 flex flex-col gap-[5px]`,
                children: [(0,
                s.jsx)(W, {
                    value: e.health,
                    color: `#6fbf5a`
                }), (0,
                s.jsx)(W, {
                    value: e.armor,
                    color: `#4d9fe0`
                }), (0,
                s.jsx)(W, {
                    value: e.special,
                    color: `#e8c94a`
                })]
            })]
        }), (0,
        s.jsxs)(`div`, {
            className: `absolute bottom-[15%] left-1/2 w-[86%] max-w-[640px] -translate-x-1/2 text-center`,
            children: [e.mission && (0,
            s.jsx)(`div`, {
                className: `text-[14px] tracking-wide text-white/90 md:text-[16px]`,
                style: {
                    textShadow: `0 2px 8px rgba(0,0,0,.95)`
                },
                children: e.mission
            }), e.prompt && (0,
            s.jsx)(`div`, {
                className: `mt-1 inline-block bg-black/55 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/80`,
                children: e.prompt
            })]
        }), !a && (0,
        s.jsx)(`div`, {
            className: `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`,
            children: (0,
            s.jsx)(`div`, {
                className: `h-[5px] w-[5px] rounded-full bg-white/85 ring-1 ring-black/50`
            })
        }), a && (0,
        s.jsxs)(`div`, {
            className: `absolute inset-0`,
            children: [(0,
            s.jsx)(`div`, {
                className: `absolute inset-0`,
                style: {
                    background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0, rgba(0,0,0,0) 32vh, rgba(0,0,0,0.97) 32.4vh)`
                }
            }), (0,
            s.jsx)(`div`, {
                className: `absolute left-1/2 top-1/2 h-[64vh] w-[64vh] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-black/80`,
                style: {
                    boxShadow: `inset 0 0 70px 24px rgba(0,0,0,0.8)`
                }
            }), (0,
            s.jsx)(`div`, {
                className: `absolute left-1/2 top-1/2 h-px w-[64vh] -translate-x-1/2 -translate-y-1/2 bg-black/80`
            }), (0,
            s.jsx)(`div`, {
                className: `absolute left-1/2 top-1/2 h-[64vh] w-px -translate-x-1/2 -translate-y-1/2 bg-black/80`
            }), (0,
            s.jsx)(`div`, {
                className: `absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d21f28]`
            })]
        }), e.hit && (0,
        s.jsx)(`div`, {
            className: `absolute inset-0`,
            style: {
                boxShadow: `inset 0 0 160px 44px rgba(170,0,0,.8)`
            }
        }), e.banner && (0,
        s.jsxs)(`div`, {
            className: `absolute left-1/2 top-[26%] -translate-x-1/2 animate-in fade-in zoom-in-95 text-center`,
            children: [(0,
            s.jsx)(`div`, {
                className: `font-gta text-[13vw] leading-none md:text-[64px]`,
                style: {
                    color: e.banner.tone === `green` ? `#84dd63` : `#ffffff`,
                    textShadow: `0 6px 22px rgba(0,0,0,.9)`
                },
                children: e.banner.text
            }), e.banner.sub && (0,
            s.jsx)(`div`, {
                className: `mt-1 text-[15px] tracking-[0.2em] text-white/80`,
                children: e.banner.sub
            })]
        })]
    })
}
var Se = {
    fist: {
        vb: `0 0 64 64`,
        el: (0,
        s.jsx)(`path`, {
            d: `M20 28c0-6 4-9 9-9h7c4 0 7 2 7 6v4h5c3 0 5 2 5 5s-2 5-5 5h-4v3c0 4-3 6-7 6H29c-6 0-9-4-9-9z`
        })
    },
    pistol: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsx)(`path`, {
            d: `M4 11h34v6H24l-3 12h-7l3-12H4z`
        })
    },
    smg: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsx)(`path`, {
            d: `M6 11h26v6h-5l-2 6h-6l2-6H14v9h-6z`
        })
    },
    rifle: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsx)(`path`, {
            d: `M2 12h44v5h-6v4h-6v-4H18v9h-6l1-9H2z`
        })
    },
    shotgun: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsx)(`path`, {
            d: `M2 12h46v5H20l-2 6h-6l2-6H2z`
        })
    },
    sniper: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsxs)(s.Fragment, {
            children: [(0,
            s.jsx)(`path`, {
                d: `M2 13h52v4h-15v3h-5v-3H16v8h-5l1-8H2z`
            }), (0,
            s.jsx)(`rect`, {
                x: `18`,
                y: `5`,
                width: `18`,
                height: `5`,
                rx: `1`
            })]
        })
    },
    rpg: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsxs)(s.Fragment, {
            children: [(0,
            s.jsx)(`path`, {
                d: `M2 13h40v6H2z`
            }), (0,
            s.jsx)(`path`, {
                d: `M42 11h6l10 5-10 5h-6z`
            }), (0,
            s.jsx)(`rect`, {
                x: `12`,
                y: `19`,
                width: `5`,
                height: `8`,
                rx: `1`
            })]
        })
    },
    grenade: {
        vb: `0 0 64 32`,
        el: (0,
        s.jsxs)(s.Fragment, {
            children: [(0,
            s.jsx)(`rect`, {
                x: `22`,
                y: `12`,
                width: `20`,
                height: `18`,
                rx: `7`
            }), (0,
            s.jsx)(`rect`, {
                x: `28`,
                y: `7`,
                width: `8`,
                height: `6`,
                rx: `1`
            })]
        })
    }
}
  , G = (e, t, n) => {
    let r = n * Math.PI / 180;
    return [e + Math.cos(r) * t, e + Math.sin(r) * t]
}
;
function Ce(e, t, n, r, i) {
    let[a,o] = G(e, n, r)
      , [s,c] = G(e, n, i)
      , [l,u] = G(e, t, i)
      , [d,f] = G(e, t, r);
    return `M${a} ${o} A${n} ${n} 0 0 1 ${s} ${c} L${l} ${u} A${t} ${t} 0 0 0 ${d} ${f} Z`
}
function we({open: e, activeIndex: t, weapons: n, onSelect: r}) {
    let[i,a] = (0,
    o.useState)(null);
    if (!e)
        return null;
    let c = n || []
      , l = 22.5
      , u = 1.8
      , f = i ?? t
      , p = c[f] || c[t] || {};
    return (0,
    s.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 z-20 grid place-items-center`,
        children: (0,
        s.jsxs)(`div`, {
            className: `relative aspect-square w-[min(86vw,560px)]`,
            children: [(0,
            s.jsxs)(`svg`, {
                viewBox: `0 0 400 400`,
                className: `h-full w-full drop-shadow-[0_14px_44px_rgba(0,0,0,0.55)]`,
                children: [(0,
                s.jsx)(`defs`, {
                    children: (0,
                    s.jsxs)(`radialGradient`, {
                        id: `wheelSel`,
                        cx: `50%`,
                        cy: `50%`,
                        r: `62%`,
                        children: [(0,
                        s.jsx)(`stop`, {
                            offset: `0%`,
                            stopColor: `#e2f4fd`
                        }), (0,
                        s.jsx)(`stop`, {
                            offset: `100%`,
                            stopColor: `#8fd2f2`
                        })]
                    })
                }), c.map( (e, t) => {
                    let n = d[t] ?? 90
                      , i = t === f
                      , o = Se[e.id] || Se.pistol
                      , c = n * Math.PI / 180
                      , p = 200 + Math.cos(c) * 157
                      , m = 200 + Math.sin(c) * 157
                      , h = !!e.melee;
                    return (0,
                    s.jsxs)(`g`, {
                        className: `pointer-events-auto cursor-pointer`,
                        onClick: () => r(t),
                        onMouseEnter: () => a(t),
                        onMouseLeave: () => a(null),
                        children: [(0,
                        s.jsx)(`path`, {
                            d: Ce(200, 116, 198, n - l + u, n + l - u),
                            fill: i ? `url(#wheelSel)` : `#cfd4d8`,
                            stroke: `#ffffff`,
                            strokeWidth: `2.5`
                        }), (0,
                        s.jsx)(`g`, {
                            transform: h ? void 0 : `rotate(${n} ${p} ${m})`,
                            children: (0,
                            s.jsx)(`svg`, {
                                x: p - 30,
                                y: m - (h ? 30 : 26),
                                width: `60`,
                                height: h ? 40 : 30,
                                viewBox: o.vb,
                                overflow: `visible`,
                                fill: i ? `#16191c` : `#26292d`,
                                children: o.el
                            })
                        }), (0,
                        s.jsx)(`text`, {
                            x: p,
                            y: m + 25,
                            textAnchor: `middle`,
                            className: `font-hud`,
                            fontSize: `15`,
                            fontWeight: `700`,
                            fill: `#ffffff`,
                            stroke: `#181a1d`,
                            strokeWidth: `3.2`,
                            paintOrder: `stroke`,
                            children: h ? `∞` : `${e.clip} / ${e.ammo}`
                        })]
                    }, e.id)
                }
                ), (0,
                s.jsx)(`circle`, {
                    cx: 200,
                    cy: 200,
                    r: 113,
                    fill: `rgba(248,250,251,0.96)`,
                    stroke: `#ffffff`,
                    strokeWidth: `2`
                })]
            }), (0,
            s.jsx)(`div`, {
                className: `pointer-events-none absolute inset-0 grid place-items-center`,
                children: (0,
                s.jsxs)(`div`, {
                    className: `w-[52%] text-center`,
                    children: [(0,
                    s.jsx)(`div`, {
                        className: `font-gta text-[15px] leading-none text-[#59606a] md:text-[20px]`,
                        style: {
                            textTransform: `none`
                        },
                        children: p.name
                    }), (0,
                    s.jsxs)(`div`, {
                        className: `mt-2 flex items-center justify-center gap-3 font-hud text-[15px] font-bold text-[#1f9ad6] md:text-[19px]`,
                        children: [(0,
                        s.jsx)(`span`, {
                            children: `‹`
                        }), (0,
                        s.jsxs)(`span`, {
                            children: [c.length ? f + 1 : 0, ` / `, c.length]
                        }), (0,
                        s.jsx)(`span`, {
                            children: `›`
                        })]
                    }), (0,
                    s.jsx)(`div`, {
                        className: `mt-1 font-hud text-[9px] uppercase tracking-[0.3em] text-[#8a9099]`,
                        children: `Tab`
                    })]
                })
            })]
        })
    })
}
var Te = 360
  , K = [.45, .65, .9, 1.3, 1.9, 2.8]
  , q = Te + 140
  , J = 1200
  , Y = 720
  , X = (e, t, n) => Math.max(t, Math.min(n, e));
function Ee(e) {
    let t = (Math.abs(e) * 9301 + 49297) % 233280;
    return () => (t = (t * 9301 + 49297) % 233280,
    t / 233280)
}
function De(e, t) {
    return Math.hypot(e, t) < 95 ? `DOWNTOWN LOS SANTOS` : t < -95 ? `VINEWOOD HILLS` : t > 95 ? `LA PUERTA` : e < -95 ? `DEL PERRO` : `EAST LOS SANTOS`
}
var Oe = [{
    name: `VINEWOOD`,
    x: 45,
    z: -225
}, {
    name: `ROCKFORD HILLS`,
    x: -135,
    z: -135
}, {
    name: `DEL PERRO`,
    x: -225,
    z: 0
}, {
    name: `PILLBOX HILL`,
    x: 0,
    z: 0
}, {
    name: `LA MESA`,
    x: 180,
    z: 90
}, {
    name: `DAVIS`,
    x: 90,
    z: 180
}, {
    name: `VESPUCCI BEACH`,
    x: -90,
    z: 225
}, {
    name: `LOS SANTOS INTL`,
    x: -225,
    z: 180
}]
  , ke = [{
    label: `Player`,
    color: `#ffffff`
}, {
    label: `Mission`,
    color: `#ffd447`
}, {
    label: `LSPD Officer`,
    color: `#e0453a`
}, {
    label: `Police Cruiser`,
    color: `#4d9fe0`
}, {
    label: `Enemy`,
    color: `#b01f1f`
}];
function Ae({hud: e}) {
    let t = e.player || {
        x: 0,
        z: 0,
        angle: 0
    }
      , n = e.blips || []
      , r = (0,
    o.useRef)(null)
      , i = (0,
    o.useRef)(null)
      , [a,c] = (0,
    o.useState)({
        x: t.x,
        z: t.z,
        scale: .65
    })
      , l = e => c(t => {
        let n = K.indexOf(t.scale)
          , r = K[X((n < 0 ? 1 : n) + e, 0, K.length - 1)];
        return {
            ...t,
            scale: r
        }
    }
    );
    (0,
    o.useEffect)( () => {
        let e = e => {
            let t = 46 / a.scale
              , n = (e, t) => c(n => ({
                ...n,
                x: X(n.x + e, -q, q),
                z: X(n.z + t, -q, q)
            }));
            e.code === `KeyW` || e.code === `ArrowUp` ? n(0, -t) : e.code === `KeyS` || e.code === `ArrowDown` ? n(0, t) : e.code === `KeyA` || e.code === `ArrowLeft` ? n(-t, 0) : e.code === `KeyD` || e.code === `ArrowRight` ? n(t, 0) : e.code === `PageUp` || e.code === `Equal` ? l(1) : (e.code === `PageDown` || e.code === `Minus`) && l(-1)
        }
        ;
        return window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
    }
    , [a.scale]),
    (0,
    o.useEffect)( () => {
        let e = r.current;
        if (!e)
            return;
        let t = e => {
            e.preventDefault(),
            l(e.deltaY < 0 ? 1 : -1)
        }
        ;
        return e.addEventListener(`wheel`, t, {
            passive: !1
        }),
        () => e.removeEventListener(`wheel`, t)
    }
    , []),
    (0,
    o.useEffect)( () => {
        let e = r.current;
        if (!e)
            return;
        let i = e.getContext(`2d`)
          , {x: o, z: s, scale: c} = a
          , l = e => J / 2 + (e - o) * c
          , u = e => Y / 2 + (e - s) * c;
        i.fillStyle = `#0a0d10`,
        i.fillRect(0, 0, J, Y);
        let d = u(340);
        if (d < Y) {
            let e = u(318);
            e < Y && (i.fillStyle = `#7d735c`,
            i.fillRect(0, e, J, Math.max(0, Math.min(Y, d) - e))),
            i.fillStyle = `#12303f`,
            i.fillRect(0, Math.max(d, 0), J, Y - Math.max(d, 0))
        }
        for (let e = -3; e < 3; e++)
            for (let t = -3; t < 3; t++) {
                let n = e * 90 + 45
                  , r = t * 90 + 45;
                i.fillStyle = `#15191e`,
                i.fillRect(l(n - 34), u(r - 34), 68 * c, 68 * c),
                i.strokeStyle = `#20262d`,
                i.lineWidth = 1,
                i.strokeRect(l(n - 34), u(r - 34), 68 * c, 68 * c);
                let a = Ee(e * 31 + t * 17 + 7);
                for (let e = 0; e < 2; e++) {
                    let e = 68 * (.25 + a() * .35)
                      , t = 68 * (.25 + a() * .35)
                      , o = n - 34 + 68 * (.08 + a() * (.84 - e / 68))
                      , s = r - 34 + 68 * (.08 + a() * (.84 - t / 68));
                    i.fillStyle = `#1e242b`,
                    i.fillRect(l(o), u(s), e * c, t * c)
                }
            }
        i.fillStyle = `#4a535c`;
        for (let e = -4; e <= 4; e++) {
            let t = l(e * 90);
            i.fillRect(t - 11 * c, 0, 22 * c, Y);
            let n = u(e * 90);
            i.fillRect(0, n - 11 * c, J, 22 * c)
        }
        i.strokeStyle = `rgba(225,232,240,0.32)`,
        i.lineWidth = Math.max(1, c * .55),
        i.setLineDash([7, 7]),
        i.beginPath();
        for (let e = -4; e <= 4; e++) {
            let t = l(e * 90);
            i.moveTo(t, 0),
            i.lineTo(t, Y);
            let n = u(e * 90);
            i.moveTo(0, n),
            i.lineTo(J, n)
        }
        i.stroke(),
        i.setLineDash([]),
        i.font = `600 15px "Barlow Condensed", sans-serif`,
        i.textAlign = `center`,
        i.fillStyle = `rgba(220,230,240,0.32)`;
        for (let e of Oe)
            i.fillText(e.name, l(e.x), u(e.z));
        for (let e of n) {
            let t = l(e.x)
              , n = u(e.z);
            e.type === `mission` ? (i.fillStyle = `#ffd447`,
            i.beginPath(),
            i.arc(t, n, 8, 0, Math.PI * 2),
            i.fill(),
            i.strokeStyle = `#1a1400`,
            i.lineWidth = 2,
            i.stroke(),
            i.strokeStyle = `rgba(255,212,71,0.55)`,
            i.beginPath(),
            i.arc(t, n, 14, 0, Math.PI * 2),
            i.stroke()) : e.type === `cruiser` ? (i.fillStyle = `#e0453a`,
            i.beginPath(),
            i.arc(t, n, 8, 0, Math.PI * 2),
            i.fill(),
            i.fillStyle = `#3d8bff`,
            i.beginPath(),
            i.arc(t, n, 4, 0, Math.PI * 2),
            i.fill(),
            i.strokeStyle = `#ffffff`,
            i.lineWidth = 1.5,
            i.beginPath(),
            i.arc(t, n, 8, 0, Math.PI * 2),
            i.stroke()) : (i.fillStyle = e.color || `#e0453a`,
            i.beginPath(),
            i.arc(t, n, e.size || 4, 0, Math.PI * 2),
            i.fill(),
            i.strokeStyle = `rgba(0,0,0,0.6)`,
            i.lineWidth = 1,
            i.stroke())
        }
        i.save(),
        i.translate(l(t.x), u(t.z)),
        i.rotate(Math.PI - (t.angle || 0)),
        i.beginPath(),
        i.moveTo(0, -14),
        i.lineTo(10, 11),
        i.lineTo(0, 5),
        i.lineTo(-10, 11),
        i.closePath(),
        i.fillStyle = `#ffffff`,
        i.fill(),
        i.strokeStyle = `#0b0d10`,
        i.lineWidth = 2.5,
        i.stroke(),
        i.restore(),
        i.strokeStyle = `rgba(255,255,255,0.65)`,
        i.lineWidth = 1.5,
        i.beginPath(),
        i.moveTo(J / 2 - 95, Y / 2),
        i.lineTo(J / 2 - 12, Y / 2),
        i.moveTo(612, Y / 2),
        i.lineTo(695, Y / 2),
        i.moveTo(J / 2, Y / 2 - 95),
        i.lineTo(J / 2, Y / 2 - 12),
        i.moveTo(J / 2, 372),
        i.lineTo(J / 2, 455),
        i.stroke();
        let f = Math.round(100 * c);
        i.strokeStyle = `rgba(255,255,255,0.8)`,
        i.lineWidth = 2,
        i.beginPath(),
        i.moveTo(30, 646),
        i.lineTo(30, 662),
        i.lineTo(30 + f, 662),
        i.lineTo(30 + f, 646),
        i.stroke(),
        i.fillStyle = `rgba(255,255,255,0.85)`,
        i.font = `600 18px "Barlow Condensed", sans-serif`,
        i.textAlign = `left`,
        i.fillText(`0`, 28, 680),
        i.textAlign = `right`,
        i.fillText(`330ft`, 34 + f, 680);
        let p = De(o, s);
        i.font = `600 22px "Barlow Condensed", sans-serif`,
        i.textAlign = `left`;
        let m = i.measureText(p).width;
        i.fillStyle = `rgba(0,0,0,0.65)`,
        i.fillRect(28, 686, m + 22, 26),
        i.fillStyle = `rgba(255,255,255,0.95)`,
        i.fillText(p, 39, 705)
    }
    , [a, n, t.x, t.z, t.angle]);
    let u = e => {
        i.current = {
            x: e.clientX,
            y: e.clientY,
            vx: a.x,
            vz: a.z
        },
        e.currentTarget.setPointerCapture(e.pointerId)
    }
      , d = e => {
        let t = i.current;
        if (!t)
            return;
        let n = e.currentTarget.getBoundingClientRect()
          , r = J / Math.max(1, n.width);
        c(n => ({
            ...n,
            x: X(t.vx - (e.clientX - t.x) * r / n.scale, -q, q),
            z: X(t.vz - (e.clientY - t.y) * r / n.scale, -q, q)
        }))
    }
      , f = e => {
        i.current = null,
        e.currentTarget.hasPointerCapture && e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId)
    }
    ;
    return (0,
    s.jsxs)(`div`, {
        className: `relative h-full w-full overflow-hidden bg-[#0a0d10] ring-1 ring-white/10`,
        children: [(0,
        s.jsx)(`canvas`, {
            ref: r,
            width: J,
            height: Y,
            className: `h-full w-full cursor-grab touch-none`,
            onPointerDown: u,
            onPointerMove: d,
            onPointerUp: f,
            onPointerCancel: f
        }), (0,
        s.jsx)(`div`, {
            className: `pointer-events-none absolute right-2 top-2 flex flex-col items-end gap-[3px]`,
            children: ke.map(e => (0,
            s.jsxs)(`div`, {
                className: `flex items-center gap-2 bg-black/60 px-2 py-[3px] text-[10px] uppercase tracking-[0.12em] text-white/90`,
                children: [e.label, (0,
                s.jsx)(`span`, {
                    className: `inline-block h-2.5 w-2.5`,
                    style: {
                        background: e.color
                    }
                })]
            }, e.label))
        })]
    })
}
function je({hud: e, character: t}) {
    let n = e.missions || [];
    return (0,
    s.jsxs)(`div`, {
        className: `flex h-full flex-col gap-4 md:flex-row md:gap-6`,
        children: [(0,
        s.jsxs)(`div`, {
            className: `md:w-[36%]`,
            children: [(0,
            s.jsx)(`div`, {
                className: `font-gta text-[24px] leading-none text-white`,
                children: `Brief`
            }), (0,
            s.jsx)(`div`, {
                className: `mt-2 text-[11px] uppercase tracking-[0.2em] text-white/50`,
                children: t?.role
            }), (0,
            s.jsxs)(`p`, {
                className: `mt-4 text-[13px] leading-relaxed text-white/70`,
                children: [`“`, t?.quote, `”`]
            }), (0,
            s.jsxs)(`div`, {
                className: `mt-5 bg-black/55 px-3 py-2`,
                children: [(0,
                s.jsx)(`div`, {
                    className: `text-[10px] uppercase tracking-[0.18em] text-white/45`,
                    children: `Active job`
                }), (0,
                s.jsx)(`div`, {
                    className: `mt-1 text-[14px] text-white/95`,
                    children: e.mission || `No active mission`
                })]
            })]
        }), (0,
        s.jsxs)(`div`, {
            className: `flex-1 space-y-[3px]`,
            children: [(0,
            s.jsx)(`div`, {
                className: `mb-1 text-[10px] uppercase tracking-[0.2em] text-white/45`,
                children: `Mission list`
            }), n.map( (e, t) => (0,
            s.jsxs)(`div`, {
                className: `flex items-center gap-3 px-3 py-2 text-[12px] ` + (e.current ? `bg-white text-black` : `bg-black/55 text-white/85`),
                children: [(0,
                s.jsx)(`span`, {
                    className: `w-6 text-[11px] opacity-60`,
                    children: String(t + 1).padStart(2, `0`)
                }), (0,
                s.jsx)(`span`, {
                    className: `flex-1`,
                    children: e.text
                }), (0,
                s.jsx)(`span`, {
                    className: `text-[10px] uppercase tracking-[0.16em] opacity-70`,
                    children: e.done ? `Passed` : e.current ? `Active` : `Locked`
                })]
            }, t)), !n.length && (0,
            s.jsx)(`div`, {
                className: `bg-black/55 px-3 py-3 text-[12px] text-white/60`,
                children: `No missions on the board yet.`
            })]
        })]
    })
}
function Me({hud: e, character: t}) {
    let n = e.stats || {
        kills: 0,
        copKills: 0,
        carsStolen: 0
    }
      , r = (e.missions || []).filter(e => e.done).length
      , i = [[`Character`, t?.name || `Unknown`], [`Health`, `${Math.round((e.health || 0) * 100)}%`], [`Armor`, `${Math.round((e.armor || 0) * 100)}%`], [`Cash`, `$${(e.money || 0).toLocaleString(`en-US`)}`], [`Wanted level`, `${e.wanted || 0} / 5`], [`Kills`, String(n.kills || 0)], [`Officers killed`, String(n.copKills || 0)], [`Vehicles stolen`, String(n.carsStolen || 0)], [`Missions passed`, `${r} / ${(e.missions || []).length}`]];
    return (0,
    s.jsxs)(`div`, {
        className: `h-full overflow-auto`,
        children: [(0,
        s.jsx)(`div`, {
            className: `mb-2 font-gta text-[24px] leading-none text-white`,
            children: `Stats`
        }), (0,
        s.jsx)(`div`, {
            className: `space-y-[3px]`,
            children: i.map( ([e,t]) => (0,
            s.jsxs)(`div`, {
                className: `flex items-center justify-between bg-black/55 px-3 py-2 text-[12px] text-white/90`,
                children: [(0,
                s.jsx)(`span`, {
                    className: `uppercase tracking-[0.14em] text-white/70`,
                    children: e
                }), (0,
                s.jsx)(`span`, {
                    className: `font-semibold`,
                    children: t
                })]
            }, e))
        })]
    })
}
var Ne = [{
    id: `input`,
    label: `Mouse & Keyboard`
}, {
    id: `camera`,
    label: `Camera`
}, {
    id: `audio`,
    label: `Audio`
}, {
    id: `display`,
    label: `Display`
}]
  , Pe = {
    input: [{
        key: `sensitivity`,
        label: `Mouse Sensitivity`,
        min: .3,
        max: 2.5,
        step: .1,
        fmt: e => Number(e).toFixed(1)
    }, {
        key: `invertY`,
        label: `Invert Look Y`,
        bool: !0
    }],
    camera: [{
        key: `fov`,
        label: `Field of View`,
        min: 55,
        max: 85,
        step: 5,
        fmt: e => `${e}°`
    }, {
        key: `distance`,
        label: `Camera Distance`,
        min: 4.5,
        max: 10,
        step: .5,
        fmt: e => Number(e).toFixed(1)
    }],
    audio: [{
        key: `volume`,
        label: `Master Volume`,
        min: 0,
        max: 100,
        step: 5,
        fmt: e => `${e}`
    }],
    display: [{
        key: `showHud`,
        label: `Show HUD`,
        bool: !0
    }, {
        key: `showRadar`,
        label: `Show Radar`,
        bool: !0
    }]
};
function Fe({settings: e, onSettings: t}) {
    let[n,r] = (0,
    o.useState)(`input`)
      , [i,a] = (0,
    o.useState)(0)
      , c = Pe[n] || []
      , l = (n, r) => t({
        ...e,
        [n]: r
    })
      , u = (t, n) => {
        if (t.bool) {
            l(t.key, !e[t.key]);
            return
        }
        let r = Math.round((e[t.key] + n * t.step) * 100) / 100;
        l(t.key, Math.max(t.min, Math.min(t.max, r)))
    }
    ;
    return (0,
    s.jsxs)(`div`, {
        className: `flex h-full gap-3`,
        children: [(0,
        s.jsx)(`div`, {
            className: `flex w-[34%] min-w-[170px] flex-col gap-[3px]`,
            children: Ne.map(e => (0,
            s.jsx)(`button`, {
                onClick: () => {
                    r(e.id),
                    a(0)
                }
                ,
                className: `px-3 py-2 text-left text-[11px] uppercase tracking-[0.14em] transition ` + (n === e.id ? `bg-white text-black` : `bg-black/55 text-white/85 hover:bg-white/15 hover:text-white`),
                children: e.label
            }, e.id))
        }), (0,
        s.jsxs)(`div`, {
            className: `min-w-0 flex-1`,
            children: [(0,
            s.jsx)(`div`, {
                className: `space-y-[3px]`,
                children: c.map( (t, n) => (0,
                s.jsxs)(`div`, {
                    onMouseEnter: () => a(n),
                    className: `flex items-center justify-between px-3 py-2 text-[12px] ` + (i === n ? `bg-white text-black` : `bg-black/55 text-white/90`),
                    children: [(0,
                    s.jsx)(`span`, {
                        className: `uppercase tracking-[0.12em]`,
                        children: t.label
                    }), (0,
                    s.jsxs)(`div`, {
                        className: `flex items-center gap-2`,
                        children: [(0,
                        s.jsx)(`button`, {
                            onClick: () => u(t, -1),
                            className: `px-1 text-[15px] leading-none`,
                            "aria-label": `Decrease ${t.label}`,
                            children: `‹`
                        }), (0,
                        s.jsx)(`span`, {
                            className: `min-w-[52px] text-right font-semibold`,
                            children: t.bool ? e[t.key] ? `On` : `Off` : t.fmt(e[t.key])
                        }), (0,
                        s.jsx)(`button`, {
                            onClick: () => u(t, 1),
                            className: `px-1 text-[15px] leading-none`,
                            "aria-label": `Increase ${t.label}`,
                            children: `›`
                        })]
                    })]
                }, t.key))
            }), (0,
            s.jsx)(`button`, {
                onClick: () => t(p),
                className: `mt-2 w-full bg-black/50 px-3 py-2 text-left text-[11px] uppercase tracking-[0.16em] text-white/70 transition hover:bg-white/15 hover:text-white`,
                children: `Restore Defaults`
            })]
        })]
    })
}
function Ie({onResume: e, onRestart: t, onExit: n}) {
    let r = [{
        label: `Resume Game`,
        desc: `Return to the streets of Los Santos.`,
        action: e
    }, {
        label: `Restart Mission`,
        desc: `Reset the active mission and start it over.`,
        action: t
    }, {
        label: `Quit to Title`,
        desc: `Leave this session and go back to the title screen.`,
        action: n
    }]
      , [i,a] = (0,
    o.useState)(0);
    return (0,
    s.jsxs)(`div`, {
        className: `flex h-full flex-col gap-3 md:flex-row md:gap-4`,
        children: [(0,
        s.jsx)(`div`, {
            className: `flex w-full flex-col gap-[3px] md:w-[38%]`,
            children: r.map( (e, t) => (0,
            s.jsx)(`button`, {
                onMouseEnter: () => a(t),
                onClick: e.action,
                className: `px-3 py-2 text-left text-[12px] uppercase tracking-[0.14em] transition ` + (i === t ? `bg-white text-black` : `bg-black/55 text-white/85 hover:bg-white/15 hover:text-white`),
                children: e.label
            }, e.label))
        }), (0,
        s.jsxs)(`div`, {
            className: `flex-1 bg-black/55 px-4 py-3`,
            children: [(0,
            s.jsx)(`div`, {
                className: `text-[10px] uppercase tracking-[0.18em] text-white/45`,
                children: `Game`
            }), (0,
            s.jsx)(`p`, {
                className: `mt-2 text-[13px] leading-relaxed text-white/80`,
                children: r[i].desc
            })]
        })]
    })
}
function Le() {
    return (0,
    s.jsx)(`div`, {
        className: `flex h-full items-center justify-center bg-black/40 px-6 text-center`,
        children: (0,
        s.jsxs)(`div`, {
            children: [(0,
            s.jsx)(`div`, {
                className: `font-gta text-[26px] leading-none text-white/90`,
                children: `Grand Theft Auto Online`
            }), (0,
            s.jsx)(`p`, {
                className: `mx-auto mt-3 max-w-[420px] text-[13px] leading-relaxed text-white/55`,
                children: `Online sessions are not available in this build. Story Mode is live in Los Santos — keep driving.`
            })]
        })
    })
}
var Z = [{
    id: `map`,
    label: `MAP`
}, {
    id: `brief`,
    label: `BRIEF`
}, {
    id: `stats`,
    label: `STATS`
}, {
    id: `settings`,
    label: `SETTINGS`
}, {
    id: `game`,
    label: `GAME`
}, {
    id: `online`,
    label: `ONLINE`
}];
function Q({k: e, label: t}) {
    return (0,
    s.jsxs)(`span`, {
        className: `flex items-center gap-2`,
        children: [(0,
        s.jsx)(`span`, {
            className: `border border-white/30 bg-black/60 px-2 py-[2px] text-[10px] text-white/90`,
            children: e
        }), (0,
        s.jsx)(`span`, {
            className: `text-[10px] uppercase tracking-[0.16em] text-white/70`,
            children: t
        })]
    })
}
function Re({hud: e, character: t, settings: n, onSettings: r, onResume: i, onRestart: a, onExit: c}) {
    let[l,u] = (0,
    o.useState)(`map`)
      , d = Z.findIndex(e => e.id === l)
      , f = e => u(Z[(d + e + Z.length) % Z.length].id);
    return (0,
    o.useEffect)( () => {
        let e = e => {
            if (e.code === `Escape`)
                e.preventDefault(),
                i();
            else if (e.code === `Enter`) {
                if (e.target && e.target.tagName === `BUTTON`)
                    return;
                e.preventDefault(),
                i()
            } else
                e.code === `KeyQ` || e.code === `BracketLeft` ? (e.preventDefault(),
                f(-1)) : (e.code === `KeyE` || e.code === `BracketRight`) && (e.preventDefault(),
                f(1))
        }
        ;
        return window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
    }
    ),
    (0,
    s.jsxs)(`div`, {
        className: `absolute inset-0 z-30 select-none font-hud text-white`,
        children: [(0,
        s.jsx)(`div`, {
            className: `absolute inset-0 bg-black/45 backdrop-blur-[6px]`
        }), (0,
        s.jsxs)(`div`, {
            className: `relative flex h-full flex-col px-[5%] pb-4 pt-[4%]`,
            children: [(0,
            s.jsxs)(`div`, {
                className: `flex items-start justify-between`,
                children: [(0,
                s.jsx)(`div`, {
                    className: `font-gta text-[26px] leading-none text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] md:text-[36px]`,
                    children: `Grand Theft Auto V`
                }), (0,
                s.jsxs)(`div`, {
                    className: `flex items-center gap-3`,
                    children: [(0,
                    s.jsxs)(`div`, {
                        className: `text-right leading-tight`,
                        children: [(0,
                        s.jsx)(`div`, {
                            className: `text-[12px] uppercase tracking-[0.14em] text-white/95`,
                            children: t?.name
                        }), (0,
                        s.jsx)(`div`, {
                            className: `text-[11px] uppercase tracking-[0.12em] text-white/65`,
                            children: e.clockText
                        }), (0,
                        s.jsxs)(`div`, {
                            className: `text-[13px] font-semibold`,
                            style: {
                                color: `#cbe8a4`
                            },
                            children: [`$`, (e.money || 0).toLocaleString(`en-US`)]
                        })]
                    }), (0,
                    s.jsx)(`div`, {
                        className: `grid h-12 w-12 place-items-center bg-[#12161b] font-gta text-[20px] text-white ring-1 ring-white/20 md:h-14 md:w-14 md:text-[24px]`,
                        children: (t?.name || `?`).slice(0, 1)
                    })]
                })]
            }), (0,
            s.jsxs)(`div`, {
                className: `mt-4 flex items-stretch gap-[3px]`,
                children: [(0,
                s.jsx)(`button`, {
                    onClick: () => f(-1),
                    className: `w-7 bg-black/50 text-[16px] text-white/70 transition hover:bg-black/70 hover:text-white`,
                    "aria-label": `Previous tab`,
                    children: `‹`
                }), Z.map(e => (0,
                s.jsx)(`button`, {
                    onClick: () => u(e.id),
                    className: `flex-1 py-[7px] text-[10px] uppercase tracking-[0.18em] transition md:text-[12px] ` + (l === e.id ? `bg-white text-black` : `bg-black/55 text-white/80 hover:bg-white/15 hover:text-white`),
                    children: e.label
                }, e.id)), (0,
                s.jsx)(`button`, {
                    onClick: () => f(1),
                    className: `w-7 bg-black/50 text-[16px] text-white/70 transition hover:bg-black/70 hover:text-white`,
                    "aria-label": `Next tab`,
                    children: `›`
                })]
            }), (0,
            s.jsxs)(`div`, {
                className: `mt-4 min-h-0 flex-1`,
                children: [l === `map` && (0,
                s.jsx)(Ae, {
                    hud: e
                }), l === `brief` && (0,
                s.jsx)(je, {
                    hud: e,
                    character: t
                }), l === `stats` && (0,
                s.jsx)(Me, {
                    hud: e,
                    character: t
                }), l === `settings` && (0,
                s.jsx)(Fe, {
                    settings: n,
                    onSettings: r
                }), l === `game` && (0,
                s.jsx)(Ie, {
                    onResume: i,
                    onRestart: a,
                    onExit: c
                }), l === `online` && (0,
                s.jsx)(Le, {})]
            }), (0,
            s.jsxs)(`div`, {
                className: `mt-3 flex flex-wrap items-center gap-x-5 gap-y-2`,
                children: [(0,
                s.jsx)(Q, {
                    k: `Q / E`,
                    label: `Browse`
                }), l === `map` && (0,
                s.jsx)(Q, {
                    k: `WASD`,
                    label: `Pan`
                }), l === `map` && (0,
                s.jsx)(Q, {
                    k: `PgUp / PgDn`,
                    label: `Zoom`
                }), (0,
                s.jsx)(Q, {
                    k: `Enter`,
                    label: `Resume`
                }), (0,
                s.jsx)(Q, {
                    k: `Esc`,
                    label: `Back`
                })]
            })]
        })]
    })
}
function ze({character: e, onPlay: t}) {
    return (0,
    s.jsx)(`div`, {
        className: `absolute inset-0 z-30 grid place-items-center bg-black/80`,
        children: (0,
        s.jsxs)(`div`, {
            className: `px-6 text-center`,
            children: [(0,
            s.jsx)(`div`, {
                className: `font-gta text-[38px] leading-none text-white md:text-[56px]`,
                children: `Grand Theft Auto V`
            }), (0,
            s.jsxs)(`div`, {
                className: `mt-2 font-hud text-[11px] uppercase tracking-[0.3em] text-white/45`,
                children: [e?.name, ` · Los Santos`]
            }), (0,
            s.jsx)(`button`, {
                onClick: t,
                className: `mt-8 bg-[#0d1a10] px-10 py-4 font-gta text-2xl tracking-wide text-white ring-1 ring-[#7ddc63]/60 transition hover:bg-[#12240f] hover:ring-[#7ddc63]`,
                children: `Click to Play`
            }), (0,
            s.jsx)(`div`, {
                className: `mx-auto mt-6 max-w-[560px] font-hud text-[11px] uppercase leading-relaxed tracking-[0.18em] text-white/40`,
                children: `WASD move · Mouse look · LMB fire · RMB aim / scope · Tab weapon wheel · F vehicle · Esc map`
            })]
        })
    })
}
function Be({character: e, onExit: t}) {
    let n = (0,
    o.useRef)(null)
      , r = (0,
    o.useRef)(null)
      , i = (0,
    o.useRef)({
        id: null,
        cx: 0,
        cy: 0
    })
      , c = (0,
    o.useRef)(null)
      , l = (0,
    o.useRef)({
        id: null,
        x: 0,
        y: 0
    })
      , d = (0,
    o.useRef)({
        open: !1,
        dx: 0,
        dy: 0,
        index: null
    })
      , m = (0,
    o.useRef)(p)
      , h = (0,
    o.useRef)(!1)
      , [g,v] = (0,
    o.useState)({
        ...u,
        money: e.cash
    })
      , [y,b] = (0,
    o.useState)(!1)
      , [x,S] = (0,
    o.useState)(null)
      , [C,w] = (0,
    o.useState)(!1)
      , [T,E] = (0,
    o.useState)(!1)
      , [D,ee] = (0,
    o.useState)(!1)
      , [O,te] = (0,
    o.useState)(p);
    (0,
    o.useEffect)( () => {
        ee(window.matchMedia(`(pointer: coarse)`).matches)
    }
    , []),
    (0,
    o.useEffect)( () => {
        m.current = O,
        r.current?.applySettings(O),
        _(O.volume / 100)
    }
    , [O]),
    (0,
    o.useEffect)( () => {
        let t, i = !1;
        return a( () => import(`./engine-C0jKSp0r.js`).then(a => {
            !i && n.current && (t = new a.Game(n.current,{
                character: e,
                onHud: v
            }),
            t.applySettings(m.current),
            t.setPaused(!document.pointerLockElement),
            r.current = t,
            window.__losSantos = t)
        }
        ), []),
        () => {
            i = !0,
            t && t.dispose(),
            r.current = null
        }
    }
    , [e]),
    (0,
    o.useEffect)( () => {
        let e = () => {
            document.pointerLockElement || w(!1)
        }
        ;
        return document.addEventListener(`pointerlockchange`, e),
        () => document.removeEventListener(`pointerlockchange`, e)
    }
    , []),
    (0,
    o.useEffect)( () => {
        r.current?.setPaused(!D && !C)
    }
    , [C, D]),
    (0,
    o.useEffect)( () => {
        let e = e => {
            e.code === `Escape` && C && !D && !document.pointerLockElement && w(!1)
        }
        ;
        return window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
    }
    , [C, D]),
    (0,
    o.useEffect)( () => {
        let e = () => {
            d.current.open && (d.current = {
                open: !1,
                dx: 0,
                dy: 0,
                index: null
            },
            b(!1),
            S(null),
            r.current?.setWheelOpen(!1),
            r.current?.setTimeScale(1))
        }
          , t = e => {
            e.code === `Tab` && (e.preventDefault(),
            h.current || d.current.open || (d.current = {
                open: !0,
                dx: 0,
                dy: 0,
                index: null
            },
            S(null),
            b(!0),
            r.current?.setWheelOpen(!0),
            r.current?.setTimeScale(.22)))
        }
          , n = t => {
            if (t.code !== `Tab` || (t.preventDefault(),
            !d.current.open))
                return;
            let n = d.current.index;
            e(),
            n !== null && r.current?.selectWeapon(n)
        }
          , i = e => {
            let t = d.current;
            if (t.open && (t.dx += e.movementX,
            t.dy += e.movementY,
            Math.hypot(t.dx, t.dy) > 22)) {
                let e = f(t.dx, t.dy);
                e !== t.index && (t.index = e,
                S(e))
            }
        }
        ;
        return window.addEventListener(`keydown`, t),
        window.addEventListener(`keyup`, n),
        window.addEventListener(`mousemove`, i),
        window.addEventListener(`blur`, e),
        () => {
            window.removeEventListener(`keydown`, t),
            window.removeEventListener(`keyup`, n),
            window.removeEventListener(`mousemove`, i),
            window.removeEventListener(`blur`, e)
        }
    }
    , []);
    let k = () => {
        E(!0),
        w(!0),
        r.current?.requestLock()
    }
      , A = e => {
        r.current?.selectWeapon(e),
        d.current = {
            open: !1,
            dx: 0,
            dy: 0,
            index: null
        },
        b(!1),
        S(null),
        r.current?.setWheelOpen(!1),
        r.current?.setTimeScale(1)
    }
      , j = e => {
        let t = e.currentTarget.getBoundingClientRect();
        i.current = {
            id: e.pointerId,
            cx: t.left + t.width / 2,
            cy: t.top + t.height / 2
        },
        e.currentTarget.setPointerCapture(e.pointerId),
        M(e)
    }
      , M = e => {
        let t = i.current;
        if (t.id !== e.pointerId)
            return;
        let n = (e.clientX - t.cx) / 50
          , a = (e.clientY - t.cy) / 50
          , o = Math.hypot(n, a);
        o > 1 && (n /= o,
        a /= o),
        r.current?.setMove(n, -a),
        c.current && (c.current.style.transform = `translate(calc(-50% + ${n * 34}px), calc(-50% + ${a * 34}px))`)
    }
      , N = e => {
        i.current.id === e.pointerId && (i.current.id = null,
        r.current?.setMove(0, 0),
        c.current && (c.current.style.transform = `translate(-50%, -50%)`))
    }
      , ne = e => {
        l.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY
        },
        e.currentTarget.setPointerCapture(e.pointerId)
    }
      , re = e => {
        let t = l.current;
        t.id === e.pointerId && (r.current?.addLook(e.clientX - t.x, e.clientY - t.y),
        t.x = e.clientX,
        t.y = e.clientY)
    }
      , P = e => {
        l.current.id === e.pointerId && (l.current.id = null)
    }
      , F = !D && !C;
    return h.current = F,
    (0,
    s.jsxs)(`div`, {
        className: `relative h-full w-full overflow-hidden bg-black`,
        children: [(0,
        s.jsx)(`div`, {
            ref: n,
            className: `absolute inset-0`
        }), !F && (0,
        s.jsx)(xe, {
            hud: g,
            settings: O
        }), (0,
        s.jsx)(we, {
            open: y,
            activeIndex: x ?? g.weaponIndex,
            weapons: g.weapons,
            onSelect: A
        }), D && !g.wasted && (0,
        s.jsxs)(s.Fragment, {
            children: [(0,
            s.jsx)(`div`, {
                className: `absolute right-0 top-0 z-10 h-full w-1/2`,
                onPointerDown: ne,
                onPointerMove: re,
                onPointerUp: P,
                onPointerCancel: P
            }), (0,
            s.jsx)(`div`, {
                className: `absolute bottom-24 left-5 z-20 h-32 w-32 touch-none rounded-full border border-white/20 bg-black/25`,
                onPointerDown: j,
                onPointerMove: M,
                onPointerUp: N,
                onPointerCancel: N,
                children: (0,
                s.jsx)(`div`, {
                    ref: c,
                    className: `absolute left-1/2 top-1/2 h-12 w-12 rounded-full bg-white/35`,
                    style: {
                        transform: `translate(-50%, -50%)`
                    }
                })
            }), (0,
            s.jsx)(`button`, {
                className: `absolute bottom-28 right-6 z-20 h-16 w-16 rounded-full bg-[#b81f28]/85 font-hud text-[11px] uppercase tracking-[0.16em] text-white ring-1 ring-white/30`,
                onPointerDown: () => r.current?.setFiring(!0),
                onPointerUp: () => r.current?.setFiring(!1),
                onPointerCancel: () => r.current?.setFiring(!1),
                onPointerLeave: () => r.current?.setFiring(!1),
                children: `Fire`
            }), (0,
            s.jsx)(`button`, {
                className: `absolute bottom-48 right-7 z-20 h-11 w-11 rounded-full bg-white/20 font-hud text-[12px] text-white ring-1 ring-white/30`,
                onClick: () => r.current?.enterExit(),
                children: `F`
            }), (0,
            s.jsx)(`button`, {
                onClick: t,
                className: `absolute right-3 top-[92px] z-20 bg-black/40 px-2 py-1 font-hud text-[9px] uppercase tracking-[0.2em] text-white/40 transition hover:text-white/80`,
                children: `Exit`
            })]
        }), F && !T && (0,
        s.jsx)(ze, {
            character: e,
            onPlay: k
        }), F && T && !y && (0,
        s.jsx)(Re, {
            hud: g,
            character: e,
            settings: O,
            onSettings: te,
            onResume: k,
            onRestart: () => {
                r.current?.restartMission(),
                k()
            }
            ,
            onExit: t
        })]
    })
}
function Ve() {
    let[e,t] = (0,
    o.useState)(l[0])
      , [n,r] = (0,
    o.useState)(`loading`);
    return (0,
    s.jsx)(`div`, {
        className: `fixed inset-0 h-full w-full select-none overflow-hidden bg-black`,
        children: n === `loading` ? (0,
        s.jsx)(D, {
            onDone: () => r(`start`)
        }) : n === `start` ? (0,
        s.jsx)(_e, {
            onPlay: e => {
                t(e),
                r(`playing`)
            }
        }) : (0,
        s.jsx)(Be, {
            character: e,
            onExit: () => r(`start`)
        })
    })
}
var He = e({
    component: () => $
})
  , $ = Ve;
export {x as a, c, $ as component, S as i, C as n, w as o, b as r, v as s, He as t};
