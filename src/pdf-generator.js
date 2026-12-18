var ih = Object.create;
var Fl = Object.defineProperty;
var ah = Object.getOwnPropertyDescriptor;
var sh = Object.getOwnPropertyNames;
var lh = Object.getPrototypeOf, uh = Object.prototype.hasOwnProperty;
var Ye = (e, t) => () => {
  try {
    return t || e((t = { exports: {} }).exports, t), t.exports;
  } catch (r) {
    throw t = 0, r;
  }
};
var fh = (e, t, r, n) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (let o of sh(t))
      !uh.call(e, o) && o !== r && Fl(e, o, { get: () => t[o], enumerable: !(n = ah(t, o)) || n.enumerable });
  return e;
};
var Di = (e, t, r) => (r = e != null ? ih(lh(e)) : {}, fh(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  t || !e || !e.__esModule ? Fl(r, "default", { value: e, enumerable: !0 }) : r,
  e
));

// ../mnt/lc-pdf/node_modules/pako/lib/utils/common.js
var rr = Ye((et) => {
  "use strict";
  var Ah = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
  function Oh(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
  }
  et.assign = function(e) {
    for (var t = Array.prototype.slice.call(arguments, 1); t.length; ) {
      var r = t.shift();
      if (r) {
        if (typeof r != "object")
          throw new TypeError(r + "must be non-object");
        for (var n in r)
          Oh(r, n) && (e[n] = r[n]);
      }
    }
    return e;
  };
  et.shrinkBuf = function(e, t) {
    return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
  };
  var kh = {
    arraySet: function(e, t, r, n, o) {
      if (t.subarray && e.subarray) {
        e.set(t.subarray(r, r + n), o);
        return;
      }
      for (var i = 0; i < n; i++)
        e[o + i] = t[r + i];
    },
    // Join array of chunks to single array.
    flattenChunks: function(e) {
      var t, r, n, o, i, a;
      for (n = 0, t = 0, r = e.length; t < r; t++)
        n += e[t].length;
      for (a = new Uint8Array(n), o = 0, t = 0, r = e.length; t < r; t++)
        i = e[t], a.set(i, o), o += i.length;
      return a;
    }
  }, Nh = {
    arraySet: function(e, t, r, n, o) {
      for (var i = 0; i < n; i++)
        e[o + i] = t[r + i];
    },
    // Join array of chunks to single array.
    flattenChunks: function(e) {
      return [].concat.apply([], e);
    }
  };
  et.setTyped = function(e) {
    e ? (et.Buf8 = Uint8Array, et.Buf16 = Uint16Array, et.Buf32 = Int32Array, et.assign(et, kh)) : (et.Buf8 = Array, et.Buf16 = Array, et.Buf32 = Array, et.assign(et, Nh));
  };
  et.setTyped(Ah);
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/trees.js
var mu = Ye((Pn) => {
  "use strict";
  var Ih = rr(), Eh = 4, Xl = 0, Zl = 1, zh = 2;
  function Dn(e) {
    for (var t = e.length; --t >= 0; )
      e[t] = 0;
  }
  var Mh = 0, eu = 1, Bh = 2, jh = 3, Wh = 258, Ya = 29, go = 256, ho = go + 1 + Ya, Sn = 30, Qa = 19, tu = 2 * ho + 1, Xr = 15, Ha = 16, Uh = 7, Ja = 256, ru = 16, nu = 17, ou = 18, Xa = (
    /* extra bits for each length code */
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
  ), Ni = (
    /* extra bits for each distance code */
    [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
  ), Lh = (
    /* extra bits for each bit length code */
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]
  ), iu = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Vh = 512, nr = new Array((ho + 2) * 2);
  Dn(nr);
  var co = new Array(Sn * 2);
  Dn(co);
  var po = new Array(Vh);
  Dn(po);
  var mo = new Array(Wh - jh + 1);
  Dn(mo);
  var _a = new Array(Ya);
  Dn(_a);
  var Ii = new Array(Sn);
  Dn(Ii);
  function qa(e, t, r, n, o) {
    this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = n, this.max_length = o, this.has_stree = e && e.length;
  }
  var au, su, lu;
  function Ga(e, t) {
    this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
  }
  function uu(e) {
    return e < 256 ? po[e] : po[256 + (e >>> 7)];
  }
  function vo(e, t) {
    e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
  }
  function lt(e, t, r) {
    e.bi_valid > Ha - r ? (e.bi_buf |= t << e.bi_valid & 65535, vo(e, e.bi_buf), e.bi_buf = t >> Ha - e.bi_valid, e.bi_valid += r - Ha) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r);
  }
  function Ht(e, t, r) {
    lt(
      e,
      r[t * 2],
      r[t * 2 + 1]
      /*.Len*/
    );
  }
  function fu(e, t) {
    var r = 0;
    do
      r |= e & 1, e >>>= 1, r <<= 1;
    while (--t > 0);
    return r >>> 1;
  }
  function Hh(e) {
    e.bi_valid === 16 ? (vo(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
  }
  function qh(e, t) {
    var r = t.dyn_tree, n = t.max_code, o = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.extra_bits, s = t.stat_desc.extra_base, u = t.stat_desc.max_length, l, f, c, d, p, h, g = 0;
    for (d = 0; d <= Xr; d++)
      e.bl_count[d] = 0;
    for (r[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < tu; l++)
      f = e.heap[l], d = r[r[f * 2 + 1] * 2 + 1] + 1, d > u && (d = u, g++), r[f * 2 + 1] = d, !(f > n) && (e.bl_count[d]++, p = 0, f >= s && (p = a[f - s]), h = r[f * 2], e.opt_len += h * (d + p), i && (e.static_len += h * (o[f * 2 + 1] + p)));
    if (g !== 0) {
      do {
        for (d = u - 1; e.bl_count[d] === 0; )
          d--;
        e.bl_count[d]--, e.bl_count[d + 1] += 2, e.bl_count[u]--, g -= 2;
      } while (g > 0);
      for (d = u; d !== 0; d--)
        for (f = e.bl_count[d]; f !== 0; )
          c = e.heap[--l], !(c > n) && (r[c * 2 + 1] !== d && (e.opt_len += (d - r[c * 2 + 1]) * r[c * 2], r[c * 2 + 1] = d), f--);
    }
  }
  function cu(e, t, r) {
    var n = new Array(Xr + 1), o = 0, i, a;
    for (i = 1; i <= Xr; i++)
      n[i] = o = o + r[i - 1] << 1;
    for (a = 0; a <= t; a++) {
      var s = e[a * 2 + 1];
      s !== 0 && (e[a * 2] = fu(n[s]++, s));
    }
  }
  function Gh() {
    var e, t, r, n, o, i = new Array(Xr + 1);
    for (r = 0, n = 0; n < Ya - 1; n++)
      for (_a[n] = r, e = 0; e < 1 << Xa[n]; e++)
        mo[r++] = n;
    for (mo[r - 1] = n, o = 0, n = 0; n < 16; n++)
      for (Ii[n] = o, e = 0; e < 1 << Ni[n]; e++)
        po[o++] = n;
    for (o >>= 7; n < Sn; n++)
      for (Ii[n] = o << 7, e = 0; e < 1 << Ni[n] - 7; e++)
        po[256 + o++] = n;
    for (t = 0; t <= Xr; t++)
      i[t] = 0;
    for (e = 0; e <= 143; )
      nr[e * 2 + 1] = 8, e++, i[8]++;
    for (; e <= 255; )
      nr[e * 2 + 1] = 9, e++, i[9]++;
    for (; e <= 279; )
      nr[e * 2 + 1] = 7, e++, i[7]++;
    for (; e <= 287; )
      nr[e * 2 + 1] = 8, e++, i[8]++;
    for (cu(nr, ho + 1, i), e = 0; e < Sn; e++)
      co[e * 2 + 1] = 5, co[e * 2] = fu(e, 5);
    au = new qa(nr, Xa, go + 1, ho, Xr), su = new qa(co, Ni, 0, Sn, Xr), lu = new qa(new Array(0), Lh, 0, Qa, Uh);
  }
  function du(e) {
    var t;
    for (t = 0; t < ho; t++)
      e.dyn_ltree[t * 2] = 0;
    for (t = 0; t < Sn; t++)
      e.dyn_dtree[t * 2] = 0;
    for (t = 0; t < Qa; t++)
      e.bl_tree[t * 2] = 0;
    e.dyn_ltree[Ja * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
  }
  function hu(e) {
    e.bi_valid > 8 ? vo(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
  }
  function Kh(e, t, r, n) {
    hu(e), n && (vo(e, r), vo(e, ~r)), Ih.arraySet(e.pending_buf, e.window, t, r, e.pending), e.pending += r;
  }
  function Yl(e, t, r, n) {
    var o = t * 2, i = r * 2;
    return e[o] < e[i] || e[o] === e[i] && n[t] <= n[r];
  }
  function Ka(e, t, r) {
    for (var n = e.heap[r], o = r << 1; o <= e.heap_len && (o < e.heap_len && Yl(t, e.heap[o + 1], e.heap[o], e.depth) && o++, !Yl(t, n, e.heap[o], e.depth)); )
      e.heap[r] = e.heap[o], r = o, o <<= 1;
    e.heap[r] = n;
  }
  function Ql(e, t, r) {
    var n, o, i = 0, a, s;
    if (e.last_lit !== 0)
      do
        n = e.pending_buf[e.d_buf + i * 2] << 8 | e.pending_buf[e.d_buf + i * 2 + 1], o = e.pending_buf[e.l_buf + i], i++, n === 0 ? Ht(e, o, t) : (a = mo[o], Ht(e, a + go + 1, t), s = Xa[a], s !== 0 && (o -= _a[a], lt(e, o, s)), n--, a = uu(n), Ht(e, a, r), s = Ni[a], s !== 0 && (n -= Ii[a], lt(e, n, s)));
      while (i < e.last_lit);
    Ht(e, Ja, t);
  }
  function Za(e, t) {
    var r = t.dyn_tree, n = t.stat_desc.static_tree, o = t.stat_desc.has_stree, i = t.stat_desc.elems, a, s, u = -1, l;
    for (e.heap_len = 0, e.heap_max = tu, a = 0; a < i; a++)
      r[a * 2] !== 0 ? (e.heap[++e.heap_len] = u = a, e.depth[a] = 0) : r[a * 2 + 1] = 0;
    for (; e.heap_len < 2; )
      l = e.heap[++e.heap_len] = u < 2 ? ++u : 0, r[l * 2] = 1, e.depth[l] = 0, e.opt_len--, o && (e.static_len -= n[l * 2 + 1]);
    for (t.max_code = u, a = e.heap_len >> 1; a >= 1; a--)
      Ka(e, r, a);
    l = i;
    do
      a = e.heap[
        1
        /*SMALLEST*/
      ], e.heap[
        1
        /*SMALLEST*/
      ] = e.heap[e.heap_len--], Ka(
        e,
        r,
        1
        /*SMALLEST*/
      ), s = e.heap[
        1
        /*SMALLEST*/
      ], e.heap[--e.heap_max] = a, e.heap[--e.heap_max] = s, r[l * 2] = r[a * 2] + r[s * 2], e.depth[l] = (e.depth[a] >= e.depth[s] ? e.depth[a] : e.depth[s]) + 1, r[a * 2 + 1] = r[s * 2 + 1] = l, e.heap[
        1
        /*SMALLEST*/
      ] = l++, Ka(
        e,
        r,
        1
        /*SMALLEST*/
      );
    while (e.heap_len >= 2);
    e.heap[--e.heap_max] = e.heap[
      1
      /*SMALLEST*/
    ], qh(e, t), cu(r, u, e.bl_count);
  }
  function Jl(e, t, r) {
    var n, o = -1, i, a = t[1], s = 0, u = 7, l = 4;
    for (a === 0 && (u = 138, l = 3), t[(r + 1) * 2 + 1] = 65535, n = 0; n <= r; n++)
      i = a, a = t[(n + 1) * 2 + 1], !(++s < u && i === a) && (s < l ? e.bl_tree[i * 2] += s : i !== 0 ? (i !== o && e.bl_tree[i * 2]++, e.bl_tree[ru * 2]++) : s <= 10 ? e.bl_tree[nu * 2]++ : e.bl_tree[ou * 2]++, s = 0, o = i, a === 0 ? (u = 138, l = 3) : i === a ? (u = 6, l = 3) : (u = 7, l = 4));
  }
  function _l(e, t, r) {
    var n, o = -1, i, a = t[1], s = 0, u = 7, l = 4;
    for (a === 0 && (u = 138, l = 3), n = 0; n <= r; n++)
      if (i = a, a = t[(n + 1) * 2 + 1], !(++s < u && i === a)) {
        if (s < l)
          do
            Ht(e, i, e.bl_tree);
          while (--s !== 0);
        else i !== 0 ? (i !== o && (Ht(e, i, e.bl_tree), s--), Ht(e, ru, e.bl_tree), lt(e, s - 3, 2)) : s <= 10 ? (Ht(e, nu, e.bl_tree), lt(e, s - 3, 3)) : (Ht(e, ou, e.bl_tree), lt(e, s - 11, 7));
        s = 0, o = i, a === 0 ? (u = 138, l = 3) : i === a ? (u = 6, l = 3) : (u = 7, l = 4);
      }
  }
  function Xh(e) {
    var t;
    for (Jl(e, e.dyn_ltree, e.l_desc.max_code), Jl(e, e.dyn_dtree, e.d_desc.max_code), Za(e, e.bl_desc), t = Qa - 1; t >= 3 && e.bl_tree[iu[t] * 2 + 1] === 0; t--)
      ;
    return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
  }
  function Zh(e, t, r, n) {
    var o;
    for (lt(e, t - 257, 5), lt(e, r - 1, 5), lt(e, n - 4, 4), o = 0; o < n; o++)
      lt(e, e.bl_tree[iu[o] * 2 + 1], 3);
    _l(e, e.dyn_ltree, t - 1), _l(e, e.dyn_dtree, r - 1);
  }
  function Yh(e) {
    var t = 4093624447, r;
    for (r = 0; r <= 31; r++, t >>>= 1)
      if (t & 1 && e.dyn_ltree[r * 2] !== 0)
        return Xl;
    if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0)
      return Zl;
    for (r = 32; r < go; r++)
      if (e.dyn_ltree[r * 2] !== 0)
        return Zl;
    return Xl;
  }
  var $l = !1;
  function Qh(e) {
    $l || (Gh(), $l = !0), e.l_desc = new Ga(e.dyn_ltree, au), e.d_desc = new Ga(e.dyn_dtree, su), e.bl_desc = new Ga(e.bl_tree, lu), e.bi_buf = 0, e.bi_valid = 0, du(e);
  }
  function pu(e, t, r, n) {
    lt(e, (Mh << 1) + (n ? 1 : 0), 3), Kh(e, t, r, !0);
  }
  function Jh(e) {
    lt(e, eu << 1, 3), Ht(e, Ja, nr), Hh(e);
  }
  function _h(e, t, r, n) {
    var o, i, a = 0;
    e.level > 0 ? (e.strm.data_type === zh && (e.strm.data_type = Yh(e)), Za(e, e.l_desc), Za(e, e.d_desc), a = Xh(e), o = e.opt_len + 3 + 7 >>> 3, i = e.static_len + 3 + 7 >>> 3, i <= o && (o = i)) : o = i = r + 5, r + 4 <= o && t !== -1 ? pu(e, t, r, n) : e.strategy === Eh || i === o ? (lt(e, (eu << 1) + (n ? 1 : 0), 3), Ql(e, nr, co)) : (lt(e, (Bh << 1) + (n ? 1 : 0), 3), Zh(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, a + 1), Ql(e, e.dyn_ltree, e.dyn_dtree)), du(e), n && hu(e);
  }
  function $h(e, t, r) {
    return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = r & 255, e.last_lit++, t === 0 ? e.dyn_ltree[r * 2]++ : (e.matches++, t--, e.dyn_ltree[(mo[r] + go + 1) * 2]++, e.dyn_dtree[uu(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
  }
  Pn._tr_init = Qh;
  Pn._tr_stored_block = pu;
  Pn._tr_flush_block = _h;
  Pn._tr_tally = $h;
  Pn._tr_align = Jh;
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/adler32.js
var $a = Ye((Hy, vu) => {
  "use strict";
  function ep(e, t, r, n) {
    for (var o = e & 65535 | 0, i = e >>> 16 & 65535 | 0, a = 0; r !== 0; ) {
      a = r > 2e3 ? 2e3 : r, r -= a;
      do
        o = o + t[n++] | 0, i = i + o | 0;
      while (--a);
      o %= 65521, i %= 65521;
    }
    return o | i << 16 | 0;
  }
  vu.exports = ep;
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/crc32.js
var es = Ye((qy, gu) => {
  "use strict";
  function tp() {
    for (var e, t = [], r = 0; r < 256; r++) {
      e = r;
      for (var n = 0; n < 8; n++)
        e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
      t[r] = e;
    }
    return t;
  }
  var rp = tp();
  function np(e, t, r, n) {
    var o = rp, i = n + r;
    e ^= -1;
    for (var a = n; a < i; a++)
      e = e >>> 8 ^ o[(e ^ t[a]) & 255];
    return e ^ -1;
  }
  gu.exports = np;
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/messages.js
var Ei = Ye((Gy, yu) => {
  "use strict";
  yu.exports = {
    2: "need dictionary",
    /* Z_NEED_DICT       2  */
    1: "stream end",
    /* Z_STREAM_END      1  */
    0: "",
    /* Z_OK              0  */
    "-1": "file error",
    /* Z_ERRNO         (-1) */
    "-2": "stream error",
    /* Z_STREAM_ERROR  (-2) */
    "-3": "data error",
    /* Z_DATA_ERROR    (-3) */
    "-4": "insufficient memory",
    /* Z_MEM_ERROR     (-4) */
    "-5": "buffer error",
    /* Z_BUF_ERROR     (-5) */
    "-6": "incompatible version"
    /* Z_VERSION_ERROR (-6) */
  };
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/deflate.js
var Ru = Ye((Kt) => {
  "use strict";
  var tt = rr(), Ft = mu(), wu = $a(), mr = es(), op = Ei(), Jr = 0, ip = 1, ap = 3, xr = 4, bu = 5, Gt = 0, xu = 1, wt = -2, sp = -3, ts = -5, lp = -1, up = 1, zi = 2, fp = 3, cp = 4, dp = 0, hp = 2, Wi = 8, pp = 9, mp = 15, vp = 8, gp = 29, yp = 256, ns = yp + 1 + gp, bp = 30, xp = 19, Fp = 2 * ns + 1, wp = 15, de = 3, yr = 258, It = yr + de + 1, Sp = 32, Ui = 42, os = 69, Mi = 73, Bi = 91, ji = 103, Zr = 113, bo = 666, Ue = 1, xo = 2, Yr = 3, Cn = 4, Dp = 3;
  function br(e, t) {
    return e.msg = op[t], t;
  }
  function Fu(e) {
    return (e << 1) - (e > 4 ? 9 : 0);
  }
  function gr(e) {
    for (var t = e.length; --t >= 0; )
      e[t] = 0;
  }
  function vr(e) {
    var t = e.state, r = t.pending;
    r > e.avail_out && (r = e.avail_out), r !== 0 && (tt.arraySet(e.output, t.pending_buf, t.pending_out, r, e.next_out), e.next_out += r, t.pending_out += r, e.total_out += r, e.avail_out -= r, t.pending -= r, t.pending === 0 && (t.pending_out = 0));
  }
  function Ke(e, t) {
    Ft._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, vr(e.strm);
  }
  function pe(e, t) {
    e.pending_buf[e.pending++] = t;
  }
  function yo(e, t) {
    e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
  }
  function Pp(e, t, r, n) {
    var o = e.avail_in;
    return o > n && (o = n), o === 0 ? 0 : (e.avail_in -= o, tt.arraySet(t, e.input, e.next_in, o, r), e.state.wrap === 1 ? e.adler = wu(e.adler, t, o, r) : e.state.wrap === 2 && (e.adler = mr(e.adler, t, o, r)), e.next_in += o, e.total_in += o, o);
  }
  function Su(e, t) {
    var r = e.max_chain_length, n = e.strstart, o, i, a = e.prev_length, s = e.nice_match, u = e.strstart > e.w_size - It ? e.strstart - (e.w_size - It) : 0, l = e.window, f = e.w_mask, c = e.prev, d = e.strstart + yr, p = l[n + a - 1], h = l[n + a];
    e.prev_length >= e.good_match && (r >>= 2), s > e.lookahead && (s = e.lookahead);
    do
      if (o = t, !(l[o + a] !== h || l[o + a - 1] !== p || l[o] !== l[n] || l[++o] !== l[n + 1])) {
        n += 2, o++;
        do
          ;
        while (l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && l[++n] === l[++o] && n < d);
        if (i = yr - (d - n), n = d - yr, i > a) {
          if (e.match_start = t, a = i, i >= s)
            break;
          p = l[n + a - 1], h = l[n + a];
        }
      }
    while ((t = c[t & f]) > u && --r !== 0);
    return a <= e.lookahead ? a : e.lookahead;
  }
  function Qr(e) {
    var t = e.w_size, r, n, o, i, a;
    do {
      if (i = e.window_size - e.lookahead - e.strstart, e.strstart >= t + (t - It)) {
        tt.arraySet(e.window, e.window, t, t, 0), e.match_start -= t, e.strstart -= t, e.block_start -= t, n = e.hash_size, r = n;
        do
          o = e.head[--r], e.head[r] = o >= t ? o - t : 0;
        while (--n);
        n = t, r = n;
        do
          o = e.prev[--r], e.prev[r] = o >= t ? o - t : 0;
        while (--n);
        i += t;
      }
      if (e.strm.avail_in === 0)
        break;
      if (n = Pp(e.strm, e.window, e.strstart + e.lookahead, i), e.lookahead += n, e.lookahead + e.insert >= de)
        for (a = e.strstart - e.insert, e.ins_h = e.window[a], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[a + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[a + de - 1]) & e.hash_mask, e.prev[a & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = a, a++, e.insert--, !(e.lookahead + e.insert < de)); )
          ;
    } while (e.lookahead < It && e.strm.avail_in !== 0);
  }
  function Tp(e, t) {
    var r = 65535;
    for (r > e.pending_buf_size - 5 && (r = e.pending_buf_size - 5); ; ) {
      if (e.lookahead <= 1) {
        if (Qr(e), e.lookahead === 0 && t === Jr)
          return Ue;
        if (e.lookahead === 0)
          break;
      }
      e.strstart += e.lookahead, e.lookahead = 0;
      var n = e.block_start + r;
      if ((e.strstart === 0 || e.strstart >= n) && (e.lookahead = e.strstart - n, e.strstart = n, Ke(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - It && (Ke(e, !1), e.strm.avail_out === 0))
        return Ue;
    }
    return e.insert = 0, t === xr ? (Ke(e, !0), e.strm.avail_out === 0 ? Yr : Cn) : (e.strstart > e.block_start && (Ke(e, !1), e.strm.avail_out === 0), Ue);
  }
  function rs(e, t) {
    for (var r, n; ; ) {
      if (e.lookahead < It) {
        if (Qr(e), e.lookahead < It && t === Jr)
          return Ue;
        if (e.lookahead === 0)
          break;
      }
      if (r = 0, e.lookahead >= de && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + de - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - It && (e.match_length = Su(e, r)), e.match_length >= de)
        if (n = Ft._tr_tally(e, e.strstart - e.match_start, e.match_length - de), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= de) {
          e.match_length--;
          do
            e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + de - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
          while (--e.match_length !== 0);
          e.strstart++;
        } else
          e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
      else
        n = Ft._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
      if (n && (Ke(e, !1), e.strm.avail_out === 0))
        return Ue;
    }
    return e.insert = e.strstart < de - 1 ? e.strstart : de - 1, t === xr ? (Ke(e, !0), e.strm.avail_out === 0 ? Yr : Cn) : e.last_lit && (Ke(e, !1), e.strm.avail_out === 0) ? Ue : xo;
  }
  function Tn(e, t) {
    for (var r, n, o; ; ) {
      if (e.lookahead < It) {
        if (Qr(e), e.lookahead < It && t === Jr)
          return Ue;
        if (e.lookahead === 0)
          break;
      }
      if (r = 0, e.lookahead >= de && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + de - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = de - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - It && (e.match_length = Su(e, r), e.match_length <= 5 && (e.strategy === up || e.match_length === de && e.strstart - e.match_start > 4096) && (e.match_length = de - 1)), e.prev_length >= de && e.match_length <= e.prev_length) {
        o = e.strstart + e.lookahead - de, n = Ft._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - de), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
        do
          ++e.strstart <= o && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + de - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
        while (--e.prev_length !== 0);
        if (e.match_available = 0, e.match_length = de - 1, e.strstart++, n && (Ke(e, !1), e.strm.avail_out === 0))
          return Ue;
      } else if (e.match_available) {
        if (n = Ft._tr_tally(e, 0, e.window[e.strstart - 1]), n && Ke(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0)
          return Ue;
      } else
        e.match_available = 1, e.strstart++, e.lookahead--;
    }
    return e.match_available && (n = Ft._tr_tally(e, 0, e.window[e.strstart - 1]), e.match_available = 0), e.insert = e.strstart < de - 1 ? e.strstart : de - 1, t === xr ? (Ke(e, !0), e.strm.avail_out === 0 ? Yr : Cn) : e.last_lit && (Ke(e, !1), e.strm.avail_out === 0) ? Ue : xo;
  }
  function Rp(e, t) {
    for (var r, n, o, i, a = e.window; ; ) {
      if (e.lookahead <= yr) {
        if (Qr(e), e.lookahead <= yr && t === Jr)
          return Ue;
        if (e.lookahead === 0)
          break;
      }
      if (e.match_length = 0, e.lookahead >= de && e.strstart > 0 && (o = e.strstart - 1, n = a[o], n === a[++o] && n === a[++o] && n === a[++o])) {
        i = e.strstart + yr;
        do
          ;
        while (n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && o < i);
        e.match_length = yr - (i - o), e.match_length > e.lookahead && (e.match_length = e.lookahead);
      }
      if (e.match_length >= de ? (r = Ft._tr_tally(e, 1, e.match_length - de), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = Ft._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (Ke(e, !1), e.strm.avail_out === 0))
        return Ue;
    }
    return e.insert = 0, t === xr ? (Ke(e, !0), e.strm.avail_out === 0 ? Yr : Cn) : e.last_lit && (Ke(e, !1), e.strm.avail_out === 0) ? Ue : xo;
  }
  function Cp(e, t) {
    for (var r; ; ) {
      if (e.lookahead === 0 && (Qr(e), e.lookahead === 0)) {
        if (t === Jr)
          return Ue;
        break;
      }
      if (e.match_length = 0, r = Ft._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (Ke(e, !1), e.strm.avail_out === 0))
        return Ue;
    }
    return e.insert = 0, t === xr ? (Ke(e, !0), e.strm.avail_out === 0 ? Yr : Cn) : e.last_lit && (Ke(e, !1), e.strm.avail_out === 0) ? Ue : xo;
  }
  function qt(e, t, r, n, o) {
    this.good_length = e, this.max_lazy = t, this.nice_length = r, this.max_chain = n, this.func = o;
  }
  var Rn;
  Rn = [
    /*      good lazy nice chain */
    new qt(0, 0, 0, 0, Tp),
    /* 0 store only */
    new qt(4, 4, 8, 4, rs),
    /* 1 max speed, no lazy matches */
    new qt(4, 5, 16, 8, rs),
    /* 2 */
    new qt(4, 6, 32, 32, rs),
    /* 3 */
    new qt(4, 4, 16, 16, Tn),
    /* 4 lazy matches */
    new qt(8, 16, 32, 32, Tn),
    /* 5 */
    new qt(8, 16, 128, 128, Tn),
    /* 6 */
    new qt(8, 32, 128, 256, Tn),
    /* 7 */
    new qt(32, 128, 258, 1024, Tn),
    /* 8 */
    new qt(32, 258, 258, 4096, Tn)
    /* 9 max compression */
  ];
  function Ap(e) {
    e.window_size = 2 * e.w_size, gr(e.head), e.max_lazy_match = Rn[e.level].max_lazy, e.good_match = Rn[e.level].good_length, e.nice_match = Rn[e.level].nice_length, e.max_chain_length = Rn[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = de - 1, e.match_available = 0, e.ins_h = 0;
  }
  function Op() {
    this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Wi, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new tt.Buf16(Fp * 2), this.dyn_dtree = new tt.Buf16((2 * bp + 1) * 2), this.bl_tree = new tt.Buf16((2 * xp + 1) * 2), gr(this.dyn_ltree), gr(this.dyn_dtree), gr(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new tt.Buf16(wp + 1), this.heap = new tt.Buf16(2 * ns + 1), gr(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new tt.Buf16(2 * ns + 1), gr(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
  }
  function Du(e) {
    var t;
    return !e || !e.state ? br(e, wt) : (e.total_in = e.total_out = 0, e.data_type = hp, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? Ui : Zr, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = Jr, Ft._tr_init(t), Gt);
  }
  function Pu(e) {
    var t = Du(e);
    return t === Gt && Ap(e.state), t;
  }
  function kp(e, t) {
    return !e || !e.state || e.state.wrap !== 2 ? wt : (e.state.gzhead = t, Gt);
  }
  function Tu(e, t, r, n, o, i) {
    if (!e)
      return wt;
    var a = 1;
    if (t === lp && (t = 6), n < 0 ? (a = 0, n = -n) : n > 15 && (a = 2, n -= 16), o < 1 || o > pp || r !== Wi || n < 8 || n > 15 || t < 0 || t > 9 || i < 0 || i > cp)
      return br(e, wt);
    n === 8 && (n = 9);
    var s = new Op();
    return e.state = s, s.strm = e, s.wrap = a, s.gzhead = null, s.w_bits = n, s.w_size = 1 << s.w_bits, s.w_mask = s.w_size - 1, s.hash_bits = o + 7, s.hash_size = 1 << s.hash_bits, s.hash_mask = s.hash_size - 1, s.hash_shift = ~~((s.hash_bits + de - 1) / de), s.window = new tt.Buf8(s.w_size * 2), s.head = new tt.Buf16(s.hash_size), s.prev = new tt.Buf16(s.w_size), s.lit_bufsize = 1 << o + 6, s.pending_buf_size = s.lit_bufsize * 4, s.pending_buf = new tt.Buf8(s.pending_buf_size), s.d_buf = 1 * s.lit_bufsize, s.l_buf = 3 * s.lit_bufsize, s.level = t, s.strategy = i, s.method = r, Pu(e);
  }
  function Np(e, t) {
    return Tu(e, t, Wi, mp, vp, dp);
  }
  function Ip(e, t) {
    var r, n, o, i;
    if (!e || !e.state || t > bu || t < 0)
      return e ? br(e, wt) : wt;
    if (n = e.state, !e.output || !e.input && e.avail_in !== 0 || n.status === bo && t !== xr)
      return br(e, e.avail_out === 0 ? ts : wt);
    if (n.strm = e, r = n.last_flush, n.last_flush = t, n.status === Ui)
      if (n.wrap === 2)
        e.adler = 0, pe(n, 31), pe(n, 139), pe(n, 8), n.gzhead ? (pe(
          n,
          (n.gzhead.text ? 1 : 0) + (n.gzhead.hcrc ? 2 : 0) + (n.gzhead.extra ? 4 : 0) + (n.gzhead.name ? 8 : 0) + (n.gzhead.comment ? 16 : 0)
        ), pe(n, n.gzhead.time & 255), pe(n, n.gzhead.time >> 8 & 255), pe(n, n.gzhead.time >> 16 & 255), pe(n, n.gzhead.time >> 24 & 255), pe(n, n.level === 9 ? 2 : n.strategy >= zi || n.level < 2 ? 4 : 0), pe(n, n.gzhead.os & 255), n.gzhead.extra && n.gzhead.extra.length && (pe(n, n.gzhead.extra.length & 255), pe(n, n.gzhead.extra.length >> 8 & 255)), n.gzhead.hcrc && (e.adler = mr(e.adler, n.pending_buf, n.pending, 0)), n.gzindex = 0, n.status = os) : (pe(n, 0), pe(n, 0), pe(n, 0), pe(n, 0), pe(n, 0), pe(n, n.level === 9 ? 2 : n.strategy >= zi || n.level < 2 ? 4 : 0), pe(n, Dp), n.status = Zr);
      else {
        var a = Wi + (n.w_bits - 8 << 4) << 8, s = -1;
        n.strategy >= zi || n.level < 2 ? s = 0 : n.level < 6 ? s = 1 : n.level === 6 ? s = 2 : s = 3, a |= s << 6, n.strstart !== 0 && (a |= Sp), a += 31 - a % 31, n.status = Zr, yo(n, a), n.strstart !== 0 && (yo(n, e.adler >>> 16), yo(n, e.adler & 65535)), e.adler = 1;
      }
    if (n.status === os)
      if (n.gzhead.extra) {
        for (o = n.pending; n.gzindex < (n.gzhead.extra.length & 65535) && !(n.pending === n.pending_buf_size && (n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), vr(e), o = n.pending, n.pending === n.pending_buf_size)); )
          pe(n, n.gzhead.extra[n.gzindex] & 255), n.gzindex++;
        n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), n.gzindex === n.gzhead.extra.length && (n.gzindex = 0, n.status = Mi);
      } else
        n.status = Mi;
    if (n.status === Mi)
      if (n.gzhead.name) {
        o = n.pending;
        do {
          if (n.pending === n.pending_buf_size && (n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), vr(e), o = n.pending, n.pending === n.pending_buf_size)) {
            i = 1;
            break;
          }
          n.gzindex < n.gzhead.name.length ? i = n.gzhead.name.charCodeAt(n.gzindex++) & 255 : i = 0, pe(n, i);
        } while (i !== 0);
        n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), i === 0 && (n.gzindex = 0, n.status = Bi);
      } else
        n.status = Bi;
    if (n.status === Bi)
      if (n.gzhead.comment) {
        o = n.pending;
        do {
          if (n.pending === n.pending_buf_size && (n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), vr(e), o = n.pending, n.pending === n.pending_buf_size)) {
            i = 1;
            break;
          }
          n.gzindex < n.gzhead.comment.length ? i = n.gzhead.comment.charCodeAt(n.gzindex++) & 255 : i = 0, pe(n, i);
        } while (i !== 0);
        n.gzhead.hcrc && n.pending > o && (e.adler = mr(e.adler, n.pending_buf, n.pending - o, o)), i === 0 && (n.status = ji);
      } else
        n.status = ji;
    if (n.status === ji && (n.gzhead.hcrc ? (n.pending + 2 > n.pending_buf_size && vr(e), n.pending + 2 <= n.pending_buf_size && (pe(n, e.adler & 255), pe(n, e.adler >> 8 & 255), e.adler = 0, n.status = Zr)) : n.status = Zr), n.pending !== 0) {
      if (vr(e), e.avail_out === 0)
        return n.last_flush = -1, Gt;
    } else if (e.avail_in === 0 && Fu(t) <= Fu(r) && t !== xr)
      return br(e, ts);
    if (n.status === bo && e.avail_in !== 0)
      return br(e, ts);
    if (e.avail_in !== 0 || n.lookahead !== 0 || t !== Jr && n.status !== bo) {
      var u = n.strategy === zi ? Cp(n, t) : n.strategy === fp ? Rp(n, t) : Rn[n.level].func(n, t);
      if ((u === Yr || u === Cn) && (n.status = bo), u === Ue || u === Yr)
        return e.avail_out === 0 && (n.last_flush = -1), Gt;
      if (u === xo && (t === ip ? Ft._tr_align(n) : t !== bu && (Ft._tr_stored_block(n, 0, 0, !1), t === ap && (gr(n.head), n.lookahead === 0 && (n.strstart = 0, n.block_start = 0, n.insert = 0))), vr(e), e.avail_out === 0))
        return n.last_flush = -1, Gt;
    }
    return t !== xr ? Gt : n.wrap <= 0 ? xu : (n.wrap === 2 ? (pe(n, e.adler & 255), pe(n, e.adler >> 8 & 255), pe(n, e.adler >> 16 & 255), pe(n, e.adler >> 24 & 255), pe(n, e.total_in & 255), pe(n, e.total_in >> 8 & 255), pe(n, e.total_in >> 16 & 255), pe(n, e.total_in >> 24 & 255)) : (yo(n, e.adler >>> 16), yo(n, e.adler & 65535)), vr(e), n.wrap > 0 && (n.wrap = -n.wrap), n.pending !== 0 ? Gt : xu);
  }
  function Ep(e) {
    var t;
    return !e || !e.state ? wt : (t = e.state.status, t !== Ui && t !== os && t !== Mi && t !== Bi && t !== ji && t !== Zr && t !== bo ? br(e, wt) : (e.state = null, t === Zr ? br(e, sp) : Gt));
  }
  function zp(e, t) {
    var r = t.length, n, o, i, a, s, u, l, f;
    if (!e || !e.state || (n = e.state, a = n.wrap, a === 2 || a === 1 && n.status !== Ui || n.lookahead))
      return wt;
    for (a === 1 && (e.adler = wu(e.adler, t, r, 0)), n.wrap = 0, r >= n.w_size && (a === 0 && (gr(n.head), n.strstart = 0, n.block_start = 0, n.insert = 0), f = new tt.Buf8(n.w_size), tt.arraySet(f, t, r - n.w_size, n.w_size, 0), t = f, r = n.w_size), s = e.avail_in, u = e.next_in, l = e.input, e.avail_in = r, e.next_in = 0, e.input = t, Qr(n); n.lookahead >= de; ) {
      o = n.strstart, i = n.lookahead - (de - 1);
      do
        n.ins_h = (n.ins_h << n.hash_shift ^ n.window[o + de - 1]) & n.hash_mask, n.prev[o & n.w_mask] = n.head[n.ins_h], n.head[n.ins_h] = o, o++;
      while (--i);
      n.strstart = o, n.lookahead = de - 1, Qr(n);
    }
    return n.strstart += n.lookahead, n.block_start = n.strstart, n.insert = n.lookahead, n.lookahead = 0, n.match_length = n.prev_length = de - 1, n.match_available = 0, e.next_in = u, e.input = l, e.avail_in = s, n.wrap = a, Gt;
  }
  Kt.deflateInit = Np;
  Kt.deflateInit2 = Tu;
  Kt.deflateReset = Pu;
  Kt.deflateResetKeep = Du;
  Kt.deflateSetHeader = kp;
  Kt.deflate = Ip;
  Kt.deflateEnd = Ep;
  Kt.deflateSetDictionary = zp;
  Kt.deflateInfo = "pako deflate (from Nodeca project)";
});

// ../mnt/lc-pdf/node_modules/pako/lib/utils/strings.js
var is = Ye((An) => {
  "use strict";
  var Li = rr(), Cu = !0, Au = !0;
  try {
    String.fromCharCode.apply(null, [0]);
  } catch {
    Cu = !1;
  }
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch {
    Au = !1;
  }
  var Fo = new Li.Buf8(256);
  for (or = 0; or < 256; or++)
    Fo[or] = or >= 252 ? 6 : or >= 248 ? 5 : or >= 240 ? 4 : or >= 224 ? 3 : or >= 192 ? 2 : 1;
  var or;
  Fo[254] = Fo[254] = 1;
  An.string2buf = function(e) {
    var t, r, n, o, i, a = e.length, s = 0;
    for (o = 0; o < a; o++)
      r = e.charCodeAt(o), (r & 64512) === 55296 && o + 1 < a && (n = e.charCodeAt(o + 1), (n & 64512) === 56320 && (r = 65536 + (r - 55296 << 10) + (n - 56320), o++)), s += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
    for (t = new Li.Buf8(s), i = 0, o = 0; i < s; o++)
      r = e.charCodeAt(o), (r & 64512) === 55296 && o + 1 < a && (n = e.charCodeAt(o + 1), (n & 64512) === 56320 && (r = 65536 + (r - 55296 << 10) + (n - 56320), o++)), r < 128 ? t[i++] = r : r < 2048 ? (t[i++] = 192 | r >>> 6, t[i++] = 128 | r & 63) : r < 65536 ? (t[i++] = 224 | r >>> 12, t[i++] = 128 | r >>> 6 & 63, t[i++] = 128 | r & 63) : (t[i++] = 240 | r >>> 18, t[i++] = 128 | r >>> 12 & 63, t[i++] = 128 | r >>> 6 & 63, t[i++] = 128 | r & 63);
    return t;
  };
  function Ou(e, t) {
    if (t < 65534 && (e.subarray && Au || !e.subarray && Cu))
      return String.fromCharCode.apply(null, Li.shrinkBuf(e, t));
    for (var r = "", n = 0; n < t; n++)
      r += String.fromCharCode(e[n]);
    return r;
  }
  An.buf2binstring = function(e) {
    return Ou(e, e.length);
  };
  An.binstring2buf = function(e) {
    for (var t = new Li.Buf8(e.length), r = 0, n = t.length; r < n; r++)
      t[r] = e.charCodeAt(r);
    return t;
  };
  An.buf2string = function(e, t) {
    var r, n, o, i, a = t || e.length, s = new Array(a * 2);
    for (n = 0, r = 0; r < a; ) {
      if (o = e[r++], o < 128) {
        s[n++] = o;
        continue;
      }
      if (i = Fo[o], i > 4) {
        s[n++] = 65533, r += i - 1;
        continue;
      }
      for (o &= i === 2 ? 31 : i === 3 ? 15 : 7; i > 1 && r < a; )
        o = o << 6 | e[r++] & 63, i--;
      if (i > 1) {
        s[n++] = 65533;
        continue;
      }
      o < 65536 ? s[n++] = o : (o -= 65536, s[n++] = 55296 | o >> 10 & 1023, s[n++] = 56320 | o & 1023);
    }
    return Ou(s, n);
  };
  An.utf8border = function(e, t) {
    var r;
    for (t = t || e.length, t > e.length && (t = e.length), r = t - 1; r >= 0 && (e[r] & 192) === 128; )
      r--;
    return r < 0 || r === 0 ? t : r + Fo[e[r]] > t ? r : t;
  };
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/zstream.js
var as = Ye((Zy, ku) => {
  "use strict";
  function Mp() {
    this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
  }
  ku.exports = Mp;
});

// ../mnt/lc-pdf/node_modules/pako/lib/deflate.js
var zu = Ye((Do) => {
  "use strict";
  var wo = Ru(), So = rr(), ls = is(), us = Ei(), Bp = as(), Eu = Object.prototype.toString, jp = 0, ss = 4, On = 0, Nu = 1, Iu = 2, Wp = -1, Up = 0, Lp = 8;
  function _r(e) {
    if (!(this instanceof _r)) return new _r(e);
    this.options = So.assign({
      level: Wp,
      method: Lp,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: Up,
      to: ""
    }, e || {});
    var t = this.options;
    t.raw && t.windowBits > 0 ? t.windowBits = -t.windowBits : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new Bp(), this.strm.avail_out = 0;
    var r = wo.deflateInit2(
      this.strm,
      t.level,
      t.method,
      t.windowBits,
      t.memLevel,
      t.strategy
    );
    if (r !== On)
      throw new Error(us[r]);
    if (t.header && wo.deflateSetHeader(this.strm, t.header), t.dictionary) {
      var n;
      if (typeof t.dictionary == "string" ? n = ls.string2buf(t.dictionary) : Eu.call(t.dictionary) === "[object ArrayBuffer]" ? n = new Uint8Array(t.dictionary) : n = t.dictionary, r = wo.deflateSetDictionary(this.strm, n), r !== On)
        throw new Error(us[r]);
      this._dict_set = !0;
    }
  }
  _r.prototype.push = function(e, t) {
    var r = this.strm, n = this.options.chunkSize, o, i;
    if (this.ended)
      return !1;
    i = t === ~~t ? t : t === !0 ? ss : jp, typeof e == "string" ? r.input = ls.string2buf(e) : Eu.call(e) === "[object ArrayBuffer]" ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;
    do {
      if (r.avail_out === 0 && (r.output = new So.Buf8(n), r.next_out = 0, r.avail_out = n), o = wo.deflate(r, i), o !== Nu && o !== On)
        return this.onEnd(o), this.ended = !0, !1;
      (r.avail_out === 0 || r.avail_in === 0 && (i === ss || i === Iu)) && (this.options.to === "string" ? this.onData(ls.buf2binstring(So.shrinkBuf(r.output, r.next_out))) : this.onData(So.shrinkBuf(r.output, r.next_out)));
    } while ((r.avail_in > 0 || r.avail_out === 0) && o !== Nu);
    return i === ss ? (o = wo.deflateEnd(this.strm), this.onEnd(o), this.ended = !0, o === On) : (i === Iu && (this.onEnd(On), r.avail_out = 0), !0);
  };
  _r.prototype.onData = function(e) {
    this.chunks.push(e);
  };
  _r.prototype.onEnd = function(e) {
    e === On && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = So.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
  };
  function fs(e, t) {
    var r = new _r(t);
    if (r.push(e, !0), r.err)
      throw r.msg || us[r.err];
    return r.result;
  }
  function Vp(e, t) {
    return t = t || {}, t.raw = !0, fs(e, t);
  }
  function Hp(e, t) {
    return t = t || {}, t.gzip = !0, fs(e, t);
  }
  Do.Deflate = _r;
  Do.deflate = fs;
  Do.deflateRaw = Vp;
  Do.gzip = Hp;
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/inffast.js
var Bu = Ye((Qy, Mu) => {
  "use strict";
  var Vi = 30, qp = 12;
  Mu.exports = function(t, r) {
    var n, o, i, a, s, u, l, f, c, d, p, h, g, b, y, w, D, S, x, P, C, T, A, z, O;
    n = t.state, o = t.next_in, z = t.input, i = o + (t.avail_in - 5), a = t.next_out, O = t.output, s = a - (r - t.avail_out), u = a + (t.avail_out - 257), l = n.dmax, f = n.wsize, c = n.whave, d = n.wnext, p = n.window, h = n.hold, g = n.bits, b = n.lencode, y = n.distcode, w = (1 << n.lenbits) - 1, D = (1 << n.distbits) - 1;
    e:
      do {
        g < 15 && (h += z[o++] << g, g += 8, h += z[o++] << g, g += 8), S = b[h & w];
        t:
          for (; ; ) {
            if (x = S >>> 24, h >>>= x, g -= x, x = S >>> 16 & 255, x === 0)
              O[a++] = S & 65535;
            else if (x & 16) {
              P = S & 65535, x &= 15, x && (g < x && (h += z[o++] << g, g += 8), P += h & (1 << x) - 1, h >>>= x, g -= x), g < 15 && (h += z[o++] << g, g += 8, h += z[o++] << g, g += 8), S = y[h & D];
              r:
                for (; ; ) {
                  if (x = S >>> 24, h >>>= x, g -= x, x = S >>> 16 & 255, x & 16) {
                    if (C = S & 65535, x &= 15, g < x && (h += z[o++] << g, g += 8, g < x && (h += z[o++] << g, g += 8)), C += h & (1 << x) - 1, C > l) {
                      t.msg = "invalid distance too far back", n.mode = Vi;
                      break e;
                    }
                    if (h >>>= x, g -= x, x = a - s, C > x) {
                      if (x = C - x, x > c && n.sane) {
                        t.msg = "invalid distance too far back", n.mode = Vi;
                        break e;
                      }
                      if (T = 0, A = p, d === 0) {
                        if (T += f - x, x < P) {
                          P -= x;
                          do
                            O[a++] = p[T++];
                          while (--x);
                          T = a - C, A = O;
                        }
                      } else if (d < x) {
                        if (T += f + d - x, x -= d, x < P) {
                          P -= x;
                          do
                            O[a++] = p[T++];
                          while (--x);
                          if (T = 0, d < P) {
                            x = d, P -= x;
                            do
                              O[a++] = p[T++];
                            while (--x);
                            T = a - C, A = O;
                          }
                        }
                      } else if (T += d - x, x < P) {
                        P -= x;
                        do
                          O[a++] = p[T++];
                        while (--x);
                        T = a - C, A = O;
                      }
                      for (; P > 2; )
                        O[a++] = A[T++], O[a++] = A[T++], O[a++] = A[T++], P -= 3;
                      P && (O[a++] = A[T++], P > 1 && (O[a++] = A[T++]));
                    } else {
                      T = a - C;
                      do
                        O[a++] = O[T++], O[a++] = O[T++], O[a++] = O[T++], P -= 3;
                      while (P > 2);
                      P && (O[a++] = O[T++], P > 1 && (O[a++] = O[T++]));
                    }
                  } else if ((x & 64) === 0) {
                    S = y[(S & 65535) + (h & (1 << x) - 1)];
                    continue r;
                  } else {
                    t.msg = "invalid distance code", n.mode = Vi;
                    break e;
                  }
                  break;
                }
            } else if ((x & 64) === 0) {
              S = b[(S & 65535) + (h & (1 << x) - 1)];
              continue t;
            } else if (x & 32) {
              n.mode = qp;
              break e;
            } else {
              t.msg = "invalid literal/length code", n.mode = Vi;
              break e;
            }
            break;
          }
      } while (o < i && a < u);
    P = g >> 3, o -= P, g -= P << 3, h &= (1 << g) - 1, t.next_in = o, t.next_out = a, t.avail_in = o < i ? 5 + (i - o) : 5 - (o - i), t.avail_out = a < u ? 257 + (u - a) : 257 - (a - u), n.hold = h, n.bits = g;
  };
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/inftrees.js
var qu = Ye((Jy, Hu) => {
  "use strict";
  var ju = rr(), kn = 15, Wu = 852, Uu = 592, Lu = 0, cs = 1, Vu = 2, Gp = [
    /* Length codes 257..285 base */
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ], Kp = [
    /* Length codes 257..285 extra */
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    72,
    78
  ], Xp = [
    /* Distance codes 0..29 base */
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ], Zp = [
    /* Distance codes 0..29 extra */
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ];
  Hu.exports = function(t, r, n, o, i, a, s, u) {
    var l = u.bits, f = 0, c = 0, d = 0, p = 0, h = 0, g = 0, b = 0, y = 0, w = 0, D = 0, S, x, P, C, T, A = null, z = 0, O, I = new ju.Buf16(kn + 1), U = new ju.Buf16(kn + 1), E = null, Z = 0, ae, G, ge;
    for (f = 0; f <= kn; f++)
      I[f] = 0;
    for (c = 0; c < o; c++)
      I[r[n + c]]++;
    for (h = l, p = kn; p >= 1 && I[p] === 0; p--)
      ;
    if (h > p && (h = p), p === 0)
      return i[a++] = 1 << 24 | 64 << 16 | 0, i[a++] = 1 << 24 | 64 << 16 | 0, u.bits = 1, 0;
    for (d = 1; d < p && I[d] === 0; d++)
      ;
    for (h < d && (h = d), y = 1, f = 1; f <= kn; f++)
      if (y <<= 1, y -= I[f], y < 0)
        return -1;
    if (y > 0 && (t === Lu || p !== 1))
      return -1;
    for (U[1] = 0, f = 1; f < kn; f++)
      U[f + 1] = U[f] + I[f];
    for (c = 0; c < o; c++)
      r[n + c] !== 0 && (s[U[r[n + c]]++] = c);
    if (t === Lu ? (A = E = s, O = 19) : t === cs ? (A = Gp, z -= 257, E = Kp, Z -= 257, O = 256) : (A = Xp, E = Zp, O = -1), D = 0, c = 0, f = d, T = a, g = h, b = 0, P = -1, w = 1 << h, C = w - 1, t === cs && w > Wu || t === Vu && w > Uu)
      return 1;
    for (; ; ) {
      ae = f - b, s[c] < O ? (G = 0, ge = s[c]) : s[c] > O ? (G = E[Z + s[c]], ge = A[z + s[c]]) : (G = 96, ge = 0), S = 1 << f - b, x = 1 << g, d = x;
      do
        x -= S, i[T + (D >> b) + x] = ae << 24 | G << 16 | ge | 0;
      while (x !== 0);
      for (S = 1 << f - 1; D & S; )
        S >>= 1;
      if (S !== 0 ? (D &= S - 1, D += S) : D = 0, c++, --I[f] === 0) {
        if (f === p)
          break;
        f = r[n + s[c]];
      }
      if (f > h && (D & C) !== P) {
        for (b === 0 && (b = h), T += d, g = f - b, y = 1 << g; g + b < p && (y -= I[g + b], !(y <= 0)); )
          g++, y <<= 1;
        if (w += 1 << g, t === cs && w > Wu || t === Vu && w > Uu)
          return 1;
        P = D & C, i[P] = h << 24 | g << 16 | T - a | 0;
      }
    }
    return D !== 0 && (i[T + D] = f - b << 24 | 64 << 16 | 0), u.bits = h, 0;
  };
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/inflate.js
var Tf = Ye((Et) => {
  "use strict";
  var pt = rr(), gs = $a(), Xt = es(), Yp = Bu(), Po = qu(), Qp = 0, gf = 1, yf = 2, Gu = 4, Jp = 5, Hi = 6, $r = 0, _p = 1, $p = 2, St = -2, bf = -3, ys = -4, e0 = -5, Ku = 8, xf = 1, Xu = 2, Zu = 3, Yu = 4, Qu = 5, Ju = 6, _u = 7, $u = 8, ef = 9, tf = 10, Ki = 11, ir = 12, ds = 13, rf = 14, hs = 15, nf = 16, of = 17, af = 18, sf = 19, qi = 20, Gi = 21, lf = 22, uf = 23, ff = 24, cf = 25, df = 26, ps = 27, hf = 28, pf = 29, De = 30, bs = 31, t0 = 32, r0 = 852, n0 = 592, o0 = 15, i0 = o0;
  function mf(e) {
    return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
  }
  function a0() {
    this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new pt.Buf16(320), this.work = new pt.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
  }
  function Ff(e) {
    var t;
    return !e || !e.state ? St : (t = e.state, e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = t.wrap & 1), t.mode = xf, t.last = 0, t.havedict = 0, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new pt.Buf32(r0), t.distcode = t.distdyn = new pt.Buf32(n0), t.sane = 1, t.back = -1, $r);
  }
  function wf(e) {
    var t;
    return !e || !e.state ? St : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, Ff(e));
  }
  function Sf(e, t) {
    var r, n;
    return !e || !e.state || (n = e.state, t < 0 ? (r = 0, t = -t) : (r = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? St : (n.window !== null && n.wbits !== t && (n.window = null), n.wrap = r, n.wbits = t, wf(e));
  }
  function Df(e, t) {
    var r, n;
    return e ? (n = new a0(), e.state = n, n.window = null, r = Sf(e, t), r !== $r && (e.state = null), r) : St;
  }
  function s0(e) {
    return Df(e, i0);
  }
  var vf = !0, ms, vs;
  function l0(e) {
    if (vf) {
      var t;
      for (ms = new pt.Buf32(512), vs = new pt.Buf32(32), t = 0; t < 144; )
        e.lens[t++] = 8;
      for (; t < 256; )
        e.lens[t++] = 9;
      for (; t < 280; )
        e.lens[t++] = 7;
      for (; t < 288; )
        e.lens[t++] = 8;
      for (Po(gf, e.lens, 0, 288, ms, 0, e.work, { bits: 9 }), t = 0; t < 32; )
        e.lens[t++] = 5;
      Po(yf, e.lens, 0, 32, vs, 0, e.work, { bits: 5 }), vf = !1;
    }
    e.lencode = ms, e.lenbits = 9, e.distcode = vs, e.distbits = 5;
  }
  function Pf(e, t, r, n) {
    var o, i = e.state;
    return i.window === null && (i.wsize = 1 << i.wbits, i.wnext = 0, i.whave = 0, i.window = new pt.Buf8(i.wsize)), n >= i.wsize ? (pt.arraySet(i.window, t, r - i.wsize, i.wsize, 0), i.wnext = 0, i.whave = i.wsize) : (o = i.wsize - i.wnext, o > n && (o = n), pt.arraySet(i.window, t, r - n, o, i.wnext), n -= o, n ? (pt.arraySet(i.window, t, r - n, n, 0), i.wnext = n, i.whave = i.wsize) : (i.wnext += o, i.wnext === i.wsize && (i.wnext = 0), i.whave < i.wsize && (i.whave += o))), 0;
  }
  function u0(e, t) {
    var r, n, o, i, a, s, u, l, f, c, d, p, h, g, b = 0, y, w, D, S, x, P, C, T, A = new pt.Buf8(4), z, O, I = (
      /* permutation of code lengths */
      [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
    );
    if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0)
      return St;
    r = e.state, r.mode === ir && (r.mode = ds), a = e.next_out, o = e.output, u = e.avail_out, i = e.next_in, n = e.input, s = e.avail_in, l = r.hold, f = r.bits, c = s, d = u, T = $r;
    e:
      for (; ; )
        switch (r.mode) {
          case xf:
            if (r.wrap === 0) {
              r.mode = ds;
              break;
            }
            for (; f < 16; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if (r.wrap & 2 && l === 35615) {
              r.check = 0, A[0] = l & 255, A[1] = l >>> 8 & 255, r.check = Xt(r.check, A, 2, 0), l = 0, f = 0, r.mode = Xu;
              break;
            }
            if (r.flags = 0, r.head && (r.head.done = !1), !(r.wrap & 1) || /* check if zlib header allowed */
            (((l & 255) << 8) + (l >> 8)) % 31) {
              e.msg = "incorrect header check", r.mode = De;
              break;
            }
            if ((l & 15) !== Ku) {
              e.msg = "unknown compression method", r.mode = De;
              break;
            }
            if (l >>>= 4, f -= 4, C = (l & 15) + 8, r.wbits === 0)
              r.wbits = C;
            else if (C > r.wbits) {
              e.msg = "invalid window size", r.mode = De;
              break;
            }
            r.dmax = 1 << C, e.adler = r.check = 1, r.mode = l & 512 ? tf : ir, l = 0, f = 0;
            break;
          case Xu:
            for (; f < 16; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if (r.flags = l, (r.flags & 255) !== Ku) {
              e.msg = "unknown compression method", r.mode = De;
              break;
            }
            if (r.flags & 57344) {
              e.msg = "unknown header flags set", r.mode = De;
              break;
            }
            r.head && (r.head.text = l >> 8 & 1), r.flags & 512 && (A[0] = l & 255, A[1] = l >>> 8 & 255, r.check = Xt(r.check, A, 2, 0)), l = 0, f = 0, r.mode = Zu;
          /* falls through */
          case Zu:
            for (; f < 32; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            r.head && (r.head.time = l), r.flags & 512 && (A[0] = l & 255, A[1] = l >>> 8 & 255, A[2] = l >>> 16 & 255, A[3] = l >>> 24 & 255, r.check = Xt(r.check, A, 4, 0)), l = 0, f = 0, r.mode = Yu;
          /* falls through */
          case Yu:
            for (; f < 16; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            r.head && (r.head.xflags = l & 255, r.head.os = l >> 8), r.flags & 512 && (A[0] = l & 255, A[1] = l >>> 8 & 255, r.check = Xt(r.check, A, 2, 0)), l = 0, f = 0, r.mode = Qu;
          /* falls through */
          case Qu:
            if (r.flags & 1024) {
              for (; f < 16; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              r.length = l, r.head && (r.head.extra_len = l), r.flags & 512 && (A[0] = l & 255, A[1] = l >>> 8 & 255, r.check = Xt(r.check, A, 2, 0)), l = 0, f = 0;
            } else r.head && (r.head.extra = null);
            r.mode = Ju;
          /* falls through */
          case Ju:
            if (r.flags & 1024 && (p = r.length, p > s && (p = s), p && (r.head && (C = r.head.extra_len - r.length, r.head.extra || (r.head.extra = new Array(r.head.extra_len)), pt.arraySet(
              r.head.extra,
              n,
              i,
              // extra field is limited to 65536 bytes
              // - no need for additional size check
              p,
              /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
              C
            )), r.flags & 512 && (r.check = Xt(r.check, n, p, i)), s -= p, i += p, r.length -= p), r.length))
              break e;
            r.length = 0, r.mode = _u;
          /* falls through */
          case _u:
            if (r.flags & 2048) {
              if (s === 0)
                break e;
              p = 0;
              do
                C = n[i + p++], r.head && C && r.length < 65536 && (r.head.name += String.fromCharCode(C));
              while (C && p < s);
              if (r.flags & 512 && (r.check = Xt(r.check, n, p, i)), s -= p, i += p, C)
                break e;
            } else r.head && (r.head.name = null);
            r.length = 0, r.mode = $u;
          /* falls through */
          case $u:
            if (r.flags & 4096) {
              if (s === 0)
                break e;
              p = 0;
              do
                C = n[i + p++], r.head && C && r.length < 65536 && (r.head.comment += String.fromCharCode(C));
              while (C && p < s);
              if (r.flags & 512 && (r.check = Xt(r.check, n, p, i)), s -= p, i += p, C)
                break e;
            } else r.head && (r.head.comment = null);
            r.mode = ef;
          /* falls through */
          case ef:
            if (r.flags & 512) {
              for (; f < 16; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              if (l !== (r.check & 65535)) {
                e.msg = "header crc mismatch", r.mode = De;
                break;
              }
              l = 0, f = 0;
            }
            r.head && (r.head.hcrc = r.flags >> 9 & 1, r.head.done = !0), e.adler = r.check = 0, r.mode = ir;
            break;
          case tf:
            for (; f < 32; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            e.adler = r.check = mf(l), l = 0, f = 0, r.mode = Ki;
          /* falls through */
          case Ki:
            if (r.havedict === 0)
              return e.next_out = a, e.avail_out = u, e.next_in = i, e.avail_in = s, r.hold = l, r.bits = f, $p;
            e.adler = r.check = 1, r.mode = ir;
          /* falls through */
          case ir:
            if (t === Jp || t === Hi)
              break e;
          /* falls through */
          case ds:
            if (r.last) {
              l >>>= f & 7, f -= f & 7, r.mode = ps;
              break;
            }
            for (; f < 3; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            switch (r.last = l & 1, l >>>= 1, f -= 1, l & 3) {
              case 0:
                r.mode = rf;
                break;
              case 1:
                if (l0(r), r.mode = qi, t === Hi) {
                  l >>>= 2, f -= 2;
                  break e;
                }
                break;
              case 2:
                r.mode = of;
                break;
              case 3:
                e.msg = "invalid block type", r.mode = De;
            }
            l >>>= 2, f -= 2;
            break;
          case rf:
            for (l >>>= f & 7, f -= f & 7; f < 32; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if ((l & 65535) !== (l >>> 16 ^ 65535)) {
              e.msg = "invalid stored block lengths", r.mode = De;
              break;
            }
            if (r.length = l & 65535, l = 0, f = 0, r.mode = hs, t === Hi)
              break e;
          /* falls through */
          case hs:
            r.mode = nf;
          /* falls through */
          case nf:
            if (p = r.length, p) {
              if (p > s && (p = s), p > u && (p = u), p === 0)
                break e;
              pt.arraySet(o, n, i, p, a), s -= p, i += p, u -= p, a += p, r.length -= p;
              break;
            }
            r.mode = ir;
            break;
          case of:
            for (; f < 14; ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if (r.nlen = (l & 31) + 257, l >>>= 5, f -= 5, r.ndist = (l & 31) + 1, l >>>= 5, f -= 5, r.ncode = (l & 15) + 4, l >>>= 4, f -= 4, r.nlen > 286 || r.ndist > 30) {
              e.msg = "too many length or distance symbols", r.mode = De;
              break;
            }
            r.have = 0, r.mode = af;
          /* falls through */
          case af:
            for (; r.have < r.ncode; ) {
              for (; f < 3; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              r.lens[I[r.have++]] = l & 7, l >>>= 3, f -= 3;
            }
            for (; r.have < 19; )
              r.lens[I[r.have++]] = 0;
            if (r.lencode = r.lendyn, r.lenbits = 7, z = { bits: r.lenbits }, T = Po(Qp, r.lens, 0, 19, r.lencode, 0, r.work, z), r.lenbits = z.bits, T) {
              e.msg = "invalid code lengths set", r.mode = De;
              break;
            }
            r.have = 0, r.mode = sf;
          /* falls through */
          case sf:
            for (; r.have < r.nlen + r.ndist; ) {
              for (; b = r.lencode[l & (1 << r.lenbits) - 1], y = b >>> 24, w = b >>> 16 & 255, D = b & 65535, !(y <= f); ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              if (D < 16)
                l >>>= y, f -= y, r.lens[r.have++] = D;
              else {
                if (D === 16) {
                  for (O = y + 2; f < O; ) {
                    if (s === 0)
                      break e;
                    s--, l += n[i++] << f, f += 8;
                  }
                  if (l >>>= y, f -= y, r.have === 0) {
                    e.msg = "invalid bit length repeat", r.mode = De;
                    break;
                  }
                  C = r.lens[r.have - 1], p = 3 + (l & 3), l >>>= 2, f -= 2;
                } else if (D === 17) {
                  for (O = y + 3; f < O; ) {
                    if (s === 0)
                      break e;
                    s--, l += n[i++] << f, f += 8;
                  }
                  l >>>= y, f -= y, C = 0, p = 3 + (l & 7), l >>>= 3, f -= 3;
                } else {
                  for (O = y + 7; f < O; ) {
                    if (s === 0)
                      break e;
                    s--, l += n[i++] << f, f += 8;
                  }
                  l >>>= y, f -= y, C = 0, p = 11 + (l & 127), l >>>= 7, f -= 7;
                }
                if (r.have + p > r.nlen + r.ndist) {
                  e.msg = "invalid bit length repeat", r.mode = De;
                  break;
                }
                for (; p--; )
                  r.lens[r.have++] = C;
              }
            }
            if (r.mode === De)
              break;
            if (r.lens[256] === 0) {
              e.msg = "invalid code -- missing end-of-block", r.mode = De;
              break;
            }
            if (r.lenbits = 9, z = { bits: r.lenbits }, T = Po(gf, r.lens, 0, r.nlen, r.lencode, 0, r.work, z), r.lenbits = z.bits, T) {
              e.msg = "invalid literal/lengths set", r.mode = De;
              break;
            }
            if (r.distbits = 6, r.distcode = r.distdyn, z = { bits: r.distbits }, T = Po(yf, r.lens, r.nlen, r.ndist, r.distcode, 0, r.work, z), r.distbits = z.bits, T) {
              e.msg = "invalid distances set", r.mode = De;
              break;
            }
            if (r.mode = qi, t === Hi)
              break e;
          /* falls through */
          case qi:
            r.mode = Gi;
          /* falls through */
          case Gi:
            if (s >= 6 && u >= 258) {
              e.next_out = a, e.avail_out = u, e.next_in = i, e.avail_in = s, r.hold = l, r.bits = f, Yp(e, d), a = e.next_out, o = e.output, u = e.avail_out, i = e.next_in, n = e.input, s = e.avail_in, l = r.hold, f = r.bits, r.mode === ir && (r.back = -1);
              break;
            }
            for (r.back = 0; b = r.lencode[l & (1 << r.lenbits) - 1], y = b >>> 24, w = b >>> 16 & 255, D = b & 65535, !(y <= f); ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if (w && (w & 240) === 0) {
              for (S = y, x = w, P = D; b = r.lencode[P + ((l & (1 << S + x) - 1) >> S)], y = b >>> 24, w = b >>> 16 & 255, D = b & 65535, !(S + y <= f); ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              l >>>= S, f -= S, r.back += S;
            }
            if (l >>>= y, f -= y, r.back += y, r.length = D, w === 0) {
              r.mode = df;
              break;
            }
            if (w & 32) {
              r.back = -1, r.mode = ir;
              break;
            }
            if (w & 64) {
              e.msg = "invalid literal/length code", r.mode = De;
              break;
            }
            r.extra = w & 15, r.mode = lf;
          /* falls through */
          case lf:
            if (r.extra) {
              for (O = r.extra; f < O; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              r.length += l & (1 << r.extra) - 1, l >>>= r.extra, f -= r.extra, r.back += r.extra;
            }
            r.was = r.length, r.mode = uf;
          /* falls through */
          case uf:
            for (; b = r.distcode[l & (1 << r.distbits) - 1], y = b >>> 24, w = b >>> 16 & 255, D = b & 65535, !(y <= f); ) {
              if (s === 0)
                break e;
              s--, l += n[i++] << f, f += 8;
            }
            if ((w & 240) === 0) {
              for (S = y, x = w, P = D; b = r.distcode[P + ((l & (1 << S + x) - 1) >> S)], y = b >>> 24, w = b >>> 16 & 255, D = b & 65535, !(S + y <= f); ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              l >>>= S, f -= S, r.back += S;
            }
            if (l >>>= y, f -= y, r.back += y, w & 64) {
              e.msg = "invalid distance code", r.mode = De;
              break;
            }
            r.offset = D, r.extra = w & 15, r.mode = ff;
          /* falls through */
          case ff:
            if (r.extra) {
              for (O = r.extra; f < O; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              r.offset += l & (1 << r.extra) - 1, l >>>= r.extra, f -= r.extra, r.back += r.extra;
            }
            if (r.offset > r.dmax) {
              e.msg = "invalid distance too far back", r.mode = De;
              break;
            }
            r.mode = cf;
          /* falls through */
          case cf:
            if (u === 0)
              break e;
            if (p = d - u, r.offset > p) {
              if (p = r.offset - p, p > r.whave && r.sane) {
                e.msg = "invalid distance too far back", r.mode = De;
                break;
              }
              p > r.wnext ? (p -= r.wnext, h = r.wsize - p) : h = r.wnext - p, p > r.length && (p = r.length), g = r.window;
            } else
              g = o, h = a - r.offset, p = r.length;
            p > u && (p = u), u -= p, r.length -= p;
            do
              o[a++] = g[h++];
            while (--p);
            r.length === 0 && (r.mode = Gi);
            break;
          case df:
            if (u === 0)
              break e;
            o[a++] = r.length, u--, r.mode = Gi;
            break;
          case ps:
            if (r.wrap) {
              for (; f < 32; ) {
                if (s === 0)
                  break e;
                s--, l |= n[i++] << f, f += 8;
              }
              if (d -= u, e.total_out += d, r.total += d, d && (e.adler = r.check = /*UPDATE(state.check, put - _out, _out);*/
              r.flags ? Xt(r.check, o, d, a - d) : gs(r.check, o, d, a - d)), d = u, (r.flags ? l : mf(l)) !== r.check) {
                e.msg = "incorrect data check", r.mode = De;
                break;
              }
              l = 0, f = 0;
            }
            r.mode = hf;
          /* falls through */
          case hf:
            if (r.wrap && r.flags) {
              for (; f < 32; ) {
                if (s === 0)
                  break e;
                s--, l += n[i++] << f, f += 8;
              }
              if (l !== (r.total & 4294967295)) {
                e.msg = "incorrect length check", r.mode = De;
                break;
              }
              l = 0, f = 0;
            }
            r.mode = pf;
          /* falls through */
          case pf:
            T = _p;
            break e;
          case De:
            T = bf;
            break e;
          case bs:
            return ys;
          case t0:
          /* falls through */
          default:
            return St;
        }
    return e.next_out = a, e.avail_out = u, e.next_in = i, e.avail_in = s, r.hold = l, r.bits = f, (r.wsize || d !== e.avail_out && r.mode < De && (r.mode < ps || t !== Gu)) && Pf(e, e.output, e.next_out, d - e.avail_out) ? (r.mode = bs, ys) : (c -= e.avail_in, d -= e.avail_out, e.total_in += c, e.total_out += d, r.total += d, r.wrap && d && (e.adler = r.check = /*UPDATE(state.check, strm.next_out - _out, _out);*/
    r.flags ? Xt(r.check, o, d, e.next_out - d) : gs(r.check, o, d, e.next_out - d)), e.data_type = r.bits + (r.last ? 64 : 0) + (r.mode === ir ? 128 : 0) + (r.mode === qi || r.mode === hs ? 256 : 0), (c === 0 && d === 0 || t === Gu) && T === $r && (T = e0), T);
  }
  function f0(e) {
    if (!e || !e.state)
      return St;
    var t = e.state;
    return t.window && (t.window = null), e.state = null, $r;
  }
  function c0(e, t) {
    var r;
    return !e || !e.state || (r = e.state, (r.wrap & 2) === 0) ? St : (r.head = t, t.done = !1, $r);
  }
  function d0(e, t) {
    var r = t.length, n, o, i;
    return !e || !e.state || (n = e.state, n.wrap !== 0 && n.mode !== Ki) ? St : n.mode === Ki && (o = 1, o = gs(o, t, r, 0), o !== n.check) ? bf : (i = Pf(e, t, r, r), i ? (n.mode = bs, ys) : (n.havedict = 1, $r));
  }
  Et.inflateReset = wf;
  Et.inflateReset2 = Sf;
  Et.inflateResetKeep = Ff;
  Et.inflateInit = s0;
  Et.inflateInit2 = Df;
  Et.inflate = u0;
  Et.inflateEnd = f0;
  Et.inflateGetHeader = c0;
  Et.inflateSetDictionary = d0;
  Et.inflateInfo = "pako inflate (from Nodeca project)";
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/constants.js
var xs = Ye(($y, Rf) => {
  "use strict";
  Rf.exports = {
    /* Allowed flush values; see deflate() and inflate() below for details */
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    /* Return codes for the compression/decompression functions. Negative values
    * are errors, positive values are used for special but normal events.
    */
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    //Z_MEM_ERROR:     -4,
    Z_BUF_ERROR: -5,
    //Z_VERSION_ERROR: -6,
    /* compression levels */
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    /* Possible values of the data_type field (though see inflate()) */
    Z_BINARY: 0,
    Z_TEXT: 1,
    //Z_ASCII:                1, // = Z_TEXT (deprecated)
    Z_UNKNOWN: 2,
    /* The deflate compression method */
    Z_DEFLATED: 8
    //Z_NULL:                 null // Use -1 or null inline, depending on var type
  };
});

// ../mnt/lc-pdf/node_modules/pako/lib/zlib/gzheader.js
var Af = Ye((eb, Cf) => {
  "use strict";
  function h0() {
    this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
  }
  Cf.exports = h0;
});

// ../mnt/lc-pdf/node_modules/pako/lib/inflate.js
var kf = Ye((Ro) => {
  "use strict";
  var Nn = Tf(), To = rr(), Xi = is(), Ne = xs(), Fs = Ei(), p0 = as(), m0 = Af(), Of = Object.prototype.toString;
  function en(e) {
    if (!(this instanceof en)) return new en(e);
    this.options = To.assign({
      chunkSize: 16384,
      windowBits: 0,
      to: ""
    }, e || {});
    var t = this.options;
    t.raw && t.windowBits >= 0 && t.windowBits < 16 && (t.windowBits = -t.windowBits, t.windowBits === 0 && (t.windowBits = -15)), t.windowBits >= 0 && t.windowBits < 16 && !(e && e.windowBits) && (t.windowBits += 32), t.windowBits > 15 && t.windowBits < 48 && (t.windowBits & 15) === 0 && (t.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new p0(), this.strm.avail_out = 0;
    var r = Nn.inflateInit2(
      this.strm,
      t.windowBits
    );
    if (r !== Ne.Z_OK)
      throw new Error(Fs[r]);
    if (this.header = new m0(), Nn.inflateGetHeader(this.strm, this.header), t.dictionary && (typeof t.dictionary == "string" ? t.dictionary = Xi.string2buf(t.dictionary) : Of.call(t.dictionary) === "[object ArrayBuffer]" && (t.dictionary = new Uint8Array(t.dictionary)), t.raw && (r = Nn.inflateSetDictionary(this.strm, t.dictionary), r !== Ne.Z_OK)))
      throw new Error(Fs[r]);
  }
  en.prototype.push = function(e, t) {
    var r = this.strm, n = this.options.chunkSize, o = this.options.dictionary, i, a, s, u, l, f = !1;
    if (this.ended)
      return !1;
    a = t === ~~t ? t : t === !0 ? Ne.Z_FINISH : Ne.Z_NO_FLUSH, typeof e == "string" ? r.input = Xi.binstring2buf(e) : Of.call(e) === "[object ArrayBuffer]" ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;
    do {
      if (r.avail_out === 0 && (r.output = new To.Buf8(n), r.next_out = 0, r.avail_out = n), i = Nn.inflate(r, Ne.Z_NO_FLUSH), i === Ne.Z_NEED_DICT && o && (i = Nn.inflateSetDictionary(this.strm, o)), i === Ne.Z_BUF_ERROR && f === !0 && (i = Ne.Z_OK, f = !1), i !== Ne.Z_STREAM_END && i !== Ne.Z_OK)
        return this.onEnd(i), this.ended = !0, !1;
      r.next_out && (r.avail_out === 0 || i === Ne.Z_STREAM_END || r.avail_in === 0 && (a === Ne.Z_FINISH || a === Ne.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (s = Xi.utf8border(r.output, r.next_out), u = r.next_out - s, l = Xi.buf2string(r.output, s), r.next_out = u, r.avail_out = n - u, u && To.arraySet(r.output, r.output, s, u, 0), this.onData(l)) : this.onData(To.shrinkBuf(r.output, r.next_out))), r.avail_in === 0 && r.avail_out === 0 && (f = !0);
    } while ((r.avail_in > 0 || r.avail_out === 0) && i !== Ne.Z_STREAM_END);
    return i === Ne.Z_STREAM_END && (a = Ne.Z_FINISH), a === Ne.Z_FINISH ? (i = Nn.inflateEnd(this.strm), this.onEnd(i), this.ended = !0, i === Ne.Z_OK) : (a === Ne.Z_SYNC_FLUSH && (this.onEnd(Ne.Z_OK), r.avail_out = 0), !0);
  };
  en.prototype.onData = function(e) {
    this.chunks.push(e);
  };
  en.prototype.onEnd = function(e) {
    e === Ne.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = To.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
  };
  function ws(e, t) {
    var r = new en(t);
    if (r.push(e, !0), r.err)
      throw r.msg || Fs[r.err];
    return r.result;
  }
  function v0(e, t) {
    return t = t || {}, t.raw = !0, ws(e, t);
  }
  Ro.Inflate = en;
  Ro.inflate = ws;
  Ro.inflateRaw = v0;
  Ro.ungzip = ws;
});

// ../mnt/lc-pdf/node_modules/pako/index.js
var Co = Ye((rb, If) => {
  "use strict";
  var g0 = rr().assign, y0 = zu(), b0 = kf(), x0 = xs(), Nf = {};
  g0(Nf, y0, b0, x0);
  If.exports = Nf;
});

// src/data/extractors.ts
var Ur = {
  root: {
    doNumber: ["doNumber", "do_number", "deliveryOrderNumber", "reference"],
    driver: ["driver", "driverName", "driver_name"],
    date: ["date", "deliveryDate", "delivery_date"],
    notes: ["notes", "remarks"],
    trolleyQty: ["trolleyQty", "trolley_qty", "trolleyQuantity", "trolley_quantity"],
    trolleyIds: ["trolleyIds", "trolley_ids", "trolleyIDs", "trolley_ids"],
    servicing: ["servicing", "servicingType", "servicing_type"],
    totalQuantityUnit: ["totalQuantityUnit", "total_quantity_unit"],
    totalWeight: ["totalWeight", "total_weight"],
    totalWeightUnit: ["totalWeightUnit", "total_weight_unit"]
  },
  company: {
    name: ["company.name", "companyName", "company_name"],
    address: ["company.address", "companyAddress", "company_address"]
  },
  customer: {
    name: ["customer.name", "customerName", "customer_name", "client.name"],
    address: ["customer.address", "customerAddress", "customer_address", "client.address"]
  },
  deliverTo: {
    name: ["deliverTo.name", "deliverToName", "deliver_to_name"],
    address: ["deliverTo.address", "deliverToAddress", "deliver_to_address"]
  },
  items: ["items", "lineItems", "line_items"],
  item: {
    name: ["name", "itemName", "item_name", "description"],
    department: ["department", "dept"],
    quantity: ["quantity", "qty"],
    unit: ["unit", "uom"],
    remarks: ["remarks", "notes"]
  },
  totals: {
    totalLinenItems: [
      "totals.totalLinenItems",
      "totals.totalLineItems",
      "totalLinenItems",
      "totalLineItems"
    ],
    totalLineItems: ["totals.totalLineItems", "totalLineItems"],
    totalQuantity: ["totals.totalQuantity", "totalQuantity", "total_qty"],
    totalQuantityUnit: ["totals.totalQuantityUnit", "totalQuantityUnit"],
    totalWeight: ["totals.totalWeight", "totalWeight", "total_weight"],
    totalWeightUnit: ["totals.totalWeightUnit", "totalWeightUnit", "total_weight_unit"]
  }
}, dr = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    hotelName: ["hotelName", "hotel_name"],
    department: ["department", "dept"],
    taxRate: ["taxRate", "tax_rate", "sstRate", "sst_rate"],
    sstRate: ["sstRate", "sst_rate"],
    taxLabel: ["taxLabel", "tax_label"],
    generatedOn: ["generatedOn", "generated_on"],
    notes: ["notes", "remarks"]
  },
  company: {
    name: ["company.name", "companyName", "company_name"],
    address: ["company.address", "companyAddress", "company_address"]
  },
  period: {
    month: ["period.month", "dateRange.month", "month"],
    from: ["period.from", "dateRange.from", "from", "fromDate", "from_date"],
    to: ["period.to", "dateRange.to", "to", "toDate", "to_date"]
  },
  deliveries: ["deliveries", "days", "deliveryDays", "delivery_days"],
  delivery: {
    date: ["date", "deliveryDate", "delivery_date"],
    deliveryDate: ["deliveryDate", "delivery_date"],
    doNumber: ["doNumber", "do_number", "reference"],
    reference: ["reference", "doNumber", "do_number"]
  },
  items: ["items", "lineItems", "line_items"],
  item: {
    no: ["no", "number", "index"],
    description: ["description", "name", "itemName", "item_name"],
    name: ["name", "description", "itemName", "item_name"],
    unit: ["unit", "uom"],
    servicing: ["servicing"],
    unitPrice: ["unitPrice", "unit_price", "price"],
    quantities: ["quantities", "qtyByDelivery", "qty_by_delivery"],
    totalQty: ["totalQty", "total_qty"],
    billableQty: ["billableQty", "billable_qty"],
    totalValue: ["totalValue", "total_value"]
  },
  summaryOverrides: {
    totalQtyPerDay: ["summaryOverrides.totalQtyPerDay", "summary.totalQtyPerDay"],
    totalValuePerDay: ["summaryOverrides.totalValuePerDay", "summary.totalValuePerDay"],
    taxPerDay: ["summaryOverrides.taxPerDay", "summary.taxPerDay"],
    subtotalPerDay: ["summaryOverrides.subtotalPerDay", "summary.subtotalPerDay"],
    totalQty: ["summaryOverrides.totalQty", "summary.totalQty"],
    billableQty: ["summaryOverrides.billableQty", "summary.billableQty"],
    totalValue: ["summaryOverrides.totalValue", "summary.totalValue"],
    taxTotal: ["summaryOverrides.taxTotal", "summary.taxTotal"],
    subtotalTotal: ["summaryOverrides.subtotalTotal", "summary.subtotalTotal"]
  }
}, Ea = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    hotelName: ["hotelName", "hotel_name"],
    department: ["department", "dept"],
    customer: ["customer", "customer_name", "client.name"],
    generatedOn: ["generatedOn", "generated_on"]
  },
  items: ["items", "lineItems", "line_items"],
  item: {
    customer: ["customer", "customer_name", "client", "client_name"],
    item: ["item", "itemName", "item_name", "name", "description"],
    days31to60: ["days31to60", "days_31_60", "d31to60", "range2"],
    days60plus: ["days60plus", "days_60_plus", "d60plus", "range3"],
    total: ["total", "totalCount", "total_count"]
  }
};
function ch(e, t = {}) {
  let r = { ...Ea.root, ...t.root }, n = t.items ?? Ea.items, o = { ...Ea.item, ...t.item }, i = ve(e, r), a = xt(e, n);
  return Vr({
    ...i,
    items: a.map(
      (s) => ve(s, o)
    )
  });
}
var za = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    hotelName: ["hotelName", "hotel_name"],
    date: ["date", "reportDate", "report_date"],
    generatedOn: ["generatedOn", "generated_on"]
  },
  items: ["Items", "items", "lineItems", "line_items"],
  item: {
    linenType: ["linenType", "linen_type", "name", "description"],
    department: ["department", "dept", "category"],
    LinenIn: ["LinenIn", "linenIn", "linen_in", "in"],
    LinenOut: ["LinenOut", "linenOut", "linen_out", "out"],
    Stock: ["Stock", "stock", "stockLevel", "stock_level"],
    PAR: ["PAR", "par", "parLevel", "par_level"]
  }
};
function dh(e, t = {}) {
  let r = { ...za.root, ...t.root }, n = t.items ?? za.items, o = { ...za.item, ...t.item }, i = ve(e, r), a = xt(e, n);
  return Vr({
    ...i,
    Items: a.map(
      (s) => ve(s, o)
    )
  });
}
var Lr = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    hotelName: ["hotelName", "hotel_name"],
    date: ["date", "reportDate", "report_date", "deliveryDate", "delivery_date"],
    generatedOn: ["generatedOn", "generated_on"],
    currencySymbol: ["currencySymbol", "currency_symbol", "currency"]
  },
  orders: ["orders", "deliveries", "deliveryOrders", "delivery_orders"],
  order: {
    doNumber: ["doNumber", "do_number", "deliveryOrderNumber", "orderNo", "order_no", "reference"],
    quantity: ["quantity", "qty", "totalQty", "total_qty"],
    totalValue: ["totalValue", "total_value", "amount"]
  },
  items: ["items", "lineItems", "line_items"],
  rewashItems: ["rewashItems", "rewash_items", "rewash"],
  item: {
    description: ["description", "name", "itemName", "item_name"],
    department: ["department", "dept", "category"],
    quantity: ["quantity", "qty", "totalQty", "total_qty"],
    unitPrice: ["unitPrice", "unit_price", "price"],
    totalValue: ["totalValue", "total_value", "amount"]
  },
  totals: {
    totalOrders: ["totals.totalOrders", "summary.totalOrders", "totalOrders"],
    totalQty: ["totals.totalQty", "summary.totalQty", "totalQty"],
    totalValue: ["totals.totalValue", "summary.totalValue", "totalValue"],
    ordersTotalQty: ["totals.ordersTotalQty", "summary.ordersTotalQty", "ordersTotalQty"],
    ordersTotalValue: ["totals.ordersTotalValue", "summary.ordersTotalValue", "ordersTotalValue"],
    itemsTotalQty: ["totals.itemsTotalQty", "summary.itemsTotalQty", "itemsTotalQty"],
    itemsTotalValue: ["totals.itemsTotalValue", "summary.itemsTotalValue", "itemsTotalValue"],
    rewashTotalQty: ["totals.rewashTotalQty", "summary.rewashTotalQty", "rewashTotalQty"],
    rewashTotalValue: ["totals.rewashTotalValue", "summary.rewashTotalValue", "rewashTotalValue"]
  }
};
function hh(e, t = {}) {
  let r = { ...Lr.root, ...t.root }, n = { ...Lr.order, ...t.order }, o = { ...Lr.item, ...t.item }, i = {
    ...Lr.totals,
    ...t.totals
  }, a = {
    ...ve(e, r),
    orders: xt(e, t.orders ?? Lr.orders).map(
      (u) => ve(u, n)
    ),
    items: xt(e, t.items ?? Lr.items).map(
      (u) => ve(u, o)
    ),
    rewashItems: xt(e, t.rewashItems ?? Lr.rewashItems).map(
      (u) => ve(u, o)
    )
  }, s = ve(e, i);
  return Object.keys(s).length && (a.totals = s), a;
}
var Pi = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    driver: ["driver", "driverName", "driver_name", "deliveredBy"],
    generatedOn: ["generatedOn", "generated_on"],
    totalGrossWeight: ["totalGrossWeight", "total_gross_weight", "summary.totalGrossWeight"]
  },
  period: {
    month: ["period.month", "dateRange.month", "month"],
    from: ["period.from", "dateRange.from", "from", "fromDate", "from_date"],
    to: ["period.to", "dateRange.to", "to", "toDate", "to_date"]
  },
  items: ["items", "lineItems", "line_items", "deliveries"],
  item: {
    date: ["date", "doDate", "do_date", "deliveryDate", "delivery_date"],
    doNumber: ["doNumber", "do_number", "deliveryOrderNumber", "reference"],
    customer: ["customer", "customerName", "customer_name", "customer.name"],
    deliveredBy: ["deliveredBy", "delivered_by", "driver", "driverName", "driver_name"],
    plNumber: ["plNumber", "pl_number", "packingListNumber", "packing_list_number"],
    trolley: ["trolley", "trolleyId", "trolley_id", "trolleyIds", "trolley_ids"],
    weightIncTrolley: ["weightIncTrolley", "weight_inc_trolley"],
    weight: ["weight", "netWeight", "net_weight"]
  }
};
function ph(e, t = {}) {
  let r = { ...Pi.root, ...t.root }, n = { ...Pi.period, ...t.period }, o = { ...Pi.item, ...t.item }, i = xt(
    e,
    t.items ?? Pi.items
  );
  return Vr({
    ...ve(e, r),
    period: ve(e, n),
    items: i.map((a) => ve(a, o))
  });
}
var io = {
  root: {
    reportTitle: ["reportTitle", "report_title", "title"],
    orderNumber: ["orderNumber", "order_number", "coNumber", "co_number", "reference"],
    hotelName: ["hotelName", "hotel_name", "customerName", "customer_name", "customer.name"],
    generatedOn: ["generatedOn", "generated_on"],
    createdDate: ["createdDate", "created_date", "date_created", "createdAt"],
    createdBy: ["createdBy", "created_by", "user_created"],
    quantity: ["quantity", "totalQty", "total_qty", "summary.quantity"],
    itemsTitle: ["itemsTitle", "items_title"]
  },
  items: ["items", "lineItems", "line_items"],
  rewashItems: ["rewashItems", "rewash_items", "rewash"],
  item: {
    name: ["name", "item", "itemName", "item_name"],
    description: ["description"],
    department: ["department", "dept", "category"],
    quantity: ["quantity", "qty"],
    remarks: ["remarks", "remark", "notes"]
  },
  signature: {
    label: ["signature.label", "signatureLabel"],
    name: ["signature.name", "signatureName", "signature_name"],
    image: ["signature.image", "signatureImage", "signature_image"]
  }
};
function mh(e, t = {}) {
  let r = { ...io.root, ...t.root }, n = { ...io.item, ...t.item }, o = { ...io.signature, ...t.signature }, i = xt(
    e,
    t.items ?? io.items
  ), a = xt(
    e,
    t.rewashItems ?? io.rewashItems
  );
  return Vr({
    ...ve(e, r),
    items: i.map((s) => ve(s, n)),
    rewashItems: a.map((s) => ve(s, n)),
    signature: ve(e, o)
  });
}
function vh(e, t = {}) {
  let r = yh(t), n = ve(e, r.root), o = ve(e, r.company), i = ve(e, r.customer), a = ve(e, r.deliverTo), s = ve(e, r.totals), u = xt(e, r.items);
  return Vr({
    ...n,
    company: o,
    customer: i,
    deliverTo: a,
    totals: s,
    items: u.map(
      (l) => ve(l, r.item)
    )
  });
}
function gh(e, t = {}) {
  let r = bh(t), n = ve(e, r.root), o = ve(e, r.company), i = ve(e, r.period), a = ve(e, r.summaryOverrides), s = xt(e, r.deliveries), u = xt(e, r.items);
  return Vr({
    ...n,
    company: o,
    period: i,
    summaryOverrides: a,
    deliveries: s.map(
      (l) => ve(l, r.delivery)
    ),
    items: u.map(
      (l) => ve(l, r.item)
    )
  });
}
function Ba(e, t) {
  if (!t)
    return;
  if (typeof t == "function")
    return t(e);
  let r = Array.isArray(t) ? t : [t];
  for (let n of r) {
    let o = xh(e, n);
    if (o != null && o !== "")
      return o;
  }
}
function ve(e, t) {
  let r = {};
  return Object.entries(t).forEach(([n, o]) => {
    let i = Ba(e, o);
    i !== void 0 && (r[n] = i);
  }), r;
}
function yh(e) {
  return {
    root: { ...Ur.root, ...e.root },
    company: { ...Ur.company, ...e.company },
    customer: { ...Ur.customer, ...e.customer },
    deliverTo: { ...Ur.deliverTo, ...e.deliverTo },
    items: e.items ?? Ur.items,
    item: { ...Ur.item, ...e.item },
    totals: { ...Ur.totals, ...e.totals }
  };
}
function bh(e) {
  return {
    root: { ...dr.root, ...e.root },
    company: { ...dr.company, ...e.company },
    period: { ...dr.period, ...e.period },
    deliveries: e.deliveries ?? dr.deliveries,
    delivery: { ...dr.delivery, ...e.delivery },
    items: e.items ?? dr.items,
    item: { ...dr.item, ...e.item },
    summaryOverrides: {
      ...dr.summaryOverrides,
      ...e.summaryOverrides
    }
  };
}
function xt(e, t) {
  let r = Ba(e, t);
  return Array.isArray(r) ? r : [];
}
function xh(e, t) {
  return t.split(".").reduce((r, n) => {
    if (!(r == null || typeof r != "object"))
      return r[n];
  }, e);
}
function Vr(e) {
  return Object.entries(e).forEach(([t, r]) => {
    Array.isArray(r) || r && typeof r == "object" && !Object.keys(r).length && delete e[t];
  }), e;
}
var Ma = {
  root: {
    reportTitle: ["reportTitle"],
    days: ["days"],
    totalPerDay: ["totalPerDay"],
    total: ["total"]
  },
  items: ["items"],
  item: {
    item: ["item"],
    torn: ["torn"],
    discard: ["discard"],
    total: ["total"]
  }
};
function Fh(e, t = {}) {
  let r = { ...Ma.root, ...t.root }, n = t.items ?? Ma.items, o = { ...Ma.item, ...t.item }, i = ve(e, r), a = xt(e, n);
  return Vr({
    ...i,
    items: a.map(
      (s) => ve(s, o)
    )
  });
}

// ../mnt/lc-pdf/node_modules/pdf-lib/node_modules/tslib/tslib.es6.js
var ja = function(e, t) {
  return ja = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, n) {
    r.__proto__ = n;
  } || function(r, n) {
    for (var o in n) n.hasOwnProperty(o) && (r[o] = n[o]);
  }, ja(e, t);
};
function R(e, t) {
  ja(e, t);
  function r() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (r.prototype = t.prototype, new r());
}
var Q = function() {
  return Q = Object.assign || function(t) {
    for (var r, n = 1, o = arguments.length; n < o; n++) {
      r = arguments[n];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i]);
    }
    return t;
  }, Q.apply(this, arguments);
};
function wl(e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
}
function V(e, t, r, n) {
  function o(i) {
    return i instanceof r ? i : new r(function(a) {
      a(i);
    });
  }
  return new (r || (r = Promise))(function(i, a) {
    function s(f) {
      try {
        l(n.next(f));
      } catch (c) {
        a(c);
      }
    }
    function u(f) {
      try {
        l(n.throw(f));
      } catch (c) {
        a(c);
      }
    }
    function l(f) {
      f.done ? i(f.value) : o(f.value).then(s, u);
    }
    l((n = n.apply(e, t || [])).next());
  });
}
function H(e, t) {
  var r = { label: 0, sent: function() {
    if (i[0] & 1) throw i[1];
    return i[1];
  }, trys: [], ops: [] }, n, o, i, a;
  return a = { next: s(0), throw: s(1), return: s(2) }, typeof Symbol == "function" && (a[Symbol.iterator] = function() {
    return this;
  }), a;
  function s(l) {
    return function(f) {
      return u([l, f]);
    };
  }
  function u(l) {
    if (n) throw new TypeError("Generator is already executing.");
    for (; r; ) try {
      if (n = 1, o && (i = l[0] & 2 ? o.return : l[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, l[1])).done) return i;
      switch (o = 0, i && (l = [l[0] & 2, i.value]), l[0]) {
        case 0:
        case 1:
          i = l;
          break;
        case 4:
          return r.label++, { value: l[1], done: !1 };
        case 5:
          r.label++, o = l[1], l = [0];
          continue;
        case 7:
          l = r.ops.pop(), r.trys.pop();
          continue;
        default:
          if (i = r.trys, !(i = i.length > 0 && i[i.length - 1]) && (l[0] === 6 || l[0] === 2)) {
            r = 0;
            continue;
          }
          if (l[0] === 3 && (!i || l[1] > i[0] && l[1] < i[3])) {
            r.label = l[1];
            break;
          }
          if (l[0] === 6 && r.label < i[1]) {
            r.label = i[1], i = l;
            break;
          }
          if (i && r.label < i[2]) {
            r.label = i[2], r.ops.push(l);
            break;
          }
          i[2] && r.ops.pop(), r.trys.pop();
          continue;
      }
      l = t.call(e, r);
    } catch (f) {
      l = [6, f], o = 0;
    } finally {
      n = i = 0;
    }
    if (l[0] & 5) throw l[1];
    return { value: l[0] ? l[1] : void 0, done: !0 };
  }
}
function re() {
  for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
  for (var n = Array(e), o = 0, t = 0; t < r; t++)
    for (var i = arguments[t], a = 0, s = i.length; a < s; a++, o++)
      n[o] = i[a];
  return n;
}

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/base64.js
var xn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", so = new Uint8Array(256);
for (ao = 0; ao < xn.length; ao++)
  so[xn.charCodeAt(ao)] = ao;
var ao, Dl = function(e) {
  for (var t = "", r = e.length, n = 0; n < r; n += 3)
    t += xn[e[n] >> 2], t += xn[(e[n] & 3) << 4 | e[n + 1] >> 4], t += xn[(e[n + 1] & 15) << 2 | e[n + 2] >> 6], t += xn[e[n + 2] & 63];
  return r % 3 === 2 ? t = t.substring(0, t.length - 1) + "=" : r % 3 === 1 && (t = t.substring(0, t.length - 2) + "=="), t;
}, Sl = function(e) {
  var t = e.length * 0.75, r = e.length, n, o = 0, i, a, s, u;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  var l = new Uint8Array(t);
  for (n = 0; n < r; n += 4)
    i = so[e.charCodeAt(n)], a = so[e.charCodeAt(n + 1)], s = so[e.charCodeAt(n + 2)], u = so[e.charCodeAt(n + 3)], l[o++] = i << 2 | a >> 4, l[o++] = (a & 15) << 4 | s >> 2, l[o++] = (s & 3) << 6 | u & 63;
  return l;
}, wh = /^(data)?:?([\w\/\+]+)?;?(charset=[\w-]+|base64)?.*,/i, Pl = function(e) {
  var t = e.trim(), r = t.substring(0, 100), n = r.match(wh);
  if (!n)
    return Sl(t);
  var o = n[0], i = t.substring(o.length);
  return Sl(i);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/strings.js
var _ = function(e) {
  return e.charCodeAt(0);
}, Tl = function(e) {
  return e.codePointAt(0);
}, tr = function(e, t) {
  return ht(e.toString(16), t, "0").toUpperCase();
}, hr = function(e) {
  return tr(e, 2);
}, dt = function(e) {
  return String.fromCharCode(e);
}, Rl = function(e) {
  return dt(parseInt(e, 16));
}, ht = function(e, t, r) {
  for (var n = "", o = 0, i = t - e.length; o < i; o++)
    n += r;
  return n + e;
}, xe = function(e, t, r) {
  for (var n = e.length, o = 0; o < n; o++)
    t[r++] = e.charCodeAt(o);
  return n;
};
var Sh = function(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}, Hr = function(e) {
  return e.replace(/\t|\u0085|\u2028|\u2029/g, "    ").replace(/[\b\v]/g, "");
}, Dh = ["\\n", "\\f", "\\r", "\\u000B"];
var Cl = function(e) {
  return /^[\n\f\r\u000B]$/.test(e);
}, Ti = function(e) {
  return e.split(/[\n\f\r\u000B]/);
}, Wa = function(e) {
  return e.replace(/[\n\f\r\u000B]/g, " ");
}, Ua = function(e, t) {
  var r = e.charCodeAt(t), n, o = t + 1, i = 1;
  return (
    // Check if it's the start of a surrogate pair.
    r >= 55296 && r <= 56319 && // high surrogate
    e.length > o && (n = e.charCodeAt(o), n >= 56320 && n <= 57343 && (i = 2)), [e.slice(t, t + i), i]
  );
}, Al = function(e) {
  for (var t = [], r = 0, n = e.length; r < n; ) {
    var o = Ua(e, r), i = o[0], a = o[1];
    t.push(i), r += a;
  }
  return t;
}, Ph = function(e) {
  for (var t = Dh.join("|"), r = ["$"], n = 0, o = e.length; n < o; n++) {
    var i = e[n];
    if (Cl(i))
      throw new TypeError("`wordBreak` must not include " + t);
    r.push(i === "" ? "." : Sh(i));
  }
  var a = r.join("|");
  return new RegExp("(" + t + ")|((.*?)(" + a + "))", "gm");
}, Ol = function(e, t, r, n) {
  for (var o = Ph(t), i = Hr(e).match(o), a = "", s = 0, u = [], l = function() {
    a !== "" && u.push(a), a = "", s = 0;
  }, f = 0, c = i.length; f < c; f++) {
    var d = i[f];
    if (Cl(d))
      l();
    else {
      var p = n(d);
      s + p > r && l(), a += d, s += p;
    }
  }
  return l(), u;
}, Th = /^D:(\d\d\d\d)(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?([+\-Z])?(\d\d)?'?(\d\d)?'?$/, Ri = function(e) {
  var t = e.match(Th);
  if (t) {
    var r = t[1], n = t[2], o = n === void 0 ? "01" : n, i = t[3], a = i === void 0 ? "01" : i, s = t[4], u = s === void 0 ? "00" : s, l = t[5], f = l === void 0 ? "00" : l, c = t[6], d = c === void 0 ? "00" : c, p = t[7], h = p === void 0 ? "Z" : p, g = t[8], b = g === void 0 ? "00" : g, y = t[9], w = y === void 0 ? "00" : y, D = h === "Z" ? "Z" : "" + h + b + ":" + w, S = /* @__PURE__ */ new Date(r + "-" + o + "-" + a + "T" + u + ":" + f + ":" + d + D);
    return S;
  }
}, lo = function(e, t) {
  for (var r, n = 0, o; n < e.length; ) {
    var i = e.substring(n).match(t);
    if (!i)
      return { match: o, pos: n };
    o = i, n += ((r = i.index) !== null && r !== void 0 ? r : 0) + i[0].length;
  }
  return { match: o, pos: n };
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/arrays.js
var Fn = function(e) {
  return e[e.length - 1];
}, Ci = function(e) {
  if (e instanceof Uint8Array)
    return e;
  for (var t = e.length, r = new Uint8Array(t), n = 0; n < t; n++)
    r[n] = e.charCodeAt(n);
  return r;
}, kl = function() {
  for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
  for (var r = e.length, n = [], o = 0; o < r; o++) {
    var i = e[o];
    n[o] = i instanceof Uint8Array ? i : Ci(i);
  }
  for (var a = 0, o = 0; o < r; o++)
    a += e[o].length;
  for (var s = new Uint8Array(a), u = 0, l = 0; l < r; l++)
    for (var f = n[l], c = 0, d = f.length; c < d; c++)
      s[u++] = f[c];
  return s;
}, Nl = function(e) {
  for (var t = 0, r = 0, n = e.length; r < n; r++)
    t += e[r].length;
  for (var o = new Uint8Array(t), i = 0, r = 0, n = e.length; r < n; r++) {
    var a = e[r];
    o.set(a, i), i += a.length;
  }
  return o;
}, Ai = function(e) {
  for (var t = "", r = 0, n = e.length; r < n; r++)
    t += dt(e[r]);
  return t;
}, Il = function(e, t) {
  return e.id - t.id;
}, El = function(e, t) {
  for (var r = [], n = 0, o = e.length; n < o; n++) {
    var i = e[n], a = e[n - 1];
    (n === 0 || t(i) !== t(a)) && r.push(i);
  }
  return r;
}, qr = function(e) {
  for (var t = e.length, r = 0, n = Math.floor(t / 2); r < n; r++) {
    var o = r, i = t - r - 1, a = e[r];
    e[o] = e[i], e[i] = a;
  }
  return e;
}, zl = function(e) {
  for (var t = 0, r = 0, n = e.length; r < n; r++)
    t += e[r];
  return t;
}, Ml = function(e, t) {
  for (var r = new Array(t - e), n = 0, o = r.length; n < o; n++)
    r[n] = e + n;
  return r;
}, Bl = function(e, t) {
  for (var r = new Array(t.length), n = 0, o = t.length; n < o; n++)
    r[n] = e[t[n]];
  return r;
}, jl = function(e) {
  return e instanceof Uint8Array || e instanceof ArrayBuffer || typeof e == "string";
}, wn = function(e) {
  if (typeof e == "string")
    return Pl(e);
  if (e instanceof ArrayBuffer)
    return new Uint8Array(e);
  if (e instanceof Uint8Array)
    return e;
  throw new TypeError("`input` must be one of `string | ArrayBuffer | Uint8Array`");
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/async.js
var Vt = function() {
  return new Promise(function(e) {
    setTimeout(function() {
      return e();
    }, 0);
  });
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/unicode.js
var Ll = function(e, t) {
  t === void 0 && (t = !0);
  var r = [];
  t && r.push(65279);
  for (var n = 0, o = e.length; n < o; ) {
    var i = e.codePointAt(n);
    if (i < 65536)
      r.push(i), n += 1;
    else if (i < 1114112)
      r.push(La(i), Va(i)), n += 2;
    else
      throw new Error("Invalid code point: 0x" + hr(i));
  }
  return new Uint16Array(r);
}, Vl = function(e) {
  return e >= 0 && e <= 65535;
}, Hl = function(e) {
  return e >= 65536 && e <= 1114111;
}, La = function(e) {
  return Math.floor((e - 65536) / 1024) + 55296;
}, Va = function(e) {
  return (e - 65536) % 1024 + 56320;
}, pr;
(function(e) {
  e.BigEndian = "BigEndian", e.LittleEndian = "LittleEndian";
})(pr || (pr = {}));
var uo = "\uFFFD".codePointAt(0), Oi = function(e, t) {
  if (t === void 0 && (t = !0), e.length <= 1)
    return String.fromCodePoint(uo);
  for (var r = t ? Ch(e) : pr.BigEndian, n = t ? 2 : 0, o = []; e.length - n >= 2; ) {
    var i = Ul(e[n++], e[n++], r);
    if (Rh(i))
      if (e.length - n < 2)
        o.push(uo);
      else {
        var a = Ul(e[n++], e[n++], r);
        Wl(a) ? o.push(i, a) : o.push(uo);
      }
    else Wl(i) ? (n += 2, o.push(uo)) : o.push(i);
  }
  return n < e.length && o.push(uo), String.fromCodePoint.apply(String, o);
}, Rh = function(e) {
  return e >= 55296 && e <= 56319;
}, Wl = function(e) {
  return e >= 56320 && e <= 57343;
}, Ul = function(e, t, r) {
  if (r === pr.LittleEndian)
    return t << 8 | e;
  if (r === pr.BigEndian)
    return e << 8 | t;
  throw new Error("Invalid byteOrder: " + r);
}, Ch = function(e) {
  return ql(e) ? pr.BigEndian : Gl(e) ? pr.LittleEndian : pr.BigEndian;
}, ql = function(e) {
  return e[0] === 254 && e[1] === 255;
}, Gl = function(e) {
  return e[0] === 255 && e[1] === 254;
}, ki = function(e) {
  return ql(e) || Gl(e);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/numbers.js
var Kl = function(e) {
  var t = String(e);
  if (Math.abs(e) < 1) {
    var r = parseInt(e.toString().split("e-")[1]);
    if (r) {
      var n = e < 0;
      n && (e *= -1), e *= Math.pow(10, r - 1), t = "0." + new Array(r).join("0") + e.toString().substring(2), n && (t = "-" + t);
    }
  } else {
    var r = parseInt(e.toString().split("+")[1]);
    r > 20 && (r -= 20, e /= Math.pow(10, r), t = e.toString() + new Array(r + 1).join("0"));
  }
  return t;
}, fo = function(e) {
  return Math.ceil(e.toString(2).length / 8);
}, Gr = function(e) {
  for (var t = new Uint8Array(fo(e)), r = 1; r <= t.length; r++)
    t[r - 1] = e >> (t.length - r) * 8;
  return t;
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/errors.js
var Kr = function(e) {
  throw new Error(e);
};

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/utils.js
var zf = Di(Co()), Ef = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Oo = new Uint8Array(256);
for (Ao = 0; Ao < Ef.length; Ao++)
  Oo[Ef.charCodeAt(Ao)] = Ao;
var Ao, F0 = function(e) {
  var t = e.length * 0.75, r = e.length, n, o = 0, i, a, s, u;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  var l = new Uint8Array(t);
  for (n = 0; n < r; n += 4)
    i = Oo[e.charCodeAt(n)], a = Oo[e.charCodeAt(n + 1)], s = Oo[e.charCodeAt(n + 2)], u = Oo[e.charCodeAt(n + 3)], l[o++] = i << 2 | a >> 4, l[o++] = (a & 15) << 4 | s >> 2, l[o++] = (s & 3) << 6 | u & 63;
  return l;
}, w0 = function(e) {
  for (var t = "", r = 0; r < e.length; r++)
    t += String.fromCharCode(e[r]);
  return t;
}, Zi = function(e) {
  return w0(zf.default.inflate(F0(e)));
}, Mf = function(e, t, r) {
  for (var n = "", o = 0, i = t - e.length; o < i; o++)
    n += r;
  return n + e;
};

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Courier-Bold.compressed.json
var Bf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Courier-BoldOblique.compressed.json
var jf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Courier-Oblique.compressed.json
var Wf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Courier.compressed.json
var Uf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Helvetica-Bold.compressed.json
var Lf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Helvetica-BoldOblique.compressed.json
var Vf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Helvetica-Oblique.compressed.json
var Hf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Helvetica.compressed.json
var qf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Times-Bold.compressed.json
var Gf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Times-BoldItalic.compressed.json
var Kf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Times-Italic.compressed.json
var Xf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Times-Roman.compressed.json
var Zf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Symbol.compressed.json
var Yf = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/ZapfDingbats.compressed.json
var Qf = "eJxtmNtu20YQhl+F4FULyMGeD7pz3AY1ChtG7NpFA18w1NomIlECSRcxgrx7SVk7+wOdG8H5OJydf2Z2d5gf9cV+t0v9VK/r+6vXsXlOlbHe28paq229qj/t++m62aXZ4J/m8PRb1z9/baZxefK63Z6eXN5dVMvTCh83u277xr/6kLrnl2XNq7TpXnczuZyabdee98/b2VzM/x4/dd/T5qab2pd6PQ2vaVVfvDRD005puE3Lu7eH1HbN9hTjx4/77/X6y5lcnUmjVzHIVVDicVX/1W/SsO36dLMfu6nb9/X6TAoBD+5euvZbn8axXtuZ36dhPJrVQqgPQoh5hev91LWLkIv94W1Ygq9+aX+tZAx2tfz64284/sblN/rqfLP/mqrbt3FKu7G67Nv9cNgPzZQ2H6rz7bb6vLgZq89pTMO/M/xfEqturJpqSM/d7GJIm2oamk3aNcO3av80O5xh3yyKmm1193ZIT02bqovTKjP+MAf++7zsZvZ3276kYyWWXB0z99S18/PbafPHQ71W4fjn/fxnFO+ZvkrT0LVzTr78qB/+nk38bHM9exgP8zr1z9U7jt6840YW5uSJKcZOCaBBnKgm5mU8MVNYyMwWFvO7Ukagkmgg6sDWQ5yFFqjzUrLEaQ3BEmiwNsMSaZS0vgWfOkPHWQowNeTUc0kumnxZvsgPxlGai6VTGUqAVCTQ6QkWnc77DKEiLktSUBJKqHIQZ86d8gCpHYoiEzMsb1ubYy8vW50DChB5ZhGqrijD0EqUIeiaEHIfCg5Kpuu0ApiToaGPSY0uaQsyr65L2oKi1yFt1PLaQ3lzfXTgXodGoJYzglndSLDMPg1sTPJpQJHJigw0QrGERqD9YhyTOgONQDUyuF1zaxuokc/BW2ztXCMrGZ9WMW1oQZHIXWNBkSCfRZEL5BMUiZw6CzVSFCfUSGZFNjIldoKDkonTKQiJIGzWmFd3BizJJ9SINoLDriOfUCOZS+zg+KGD1qGiLNMLxtJD1/ns00ON6EzyUCM6vbxhoBKaqbG3DFQCNiL1iHccBPV0DHhQH/JW8EW90dkyFKGywCJU0WkVSvSGeiSUODWFFD0HYdPQVoiRgfPMA+/nnRgiAyNYSjpWNQcNSMrtFCUH4ZIRpSCWocFCSuhCEY6hoUClc0WC52BJlCYYLQdhN+hygRRRlo5BKRRLS6oihSqh+ZzzRGG1Mo4Iz1LoP0qsxDGFzk0JE42ji0jCPejomJKCuwil4m5CiRMEUMVSzVLDUstSx1Juc0oVWMpqY295qVltmtWmWW2a1aZZbZrVplltmtWmWW2G1WZYbYbVZlhthtVmWG2G1WZYbYbVZlhtltVmWW2W1WZZbZbVZlltltVmWW2W1QYjQCh7E2aAQHeGhCFgPoNoy8KNb2wxBhmGKBxoUZXlLGsLI6AsftEDHV0wIURVbANLcTKlGGBIKPOAxCmhePCKUwFzAmpDFRQvjA9R06Hq8TONvshgKDCuRAZTXigUxjxNFfKRo3CLhnIJBMFRvMZpqpNBMlQJzGT5WFQMVQI/AikPMIhEU1aDjqJvQwmjSHB05cC9jbYwc5UtAHNLhDw41ha+lEqF4JaH3gmB61SYcqInxTDmQK8v08vjqv4zDf1N0w3Lf4A8/vwPpfK11w==";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Font.js
var B0 = {
  Courier: Uf,
  "Courier-Bold": Bf,
  "Courier-Oblique": Wf,
  "Courier-BoldOblique": jf,
  Helvetica: qf,
  "Helvetica-Bold": Lf,
  "Helvetica-Oblique": Hf,
  "Helvetica-BoldOblique": Vf,
  "Times-Roman": Zf,
  "Times-Bold": Gf,
  "Times-Italic": Xf,
  "Times-BoldItalic": Kf,
  Symbol: Yf,
  ZapfDingbats: Qf
}, tn;
(function(e) {
  e.Courier = "Courier", e.CourierBold = "Courier-Bold", e.CourierOblique = "Courier-Oblique", e.CourierBoldOblique = "Courier-BoldOblique", e.Helvetica = "Helvetica", e.HelveticaBold = "Helvetica-Bold", e.HelveticaOblique = "Helvetica-Oblique", e.HelveticaBoldOblique = "Helvetica-BoldOblique", e.TimesRoman = "Times-Roman", e.TimesRomanBold = "Times-Bold", e.TimesRomanItalic = "Times-Italic", e.TimesRomanBoldItalic = "Times-BoldItalic", e.Symbol = "Symbol", e.ZapfDingbats = "ZapfDingbats";
})(tn || (tn = {}));
var Jf = {}, _f = (
  /** @class */
  (function() {
    function e() {
      var t = this;
      this.getWidthOfGlyph = function(r) {
        return t.CharWidths[r];
      }, this.getXAxisKerningForPair = function(r, n) {
        return (t.KernPairXAmounts[r] || {})[n];
      };
    }
    return e.load = function(t) {
      var r = Jf[t];
      if (r)
        return r;
      var n = Zi(B0[t]), o = Object.assign(new e(), JSON.parse(n));
      return o.CharWidths = o.CharMetrics.reduce(function(i, a) {
        return i[a.N] = a.WX, i;
      }, {}), o.KernPairXAmounts = o.KernPairs.reduce(function(i, a) {
        var s = a[0], u = a[1], l = a[2];
        return i[s] || (i[s] = {}), i[s][u] = l, i;
      }, {}), Jf[t] = o, o;
    }, e;
  })()
);

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/all-encodings.compressed.json
var $f = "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";

// ../mnt/lc-pdf/node_modules/@pdf-lib/standard-fonts/es/Encoding.js
var W0 = Zi($f), Ss = JSON.parse(W0), Ds = (
  /** @class */
  /* @__PURE__ */ (function() {
    function e(t, r) {
      var n = this;
      this.canEncodeUnicodeCodePoint = function(o) {
        return o in n.unicodeMappings;
      }, this.encodeUnicodeCodePoint = function(o) {
        var i = n.unicodeMappings[o];
        if (!i) {
          var a = String.fromCharCode(o), s = "0x" + Mf(o.toString(16), 4, "0"), u = n.name + ' cannot encode "' + a + '" (' + s + ")";
          throw new Error(u);
        }
        return { code: i[0], name: i[1] };
      }, this.name = t, this.supportedCodePoints = Object.keys(r).map(Number).sort(function(o, i) {
        return o - i;
      }), this.unicodeMappings = r;
    }
    return e;
  })()
), ko = {
  Symbol: new Ds("Symbol", Ss.symbol),
  ZapfDingbats: new Ds("ZapfDingbats", Ss.zapfdingbats),
  WinAnsi: new Ds("WinAnsi", Ss.win1252)
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/objects.js
var No = function(e) {
  return Object.keys(e).map(function(t) {
    return e[t];
  });
}, U0 = No(tn), Ps = function(e) {
  return U0.includes(e);
}, Io = function(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/validators.js
var Le = function(e) {
  return "`" + e + "`";
}, L0 = function(e) {
  return "'" + e + "'";
}, ec = function(e) {
  var t = typeof e;
  return t === "string" ? L0(e) : t === "undefined" ? Le(e) : e;
}, V0 = function(e, t, r) {
  for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++) {
    var a = r[o];
    n[o] = ec(a);
  }
  var s = n.join(" or ");
  return Le(t) + " must be one of " + s + ", but was actually " + ec(e);
}, zt = function(e, t, r) {
  Array.isArray(r) || (r = No(r));
  for (var n = 0, o = r.length; n < o; n++)
    if (e === r[n])
      return;
  throw new TypeError(V0(e, t, r));
}, ut = function(e, t, r) {
  Array.isArray(r) || (r = No(r)), zt(e, t, r.concat(void 0));
}, tc = function(e, t, r) {
  Array.isArray(r) || (r = No(r));
  for (var n = 0, o = e.length; n < o; n++)
    zt(e[n], t, r);
}, H0 = function(e) {
  return e === null ? "null" : e === void 0 ? "undefined" : typeof e == "string" ? "string" : isNaN(e) ? "NaN" : typeof e == "number" ? "number" : typeof e == "boolean" ? "boolean" : typeof e == "symbol" ? "symbol" : typeof e == "bigint" ? "bigint" : e.constructor && e.constructor.name ? e.constructor.name : e.name ? e.name : e.constructor ? String(e.constructor) : String(e);
}, q0 = function(e, t) {
  return t === "null" ? e === null : t === "undefined" ? e === void 0 : t === "string" ? typeof e == "string" : t === "number" ? typeof e == "number" && !isNaN(e) : t === "boolean" ? typeof e == "boolean" : t === "symbol" ? typeof e == "symbol" : t === "bigint" ? typeof e == "bigint" : t === Date ? e instanceof Date : t === Array ? e instanceof Array : t === Uint8Array ? e instanceof Uint8Array : t === ArrayBuffer ? e instanceof ArrayBuffer : t === Function ? e instanceof Function : e instanceof t[0];
}, G0 = function(e, t, r) {
  for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++) {
    var a = r[o];
    a === "null" && (n[o] = Le("null")), a === "undefined" && (n[o] = Le("undefined")), a === "string" ? n[o] = Le("string") : a === "number" ? n[o] = Le("number") : a === "boolean" ? n[o] = Le("boolean") : a === "symbol" ? n[o] = Le("symbol") : a === "bigint" ? n[o] = Le("bigint") : a === Array ? n[o] = Le("Array") : a === Uint8Array ? n[o] = Le("Uint8Array") : a === ArrayBuffer ? n[o] = Le("ArrayBuffer") : n[o] = Le(a[1]);
  }
  var s = n.join(" or ");
  return Le(t) + " must be of type " + s + ", but was actually of type " + Le(H0(e));
}, F = function(e, t, r) {
  for (var n = 0, o = r.length; n < o; n++)
    if (q0(e, r[n]))
      return;
  throw new TypeError(G0(e, t, r));
}, k = function(e, t, r) {
  F(e, t, r.concat("undefined"));
}, Yi = function(e, t, r) {
  for (var n = 0, o = e.length; n < o; n++)
    F(e[n], t, r);
}, Qe = function(e, t, r, n) {
  if (F(e, t, ["number"]), F(r, "min", ["number"]), F(n, "max", ["number"]), n = Math.max(r, n), e < r || e > n)
    throw new Error(Le(t) + " must be at least " + r + " and at most " + n + ", but was actually " + e);
}, mt = function(e, t, r, n) {
  F(e, t, ["number", "undefined"]), typeof e == "number" && Qe(e, t, r, n);
}, Qi = function(e, t, r) {
  if (F(e, t, ["number"]), e % r !== 0)
    throw new Error(Le(t) + " must be a multiple of " + r + ", but was actually " + e);
}, rc = function(e, t) {
  if (!Number.isInteger(e))
    throw new Error(Le(t) + " must be an integer, but was actually " + e);
}, Fr = function(e, t) {
  if (![1, 0].includes(Math.sign(e)))
    throw new Error(Le(t) + " must be a positive number or 0, but was actually " + e);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/pdfDocEncoding.js
var ee = new Uint16Array(256);
for (Eo = 0; Eo < 256; Eo++)
  ee[Eo] = Eo;
var Eo;
ee[22] = _("");
ee[24] = _("\u02D8");
ee[25] = _("\u02C7");
ee[26] = _("\u02C6");
ee[27] = _("\u02D9");
ee[28] = _("\u02DD");
ee[29] = _("\u02DB");
ee[30] = _("\u02DA");
ee[31] = _("\u02DC");
ee[127] = _("\uFFFD");
ee[128] = _("\u2022");
ee[129] = _("\u2020");
ee[130] = _("\u2021");
ee[131] = _("\u2026");
ee[132] = _("\u2014");
ee[133] = _("\u2013");
ee[134] = _("\u0192");
ee[135] = _("\u2044");
ee[136] = _("\u2039");
ee[137] = _("\u203A");
ee[138] = _("\u2212");
ee[139] = _("\u2030");
ee[140] = _("\u201E");
ee[141] = _("\u201C");
ee[142] = _("\u201D");
ee[143] = _("\u2018");
ee[144] = _("\u2019");
ee[145] = _("\u201A");
ee[146] = _("\u2122");
ee[147] = _("\uFB01");
ee[148] = _("\uFB02");
ee[149] = _("\u0141");
ee[150] = _("\u0152");
ee[151] = _("\u0160");
ee[152] = _("\u0178");
ee[153] = _("\u017D");
ee[154] = _("\u0131");
ee[155] = _("\u0142");
ee[156] = _("\u0153");
ee[157] = _("\u0161");
ee[158] = _("\u017E");
ee[159] = _("\uFFFD");
ee[160] = _("\u20AC");
ee[173] = _("\uFFFD");
var Ji = function(e) {
  for (var t = new Array(e.length), r = 0, n = e.length; r < n; r++)
    t[r] = ee[e[r]];
  return String.fromCodePoint.apply(String, t);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/Cache.js
var K0 = (
  /** @class */
  (function() {
    function e(t) {
      this.populate = t, this.value = void 0;
    }
    return e.prototype.getValue = function() {
      return this.value;
    }, e.prototype.access = function() {
      return this.value || (this.value = this.populate()), this.value;
    }, e.prototype.invalidate = function() {
      this.value = void 0;
    }, e.populatedBy = function(t) {
      return new e(t);
    }, e;
  })()
), Je = K0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/errors.js
var Xe = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Method " + r + "." + n + "() not implemented";
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var In = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Cannot construct " + r + " - it has a private constructor";
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var rn = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = function(u) {
        var l, f;
        return (l = u?.name) !== null && l !== void 0 ? l : (f = u?.constructor) === null || f === void 0 ? void 0 : f.name;
      }, a = Array.isArray(r) ? r.map(i) : [i(r)], s = "Expected instance of " + a.join(" or ") + ", " + ("but got instance of " + (n && i(n)));
      return o = e.call(this, s) || this, o;
    }
    return t;
  })(Error)
);
var nc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = r + " stream encoding not supported";
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var En = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Cannot call " + r + "." + n + "() more than once";
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var lx = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Missing catalog (ref=" + r + ")";
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var oc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Can't embed page with missing Contents";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var ic = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n, o, i, a = this, s = (i = (o = (n = r?.contructor) === null || n === void 0 ? void 0 : n.name) !== null && o !== void 0 ? o : r?.name) !== null && i !== void 0 ? i : r, u = "Unrecognized stream type: " + s;
      return a = e.call(this, u) || this, a;
    }
    return t;
  })(Error)
);
var ac = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Found mismatched contexts while embedding pages. All pages in the array passed to `PDFDocument.embedPages()` must be from the same document.";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var sc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Attempted to convert PDFArray with " + r + " elements to rectangle, but must have exactly 4 elements.";
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var _i = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'Attempted to convert "' + r + '" to a date, but it does not match the PDF date string format.';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var Ts = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Invalid targetIndex specified: targetIndex=" + r + " must be less than Count=" + n;
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var Rs = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Failed to " + n + " at targetIndex=" + r + " due to corrupt page tree: It is likely that one or more 'Count' entries are invalid";
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var zn = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = this, a = "index should be at least " + n + " and at most " + o + ", but was actually " + r;
      return i = e.call(this, a) || this, i;
    }
    return t;
  })(Error)
);
var Mn = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Attempted to set invalid field value";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var lc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Attempted to select multiple values for single-select field";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var uc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "No /DA (default appearance) entry found for field: " + r;
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var fc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "No Tf operator found for DA of field: " + r;
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var Cs = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Failed to parse number " + ("(line:" + r.line + " col:" + r.column + " offset=" + r.offset + '): "' + n + '"');
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var wr = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Failed to parse PDF document " + ("(line:" + r.line + " col:" + r.column + " offset=" + r.offset + "): " + n);
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var cc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = this, a = "Expected next byte to be " + n + " but it was actually " + o;
      return i = e.call(this, r, a) || this, i;
    }
    return t;
  })(wr)
);
var dc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Failed to parse PDF object starting with the following byte: " + n;
      return o = e.call(this, r, i) || this, o;
    }
    return t;
  })(wr)
);
var hc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Failed to parse invalid PDF object";
      return n = e.call(this, r, o) || this, n;
    }
    return t;
  })(wr)
);
var pc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Failed to parse PDF stream";
      return n = e.call(this, r, o) || this, n;
    }
    return t;
  })(wr)
);
var mc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Failed to parse PDF literal string due to unbalanced parenthesis";
      return n = e.call(this, r, o) || this, n;
    }
    return t;
  })(wr)
);
var vc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Parser stalled";
      return n = e.call(this, r, o) || this, n;
    }
    return t;
  })(wr)
);
var gc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "No PDF header found";
      return n = e.call(this, r, o) || this, n;
    }
    return t;
  })(wr)
);
var yc = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Did not find expected keyword '" + Ai(n) + "'";
      return o = e.call(this, r, i) || this, o;
    }
    return t;
  })(wr)
);

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/CharCodes.js
var As;
(function(e) {
  e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.Newline = 10] = "Newline", e[e.FormFeed = 12] = "FormFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationPoint = 33] = "ExclamationPoint", e[e.Hash = 35] = "Hash", e[e.Percent = 37] = "Percent", e[e.LeftParen = 40] = "LeftParen", e[e.RightParen = 41] = "RightParen", e[e.Plus = 43] = "Plus", e[e.Minus = 45] = "Minus", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.ForwardSlash = 47] = "ForwardSlash", e[e.Zero = 48] = "Zero", e[e.One = 49] = "One", e[e.Two = 50] = "Two", e[e.Three = 51] = "Three", e[e.Four = 52] = "Four", e[e.Five = 53] = "Five", e[e.Six = 54] = "Six", e[e.Seven = 55] = "Seven", e[e.Eight = 56] = "Eight", e[e.Nine = 57] = "Nine", e[e.LessThan = 60] = "LessThan", e[e.GreaterThan = 62] = "GreaterThan", e[e.A = 65] = "A", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.R = 82] = "R", e[e.LeftSquareBracket = 91] = "LeftSquareBracket", e[e.BackSlash = 92] = "BackSlash", e[e.RightSquareBracket = 93] = "RightSquareBracket", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.x = 120] = "x", e[e.LeftCurly = 123] = "LeftCurly", e[e.RightCurly = 125] = "RightCurly", e[e.Tilde = 126] = "Tilde";
})(As || (As = {}));
var v = As;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/PDFContext.js
var Tc = Di(Co());

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/document/PDFHeader.js
var X0 = (
  /** @class */
  (function() {
    function e(t, r) {
      this.major = String(t), this.minor = String(r);
    }
    return e.prototype.toString = function() {
      var t = dt(129);
      return "%PDF-" + this.major + "." + this.minor + `
%` + t + t + t + t;
    }, e.prototype.sizeInBytes = function() {
      return 12 + this.major.length + this.minor.length;
    }, e.prototype.copyBytesInto = function(t, r) {
      var n = r;
      return t[r++] = v.Percent, t[r++] = v.P, t[r++] = v.D, t[r++] = v.F, t[r++] = v.Dash, r += xe(this.major, t, r), t[r++] = v.Period, r += xe(this.minor, t, r), t[r++] = v.Newline, t[r++] = v.Percent, t[r++] = 129, t[r++] = 129, t[r++] = 129, t[r++] = 129, r - n;
    }, e.forVersion = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), ar = X0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFObject.js
var Z0 = (
  /** @class */
  (function() {
    function e() {
    }
    return e.prototype.clone = function(t) {
      throw new Xe(this.constructor.name, "clone");
    }, e.prototype.toString = function() {
      throw new Xe(this.constructor.name, "toString");
    }, e.prototype.sizeInBytes = function() {
      throw new Xe(this.constructor.name, "sizeInBytes");
    }, e.prototype.copyBytesInto = function(t, r) {
      throw new Xe(this.constructor.name, "copyBytesInto");
    }, e;
  })()
), be = Z0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFNumber.js
var Y0 = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.numberValue = r, n.stringValue = Kl(r), n;
    }
    return t.prototype.asNumber = function() {
      return this.numberValue;
    }, t.prototype.value = function() {
      return this.numberValue;
    }, t.prototype.clone = function() {
      return t.of(this.numberValue);
    }, t.prototype.toString = function() {
      return this.stringValue;
    }, t.prototype.sizeInBytes = function() {
      return this.stringValue.length;
    }, t.prototype.copyBytesInto = function(r, n) {
      return n += xe(this.stringValue, r, n), this.stringValue.length;
    }, t.of = function(r) {
      return new t(r);
    }, t;
  })(be)
), B = Y0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFArray.js
var Q0 = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.array = [], n.context = r, n;
    }
    return t.prototype.size = function() {
      return this.array.length;
    }, t.prototype.push = function(r) {
      this.array.push(r);
    }, t.prototype.insert = function(r, n) {
      this.array.splice(r, 0, n);
    }, t.prototype.indexOf = function(r) {
      var n = this.array.indexOf(r);
      return n === -1 ? void 0 : n;
    }, t.prototype.remove = function(r) {
      this.array.splice(r, 1);
    }, t.prototype.set = function(r, n) {
      this.array[r] = n;
    }, t.prototype.get = function(r) {
      return this.array[r];
    }, t.prototype.lookupMaybe = function(r) {
      for (var n, o = [], i = 1; i < arguments.length; i++)
        o[i - 1] = arguments[i];
      return (n = this.context).lookupMaybe.apply(n, re([this.get(r)], o));
    }, t.prototype.lookup = function(r) {
      for (var n, o = [], i = 1; i < arguments.length; i++)
        o[i - 1] = arguments[i];
      return (n = this.context).lookup.apply(n, re([this.get(r)], o));
    }, t.prototype.asRectangle = function() {
      if (this.size() !== 4)
        throw new sc(this.size());
      var r = this.lookup(0, B).asNumber(), n = this.lookup(1, B).asNumber(), o = this.lookup(2, B).asNumber(), i = this.lookup(3, B).asNumber(), a = r, s = n, u = o - r, l = i - n;
      return { x: a, y: s, width: u, height: l };
    }, t.prototype.asArray = function() {
      return this.array.slice();
    }, t.prototype.clone = function(r) {
      for (var n = t.withContext(r || this.context), o = 0, i = this.size(); o < i; o++)
        n.push(this.array[o]);
      return n;
    }, t.prototype.toString = function() {
      for (var r = "[ ", n = 0, o = this.size(); n < o; n++)
        r += this.get(n).toString(), r += " ";
      return r += "]", r;
    }, t.prototype.sizeInBytes = function() {
      for (var r = 3, n = 0, o = this.size(); n < o; n++)
        r += this.get(n).sizeInBytes() + 1;
      return r;
    }, t.prototype.copyBytesInto = function(r, n) {
      var o = n;
      r[n++] = v.LeftSquareBracket, r[n++] = v.Space;
      for (var i = 0, a = this.size(); i < a; i++)
        n += this.get(i).copyBytesInto(r, n), r[n++] = v.Space;
      return r[n++] = v.RightSquareBracket, n - o;
    }, t.prototype.scalePDFNumbers = function(r, n) {
      for (var o = 0, i = this.size(); o < i; o++) {
        var a = this.lookup(o);
        if (a instanceof B) {
          var s = o % 2 === 0 ? r : n;
          this.set(o, B.of(a.asNumber() * s));
        }
      }
    }, t.withContext = function(r) {
      return new t(r);
    }, t;
  })(be)
), Y = Q0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFBool.js
var Os = {}, J0 = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this;
      if (r !== Os)
        throw new In("PDFBool");
      return o = e.call(this) || this, o.value = n, o;
    }
    return t.prototype.asBoolean = function() {
      return this.value;
    }, t.prototype.clone = function() {
      return this;
    }, t.prototype.toString = function() {
      return String(this.value);
    }, t.prototype.sizeInBytes = function() {
      return this.value ? 4 : 5;
    }, t.prototype.copyBytesInto = function(r, n) {
      return this.value ? (r[n++] = v.t, r[n++] = v.r, r[n++] = v.u, r[n++] = v.e, 4) : (r[n++] = v.f, r[n++] = v.a, r[n++] = v.l, r[n++] = v.s, r[n++] = v.e, 5);
    }, t.True = new t(Os, !0), t.False = new t(Os, !1), t;
  })(be)
), sr = J0;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/Delimiters.js
var ft = new Uint8Array(256);
ft[v.LeftParen] = 1;
ft[v.RightParen] = 1;
ft[v.LessThan] = 1;
ft[v.GreaterThan] = 1;
ft[v.LeftSquareBracket] = 1;
ft[v.RightSquareBracket] = 1;
ft[v.LeftCurly] = 1;
ft[v.RightCurly] = 1;
ft[v.ForwardSlash] = 1;
ft[v.Percent] = 1;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/Whitespace.js
var Dt = new Uint8Array(256);
Dt[v.Null] = 1;
Dt[v.Tab] = 1;
Dt[v.Newline] = 1;
Dt[v.FormFeed] = 1;
Dt[v.CarriageReturn] = 1;
Dt[v.Space] = 1;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/Irregular.js
var $i = new Uint8Array(256);
for (Bn = 0, bc = 256; Bn < bc; Bn++)
  $i[Bn] = Dt[Bn] || ft[Bn] ? 1 : 0;
var Bn, bc;
$i[v.Hash] = 1;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFName.js
var _0 = function(e) {
  return e.replace(/#([\dABCDEF]{2})/g, function(t, r) {
    return Rl(r);
  });
}, $0 = function(e) {
  return e >= v.ExclamationPoint && e <= v.Tilde && !$i[e];
}, xc = {}, Fc = /* @__PURE__ */ new Map(), em = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this;
      if (r !== xc)
        throw new In("PDFName");
      o = e.call(this) || this;
      for (var i = "/", a = 0, s = n.length; a < s; a++) {
        var u = n[a], l = _(u);
        i += $0(l) ? u : "#" + hr(l);
      }
      return o.encodedName = i, o;
    }
    return t.prototype.asBytes = function() {
      for (var r = [], n = "", o = !1, i = function(c) {
        c !== void 0 && r.push(c), o = !1;
      }, a = 1, s = this.encodedName.length; a < s; a++) {
        var u = this.encodedName[a], l = _(u), f = this.encodedName[a + 1];
        o ? l >= v.Zero && l <= v.Nine || l >= v.a && l <= v.f || l >= v.A && l <= v.F ? (n += u, (n.length === 2 || !(f >= "0" && f <= "9" || f >= "a" && f <= "f" || f >= "A" && f <= "F")) && (i(parseInt(n, 16)), n = "")) : i(l) : l === v.Hash ? o = !0 : i(l);
      }
      return new Uint8Array(r);
    }, t.prototype.decodeText = function() {
      var r = this.asBytes();
      return String.fromCharCode.apply(String, Array.from(r));
    }, t.prototype.asString = function() {
      return this.encodedName;
    }, t.prototype.value = function() {
      return this.encodedName;
    }, t.prototype.clone = function() {
      return this;
    }, t.prototype.toString = function() {
      return this.encodedName;
    }, t.prototype.sizeInBytes = function() {
      return this.encodedName.length;
    }, t.prototype.copyBytesInto = function(r, n) {
      return n += xe(this.encodedName, r, n), this.encodedName.length;
    }, t.of = function(r) {
      var n = _0(r), o = Fc.get(n);
      return o || (o = new t(xc, n), Fc.set(n, o)), o;
    }, t.Length = t.of("Length"), t.FlateDecode = t.of("FlateDecode"), t.Resources = t.of("Resources"), t.Font = t.of("Font"), t.XObject = t.of("XObject"), t.ExtGState = t.of("ExtGState"), t.Contents = t.of("Contents"), t.Type = t.of("Type"), t.Parent = t.of("Parent"), t.MediaBox = t.of("MediaBox"), t.Page = t.of("Page"), t.Annots = t.of("Annots"), t.TrimBox = t.of("TrimBox"), t.ArtBox = t.of("ArtBox"), t.BleedBox = t.of("BleedBox"), t.CropBox = t.of("CropBox"), t.Rotate = t.of("Rotate"), t.Title = t.of("Title"), t.Author = t.of("Author"), t.Subject = t.of("Subject"), t.Creator = t.of("Creator"), t.Keywords = t.of("Keywords"), t.Producer = t.of("Producer"), t.CreationDate = t.of("CreationDate"), t.ModDate = t.of("ModDate"), t;
  })(be)
), m = em;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFNull.js
var tm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.asNull = function() {
      return null;
    }, t.prototype.clone = function() {
      return this;
    }, t.prototype.toString = function() {
      return "null";
    }, t.prototype.sizeInBytes = function() {
      return 4;
    }, t.prototype.copyBytesInto = function(r, n) {
      return r[n++] = v.n, r[n++] = v.u, r[n++] = v.l, r[n++] = v.l, 4;
    }, t;
  })(be)
), qe = new tm();

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFDict.js
var rm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this) || this;
      return o.dict = r, o.context = n, o;
    }
    return t.prototype.keys = function() {
      return Array.from(this.dict.keys());
    }, t.prototype.values = function() {
      return Array.from(this.dict.values());
    }, t.prototype.entries = function() {
      return Array.from(this.dict.entries());
    }, t.prototype.set = function(r, n) {
      this.dict.set(r, n);
    }, t.prototype.get = function(r, n) {
      n === void 0 && (n = !1);
      var o = this.dict.get(r);
      if (!(o === qe && !n))
        return o;
    }, t.prototype.has = function(r) {
      var n = this.dict.get(r);
      return n !== void 0 && n !== qe;
    }, t.prototype.lookupMaybe = function(r) {
      for (var n, o = [], i = 1; i < arguments.length; i++)
        o[i - 1] = arguments[i];
      var a = o.includes(qe), s = (n = this.context).lookupMaybe.apply(n, re([this.get(r, a)], o));
      if (!(s === qe && !a))
        return s;
    }, t.prototype.lookup = function(r) {
      for (var n, o = [], i = 1; i < arguments.length; i++)
        o[i - 1] = arguments[i];
      var a = o.includes(qe), s = (n = this.context).lookup.apply(n, re([this.get(r, a)], o));
      if (!(s === qe && !a))
        return s;
    }, t.prototype.delete = function(r) {
      return this.dict.delete(r);
    }, t.prototype.asMap = function() {
      return new Map(this.dict);
    }, t.prototype.uniqueKey = function(r) {
      r === void 0 && (r = "");
      for (var n = this.keys(), o = m.of(this.context.addRandomSuffix(r, 10)); n.includes(o); )
        o = m.of(this.context.addRandomSuffix(r, 10));
      return o;
    }, t.prototype.clone = function(r) {
      for (var n = t.withContext(r || this.context), o = this.entries(), i = 0, a = o.length; i < a; i++) {
        var s = o[i], u = s[0], l = s[1];
        n.set(u, l);
      }
      return n;
    }, t.prototype.toString = function() {
      for (var r = `<<
`, n = this.entries(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a[0], u = a[1];
        r += s.toString() + " " + u.toString() + `
`;
      }
      return r += ">>", r;
    }, t.prototype.sizeInBytes = function() {
      for (var r = 5, n = this.entries(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a[0], u = a[1];
        r += s.sizeInBytes() + u.sizeInBytes() + 2;
      }
      return r;
    }, t.prototype.copyBytesInto = function(r, n) {
      var o = n;
      r[n++] = v.LessThan, r[n++] = v.LessThan, r[n++] = v.Newline;
      for (var i = this.entries(), a = 0, s = i.length; a < s; a++) {
        var u = i[a], l = u[0], f = u[1];
        n += l.copyBytesInto(r, n), r[n++] = v.Space, n += f.copyBytesInto(r, n), r[n++] = v.Newline;
      }
      return r[n++] = v.GreaterThan, r[n++] = v.GreaterThan, n - o;
    }, t.withContext = function(r) {
      return new t(/* @__PURE__ */ new Map(), r);
    }, t.fromMapWithContext = function(r, n) {
      return new t(r, n);
    }, t;
  })(be)
), W = rm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFStream.js
var nm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.dict = r, n;
    }
    return t.prototype.clone = function(r) {
      throw new Xe(this.constructor.name, "clone");
    }, t.prototype.getContentsString = function() {
      throw new Xe(this.constructor.name, "getContentsString");
    }, t.prototype.getContents = function() {
      throw new Xe(this.constructor.name, "getContents");
    }, t.prototype.getContentsSize = function() {
      throw new Xe(this.constructor.name, "getContentsSize");
    }, t.prototype.updateDict = function() {
      var r = this.getContentsSize();
      this.dict.set(m.Length, B.of(r));
    }, t.prototype.sizeInBytes = function() {
      return this.updateDict(), this.dict.sizeInBytes() + this.getContentsSize() + 18;
    }, t.prototype.toString = function() {
      this.updateDict();
      var r = this.dict.toString();
      return r += `
stream
`, r += this.getContentsString(), r += `
endstream`, r;
    }, t.prototype.copyBytesInto = function(r, n) {
      this.updateDict();
      var o = n;
      n += this.dict.copyBytesInto(r, n), r[n++] = v.Newline, r[n++] = v.s, r[n++] = v.t, r[n++] = v.r, r[n++] = v.e, r[n++] = v.a, r[n++] = v.m, r[n++] = v.Newline;
      for (var i = this.getContents(), a = 0, s = i.length; a < s; a++)
        r[n++] = i[a];
      return r[n++] = v.Newline, r[n++] = v.e, r[n++] = v.n, r[n++] = v.d, r[n++] = v.s, r[n++] = v.t, r[n++] = v.r, r[n++] = v.e, r[n++] = v.a, r[n++] = v.m, n - o;
    }, t;
  })(be)
), Se = nm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFRawStream.js
var om = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, r) || this;
      return o.contents = n, o;
    }
    return t.prototype.asUint8Array = function() {
      return this.contents.slice();
    }, t.prototype.clone = function(r) {
      return t.of(this.dict.clone(r), this.contents.slice());
    }, t.prototype.getContentsString = function() {
      return Ai(this.contents);
    }, t.prototype.getContents = function() {
      return this.contents;
    }, t.prototype.getContentsSize = function() {
      return this.contents.length;
    }, t.of = function(r, n) {
      return new t(r, n);
    }, t;
  })(Se)
), Zt = om;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFRef.js
var wc = {}, Sc = /* @__PURE__ */ new Map(), im = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = this;
      if (r !== wc)
        throw new In("PDFRef");
      return i = e.call(this) || this, i.objectNumber = n, i.generationNumber = o, i.tag = n + " " + o + " R", i;
    }
    return t.prototype.clone = function() {
      return this;
    }, t.prototype.toString = function() {
      return this.tag;
    }, t.prototype.sizeInBytes = function() {
      return this.tag.length;
    }, t.prototype.copyBytesInto = function(r, n) {
      return n += xe(this.tag, r, n), this.tag.length;
    }, t.of = function(r, n) {
      n === void 0 && (n = 0);
      var o = r + " " + n + " R", i = Sc.get(o);
      return i || (i = new t(wc, r, n), Sc.set(o, i)), i;
    }, t;
  })(be)
), J = im;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/operators/PDFOperator.js
var am = (
  /** @class */
  (function() {
    function e(t, r) {
      this.name = t, this.args = r || [];
    }
    return e.prototype.clone = function(t) {
      for (var r = new Array(this.args.length), n = 0, o = r.length; n < o; n++) {
        var i = this.args[n];
        r[n] = i instanceof be ? i.clone(t) : i;
      }
      return e.of(this.name, r);
    }, e.prototype.toString = function() {
      for (var t = "", r = 0, n = this.args.length; r < n; r++)
        t += String(this.args[r]) + " ";
      return t += this.name, t;
    }, e.prototype.sizeInBytes = function() {
      for (var t = 0, r = 0, n = this.args.length; r < n; r++) {
        var o = this.args[r];
        t += (o instanceof be ? o.sizeInBytes() : o.length) + 1;
      }
      return t += this.name.length, t;
    }, e.prototype.copyBytesInto = function(t, r) {
      for (var n = r, o = 0, i = this.args.length; o < i; o++) {
        var a = this.args[o];
        a instanceof be ? r += a.copyBytesInto(t, r) : r += xe(a, t, r), t[r++] = v.Space;
      }
      return r += xe(this.name, t, r), r - n;
    }, e.of = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), ie = am;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/operators/PDFOperatorNames.js
var ks;
(function(e) {
  e.NonStrokingColor = "sc", e.NonStrokingColorN = "scn", e.NonStrokingColorRgb = "rg", e.NonStrokingColorGray = "g", e.NonStrokingColorCmyk = "k", e.NonStrokingColorspace = "cs", e.StrokingColor = "SC", e.StrokingColorN = "SCN", e.StrokingColorRgb = "RG", e.StrokingColorGray = "G", e.StrokingColorCmyk = "K", e.StrokingColorspace = "CS", e.BeginMarkedContentSequence = "BDC", e.BeginMarkedContent = "BMC", e.EndMarkedContent = "EMC", e.MarkedContentPointWithProps = "DP", e.MarkedContentPoint = "MP", e.DrawObject = "Do", e.ConcatTransformationMatrix = "cm", e.PopGraphicsState = "Q", e.PushGraphicsState = "q", e.SetFlatness = "i", e.SetGraphicsStateParams = "gs", e.SetLineCapStyle = "J", e.SetLineDashPattern = "d", e.SetLineJoinStyle = "j", e.SetLineMiterLimit = "M", e.SetLineWidth = "w", e.SetTextMatrix = "Tm", e.SetRenderingIntent = "ri", e.AppendRectangle = "re", e.BeginInlineImage = "BI", e.BeginInlineImageData = "ID", e.EndInlineImage = "EI", e.ClipEvenOdd = "W*", e.ClipNonZero = "W", e.CloseAndStroke = "s", e.CloseFillEvenOddAndStroke = "b*", e.CloseFillNonZeroAndStroke = "b", e.ClosePath = "h", e.AppendBezierCurve = "c", e.CurveToReplicateFinalPoint = "y", e.CurveToReplicateInitialPoint = "v", e.EndPath = "n", e.FillEvenOddAndStroke = "B*", e.FillEvenOdd = "f*", e.FillNonZeroAndStroke = "B", e.FillNonZero = "f", e.LegacyFillNonZero = "F", e.LineTo = "l", e.MoveTo = "m", e.ShadingFill = "sh", e.StrokePath = "S", e.BeginText = "BT", e.EndText = "ET", e.MoveText = "Td", e.MoveTextSetLeading = "TD", e.NextLine = "T*", e.SetCharacterSpacing = "Tc", e.SetFontAndSize = "Tf", e.SetTextHorizontalScaling = "Tz", e.SetTextLineHeight = "TL", e.SetTextRenderingMode = "Tr", e.SetTextRise = "Ts", e.SetWordSpacing = "Tw", e.ShowText = "Tj", e.ShowTextAdjusted = "TJ", e.ShowTextLine = "'", e.ShowTextLineAndSpace = '"', e.Type3D0 = "d0", e.Type3D1 = "d1", e.BeginCompatibilitySection = "BX", e.EndCompatibilitySection = "EX";
})(ks || (ks = {}));
var le = ks;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFFlateStream.js
var Dc = Di(Co());
var sm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, r) || this;
      return o.computeContents = function() {
        var i = o.getUnencodedContents();
        return o.encode ? Dc.default.deflate(i) : i;
      }, o.encode = n, n && r.set(m.of("Filter"), m.of("FlateDecode")), o.contentsCache = Je.populatedBy(o.computeContents), o;
    }
    return t.prototype.getContents = function() {
      return this.contentsCache.access();
    }, t.prototype.getContentsSize = function() {
      return this.contentsCache.access().length;
    }, t.prototype.getUnencodedContents = function() {
      throw new Xe(this.constructor.name, "getUnencodedContents");
    }, t;
  })(Se)
), nn = sm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFContentStream.js
var lm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      o === void 0 && (o = !0);
      var i = e.call(this, r, o) || this;
      return i.operators = n, i;
    }
    return t.prototype.push = function() {
      for (var r, n = [], o = 0; o < arguments.length; o++)
        n[o] = arguments[o];
      (r = this.operators).push.apply(r, n);
    }, t.prototype.clone = function(r) {
      for (var n = new Array(this.operators.length), o = 0, i = this.operators.length; o < i; o++)
        n[o] = this.operators[o].clone(r);
      var a = this, s = a.dict, u = a.encode;
      return t.of(s.clone(r), n, u);
    }, t.prototype.getContentsString = function() {
      for (var r = "", n = 0, o = this.operators.length; n < o; n++)
        r += this.operators[n] + `
`;
      return r;
    }, t.prototype.getUnencodedContents = function() {
      for (var r = new Uint8Array(this.getUnencodedContentsSize()), n = 0, o = 0, i = this.operators.length; o < i; o++)
        n += this.operators[o].copyBytesInto(r, n), r[n++] = v.Newline;
      return r;
    }, t.prototype.getUnencodedContentsSize = function() {
      for (var r = 0, n = 0, o = this.operators.length; n < o; n++)
        r += this.operators[n].sizeInBytes() + 1;
      return r;
    }, t.of = function(r, n, o) {
      return o === void 0 && (o = !0), new t(r, n, o);
    }, t;
  })(nn)
), lr = lm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/rng.js
var Pc = (
  /** @class */
  (function() {
    function e(t) {
      this.seed = t;
    }
    return e.prototype.nextInt = function() {
      var t = Math.sin(this.seed++) * 1e4;
      return t - Math.floor(t);
    }, e.withSeed = function(t) {
      return new e(t);
    }, e;
  })()
);

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/PDFContext.js
var um = function(e, t) {
  var r = e[0], n = t[0];
  return r.objectNumber - n.objectNumber;
}, fm = (
  /** @class */
  (function() {
    function e() {
      this.largestObjectNumber = 0, this.header = ar.forVersion(1, 7), this.trailerInfo = {}, this.indirectObjects = /* @__PURE__ */ new Map(), this.rng = Pc.withSeed(1);
    }
    return e.prototype.assign = function(t, r) {
      this.indirectObjects.set(t, r), t.objectNumber > this.largestObjectNumber && (this.largestObjectNumber = t.objectNumber);
    }, e.prototype.nextRef = function() {
      return this.largestObjectNumber += 1, J.of(this.largestObjectNumber);
    }, e.prototype.register = function(t) {
      var r = this.nextRef();
      return this.assign(r, t), r;
    }, e.prototype.delete = function(t) {
      return this.indirectObjects.delete(t);
    }, e.prototype.lookupMaybe = function(t) {
      for (var r = [], n = 1; n < arguments.length; n++)
        r[n - 1] = arguments[n];
      var o = r.includes(qe), i = t instanceof J ? this.indirectObjects.get(t) : t;
      if (!(!i || i === qe && !o)) {
        for (var a = 0, s = r.length; a < s; a++) {
          var u = r[a];
          if (u === qe) {
            if (i === qe)
              return i;
          } else if (i instanceof u)
            return i;
        }
        throw new rn(r, i);
      }
    }, e.prototype.lookup = function(t) {
      for (var r = [], n = 1; n < arguments.length; n++)
        r[n - 1] = arguments[n];
      var o = t instanceof J ? this.indirectObjects.get(t) : t;
      if (r.length === 0)
        return o;
      for (var i = 0, a = r.length; i < a; i++) {
        var s = r[i];
        if (s === qe) {
          if (o === qe)
            return o;
        } else if (o instanceof s)
          return o;
      }
      throw new rn(r, o);
    }, e.prototype.getObjectRef = function(t) {
      for (var r = Array.from(this.indirectObjects.entries()), n = 0, o = r.length; n < o; n++) {
        var i = r[n], a = i[0], s = i[1];
        if (s === t)
          return a;
      }
    }, e.prototype.enumerateIndirectObjects = function() {
      return Array.from(this.indirectObjects.entries()).sort(um);
    }, e.prototype.obj = function(t) {
      if (t instanceof be)
        return t;
      if (t == null)
        return qe;
      if (typeof t == "string")
        return m.of(t);
      if (typeof t == "number")
        return B.of(t);
      if (typeof t == "boolean")
        return t ? sr.True : sr.False;
      if (Array.isArray(t)) {
        for (var r = Y.withContext(this), n = 0, o = t.length; n < o; n++)
          r.push(this.obj(t[n]));
        return r;
      } else {
        for (var i = W.withContext(this), a = Object.keys(t), n = 0, o = a.length; n < o; n++) {
          var s = a[n], u = t[s];
          u !== void 0 && i.set(m.of(s), this.obj(u));
        }
        return i;
      }
    }, e.prototype.stream = function(t, r) {
      return r === void 0 && (r = {}), Zt.of(this.obj(r), Ci(t));
    }, e.prototype.flateStream = function(t, r) {
      return r === void 0 && (r = {}), this.stream(Tc.default.deflate(Ci(t)), Q(Q({}, r), { Filter: "FlateDecode" }));
    }, e.prototype.contentStream = function(t, r) {
      return r === void 0 && (r = {}), lr.of(this.obj(r), t);
    }, e.prototype.formXObject = function(t, r) {
      return r === void 0 && (r = {}), this.contentStream(t, Q(Q({ BBox: this.obj([0, 0, 0, 0]), Matrix: this.obj([1, 0, 0, 1, 0, 0]) }, r), { Type: "XObject", Subtype: "Form" }));
    }, e.prototype.getPushGraphicsStateContentStream = function() {
      if (this.pushGraphicsStateContentStreamRef)
        return this.pushGraphicsStateContentStreamRef;
      var t = this.obj({}), r = ie.of(le.PushGraphicsState), n = lr.of(t, [r]);
      return this.pushGraphicsStateContentStreamRef = this.register(n), this.pushGraphicsStateContentStreamRef;
    }, e.prototype.getPopGraphicsStateContentStream = function() {
      if (this.popGraphicsStateContentStreamRef)
        return this.popGraphicsStateContentStreamRef;
      var t = this.obj({}), r = ie.of(le.PopGraphicsState), n = lr.of(t, [r]);
      return this.popGraphicsStateContentStreamRef = this.register(n), this.popGraphicsStateContentStreamRef;
    }, e.prototype.addRandomSuffix = function(t, r) {
      return r === void 0 && (r = 4), t + "-" + Math.floor(this.rng.nextInt() * Math.pow(10, r));
    }, e.create = function() {
      return new e();
    }, e;
  })()
), jn = fm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFPageLeaf.js
var cm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      o === void 0 && (o = !0);
      var i = e.call(this, r, n) || this;
      return i.normalized = !1, i.autoNormalizeCTM = o, i;
    }
    return t.prototype.clone = function(r) {
      for (var n = t.fromMapWithContext(/* @__PURE__ */ new Map(), r || this.context, this.autoNormalizeCTM), o = this.entries(), i = 0, a = o.length; i < a; i++) {
        var s = o[i], u = s[0], l = s[1];
        n.set(u, l);
      }
      return n;
    }, t.prototype.Parent = function() {
      return this.lookupMaybe(m.Parent, W);
    }, t.prototype.Contents = function() {
      return this.lookup(m.of("Contents"));
    }, t.prototype.Annots = function() {
      return this.lookupMaybe(m.Annots, Y);
    }, t.prototype.BleedBox = function() {
      return this.lookupMaybe(m.BleedBox, Y);
    }, t.prototype.TrimBox = function() {
      return this.lookupMaybe(m.TrimBox, Y);
    }, t.prototype.ArtBox = function() {
      return this.lookupMaybe(m.ArtBox, Y);
    }, t.prototype.Resources = function() {
      var r = this.getInheritableAttribute(m.Resources);
      return this.context.lookupMaybe(r, W);
    }, t.prototype.MediaBox = function() {
      var r = this.getInheritableAttribute(m.MediaBox);
      return this.context.lookup(r, Y);
    }, t.prototype.CropBox = function() {
      var r = this.getInheritableAttribute(m.CropBox);
      return this.context.lookupMaybe(r, Y);
    }, t.prototype.Rotate = function() {
      var r = this.getInheritableAttribute(m.Rotate);
      return this.context.lookupMaybe(r, B);
    }, t.prototype.getInheritableAttribute = function(r) {
      var n;
      return this.ascend(function(o) {
        n || (n = o.get(r));
      }), n;
    }, t.prototype.setParent = function(r) {
      this.set(m.Parent, r);
    }, t.prototype.addContentStream = function(r) {
      var n = this.normalizedEntries().Contents || this.context.obj([]);
      this.set(m.Contents, n), n.push(r);
    }, t.prototype.wrapContentStreams = function(r, n) {
      var o = this.Contents();
      return o instanceof Y ? (o.insert(0, r), o.push(n), !0) : !1;
    }, t.prototype.addAnnot = function(r) {
      var n = this.normalizedEntries().Annots;
      n.push(r);
    }, t.prototype.removeAnnot = function(r) {
      var n = this.normalizedEntries().Annots, o = n.indexOf(r);
      o !== void 0 && n.remove(o);
    }, t.prototype.setFontDictionary = function(r, n) {
      var o = this.normalizedEntries().Font;
      o.set(r, n);
    }, t.prototype.newFontDictionaryKey = function(r) {
      var n = this.normalizedEntries().Font;
      return n.uniqueKey(r);
    }, t.prototype.newFontDictionary = function(r, n) {
      var o = this.newFontDictionaryKey(r);
      return this.setFontDictionary(o, n), o;
    }, t.prototype.setXObject = function(r, n) {
      var o = this.normalizedEntries().XObject;
      o.set(r, n);
    }, t.prototype.newXObjectKey = function(r) {
      var n = this.normalizedEntries().XObject;
      return n.uniqueKey(r);
    }, t.prototype.newXObject = function(r, n) {
      var o = this.newXObjectKey(r);
      return this.setXObject(o, n), o;
    }, t.prototype.setExtGState = function(r, n) {
      var o = this.normalizedEntries().ExtGState;
      o.set(r, n);
    }, t.prototype.newExtGStateKey = function(r) {
      var n = this.normalizedEntries().ExtGState;
      return n.uniqueKey(r);
    }, t.prototype.newExtGState = function(r, n) {
      var o = this.newExtGStateKey(r);
      return this.setExtGState(o, n), o;
    }, t.prototype.ascend = function(r) {
      r(this);
      var n = this.Parent();
      n && n.ascend(r);
    }, t.prototype.normalize = function() {
      if (!this.normalized) {
        var r = this.context, n = this.get(m.Contents), o = this.context.lookup(n);
        o instanceof Se && this.set(m.Contents, r.obj([n])), this.autoNormalizeCTM && this.wrapContentStreams(this.context.getPushGraphicsStateContentStream(), this.context.getPopGraphicsStateContentStream());
        var i = this.getInheritableAttribute(m.Resources), a = r.lookupMaybe(i, W) || r.obj({});
        this.set(m.Resources, a);
        var s = a.lookupMaybe(m.Font, W) || r.obj({});
        a.set(m.Font, s);
        var u = a.lookupMaybe(m.XObject, W) || r.obj({});
        a.set(m.XObject, u);
        var l = a.lookupMaybe(m.ExtGState, W) || r.obj({});
        a.set(m.ExtGState, l);
        var f = this.Annots() || r.obj([]);
        this.set(m.Annots, f), this.normalized = !0;
      }
    }, t.prototype.normalizedEntries = function() {
      this.normalize();
      var r = this.Annots(), n = this.Resources(), o = this.Contents();
      return {
        Annots: r,
        Resources: n,
        Contents: o,
        Font: n.lookup(m.Font, W),
        XObject: n.lookup(m.XObject, W),
        ExtGState: n.lookup(m.ExtGState, W)
      };
    }, t.InheritableEntries = [
      "Resources",
      "MediaBox",
      "CropBox",
      "Rotate"
    ], t.withContextAndParent = function(r, n) {
      var o = /* @__PURE__ */ new Map();
      return o.set(m.Type, m.Page), o.set(m.Parent, n), o.set(m.Resources, r.obj({})), o.set(m.MediaBox, r.obj([0, 0, 612, 792])), new t(o, r, !1);
    }, t.fromMapWithContext = function(r, n, o) {
      return o === void 0 && (o = !0), new t(r, n, o);
    }, t;
  })(W)
), rt = cm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/PDFObjectCopier.js
var dm = (
  /** @class */
  (function() {
    function e(t, r) {
      var n = this;
      this.traversedObjects = /* @__PURE__ */ new Map(), this.copy = function(o) {
        return o instanceof rt ? n.copyPDFPage(o) : o instanceof W ? n.copyPDFDict(o) : o instanceof Y ? n.copyPDFArray(o) : o instanceof Se ? n.copyPDFStream(o) : o instanceof J ? n.copyPDFIndirectObject(o) : o.clone();
      }, this.copyPDFPage = function(o) {
        for (var i = o.clone(), a = rt.InheritableEntries, s = 0, u = a.length; s < u; s++) {
          var l = m.of(a[s]), f = i.getInheritableAttribute(l);
          !i.get(l) && f && i.set(l, f);
        }
        return i.delete(m.of("Parent")), n.copyPDFDict(i);
      }, this.copyPDFDict = function(o) {
        if (n.traversedObjects.has(o))
          return n.traversedObjects.get(o);
        var i = o.clone(n.dest);
        n.traversedObjects.set(o, i);
        for (var a = o.entries(), s = 0, u = a.length; s < u; s++) {
          var l = a[s], f = l[0], c = l[1];
          i.set(f, n.copy(c));
        }
        return i;
      }, this.copyPDFArray = function(o) {
        if (n.traversedObjects.has(o))
          return n.traversedObjects.get(o);
        var i = o.clone(n.dest);
        n.traversedObjects.set(o, i);
        for (var a = 0, s = o.size(); a < s; a++) {
          var u = o.get(a);
          i.set(a, n.copy(u));
        }
        return i;
      }, this.copyPDFStream = function(o) {
        if (n.traversedObjects.has(o))
          return n.traversedObjects.get(o);
        var i = o.clone(n.dest);
        n.traversedObjects.set(o, i);
        for (var a = o.dict.entries(), s = 0, u = a.length; s < u; s++) {
          var l = a[s], f = l[0], c = l[1];
          i.dict.set(f, n.copy(c));
        }
        return i;
      }, this.copyPDFIndirectObject = function(o) {
        var i = n.traversedObjects.has(o);
        if (!i) {
          var a = n.dest.nextRef();
          n.traversedObjects.set(o, a);
          var s = n.src.lookup(o);
          if (s) {
            var u = n.copy(s);
            n.dest.assign(a, u);
          }
        }
        return n.traversedObjects.get(o);
      }, this.src = t, this.dest = r;
    }
    return e.for = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), ea = dm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/document/PDFCrossRefSection.js
var hm = (
  /** @class */
  (function() {
    function e(t) {
      this.subsections = t ? [[t]] : [], this.chunkIdx = 0, this.chunkLength = t ? 1 : 0;
    }
    return e.prototype.addEntry = function(t, r) {
      this.append({ ref: t, offset: r, deleted: !1 });
    }, e.prototype.addDeletedEntry = function(t, r) {
      this.append({ ref: t, offset: r, deleted: !0 });
    }, e.prototype.toString = function() {
      for (var t = `xref
`, r = 0, n = this.subsections.length; r < n; r++) {
        var o = this.subsections[r];
        t += o[0].ref.objectNumber + " " + o.length + `
`;
        for (var i = 0, a = o.length; i < a; i++) {
          var s = o[i];
          t += ht(String(s.offset), 10, "0"), t += " ", t += ht(String(s.ref.generationNumber), 5, "0"), t += " ", t += s.deleted ? "f" : "n", t += ` 
`;
        }
      }
      return t;
    }, e.prototype.sizeInBytes = function() {
      for (var t = 5, r = 0, n = this.subsections.length; r < n; r++) {
        var o = this.subsections[r], i = o.length, a = o[0];
        t += 2, t += String(a.ref.objectNumber).length, t += String(i).length, t += 20 * i;
      }
      return t;
    }, e.prototype.copyBytesInto = function(t, r) {
      var n = r;
      return t[r++] = v.x, t[r++] = v.r, t[r++] = v.e, t[r++] = v.f, t[r++] = v.Newline, r += this.copySubsectionsIntoBuffer(this.subsections, t, r), r - n;
    }, e.prototype.copySubsectionsIntoBuffer = function(t, r, n) {
      for (var o = n, i = t.length, a = 0; a < i; a++) {
        var s = this.subsections[a], u = String(s[0].ref.objectNumber);
        n += xe(u, r, n), r[n++] = v.Space;
        var l = String(s.length);
        n += xe(l, r, n), r[n++] = v.Newline, n += this.copyEntriesIntoBuffer(s, r, n);
      }
      return n - o;
    }, e.prototype.copyEntriesIntoBuffer = function(t, r, n) {
      for (var o = t.length, i = 0; i < o; i++) {
        var a = t[i], s = ht(String(a.offset), 10, "0");
        n += xe(s, r, n), r[n++] = v.Space;
        var u = ht(String(a.ref.generationNumber), 5, "0");
        n += xe(u, r, n), r[n++] = v.Space, r[n++] = a.deleted ? v.f : v.n, r[n++] = v.Space, r[n++] = v.Newline;
      }
      return 20 * o;
    }, e.prototype.append = function(t) {
      if (this.chunkLength === 0) {
        this.subsections.push([t]), this.chunkIdx = 0, this.chunkLength = 1;
        return;
      }
      var r = this.subsections[this.chunkIdx], n = r[this.chunkLength - 1];
      t.ref.objectNumber - n.ref.objectNumber > 1 ? (this.subsections.push([t]), this.chunkIdx += 1, this.chunkLength = 1) : (r.push(t), this.chunkLength += 1);
    }, e.create = function() {
      return new e({
        ref: J.of(0, 65535),
        offset: 0,
        deleted: !0
      });
    }, e.createEmpty = function() {
      return new e();
    }, e;
  })()
), zo = hm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/document/PDFTrailer.js
var pm = (
  /** @class */
  (function() {
    function e(t) {
      this.lastXRefOffset = String(t);
    }
    return e.prototype.toString = function() {
      return `startxref
` + this.lastXRefOffset + `
%%EOF`;
    }, e.prototype.sizeInBytes = function() {
      return 16 + this.lastXRefOffset.length;
    }, e.prototype.copyBytesInto = function(t, r) {
      var n = r;
      return t[r++] = v.s, t[r++] = v.t, t[r++] = v.a, t[r++] = v.r, t[r++] = v.t, t[r++] = v.x, t[r++] = v.r, t[r++] = v.e, t[r++] = v.f, t[r++] = v.Newline, r += xe(this.lastXRefOffset, t, r), t[r++] = v.Newline, t[r++] = v.Percent, t[r++] = v.Percent, t[r++] = v.E, t[r++] = v.O, t[r++] = v.F, r - n;
    }, e.forLastCrossRefSectionOffset = function(t) {
      return new e(t);
    }, e;
  })()
), on = pm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/document/PDFTrailerDict.js
var mm = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.toString = function() {
      return `trailer
` + this.dict.toString();
    }, e.prototype.sizeInBytes = function() {
      return 8 + this.dict.sizeInBytes();
    }, e.prototype.copyBytesInto = function(t, r) {
      var n = r;
      return t[r++] = v.t, t[r++] = v.r, t[r++] = v.a, t[r++] = v.i, t[r++] = v.l, t[r++] = v.e, t[r++] = v.r, t[r++] = v.Newline, r += this.dict.copyBytesInto(t, r), r - n;
    }, e.of = function(t) {
      return new e(t);
    }, e;
  })()
), Ns = mm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFObjectStream.js
var vm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      o === void 0 && (o = !0);
      var i = e.call(this, r.obj({}), o) || this;
      return i.objects = n, i.offsets = i.computeObjectOffsets(), i.offsetsString = i.computeOffsetsString(), i.dict.set(m.of("Type"), m.of("ObjStm")), i.dict.set(m.of("N"), B.of(i.objects.length)), i.dict.set(m.of("First"), B.of(i.offsetsString.length)), i;
    }
    return t.prototype.getObjectsCount = function() {
      return this.objects.length;
    }, t.prototype.clone = function(r) {
      return t.withContextAndObjects(r || this.dict.context, this.objects.slice(), this.encode);
    }, t.prototype.getContentsString = function() {
      for (var r = this.offsetsString, n = 0, o = this.objects.length; n < o; n++) {
        var i = this.objects[n], a = i[1];
        r += a + `
`;
      }
      return r;
    }, t.prototype.getUnencodedContents = function() {
      for (var r = new Uint8Array(this.getUnencodedContentsSize()), n = xe(this.offsetsString, r, 0), o = 0, i = this.objects.length; o < i; o++) {
        var a = this.objects[o], s = a[1];
        n += s.copyBytesInto(r, n), r[n++] = v.Newline;
      }
      return r;
    }, t.prototype.getUnencodedContentsSize = function() {
      return this.offsetsString.length + Fn(this.offsets)[1] + Fn(this.objects)[1].sizeInBytes() + 1;
    }, t.prototype.computeOffsetsString = function() {
      for (var r = "", n = 0, o = this.offsets.length; n < o; n++) {
        var i = this.offsets[n], a = i[0], s = i[1];
        r += a + " " + s + " ";
      }
      return r;
    }, t.prototype.computeObjectOffsets = function() {
      for (var r = 0, n = new Array(this.objects.length), o = 0, i = this.objects.length; o < i; o++) {
        var a = this.objects[o], s = a[0], u = a[1];
        n[o] = [s.objectNumber, r], r += u.sizeInBytes() + 1;
      }
      return n;
    }, t.withContextAndObjects = function(r, n, o) {
      return o === void 0 && (o = !0), new t(r, n, o);
    }, t;
  })(nn)
), Mo = vm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/writers/PDFWriter.js
var gm = (
  /** @class */
  (function() {
    function e(t, r) {
      var n = this;
      this.parsedObjects = 0, this.shouldWaitForTick = function(o) {
        return n.parsedObjects += o, n.parsedObjects % n.objectsPerTick === 0;
      }, this.context = t, this.objectsPerTick = r;
    }
    return e.prototype.serializeToBuffer = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n, o, i, a, s, u, l, f, c, d, p, h, g, b, y;
        return H(this, function(w) {
          switch (w.label) {
            case 0:
              return [4, this.computeBufferSize()];
            case 1:
              t = w.sent(), r = t.size, n = t.header, o = t.indirectObjects, i = t.xref, a = t.trailerDict, s = t.trailer, u = 0, l = new Uint8Array(r), u += n.copyBytesInto(l, u), l[u++] = v.Newline, l[u++] = v.Newline, f = 0, c = o.length, w.label = 2;
            case 2:
              return f < c ? (d = o[f], p = d[0], h = d[1], g = String(p.objectNumber), u += xe(g, l, u), l[u++] = v.Space, b = String(p.generationNumber), u += xe(b, l, u), l[u++] = v.Space, l[u++] = v.o, l[u++] = v.b, l[u++] = v.j, l[u++] = v.Newline, u += h.copyBytesInto(l, u), l[u++] = v.Newline, l[u++] = v.e, l[u++] = v.n, l[u++] = v.d, l[u++] = v.o, l[u++] = v.b, l[u++] = v.j, l[u++] = v.Newline, l[u++] = v.Newline, y = h instanceof Mo ? h.getObjectsCount() : 1, this.shouldWaitForTick(y) ? [4, Vt()] : [3, 4]) : [3, 5];
            case 3:
              w.sent(), w.label = 4;
            case 4:
              return f++, [3, 2];
            case 5:
              return i && (u += i.copyBytesInto(l, u), l[u++] = v.Newline), a && (u += a.copyBytesInto(l, u), l[u++] = v.Newline, l[u++] = v.Newline), u += s.copyBytesInto(l, u), [2, l];
          }
        });
      });
    }, e.prototype.computeIndirectObjectSize = function(t) {
      var r = t[0], n = t[1], o = r.sizeInBytes() + 3, i = n.sizeInBytes() + 9;
      return o + i;
    }, e.prototype.createTrailerDict = function() {
      return this.context.obj({
        Size: this.context.largestObjectNumber + 1,
        Root: this.context.trailerInfo.Root,
        Encrypt: this.context.trailerInfo.Encrypt,
        Info: this.context.trailerInfo.Info,
        ID: this.context.trailerInfo.ID
      });
    }, e.prototype.computeBufferSize = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n, o, i, a, s, u, l, f, c;
        return H(this, function(d) {
          switch (d.label) {
            case 0:
              t = ar.forVersion(1, 7), r = t.sizeInBytes() + 2, n = zo.create(), o = this.context.enumerateIndirectObjects(), i = 0, a = o.length, d.label = 1;
            case 1:
              return i < a ? (s = o[i], u = s[0], n.addEntry(u, r), r += this.computeIndirectObjectSize(s), this.shouldWaitForTick(1) ? [4, Vt()] : [3, 3]) : [3, 4];
            case 2:
              d.sent(), d.label = 3;
            case 3:
              return i++, [3, 1];
            case 4:
              return l = r, r += n.sizeInBytes() + 1, f = Ns.of(this.createTrailerDict()), r += f.sizeInBytes() + 2, c = on.forLastCrossRefSectionOffset(l), r += c.sizeInBytes(), [2, { size: r, header: t, indirectObjects: o, xref: n, trailerDict: f, trailer: c }];
          }
        });
      });
    }, e.forContext = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), Bo = gm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFInvalidObject.js
var ym = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.data = r, n;
    }
    return t.prototype.clone = function() {
      return t.of(this.data.slice());
    }, t.prototype.toString = function() {
      return "PDFInvalidObject(" + this.data.length + " bytes)";
    }, t.prototype.sizeInBytes = function() {
      return this.data.length;
    }, t.prototype.copyBytesInto = function(r, n) {
      for (var o = this.data.length, i = 0; i < o; i++)
        r[n++] = this.data[i];
      return o;
    }, t.of = function(r) {
      return new t(r);
    }, t;
  })(be)
), jo = ym;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFCrossRefStream.js
var Sr;
(function(e) {
  e[e.Deleted = 0] = "Deleted", e[e.Uncompressed = 1] = "Uncompressed", e[e.Compressed = 2] = "Compressed";
})(Sr || (Sr = {}));
var bm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      o === void 0 && (o = !0);
      var i = e.call(this, r, o) || this;
      return i.computeIndex = function() {
        for (var a = [], s = 0, u = 0, l = i.entries.length; u < l; u++) {
          var f = i.entries[u], c = i.entries[u - 1];
          u === 0 ? a.push(f.ref.objectNumber) : f.ref.objectNumber - c.ref.objectNumber > 1 && (a.push(s), a.push(f.ref.objectNumber), s = 0), s += 1;
        }
        return a.push(s), a;
      }, i.computeEntryTuples = function() {
        for (var a = new Array(i.entries.length), s = 0, u = i.entries.length; s < u; s++) {
          var l = i.entries[s];
          if (l.type === Sr.Deleted) {
            var f = l.type, c = l.nextFreeObjectNumber, d = l.ref;
            a[s] = [f, c, d.generationNumber];
          }
          if (l.type === Sr.Uncompressed) {
            var f = l.type, p = l.offset, d = l.ref;
            a[s] = [f, p, d.generationNumber];
          }
          if (l.type === Sr.Compressed) {
            var f = l.type, h = l.objectStreamRef, g = l.index;
            a[s] = [f, h.objectNumber, g];
          }
        }
        return a;
      }, i.computeMaxEntryByteWidths = function() {
        for (var a = i.entryTuplesCache.access(), s = [0, 0, 0], u = 0, l = a.length; u < l; u++) {
          var f = a[u], c = f[0], d = f[1], p = f[2], h = fo(c), g = fo(d), b = fo(p);
          h > s[0] && (s[0] = h), g > s[1] && (s[1] = g), b > s[2] && (s[2] = b);
        }
        return s;
      }, i.entries = n || [], i.entryTuplesCache = Je.populatedBy(i.computeEntryTuples), i.maxByteWidthsCache = Je.populatedBy(i.computeMaxEntryByteWidths), i.indexCache = Je.populatedBy(i.computeIndex), r.set(m.of("Type"), m.of("XRef")), i;
    }
    return t.prototype.addDeletedEntry = function(r, n) {
      var o = Sr.Deleted;
      this.entries.push({ type: o, ref: r, nextFreeObjectNumber: n }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
    }, t.prototype.addUncompressedEntry = function(r, n) {
      var o = Sr.Uncompressed;
      this.entries.push({ type: o, ref: r, offset: n }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
    }, t.prototype.addCompressedEntry = function(r, n, o) {
      var i = Sr.Compressed;
      this.entries.push({ type: i, ref: r, objectStreamRef: n, index: o }), this.entryTuplesCache.invalidate(), this.maxByteWidthsCache.invalidate(), this.indexCache.invalidate(), this.contentsCache.invalidate();
    }, t.prototype.clone = function(r) {
      var n = this, o = n.dict, i = n.entries, a = n.encode;
      return t.of(o.clone(r), i.slice(), a);
    }, t.prototype.getContentsString = function() {
      for (var r = this.entryTuplesCache.access(), n = this.maxByteWidthsCache.access(), o = "", i = 0, a = r.length; i < a; i++) {
        for (var s = r[i], u = s[0], l = s[1], f = s[2], c = qr(Gr(u)), d = qr(Gr(l)), p = qr(Gr(f)), h = n[0] - 1; h >= 0; h--)
          o += (c[h] || 0).toString(2);
        for (var h = n[1] - 1; h >= 0; h--)
          o += (d[h] || 0).toString(2);
        for (var h = n[2] - 1; h >= 0; h--)
          o += (p[h] || 0).toString(2);
      }
      return o;
    }, t.prototype.getUnencodedContents = function() {
      for (var r = this.entryTuplesCache.access(), n = this.maxByteWidthsCache.access(), o = new Uint8Array(this.getUnencodedContentsSize()), i = 0, a = 0, s = r.length; a < s; a++) {
        for (var u = r[a], l = u[0], f = u[1], c = u[2], d = qr(Gr(l)), p = qr(Gr(f)), h = qr(Gr(c)), g = n[0] - 1; g >= 0; g--)
          o[i++] = d[g] || 0;
        for (var g = n[1] - 1; g >= 0; g--)
          o[i++] = p[g] || 0;
        for (var g = n[2] - 1; g >= 0; g--)
          o[i++] = h[g] || 0;
      }
      return o;
    }, t.prototype.getUnencodedContentsSize = function() {
      var r = this.maxByteWidthsCache.access(), n = zl(r);
      return n * this.entries.length;
    }, t.prototype.updateDict = function() {
      e.prototype.updateDict.call(this);
      var r = this.maxByteWidthsCache.access(), n = this.indexCache.access(), o = this.dict.context;
      this.dict.set(m.of("W"), o.obj(r)), this.dict.set(m.of("Index"), o.obj(n));
    }, t.create = function(r, n) {
      n === void 0 && (n = !0);
      var o = new t(r, [], n);
      return o.addDeletedEntry(J.of(0, 65535), 0), o;
    }, t.of = function(r, n, o) {
      return o === void 0 && (o = !0), new t(r, n, o);
    }, t;
  })(nn)
), Is = bm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/writers/PDFStreamWriter.js
var xm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o, i) {
      var a = e.call(this, r, n) || this;
      return a.encodeStreams = o, a.objectsPerStream = i, a;
    }
    return t.prototype.computeBufferSize = function() {
      return V(this, void 0, void 0, function() {
        var r, n, o, i, a, s, u, l, h, g, f, y, c, d, b, p, h, g, b, y, w, D, S, x;
        return H(this, function(P) {
          switch (P.label) {
            case 0:
              r = this.context.largestObjectNumber + 1, n = ar.forVersion(1, 7), o = n.sizeInBytes() + 2, i = Is.create(this.createTrailerDict(), this.encodeStreams), a = [], s = [], u = [], l = this.context.enumerateIndirectObjects(), h = 0, g = l.length, P.label = 1;
            case 1:
              return h < g ? (f = l[h], y = f[0], c = f[1], d = y === this.context.trailerInfo.Encrypt || c instanceof Se || c instanceof jo || y.generationNumber !== 0, d ? (a.push(f), i.addUncompressedEntry(y, o), o += this.computeIndirectObjectSize(f), this.shouldWaitForTick(1) ? [4, Vt()] : [3, 3]) : [3, 4]) : [3, 6];
            case 2:
              P.sent(), P.label = 3;
            case 3:
              return [3, 5];
            case 4:
              b = Fn(s), p = Fn(u), (!b || b.length % this.objectsPerStream === 0) && (b = [], s.push(b), p = J.of(r++), u.push(p)), i.addCompressedEntry(y, p, b.length), b.push(f), P.label = 5;
            case 5:
              return h++, [3, 1];
            case 6:
              h = 0, g = s.length, P.label = 7;
            case 7:
              return h < g ? (b = s[h], y = u[h], w = Mo.withContextAndObjects(this.context, b, this.encodeStreams), i.addUncompressedEntry(y, o), o += this.computeIndirectObjectSize([y, w]), a.push([y, w]), this.shouldWaitForTick(b.length) ? [4, Vt()] : [3, 9]) : [3, 10];
            case 8:
              P.sent(), P.label = 9;
            case 9:
              return h++, [3, 7];
            case 10:
              return D = J.of(r++), i.dict.set(m.of("Size"), B.of(r)), i.addUncompressedEntry(D, o), S = o, o += this.computeIndirectObjectSize([D, i]), a.push([D, i]), x = on.forLastCrossRefSectionOffset(S), o += x.sizeInBytes(), [2, { size: o, header: n, indirectObjects: a, trailer: x }];
          }
        });
      });
    }, t.forContext = function(r, n, o, i) {
      return o === void 0 && (o = !0), i === void 0 && (i = 50), new t(r, n, o, i);
    }, t;
  })(Bo)
), Es = xm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFHexString.js
var Fm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.value = r, n;
    }
    return t.prototype.asBytes = function() {
      for (var r = this.value + (this.value.length % 2 === 1 ? "0" : ""), n = r.length, o = new Uint8Array(r.length / 2), i = 0, a = 0; i < n; ) {
        var s = parseInt(r.substring(i, i + 2), 16);
        o[a] = s, i += 2, a += 1;
      }
      return o;
    }, t.prototype.decodeText = function() {
      var r = this.asBytes();
      return ki(r) ? Oi(r) : Ji(r);
    }, t.prototype.decodeDate = function() {
      var r = this.decodeText(), n = Ri(r);
      if (!n)
        throw new _i(r);
      return n;
    }, t.prototype.asString = function() {
      return this.value;
    }, t.prototype.clone = function() {
      return t.of(this.value);
    }, t.prototype.toString = function() {
      return "<" + this.value + ">";
    }, t.prototype.sizeInBytes = function() {
      return this.value.length + 2;
    }, t.prototype.copyBytesInto = function(r, n) {
      return r[n++] = v.LessThan, n += xe(this.value, r, n), r[n++] = v.GreaterThan, this.value.length + 2;
    }, t.of = function(r) {
      return new t(r);
    }, t.fromText = function(r) {
      for (var n = Ll(r), o = "", i = 0, a = n.length; i < a; i++)
        o += tr(n[i], 4);
      return new t(o);
    }, t;
  })(be)
), M = Fm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/StandardFontEmbedder.js
var wm = (
  /** @class */
  (function() {
    function e(t, r) {
      this.encoding = t === tn.ZapfDingbats ? ko.ZapfDingbats : t === tn.Symbol ? ko.Symbol : ko.WinAnsi, this.font = _f.load(t), this.fontName = this.font.FontName, this.customName = r;
    }
    return e.prototype.encodeText = function(t) {
      for (var r = this.encodeTextAsGlyphs(t), n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = hr(r[o].code);
      return M.of(n.join(""));
    }, e.prototype.widthOfTextAtSize = function(t, r) {
      for (var n = this.encodeTextAsGlyphs(t), o = 0, i = 0, a = n.length; i < a; i++) {
        var s = n[i].name, u = (n[i + 1] || {}).name, l = this.font.getXAxisKerningForPair(s, u) || 0;
        o += this.widthOfGlyph(s) + l;
      }
      var f = r / 1e3;
      return o * f;
    }, e.prototype.heightOfFontAtSize = function(t, r) {
      r === void 0 && (r = {});
      var n = r.descender, o = n === void 0 ? !0 : n, i = this.font, a = i.Ascender, s = i.Descender, u = i.FontBBox, l = a || u[3], f = s || u[1], c = l - f;
      return o || (c += s || 0), c / 1e3 * t;
    }, e.prototype.sizeOfFontAtHeight = function(t) {
      var r = this.font, n = r.Ascender, o = r.Descender, i = r.FontBBox, a = n || i[3], s = o || i[1];
      return 1e3 * t / (a - s);
    }, e.prototype.embedIntoContext = function(t, r) {
      var n = t.obj({
        Type: "Font",
        Subtype: "Type1",
        BaseFont: this.customName || this.fontName,
        Encoding: this.encoding === ko.WinAnsi ? "WinAnsiEncoding" : void 0
      });
      return r ? (t.assign(r, n), r) : t.register(n);
    }, e.prototype.widthOfGlyph = function(t) {
      return this.font.getWidthOfGlyph(t) || 250;
    }, e.prototype.encodeTextAsGlyphs = function(t) {
      for (var r = Array.from(t), n = new Array(r.length), o = 0, i = r.length; o < i; o++) {
        var a = Tl(r[o]);
        n[o] = this.encoding.encodeUnicodeCodePoint(a);
      }
      return n;
    }, e.for = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), Yt = wm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/CMap.js
var Cc = function(e, t) {
  for (var r = new Array(e.length), n = 0, o = e.length; n < o; n++) {
    var i = e[n], a = Rc(ta(t(i))), s = Rc.apply(void 0, i.codePoints.map(Dm));
    r[n] = [a, s];
  }
  return Sm(r);
}, Sm = function(e) {
  return `/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo <<
  /Registry (Adobe)
  /Ordering (UCS)
  /Supplement 0
>> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000><ffff>
endcodespacerange
` + e.length + ` beginbfchar
` + e.map(function(t) {
    var r = t[0], n = t[1];
    return r + " " + n;
  }).join(`
`) + `
endbfchar
endcmap
CMapName currentdict /CMap defineresource pop
end
end`;
}, Rc = function() {
  for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
  return "<" + e.join("") + ">";
}, ta = function(e) {
  return tr(e, 4);
}, Dm = function(e) {
  if (Vl(e))
    return ta(e);
  if (Hl(e)) {
    var t = La(e), r = Va(e);
    return "" + ta(t) + ta(r);
  }
  var n = hr(e), o = "0x" + n + " is not a valid UTF-8 or UTF-16 codepoint.";
  throw new Error(o);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/FontFlags.js
var Pm = function(e) {
  var t = 0, r = function(n) {
    t |= 1 << n - 1;
  };
  return e.fixedPitch && r(1), e.serif && r(2), e.symbolic && r(3), e.script && r(4), e.nonsymbolic && r(6), e.italic && r(7), e.allCap && r(17), e.smallCap && r(18), e.forceBold && r(19), t;
}, Ac = function(e) {
  var t = e["OS/2"] ? e["OS/2"].sFamilyClass : 0, r = Pm({
    fixedPitch: e.post.isFixedPitch,
    serif: 1 <= t && t <= 7,
    symbolic: !0,
    script: t === 10,
    italic: e.head.macStyle.italic
  });
  return r;
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/objects/PDFString.js
var Tm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = e.call(this) || this;
      return n.value = r, n;
    }
    return t.prototype.asBytes = function() {
      for (var r = [], n = "", o = !1, i = function(c) {
        c !== void 0 && r.push(c), o = !1;
      }, a = 0, s = this.value.length; a < s; a++) {
        var u = this.value[a], l = _(u), f = this.value[a + 1];
        o ? l === v.Newline || l === v.CarriageReturn ? i() : l === v.n ? i(v.Newline) : l === v.r ? i(v.CarriageReturn) : l === v.t ? i(v.Tab) : l === v.b ? i(v.Backspace) : l === v.f ? i(v.FormFeed) : l === v.LeftParen ? i(v.LeftParen) : l === v.RightParen ? i(v.RightParen) : l === v.Backspace ? i(v.BackSlash) : l >= v.Zero && l <= v.Seven ? (n += u, (n.length === 3 || !(f >= "0" && f <= "7")) && (i(parseInt(n, 8)), n = "")) : i(l) : l === v.BackSlash ? o = !0 : i(l);
      }
      return new Uint8Array(r);
    }, t.prototype.decodeText = function() {
      var r = this.asBytes();
      return ki(r) ? Oi(r) : Ji(r);
    }, t.prototype.decodeDate = function() {
      var r = this.decodeText(), n = Ri(r);
      if (!n)
        throw new _i(r);
      return n;
    }, t.prototype.asString = function() {
      return this.value;
    }, t.prototype.clone = function() {
      return t.of(this.value);
    }, t.prototype.toString = function() {
      return "(" + this.value + ")";
    }, t.prototype.sizeInBytes = function() {
      return this.value.length + 2;
    }, t.prototype.copyBytesInto = function(r, n) {
      return r[n++] = v.LeftParen, n += xe(this.value, r, n), r[n++] = v.RightParen, this.value.length + 2;
    }, t.of = function(r) {
      return new t(r);
    }, t.fromDate = function(r) {
      var n = ht(String(r.getUTCFullYear()), 4, "0"), o = ht(String(r.getUTCMonth() + 1), 2, "0"), i = ht(String(r.getUTCDate()), 2, "0"), a = ht(String(r.getUTCHours()), 2, "0"), s = ht(String(r.getUTCMinutes()), 2, "0"), u = ht(String(r.getUTCSeconds()), 2, "0");
      return new t("D:" + n + o + i + a + s + u + "Z");
    }, t;
  })(be)
), ne = Tm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/CustomFontEmbedder.js
var Rm = (
  /** @class */
  (function() {
    function e(t, r, n, o) {
      var i = this;
      this.allGlyphsInFontSortedById = function() {
        for (var a = new Array(i.font.characterSet.length), s = 0, u = a.length; s < u; s++) {
          var l = i.font.characterSet[s];
          a[s] = i.font.glyphForCodePoint(l);
        }
        return El(a.sort(Il), function(f) {
          return f.id;
        });
      }, this.font = t, this.scale = 1e3 / this.font.unitsPerEm, this.fontData = r, this.fontName = this.font.postscriptName || "Font", this.customName = n, this.fontFeatures = o, this.baseFontName = "", this.glyphCache = Je.populatedBy(this.allGlyphsInFontSortedById);
    }
    return e.for = function(t, r, n, o) {
      return V(this, void 0, void 0, function() {
        var i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return [4, t.create(r)];
            case 1:
              return i = a.sent(), [2, new e(i, r, n, o)];
          }
        });
      });
    }, e.prototype.encodeText = function(t) {
      for (var r = this.font.layout(t, this.fontFeatures).glyphs, n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = tr(r[o].id, 4);
      return M.of(n.join(""));
    }, e.prototype.widthOfTextAtSize = function(t, r) {
      for (var n = this.font.layout(t, this.fontFeatures).glyphs, o = 0, i = 0, a = n.length; i < a; i++)
        o += n[i].advanceWidth * this.scale;
      var s = r / 1e3;
      return o * s;
    }, e.prototype.heightOfFontAtSize = function(t, r) {
      r === void 0 && (r = {});
      var n = r.descender, o = n === void 0 ? !0 : n, i = this.font, a = i.ascent, s = i.descent, u = i.bbox, l = (a || u.maxY) * this.scale, f = (s || u.minY) * this.scale, c = l - f;
      return o || (c -= Math.abs(s) || 0), c / 1e3 * t;
    }, e.prototype.sizeOfFontAtHeight = function(t) {
      var r = this.font, n = r.ascent, o = r.descent, i = r.bbox, a = (n || i.maxY) * this.scale, s = (o || i.minY) * this.scale;
      return 1e3 * t / (a - s);
    }, e.prototype.embedIntoContext = function(t, r) {
      return this.baseFontName = this.customName || t.addRandomSuffix(this.fontName), this.embedFontDict(t, r);
    }, e.prototype.embedFontDict = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n, o, i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return [4, this.embedCIDFontDict(t)];
            case 1:
              return n = a.sent(), o = this.embedUnicodeCmap(t), i = t.obj({
                Type: "Font",
                Subtype: "Type0",
                BaseFont: this.baseFontName,
                Encoding: "Identity-H",
                DescendantFonts: [n],
                ToUnicode: o
              }), r ? (t.assign(r, i), [2, r]) : [2, t.register(i)];
          }
        });
      });
    }, e.prototype.isCFF = function() {
      return this.font.cff;
    }, e.prototype.embedCIDFontDict = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              return [4, this.embedFontDescriptor(t)];
            case 1:
              return r = o.sent(), n = t.obj({
                Type: "Font",
                Subtype: this.isCFF() ? "CIDFontType0" : "CIDFontType2",
                CIDToGIDMap: "Identity",
                BaseFont: this.baseFontName,
                CIDSystemInfo: {
                  Registry: ne.of("Adobe"),
                  Ordering: ne.of("Identity"),
                  Supplement: 0
                },
                FontDescriptor: r,
                W: this.computeWidths()
              }), [2, t.register(n)];
          }
        });
      });
    }, e.prototype.embedFontDescriptor = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n, o, i, a, s, u, l, f, c, d, p, h, g, b;
        return H(this, function(y) {
          switch (y.label) {
            case 0:
              return [4, this.embedFontStream(t)];
            case 1:
              return r = y.sent(), n = this.scale, o = this.font, i = o.italicAngle, a = o.ascent, s = o.descent, u = o.capHeight, l = o.xHeight, f = this.font.bbox, c = f.minX, d = f.minY, p = f.maxX, h = f.maxY, g = t.obj((b = {
                Type: "FontDescriptor",
                FontName: this.baseFontName,
                Flags: Ac(this.font),
                FontBBox: [c * n, d * n, p * n, h * n],
                ItalicAngle: i,
                Ascent: a * n,
                Descent: s * n,
                CapHeight: (u || a) * n,
                XHeight: (l || 0) * n,
                // Not sure how to compute/find this, nor is anybody else really:
                // https://stackoverflow.com/questions/35485179/stemv-value-of-the-truetype-font
                StemV: 0
              }, b[this.isCFF() ? "FontFile3" : "FontFile2"] = r, b)), [2, t.register(g)];
          }
        });
      });
    }, e.prototype.serializeFont = function() {
      return V(this, void 0, void 0, function() {
        return H(this, function(t) {
          return [2, this.fontData];
        });
      });
    }, e.prototype.embedFontStream = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n, o;
        return H(this, function(i) {
          switch (i.label) {
            case 0:
              return o = (n = t).flateStream, [4, this.serializeFont()];
            case 1:
              return r = o.apply(n, [i.sent(), {
                Subtype: this.isCFF() ? "CIDFontType0C" : void 0
              }]), [2, t.register(r)];
          }
        });
      });
    }, e.prototype.embedUnicodeCmap = function(t) {
      var r = Cc(this.glyphCache.access(), this.glyphId.bind(this)), n = t.flateStream(r);
      return t.register(n);
    }, e.prototype.glyphId = function(t) {
      return t ? t.id : -1;
    }, e.prototype.computeWidths = function() {
      for (var t = this.glyphCache.access(), r = [], n = [], o = 0, i = t.length; o < i; o++) {
        var a = t[o], s = t[o - 1], u = this.glyphId(a), l = this.glyphId(s);
        o === 0 ? r.push(u) : u - l !== 1 && (r.push(n), r.push(u), n = []), n.push(a.advanceWidth * this.scale);
      }
      return r.push(n), r;
    }, e;
  })()
), an = Rm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/CustomFontSubsetEmbedder.js
var Cm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o, i) {
      var a = e.call(this, r, n, o, i) || this;
      return a.subset = a.font.createSubset(), a.glyphs = [], a.glyphCache = Je.populatedBy(function() {
        return a.glyphs;
      }), a.glyphIdMap = /* @__PURE__ */ new Map(), a;
    }
    return t.for = function(r, n, o, i) {
      return V(this, void 0, void 0, function() {
        var a;
        return H(this, function(s) {
          switch (s.label) {
            case 0:
              return [4, r.create(n)];
            case 1:
              return a = s.sent(), [2, new t(a, n, o, i)];
          }
        });
      });
    }, t.prototype.encodeText = function(r) {
      for (var n = this.font.layout(r, this.fontFeatures).glyphs, o = new Array(n.length), i = 0, a = n.length; i < a; i++) {
        var s = n[i], u = this.subset.includeGlyph(s);
        this.glyphs[u - 1] = s, this.glyphIdMap.set(s.id, u), o[i] = tr(u, 4);
      }
      return this.glyphCache.invalidate(), M.of(o.join(""));
    }, t.prototype.isCFF = function() {
      return this.subset.cff;
    }, t.prototype.glyphId = function(r) {
      return r ? this.glyphIdMap.get(r.id) : -1;
    }, t.prototype.serializeFont = function() {
      var r = this;
      return new Promise(function(n, o) {
        var i = [];
        r.subset.encodeStream().on("data", function(a) {
          return i.push(a);
        }).on("end", function() {
          return n(Nl(i));
        }).on("error", function(a) {
          return o(a);
        });
      });
    }, t;
  })(an)
), zs = Cm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/FileEmbedder.js
var Wo;
(function(e) {
  e.Source = "Source", e.Data = "Data", e.Alternative = "Alternative", e.Supplement = "Supplement", e.EncryptedPayload = "EncryptedPayload", e.FormData = "EncryptedPayload", e.Schema = "Schema", e.Unspecified = "Unspecified";
})(Wo || (Wo = {}));
var Am = (
  /** @class */
  (function() {
    function e(t, r, n) {
      n === void 0 && (n = {}), this.fileData = t, this.fileName = r, this.options = n;
    }
    return e.for = function(t, r, n) {
      return n === void 0 && (n = {}), new e(t, r, n);
    }, e.prototype.embedIntoContext = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n, o, i, a, s, u, l, f, c;
        return H(this, function(d) {
          return n = this.options, o = n.mimeType, i = n.description, a = n.creationDate, s = n.modificationDate, u = n.afRelationship, l = t.flateStream(this.fileData, {
            Type: "EmbeddedFile",
            Subtype: o ?? void 0,
            Params: {
              Size: this.fileData.length,
              CreationDate: a ? ne.fromDate(a) : void 0,
              ModDate: s ? ne.fromDate(s) : void 0
            }
          }), f = t.register(l), c = t.obj({
            Type: "Filespec",
            F: ne.of(this.fileName),
            UF: M.fromText(this.fileName),
            EF: { F: f },
            Desc: i ? M.fromText(i) : void 0,
            AFRelationship: u ?? void 0
          }), r ? (t.assign(r, c), [2, r]) : [2, t.register(c)];
        });
      });
    }, e;
  })()
), Ms = Am;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/JpegEmbedder.js
var Oc = [
  65472,
  65473,
  65474,
  65475,
  65477,
  65478,
  65479,
  65480,
  65481,
  65482,
  65483,
  65484,
  65485,
  65486,
  65487
], Wn;
(function(e) {
  e.DeviceGray = "DeviceGray", e.DeviceRGB = "DeviceRGB", e.DeviceCMYK = "DeviceCMYK";
})(Wn || (Wn = {}));
var Om = {
  1: Wn.DeviceGray,
  3: Wn.DeviceRGB,
  4: Wn.DeviceCMYK
}, km = (
  /** @class */
  (function() {
    function e(t, r, n, o, i) {
      this.imageData = t, this.bitsPerComponent = r, this.width = n, this.height = o, this.colorSpace = i;
    }
    return e.for = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n, o, i, a, s, u, l, f, c;
        return H(this, function(d) {
          if (r = new DataView(t.buffer), n = r.getUint16(0), n !== 65496)
            throw new Error("SOI not found in JPEG");
          for (o = 2; o < r.byteLength && (i = r.getUint16(o), o += 2, !Oc.includes(i)); )
            o += r.getUint16(o);
          if (!Oc.includes(i))
            throw new Error("Invalid JPEG");
          if (o += 2, a = r.getUint8(o++), s = r.getUint16(o), o += 2, u = r.getUint16(o), o += 2, l = r.getUint8(o++), f = Om[l], !f)
            throw new Error("Unknown JPEG channel.");
          return c = f, [2, new e(t, a, u, s, c)];
        });
      });
    }, e.prototype.embedIntoContext = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n;
        return H(this, function(o) {
          return n = t.stream(this.imageData, {
            Type: "XObject",
            Subtype: "Image",
            BitsPerComponent: this.bitsPerComponent,
            Width: this.width,
            Height: this.height,
            ColorSpace: this.colorSpace,
            Filter: "DCTDecode",
            // CMYK JPEG streams in PDF are typically stored complemented,
            // with 1 as 'off' and 0 as 'on' (PDF 32000-1:2008, 8.6.4.4).
            //
            // Standalone CMYK JPEG (usually exported by Photoshop) are
            // stored inverse, with 0 as 'off' and 1 as 'on', like RGB.
            //
            // Applying a swap here as a hedge that most bytes passing
            // through this method will benefit from it.
            Decode: this.colorSpace === Wn.DeviceCMYK ? [1, 0, 1, 0, 1, 0, 1, 0] : void 0
          }), r ? (t.assign(r, n), [2, r]) : [2, t.register(n)];
        });
      });
    }, e;
  })()
), Uo = km;

// ../mnt/lc-pdf/node_modules/@pdf-lib/upng/UPNG.js
var kc = Di(Co()), N = {};
N.toRGBA8 = function(e) {
  var t = e.width, r = e.height;
  if (e.tabs.acTL == null) return [N.toRGBA8.decodeImage(e.data, t, r, e).buffer];
  var n = [];
  e.frames[0].data == null && (e.frames[0].data = e.data);
  for (var o = t * r * 4, i = new Uint8Array(o), a = new Uint8Array(o), s = new Uint8Array(o), u = 0; u < e.frames.length; u++) {
    var l = e.frames[u], f = l.rect.x, c = l.rect.y, d = l.rect.width, p = l.rect.height, h = N.toRGBA8.decodeImage(l.data, d, p, e);
    if (u != 0) for (var g = 0; g < o; g++) s[g] = i[g];
    if (l.blend == 0 ? N._copyTile(h, d, p, i, t, r, f, c, 0) : l.blend == 1 && N._copyTile(h, d, p, i, t, r, f, c, 1), n.push(i.buffer.slice(0)), l.dispose != 0) {
      if (l.dispose == 1) N._copyTile(a, d, p, i, t, r, f, c, 0);
      else if (l.dispose == 2) for (var g = 0; g < o; g++) i[g] = s[g];
    }
  }
  return n;
};
N.toRGBA8.decodeImage = function(e, t, r, n) {
  var o = t * r, i = N.decode._getBPP(n), a = Math.ceil(t * i / 8), s = new Uint8Array(o * 4), u = new Uint32Array(s.buffer), l = n.ctype, f = n.depth, c = N._bin.readUshort, d = Date.now();
  if (l == 6) {
    var p = o << 2;
    if (f == 8) for (var h = 0; h < p; h += 4)
      s[h] = e[h], s[h + 1] = e[h + 1], s[h + 2] = e[h + 2], s[h + 3] = e[h + 3];
    if (f == 16) for (var h = 0; h < p; h++)
      s[h] = e[h << 1];
  } else if (l == 2) {
    var g = n.tabs.tRNS;
    if (g == null) {
      if (f == 8) for (var h = 0; h < o; h++) {
        var b = h * 3;
        u[h] = 255 << 24 | e[b + 2] << 16 | e[b + 1] << 8 | e[b];
      }
      if (f == 16) for (var h = 0; h < o; h++) {
        var b = h * 6;
        u[h] = 255 << 24 | e[b + 4] << 16 | e[b + 2] << 8 | e[b];
      }
    } else {
      var y = g[0], w = g[1], D = g[2];
      if (f == 8) for (var h = 0; h < o; h++) {
        var S = h << 2, b = h * 3;
        u[h] = 255 << 24 | e[b + 2] << 16 | e[b + 1] << 8 | e[b], e[b] == y && e[b + 1] == w && e[b + 2] == D && (s[S + 3] = 0);
      }
      if (f == 16) for (var h = 0; h < o; h++) {
        var S = h << 2, b = h * 6;
        u[h] = 255 << 24 | e[b + 4] << 16 | e[b + 2] << 8 | e[b], c(e, b) == y && c(e, b + 2) == w && c(e, b + 4) == D && (s[S + 3] = 0);
      }
    }
  } else if (l == 3) {
    var x = n.tabs.PLTE, P = n.tabs.tRNS, C = P ? P.length : 0;
    if (f == 1) for (var T = 0; T < r; T++)
      for (var A = T * a, z = T * t, h = 0; h < t; h++) {
        var S = z + h << 2, O = e[A + (h >> 3)] >> 7 - ((h & 7) << 0) & 1, I = 3 * O;
        s[S] = x[I], s[S + 1] = x[I + 1], s[S + 2] = x[I + 2], s[S + 3] = O < C ? P[O] : 255;
      }
    if (f == 2) for (var T = 0; T < r; T++)
      for (var A = T * a, z = T * t, h = 0; h < t; h++) {
        var S = z + h << 2, O = e[A + (h >> 2)] >> 6 - ((h & 3) << 1) & 3, I = 3 * O;
        s[S] = x[I], s[S + 1] = x[I + 1], s[S + 2] = x[I + 2], s[S + 3] = O < C ? P[O] : 255;
      }
    if (f == 4) for (var T = 0; T < r; T++)
      for (var A = T * a, z = T * t, h = 0; h < t; h++) {
        var S = z + h << 2, O = e[A + (h >> 1)] >> 4 - ((h & 1) << 2) & 15, I = 3 * O;
        s[S] = x[I], s[S + 1] = x[I + 1], s[S + 2] = x[I + 2], s[S + 3] = O < C ? P[O] : 255;
      }
    if (f == 8) for (var h = 0; h < o; h++) {
      var S = h << 2, O = e[h], I = 3 * O;
      s[S] = x[I], s[S + 1] = x[I + 1], s[S + 2] = x[I + 2], s[S + 3] = O < C ? P[O] : 255;
    }
  } else if (l == 4) {
    if (f == 8) for (var h = 0; h < o; h++) {
      var S = h << 2, U = h << 1, E = e[U];
      s[S] = E, s[S + 1] = E, s[S + 2] = E, s[S + 3] = e[U + 1];
    }
    if (f == 16) for (var h = 0; h < o; h++) {
      var S = h << 2, U = h << 2, E = e[U];
      s[S] = E, s[S + 1] = E, s[S + 2] = E, s[S + 3] = e[U + 2];
    }
  } else if (l == 0)
    for (var y = n.tabs.tRNS ? n.tabs.tRNS : -1, T = 0; T < r; T++) {
      var Z = T * a, ae = T * t;
      if (f == 1) for (var G = 0; G < t; G++) {
        var E = 255 * (e[Z + (G >>> 3)] >>> 7 - (G & 7) & 1), ge = E == y * 255 ? 0 : 255;
        u[ae + G] = ge << 24 | E << 16 | E << 8 | E;
      }
      else if (f == 2) for (var G = 0; G < t; G++) {
        var E = 85 * (e[Z + (G >>> 2)] >>> 6 - ((G & 3) << 1) & 3), ge = E == y * 85 ? 0 : 255;
        u[ae + G] = ge << 24 | E << 16 | E << 8 | E;
      }
      else if (f == 4) for (var G = 0; G < t; G++) {
        var E = 17 * (e[Z + (G >>> 1)] >>> 4 - ((G & 1) << 2) & 15), ge = E == y * 17 ? 0 : 255;
        u[ae + G] = ge << 24 | E << 16 | E << 8 | E;
      }
      else if (f == 8) for (var G = 0; G < t; G++) {
        var E = e[Z + G], ge = E == y ? 0 : 255;
        u[ae + G] = ge << 24 | E << 16 | E << 8 | E;
      }
      else if (f == 16) for (var G = 0; G < t; G++) {
        var E = e[Z + (G << 1)], ge = c(e, Z + (G << h)) == y ? 0 : 255;
        u[ae + G] = ge << 24 | E << 16 | E << 8 | E;
      }
    }
  return s;
};
N.decode = function(e) {
  for (var t = new Uint8Array(e), r = 8, n = N._bin, o = n.readUshort, i = n.readUint, a = { tabs: {}, frames: [] }, s = new Uint8Array(t.length), u = 0, l, f = 0, c = [137, 80, 78, 71, 13, 10, 26, 10], d = 0; d < 8; d++) if (t[d] != c[d]) throw "The input is not a PNG file!";
  for (; r < t.length; ) {
    var p = n.readUint(t, r);
    r += 4;
    var h = n.readASCII(t, r, 4);
    if (r += 4, h == "IHDR")
      N.decode._IHDR(t, r, a);
    else if (h == "IDAT") {
      for (var d = 0; d < p; d++) s[u + d] = t[r + d];
      u += p;
    } else if (h == "acTL")
      a.tabs[h] = { num_frames: i(t, r), num_plays: i(t, r + 4) }, l = new Uint8Array(t.length);
    else if (h == "fcTL") {
      if (f != 0) {
        var g = a.frames[a.frames.length - 1];
        g.data = N.decode._decompress(a, l.slice(0, f), g.rect.width, g.rect.height), f = 0;
      }
      var b = { x: i(t, r + 12), y: i(t, r + 16), width: i(t, r + 4), height: i(t, r + 8) }, y = o(t, r + 22);
      y = o(t, r + 20) / (y == 0 ? 100 : y);
      var w = { rect: b, delay: Math.round(y * 1e3), dispose: t[r + 24], blend: t[r + 25] };
      a.frames.push(w);
    } else if (h == "fdAT") {
      for (var d = 0; d < p - 4; d++) l[f + d] = t[r + d + 4];
      f += p - 4;
    } else if (h == "pHYs")
      a.tabs[h] = [n.readUint(t, r), n.readUint(t, r + 4), t[r + 8]];
    else if (h == "cHRM") {
      a.tabs[h] = [];
      for (var d = 0; d < 8; d++) a.tabs[h].push(n.readUint(t, r + d * 4));
    } else if (h == "tEXt") {
      a.tabs[h] == null && (a.tabs[h] = {});
      var D = n.nextZero(t, r), S = n.readASCII(t, r, D - r), x = n.readASCII(t, D + 1, r + p - D - 1);
      a.tabs[h][S] = x;
    } else if (h == "iTXt") {
      a.tabs[h] == null && (a.tabs[h] = {});
      var D = 0, P = r;
      D = n.nextZero(t, P);
      var S = n.readASCII(t, P, D - P);
      P = D + 1;
      var C = t[P], T = t[P + 1];
      P += 2, D = n.nextZero(t, P);
      var A = n.readASCII(t, P, D - P);
      P = D + 1, D = n.nextZero(t, P);
      var z = n.readUTF8(t, P, D - P);
      P = D + 1;
      var x = n.readUTF8(t, P, p - (P - r));
      a.tabs[h][S] = x;
    } else if (h == "PLTE")
      a.tabs[h] = n.readBytes(t, r, p);
    else if (h == "hIST") {
      var O = a.tabs.PLTE.length / 3;
      a.tabs[h] = [];
      for (var d = 0; d < O; d++) a.tabs[h].push(o(t, r + d * 2));
    } else if (h == "tRNS")
      a.ctype == 3 ? a.tabs[h] = n.readBytes(t, r, p) : a.ctype == 0 ? a.tabs[h] = o(t, r) : a.ctype == 2 && (a.tabs[h] = [o(t, r), o(t, r + 2), o(t, r + 4)]);
    else if (h == "gAMA") a.tabs[h] = n.readUint(t, r) / 1e5;
    else if (h == "sRGB") a.tabs[h] = t[r];
    else if (h == "bKGD")
      a.ctype == 0 || a.ctype == 4 ? a.tabs[h] = [o(t, r)] : a.ctype == 2 || a.ctype == 6 ? a.tabs[h] = [o(t, r), o(t, r + 2), o(t, r + 4)] : a.ctype == 3 && (a.tabs[h] = t[r]);
    else if (h == "IEND")
      break;
    r += p;
    var I = n.readUint(t, r);
    r += 4;
  }
  if (f != 0) {
    var g = a.frames[a.frames.length - 1];
    g.data = N.decode._decompress(a, l.slice(0, f), g.rect.width, g.rect.height), f = 0;
  }
  return a.data = N.decode._decompress(a, s, a.width, a.height), delete a.compress, delete a.interlace, delete a.filter, a;
};
N.decode._decompress = function(e, t, r, n) {
  var s = Date.now(), o = N.decode._getBPP(e), i = Math.ceil(r * o / 8), a = new Uint8Array((i + 1 + e.interlace) * n);
  t = N.decode._inflate(t, a);
  var s = Date.now();
  return e.interlace == 0 ? t = N.decode._filterZero(t, e, 0, r, n) : e.interlace == 1 && (t = N.decode._readInterlace(t, e)), t;
};
N.decode._inflate = function(e, t) {
  var r = N.inflateRaw(new Uint8Array(e.buffer, 2, e.length - 6), t);
  return r;
};
N.inflateRaw = (function() {
  var e = {};
  return e.H = {}, e.H.N = function(t, r) {
    var n = Uint8Array, o = 0, i = 0, a = 0, s = 0, u = 0, l = 0, f = 0, c = 0, d = 0, p, h;
    if (t[0] == 3 && t[1] == 0) return r || new n(0);
    var g = e.H, b = g.b, y = g.e, w = g.R, D = g.n, S = g.A, x = g.Z, P = g.m, C = r == null;
    for (C && (r = new n(t.length >>> 2 << 3)); o == 0; ) {
      if (o = b(t, d, 1), i = b(t, d + 1, 2), d += 3, i == 0) {
        (d & 7) != 0 && (d += 8 - (d & 7));
        var T = (d >>> 3) + 4, A = t[T - 4] | t[T - 3] << 8;
        C && (r = e.H.W(r, c + A)), r.set(new n(t.buffer, t.byteOffset + T, A), c), d = T + A << 3, c += A;
        continue;
      }
      if (C && (r = e.H.W(r, c + (1 << 17))), i == 1 && (p = P.J, h = P.h, l = 511, f = 31), i == 2) {
        a = y(t, d, 5) + 257, s = y(t, d + 5, 5) + 1, u = y(t, d + 10, 4) + 4, d += 14;
        for (var z = d, O = 1, I = 0; I < 38; I += 2)
          P.Q[I] = 0, P.Q[I + 1] = 0;
        for (var I = 0; I < u; I++) {
          var U = y(t, d + I * 3, 3);
          P.Q[(P.X[I] << 1) + 1] = U, U > O && (O = U);
        }
        d += 3 * u, D(P.Q, O), S(P.Q, O, P.u), p = P.w, h = P.d, d = w(P.u, (1 << O) - 1, a + s, t, d, P.v);
        var E = g.V(P.v, 0, a, P.C);
        l = (1 << E) - 1;
        var Z = g.V(P.v, a, s, P.D);
        f = (1 << Z) - 1, D(P.C, E), S(P.C, E, p), D(P.D, Z), S(P.D, Z, h);
      }
      for (; ; ) {
        var ae = p[x(t, d) & l];
        d += ae & 15;
        var G = ae >>> 4;
        if (!(G >>> 8))
          r[c++] = G;
        else {
          if (G == 256)
            break;
          var ge = c + G - 254;
          if (G > 264) {
            var We = P.q[G - 257];
            ge = c + (We >>> 3) + y(t, d, We & 7), d += We & 7;
          }
          var Wt = h[x(t, d) & f];
          d += Wt & 15;
          var no = Wt >>> 4, Ut = P.c[no], bt = (Ut >>> 4) + b(t, d, Ut & 15);
          for (d += Ut & 15; c < ge; )
            r[c] = r[c++ - bt], r[c] = r[c++ - bt], r[c] = r[c++ - bt], r[c] = r[c++ - bt];
          c = ge;
        }
      }
    }
    return r.length == c ? r : r.slice(0, c);
  }, e.H.W = function(t, r) {
    var n = t.length;
    if (r <= n) return t;
    var o = new Uint8Array(n << 1);
    return o.set(t, 0), o;
  }, e.H.R = function(t, r, n, o, i, a) {
    for (var s = e.H.e, u = e.H.Z, l = 0; l < n; ) {
      var f = t[u(o, i) & r];
      i += f & 15;
      var c = f >>> 4;
      if (c <= 15)
        a[l] = c, l++;
      else {
        var d = 0, p = 0;
        c == 16 ? (p = 3 + s(o, i, 2), i += 2, d = a[l - 1]) : c == 17 ? (p = 3 + s(o, i, 3), i += 3) : c == 18 && (p = 11 + s(o, i, 7), i += 7);
        for (var h = l + p; l < h; )
          a[l] = d, l++;
      }
    }
    return i;
  }, e.H.V = function(t, r, n, o) {
    for (var i = 0, a = 0, s = o.length >>> 1; a < n; ) {
      var u = t[a + r];
      o[a << 1] = 0, o[(a << 1) + 1] = u, u > i && (i = u), a++;
    }
    for (; a < s; )
      o[a << 1] = 0, o[(a << 1) + 1] = 0, a++;
    return i;
  }, e.H.n = function(t, r) {
    for (var n = e.H.m, o = t.length, i, a, s, u, l, f = n.j, u = 0; u <= r; u++) f[u] = 0;
    for (u = 1; u < o; u += 2) f[t[u]]++;
    var c = n.K;
    for (i = 0, f[0] = 0, a = 1; a <= r; a++)
      i = i + f[a - 1] << 1, c[a] = i;
    for (s = 0; s < o; s += 2)
      l = t[s + 1], l != 0 && (t[s] = c[l], c[l]++);
  }, e.H.A = function(t, r, n) {
    for (var o = t.length, i = e.H.m, a = i.r, s = 0; s < o; s += 2) if (t[s + 1] != 0)
      for (var u = s >> 1, l = t[s + 1], f = u << 4 | l, c = r - l, d = t[s] << c, p = d + (1 << c); d != p; ) {
        var h = a[d] >>> 15 - r;
        n[h] = f, d++;
      }
  }, e.H.l = function(t, r) {
    for (var n = e.H.m.r, o = 15 - r, i = 0; i < t.length; i += 2) {
      var a = t[i] << r - t[i + 1];
      t[i] = n[a] >>> o;
    }
  }, e.H.M = function(t, r, n) {
    n = n << (r & 7);
    var o = r >>> 3;
    t[o] |= n, t[o + 1] |= n >>> 8;
  }, e.H.I = function(t, r, n) {
    n = n << (r & 7);
    var o = r >>> 3;
    t[o] |= n, t[o + 1] |= n >>> 8, t[o + 2] |= n >>> 16;
  }, e.H.e = function(t, r, n) {
    return (t[r >>> 3] | t[(r >>> 3) + 1] << 8) >>> (r & 7) & (1 << n) - 1;
  }, e.H.b = function(t, r, n) {
    return (t[r >>> 3] | t[(r >>> 3) + 1] << 8 | t[(r >>> 3) + 2] << 16) >>> (r & 7) & (1 << n) - 1;
  }, e.H.Z = function(t, r) {
    return (t[r >>> 3] | t[(r >>> 3) + 1] << 8 | t[(r >>> 3) + 2] << 16) >>> (r & 7);
  }, e.H.i = function(t, r) {
    return (t[r >>> 3] | t[(r >>> 3) + 1] << 8 | t[(r >>> 3) + 2] << 16 | t[(r >>> 3) + 3] << 24) >>> (r & 7);
  }, e.H.m = (function() {
    var t = Uint16Array, r = Uint32Array;
    return { K: new t(16), j: new t(16), X: [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], S: [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 999, 999, 999], T: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0], q: new t(32), p: [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 65535, 65535], z: [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0], c: new r(32), J: new t(512), _: [], h: new t(32), $: [], w: new t(32768), C: [], v: [], d: new t(32768), D: [], u: new t(512), Q: [], r: new t(32768), s: new r(286), Y: new r(30), a: new r(19), t: new r(15e3), k: new t(65536), g: new t(32768) };
  })(), (function() {
    for (var t = e.H.m, r = 32768, n = 0; n < r; n++) {
      var o = n;
      o = (o & 2863311530) >>> 1 | (o & 1431655765) << 1, o = (o & 3435973836) >>> 2 | (o & 858993459) << 2, o = (o & 4042322160) >>> 4 | (o & 252645135) << 4, o = (o & 4278255360) >>> 8 | (o & 16711935) << 8, t.r[n] = (o >>> 16 | o << 16) >>> 17;
    }
    function i(a, s, u) {
      for (; s-- != 0; ) a.push(0, u);
    }
    for (var n = 0; n < 32; n++)
      t.q[n] = t.S[n] << 3 | t.T[n], t.c[n] = t.p[n] << 4 | t.z[n];
    i(t._, 144, 8), i(t._, 112, 9), i(t._, 24, 7), i(t._, 8, 8), e.H.n(t._, 9), e.H.A(t._, 9, t.J), e.H.l(t._, 9), i(t.$, 32, 5), e.H.n(t.$, 5), e.H.A(t.$, 5, t.h), e.H.l(t.$, 5), i(t.Q, 19, 0), i(t.C, 286, 0), i(t.D, 30, 0), i(t.v, 320, 0);
  })(), e.H.N;
})();
N.decode._readInterlace = function(e, t) {
  for (var r = t.width, n = t.height, o = N.decode._getBPP(t), i = o >> 3, a = Math.ceil(r * o / 8), s = new Uint8Array(n * a), u = 0, l = [0, 0, 4, 0, 2, 0, 1], f = [0, 4, 0, 2, 0, 1, 0], c = [8, 8, 8, 4, 4, 2, 2], d = [8, 8, 4, 4, 2, 2, 1], p = 0; p < 7; ) {
    for (var h = c[p], g = d[p], b = 0, y = 0, w = l[p]; w < n; )
      w += h, y++;
    for (var D = f[p]; D < r; )
      D += g, b++;
    var S = Math.ceil(b * o / 8);
    N.decode._filterZero(e, t, u, b, y);
    for (var x = 0, P = l[p]; P < n; ) {
      for (var C = f[p], T = u + x * S << 3; C < r; ) {
        if (o == 1) {
          var A = e[T >> 3];
          A = A >> 7 - (T & 7) & 1, s[P * a + (C >> 3)] |= A << 7 - ((C & 7) << 0);
        }
        if (o == 2) {
          var A = e[T >> 3];
          A = A >> 6 - (T & 7) & 3, s[P * a + (C >> 2)] |= A << 6 - ((C & 3) << 1);
        }
        if (o == 4) {
          var A = e[T >> 3];
          A = A >> 4 - (T & 7) & 15, s[P * a + (C >> 1)] |= A << 4 - ((C & 1) << 2);
        }
        if (o >= 8)
          for (var z = P * a + C * i, O = 0; O < i; O++) s[z + O] = e[(T >> 3) + O];
        T += o, C += g;
      }
      x++, P += h;
    }
    b * y != 0 && (u += y * (1 + S)), p = p + 1;
  }
  return s;
};
N.decode._getBPP = function(e) {
  var t = [1, null, 3, 1, 2, null, 4][e.ctype];
  return t * e.depth;
};
N.decode._filterZero = function(e, t, r, n, o) {
  var i = N.decode._getBPP(t), a = Math.ceil(n * i / 8), s = N.decode._paeth;
  i = Math.ceil(i / 8);
  var u = 0, l = 1, f = e[r], c = 0;
  if (f > 1 && (e[r] = [0, 0, 1][f - 2]), f == 3) for (c = i; c < a; c++) e[c + 1] = e[c + 1] + (e[c + 1 - i] >>> 1) & 255;
  for (var d = 0; d < o; d++)
    if (u = r + d * a, l = u + d + 1, f = e[l - 1], c = 0, f == 0) for (; c < a; c++) e[u + c] = e[l + c];
    else if (f == 1) {
      for (; c < i; c++) e[u + c] = e[l + c];
      for (; c < a; c++) e[u + c] = e[l + c] + e[u + c - i];
    } else if (f == 2)
      for (; c < a; c++) e[u + c] = e[l + c] + e[u + c - a];
    else if (f == 3) {
      for (; c < i; c++) e[u + c] = e[l + c] + (e[u + c - a] >>> 1);
      for (; c < a; c++) e[u + c] = e[l + c] + (e[u + c - a] + e[u + c - i] >>> 1);
    } else {
      for (; c < i; c++) e[u + c] = e[l + c] + s(0, e[u + c - a], 0);
      for (; c < a; c++) e[u + c] = e[l + c] + s(e[u + c - i], e[u + c - a], e[u + c - i - a]);
    }
  return e;
};
N.decode._paeth = function(e, t, r) {
  var n = e + t - r, o = n - e, i = n - t, a = n - r;
  return o * o <= i * i && o * o <= a * a ? e : i * i <= a * a ? t : r;
};
N.decode._IHDR = function(e, t, r) {
  var n = N._bin;
  r.width = n.readUint(e, t), t += 4, r.height = n.readUint(e, t), t += 4, r.depth = e[t], t++, r.ctype = e[t], t++, r.compress = e[t], t++, r.filter = e[t], t++, r.interlace = e[t], t++;
};
N._bin = {
  nextZero: function(e, t) {
    for (; e[t] != 0; ) t++;
    return t;
  },
  readUshort: function(e, t) {
    return e[t] << 8 | e[t + 1];
  },
  writeUshort: function(e, t, r) {
    e[t] = r >> 8 & 255, e[t + 1] = r & 255;
  },
  readUint: function(e, t) {
    return e[t] * (256 * 256 * 256) + (e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]);
  },
  writeUint: function(e, t, r) {
    e[t] = r >> 24 & 255, e[t + 1] = r >> 16 & 255, e[t + 2] = r >> 8 & 255, e[t + 3] = r & 255;
  },
  readASCII: function(e, t, r) {
    for (var n = "", o = 0; o < r; o++) n += String.fromCharCode(e[t + o]);
    return n;
  },
  writeASCII: function(e, t, r) {
    for (var n = 0; n < r.length; n++) e[t + n] = r.charCodeAt(n);
  },
  readBytes: function(e, t, r) {
    for (var n = [], o = 0; o < r; o++) n.push(e[t + o]);
    return n;
  },
  pad: function(e) {
    return e.length < 2 ? "0" + e : e;
  },
  readUTF8: function(e, t, r) {
    for (var n = "", o, i = 0; i < r; i++) n += "%" + N._bin.pad(e[t + i].toString(16));
    try {
      o = decodeURIComponent(n);
    } catch {
      return N._bin.readASCII(e, t, r);
    }
    return o;
  }
};
N._copyTile = function(e, t, r, n, o, i, a, s, u) {
  for (var l = Math.min(t, o), f = Math.min(r, i), c = 0, d = 0, p = 0; p < f; p++)
    for (var h = 0; h < l; h++)
      if (a >= 0 && s >= 0 ? (c = p * t + h << 2, d = (s + p) * o + a + h << 2) : (c = (-s + p) * t - a + h << 2, d = p * o + h << 2), u == 0)
        n[d] = e[c], n[d + 1] = e[c + 1], n[d + 2] = e[c + 2], n[d + 3] = e[c + 3];
      else if (u == 1) {
        var g = e[c + 3] * 0.00392156862745098, b = e[c] * g, y = e[c + 1] * g, w = e[c + 2] * g, D = n[d + 3] * (1 / 255), S = n[d] * D, x = n[d + 1] * D, P = n[d + 2] * D, C = 1 - g, T = g + D * C, A = T == 0 ? 0 : 1 / T;
        n[d + 3] = 255 * T, n[d + 0] = (b + S * C) * A, n[d + 1] = (y + x * C) * A, n[d + 2] = (w + P * C) * A;
      } else if (u == 2) {
        var g = e[c + 3], b = e[c], y = e[c + 1], w = e[c + 2], D = n[d + 3], S = n[d], x = n[d + 1], P = n[d + 2];
        g == D && b == S && y == x && w == P ? (n[d] = 0, n[d + 1] = 0, n[d + 2] = 0, n[d + 3] = 0) : (n[d] = b, n[d + 1] = y, n[d + 2] = w, n[d + 3] = g);
      } else if (u == 3) {
        var g = e[c + 3], b = e[c], y = e[c + 1], w = e[c + 2], D = n[d + 3], S = n[d], x = n[d + 1], P = n[d + 2];
        if (g == D && b == S && y == x && w == P) continue;
        if (g < 220 && D > 20) return !1;
      }
  return !0;
};
N.encode = function(e, t, r, n, o, i, a) {
  n == null && (n = 0), a == null && (a = !1);
  var s = N.encode.compress(e, t, r, n, [!1, !1, !1, 0, a]);
  return N.encode.compressPNG(s, -1), N.encode._main(s, t, r, o, i);
};
N.encodeLL = function(e, t, r, n, o, i, a, s) {
  for (var u = { ctype: 0 + (n == 1 ? 0 : 2) + (o == 0 ? 0 : 4), depth: i, frames: [] }, l = Date.now(), f = (n + o) * i, c = f * t, d = 0; d < e.length; d++)
    u.frames.push({ rect: { x: 0, y: 0, width: t, height: r }, img: new Uint8Array(e[d]), blend: 0, dispose: 1, bpp: Math.ceil(f / 8), bpl: Math.ceil(c / 8) });
  N.encode.compressPNG(u, 0, !0);
  var p = N.encode._main(u, t, r, a, s);
  return p;
};
N.encode._main = function(e, t, r, n, o) {
  o == null && (o = {});
  var i = N.crc.crc, a = N._bin.writeUint, s = N._bin.writeUshort, u = N._bin.writeASCII, l = 8, f = e.frames.length > 1, c = !1, d = 33 + (f ? 20 : 0);
  if (o.sRGB != null && (d += 13), o.pHYs != null && (d += 21), e.ctype == 3) {
    for (var p = e.plte.length, h = 0; h < p; h++) e.plte[h] >>> 24 != 255 && (c = !0);
    d += 8 + p * 3 + 4 + (c ? 8 + p * 1 + 4 : 0);
  }
  for (var g = 0; g < e.frames.length; g++) {
    var b = e.frames[g];
    f && (d += 38), d += b.cimg.length + 12, g != 0 && (d += 4);
  }
  d += 12;
  for (var y = new Uint8Array(d), w = [137, 80, 78, 71, 13, 10, 26, 10], h = 0; h < 8; h++) y[h] = w[h];
  if (a(y, l, 13), l += 4, u(y, l, "IHDR"), l += 4, a(y, l, t), l += 4, a(y, l, r), l += 4, y[l] = e.depth, l++, y[l] = e.ctype, l++, y[l] = 0, l++, y[l] = 0, l++, y[l] = 0, l++, a(y, l, i(y, l - 17, 17)), l += 4, o.sRGB != null && (a(y, l, 1), l += 4, u(y, l, "sRGB"), l += 4, y[l] = o.sRGB, l++, a(y, l, i(y, l - 5, 5)), l += 4), o.pHYs != null && (a(y, l, 9), l += 4, u(y, l, "pHYs"), l += 4, a(y, l, o.pHYs[0]), l += 4, a(y, l, o.pHYs[1]), l += 4, y[l] = o.pHYs[2], l++, a(y, l, i(y, l - 13, 13)), l += 4), f && (a(y, l, 8), l += 4, u(y, l, "acTL"), l += 4, a(y, l, e.frames.length), l += 4, a(y, l, o.loop != null ? o.loop : 0), l += 4, a(y, l, i(y, l - 12, 12)), l += 4), e.ctype == 3) {
    var p = e.plte.length;
    a(y, l, p * 3), l += 4, u(y, l, "PLTE"), l += 4;
    for (var h = 0; h < p; h++) {
      var D = h * 3, S = e.plte[h], x = S & 255, P = S >>> 8 & 255, C = S >>> 16 & 255;
      y[l + D + 0] = x, y[l + D + 1] = P, y[l + D + 2] = C;
    }
    if (l += p * 3, a(y, l, i(y, l - p * 3 - 4, p * 3 + 4)), l += 4, c) {
      a(y, l, p), l += 4, u(y, l, "tRNS"), l += 4;
      for (var h = 0; h < p; h++) y[l + h] = e.plte[h] >>> 24 & 255;
      l += p, a(y, l, i(y, l - p - 4, p + 4)), l += 4;
    }
  }
  for (var T = 0, g = 0; g < e.frames.length; g++) {
    var b = e.frames[g];
    f && (a(y, l, 26), l += 4, u(y, l, "fcTL"), l += 4, a(y, l, T++), l += 4, a(y, l, b.rect.width), l += 4, a(y, l, b.rect.height), l += 4, a(y, l, b.rect.x), l += 4, a(y, l, b.rect.y), l += 4, s(y, l, n[g]), l += 2, s(y, l, 1e3), l += 2, y[l] = b.dispose, l++, y[l] = b.blend, l++, a(y, l, i(y, l - 30, 30)), l += 4);
    var A = b.cimg, p = A.length;
    a(y, l, p + (g == 0 ? 0 : 4)), l += 4;
    var z = l;
    u(y, l, g == 0 ? "IDAT" : "fdAT"), l += 4, g != 0 && (a(y, l, T++), l += 4), y.set(A, l), l += p, a(y, l, i(y, z, l - z)), l += 4;
  }
  return a(y, l, 0), l += 4, u(y, l, "IEND"), l += 4, a(y, l, i(y, l - 4, 4)), l += 4, y.buffer;
};
N.encode.compressPNG = function(e, t, r) {
  for (var n = 0; n < e.frames.length; n++) {
    var o = e.frames[n], i = o.rect.width, a = o.rect.height, s = new Uint8Array(a * o.bpl + a);
    o.cimg = N.encode._filterZero(o.img, a, o.bpp, o.bpl, s, t, r);
  }
};
N.encode.compress = function(e, t, r, n, o) {
  for (var i = o[0], a = o[1], s = o[2], u = o[3], l = o[4], f = 6, c = 8, d = 255, p = 0; p < e.length; p++)
    for (var h = new Uint8Array(e[p]), g = h.length, b = 0; b < g; b += 4) d &= h[b + 3];
  var y = d != 255, w = N.encode.framize(e, t, r, i, a, s), D = {}, S = [], x = [];
  if (n != 0) {
    for (var P = [], b = 0; b < w.length; b++) P.push(w[b].img.buffer);
    for (var C = N.encode.concatRGBA(P), T = N.quantize(C, n), A = 0, z = new Uint8Array(T.abuf), b = 0; b < w.length; b++) {
      var O = w[b].img, I = O.length;
      x.push(new Uint8Array(T.inds.buffer, A >> 2, I >> 2));
      for (var p = 0; p < I; p += 4)
        O[p] = z[A + p], O[p + 1] = z[A + p + 1], O[p + 2] = z[A + p + 2], O[p + 3] = z[A + p + 3];
      A += I;
    }
    for (var b = 0; b < T.plte.length; b++) S.push(T.plte[b].est.rgba);
  } else
    for (var p = 0; p < w.length; p++) {
      var U = w[p], E = new Uint32Array(U.img.buffer), Z = U.rect.width, g = E.length, ae = new Uint8Array(g);
      x.push(ae);
      for (var b = 0; b < g; b++) {
        var G = E[b];
        if (b != 0 && G == E[b - 1]) ae[b] = ae[b - 1];
        else if (b > Z && G == E[b - Z]) ae[b] = ae[b - Z];
        else {
          var ge = D[G];
          if (ge == null && (D[G] = ge = S.length, S.push(G), S.length >= 300))
            break;
          ae[b] = ge;
        }
      }
    }
  var We = S.length;
  We <= 256 && l == !1 && (We <= 2 ? c = 1 : We <= 4 ? c = 2 : We <= 16 ? c = 4 : c = 8, c = Math.max(c, u));
  for (var p = 0; p < w.length; p++) {
    var U = w[p], Wt = U.rect.x, no = U.rect.y, Z = U.rect.width, Ut = U.rect.height, bt = U.img, Ry = new Uint32Array(bt.buffer), oo = 4 * Z, Na = 4;
    if (We <= 256 && l == !1) {
      oo = Math.ceil(c * Z / 8);
      for (var Lt = new Uint8Array(oo * Ut), Fi = x[p], wi = 0; wi < Ut; wi++) {
        var b = wi * oo, Si = wi * Z;
        if (c == 8) for (var Re = 0; Re < Z; Re++) Lt[b + Re] = Fi[Si + Re];
        else if (c == 4) for (var Re = 0; Re < Z; Re++) Lt[b + (Re >> 1)] |= Fi[Si + Re] << 4 - (Re & 1) * 4;
        else if (c == 2) for (var Re = 0; Re < Z; Re++) Lt[b + (Re >> 2)] |= Fi[Si + Re] << 6 - (Re & 3) * 2;
        else if (c == 1) for (var Re = 0; Re < Z; Re++) Lt[b + (Re >> 3)] |= Fi[Si + Re] << 7 - (Re & 7) * 1;
      }
      bt = Lt, f = 3, Na = 1;
    } else if (y == !1 && w.length == 1) {
      for (var Lt = new Uint8Array(Z * Ut * 3), oh = Z * Ut, b = 0; b < oh; b++) {
        var O = b * 3, Ia = b * 4;
        Lt[O] = bt[Ia], Lt[O + 1] = bt[Ia + 1], Lt[O + 2] = bt[Ia + 2];
      }
      bt = Lt, f = 2, Na = 3, oo = 3 * Z;
    }
    U.img = bt, U.bpl = oo, U.bpp = Na;
  }
  return { ctype: f, depth: c, plte: S, frames: w };
};
N.encode.framize = function(e, t, r, n, o, i) {
  for (var a = [], s = 0; s < e.length; s++) {
    var u = new Uint8Array(e[s]), l = new Uint32Array(u.buffer), f, c = 0, d = 0, p = t, h = r, g = n ? 1 : 0;
    if (s != 0) {
      for (var b = i || n || s == 1 || a[s - 2].dispose != 0 ? 1 : 2, y = 0, w = 1e9, D = 0; D < b; D++) {
        for (var U = new Uint8Array(e[s - 1 - D]), S = new Uint32Array(e[s - 1 - D]), x = t, P = r, C = -1, T = -1, A = 0; A < r; A++) for (var z = 0; z < t; z++) {
          var O = A * t + z;
          l[O] != S[O] && (z < x && (x = z), z > C && (C = z), A < P && (P = A), A > T && (T = A));
        }
        C == -1 && (x = P = C = T = 0), o && ((x & 1) == 1 && x--, (P & 1) == 1 && P--);
        var I = (C - x + 1) * (T - P + 1);
        I < w && (w = I, y = D, c = x, d = P, p = C - x + 1, h = T - P + 1);
      }
      var U = new Uint8Array(e[s - 1 - y]);
      y == 1 && (a[s - 1].dispose = 2), f = new Uint8Array(p * h * 4), N._copyTile(U, t, r, f, p, h, -c, -d, 0), g = N._copyTile(u, t, r, f, p, h, -c, -d, 3) ? 1 : 0, g == 1 ? N.encode._prepareDiff(u, t, r, f, { x: c, y: d, width: p, height: h }) : N._copyTile(u, t, r, f, p, h, -c, -d, 0);
    } else f = u.slice(0);
    a.push({ rect: { x: c, y: d, width: p, height: h }, img: f, blend: g, dispose: 0 });
  }
  if (n) for (var s = 0; s < a.length; s++) {
    var E = a[s];
    if (E.blend != 1) {
      var Z = E.rect, ae = a[s - 1].rect, G = Math.min(Z.x, ae.x), ge = Math.min(Z.y, ae.y), We = Math.max(Z.x + Z.width, ae.x + ae.width), Wt = Math.max(Z.y + Z.height, ae.y + ae.height), no = { x: G, y: ge, width: We - G, height: Wt - ge };
      a[s - 1].dispose = 1, s - 1 != 0 && N.encode._updateFrame(e, t, r, a, s - 1, no, o), N.encode._updateFrame(e, t, r, a, s, no, o);
    }
  }
  var Ut = 0;
  if (e.length != 1) for (var O = 0; O < a.length; O++) {
    var E = a[O];
    Ut += E.rect.width * E.rect.height;
  }
  return a;
};
N.encode._updateFrame = function(e, t, r, n, o, i, a) {
  for (var s = Uint8Array, u = Uint32Array, l = new s(e[o - 1]), f = new u(e[o - 1]), c = o + 1 < e.length ? new s(e[o + 1]) : null, d = new s(e[o]), p = new u(d.buffer), h = t, g = r, b = -1, y = -1, w = 0; w < i.height; w++) for (var D = 0; D < i.width; D++) {
    var S = i.x + D, x = i.y + w, P = x * t + S, C = p[P];
    C == 0 || n[o - 1].dispose == 0 && f[P] == C && (c == null || c[P * 4 + 3] != 0) || (S < h && (h = S), S > b && (b = S), x < g && (g = x), x > y && (y = x));
  }
  b == -1 && (h = g = b = y = 0), a && ((h & 1) == 1 && h--, (g & 1) == 1 && g--), i = { x: h, y: g, width: b - h + 1, height: y - g + 1 };
  var T = n[o];
  T.rect = i, T.blend = 1, T.img = new Uint8Array(i.width * i.height * 4), n[o - 1].dispose == 0 ? (N._copyTile(l, t, r, T.img, i.width, i.height, -i.x, -i.y, 0), N.encode._prepareDiff(d, t, r, T.img, i)) : N._copyTile(d, t, r, T.img, i.width, i.height, -i.x, -i.y, 0);
};
N.encode._prepareDiff = function(e, t, r, n, o) {
  N._copyTile(e, t, r, n, o.width, o.height, -o.x, -o.y, 2);
};
N.encode._filterZero = function(e, t, r, n, o, i, a) {
  var s = [], u = [0, 1, 2, 3, 4];
  i != -1 ? u = [i] : (t * n > 5e5 || r == 1) && (u = [0]);
  var l;
  a && (l = { level: 0 });
  for (var f = a && UZIP != null ? UZIP : kc.default, c = 0; c < u.length; c++) {
    for (var d = 0; d < t; d++) N.encode._filterLine(o, e, d, n, r, u[c]);
    s.push(f.deflate(o, l));
  }
  for (var p, h = 1e9, c = 0; c < s.length; c++) s[c].length < h && (p = c, h = s[c].length);
  return s[p];
};
N.encode._filterLine = function(e, t, r, n, o, i) {
  var a = r * n, s = a + r, u = N.decode._paeth;
  if (e[s] = i, s++, i == 0)
    if (n < 500) for (var l = 0; l < n; l++) e[s + l] = t[a + l];
    else e.set(new Uint8Array(t.buffer, a, n), s);
  else if (i == 1) {
    for (var l = 0; l < o; l++) e[s + l] = t[a + l];
    for (var l = o; l < n; l++) e[s + l] = t[a + l] - t[a + l - o] + 256 & 255;
  } else if (r == 0) {
    for (var l = 0; l < o; l++) e[s + l] = t[a + l];
    if (i == 2) for (var l = o; l < n; l++) e[s + l] = t[a + l];
    if (i == 3) for (var l = o; l < n; l++) e[s + l] = t[a + l] - (t[a + l - o] >> 1) + 256 & 255;
    if (i == 4) for (var l = o; l < n; l++) e[s + l] = t[a + l] - u(t[a + l - o], 0, 0) + 256 & 255;
  } else {
    if (i == 2)
      for (var l = 0; l < n; l++) e[s + l] = t[a + l] + 256 - t[a + l - n] & 255;
    if (i == 3) {
      for (var l = 0; l < o; l++) e[s + l] = t[a + l] + 256 - (t[a + l - n] >> 1) & 255;
      for (var l = o; l < n; l++) e[s + l] = t[a + l] + 256 - (t[a + l - n] + t[a + l - o] >> 1) & 255;
    }
    if (i == 4) {
      for (var l = 0; l < o; l++) e[s + l] = t[a + l] + 256 - u(0, t[a + l - n], 0) & 255;
      for (var l = o; l < n; l++) e[s + l] = t[a + l] + 256 - u(t[a + l - o], t[a + l - n], t[a + l - o - n]) & 255;
    }
  }
};
N.crc = {
  table: (function() {
    for (var e = new Uint32Array(256), t = 0; t < 256; t++) {
      for (var r = t, n = 0; n < 8; n++)
        r & 1 ? r = 3988292384 ^ r >>> 1 : r = r >>> 1;
      e[t] = r;
    }
    return e;
  })(),
  update: function(e, t, r, n) {
    for (var o = 0; o < n; o++) e = N.crc.table[(e ^ t[r + o]) & 255] ^ e >>> 8;
    return e;
  },
  crc: function(e, t, r) {
    return N.crc.update(4294967295, e, t, r) ^ 4294967295;
  }
};
N.quantize = function(e, t) {
  for (var r = new Uint8Array(e), n = r.slice(0), o = new Uint32Array(n.buffer), i = N.quantize.getKDtree(n, t), a = i[0], s = i[1], u = N.quantize.planeDst, l = r, f = o, c = l.length, d = new Uint8Array(r.length >> 2), p = 0; p < c; p += 4) {
    var h = l[p] * 0.00392156862745098, g = l[p + 1] * (1 / 255), b = l[p + 2] * (1 / 255), y = l[p + 3] * (1 / 255), w = N.quantize.getNearest(a, h, g, b, y);
    d[p >> 2] = w.ind, f[p >> 2] = w.est.rgba;
  }
  return { abuf: n.buffer, inds: d, plte: s };
};
N.quantize.getKDtree = function(e, t, r) {
  r == null && (r = 1e-4);
  var n = new Uint32Array(e.buffer), o = { i0: 0, i1: e.length, bst: null, est: null, tdst: 0, left: null, right: null };
  o.bst = N.quantize.stats(e, o.i0, o.i1), o.est = N.quantize.estats(o.bst);
  for (var i = [o]; i.length < t; ) {
    for (var a = 0, s = 0, u = 0; u < i.length; u++) i[u].est.L > a && (a = i[u].est.L, s = u);
    if (a < r) break;
    var l = i[s], f = N.quantize.splitPixels(e, n, l.i0, l.i1, l.est.e, l.est.eMq255), c = l.i0 >= f || l.i1 <= f;
    if (c) {
      l.est.L = 0;
      continue;
    }
    var d = { i0: l.i0, i1: f, bst: null, est: null, tdst: 0, left: null, right: null };
    d.bst = N.quantize.stats(e, d.i0, d.i1), d.est = N.quantize.estats(d.bst);
    var p = { i0: f, i1: l.i1, bst: null, est: null, tdst: 0, left: null, right: null };
    p.bst = { R: [], m: [], N: l.bst.N - d.bst.N };
    for (var u = 0; u < 16; u++) p.bst.R[u] = l.bst.R[u] - d.bst.R[u];
    for (var u = 0; u < 4; u++) p.bst.m[u] = l.bst.m[u] - d.bst.m[u];
    p.est = N.quantize.estats(p.bst), l.left = d, l.right = p, i[s] = d, i.push(p);
  }
  i.sort(function(h, g) {
    return g.bst.N - h.bst.N;
  });
  for (var u = 0; u < i.length; u++) i[u].ind = u;
  return [o, i];
};
N.quantize.getNearest = function(e, t, r, n, o) {
  if (e.left == null)
    return e.tdst = N.quantize.dist(e.est.q, t, r, n, o), e;
  var i = N.quantize.planeDst(e.est, t, r, n, o), a = e.left, s = e.right;
  i > 0 && (a = e.right, s = e.left);
  var u = N.quantize.getNearest(a, t, r, n, o);
  if (u.tdst <= i * i) return u;
  var l = N.quantize.getNearest(s, t, r, n, o);
  return l.tdst < u.tdst ? l : u;
};
N.quantize.planeDst = function(e, t, r, n, o) {
  var i = e.e;
  return i[0] * t + i[1] * r + i[2] * n + i[3] * o - e.eMq;
};
N.quantize.dist = function(e, t, r, n, o) {
  var i = t - e[0], a = r - e[1], s = n - e[2], u = o - e[3];
  return i * i + a * a + s * s + u * u;
};
N.quantize.splitPixels = function(e, t, r, n, o, i) {
  var a = N.quantize.vecDot;
  n -= 4;
  for (var s = 0; r < n; ) {
    for (; a(e, r, o) <= i; ) r += 4;
    for (; a(e, n, o) > i; ) n -= 4;
    if (r >= n) break;
    var u = t[r >> 2];
    t[r >> 2] = t[n >> 2], t[n >> 2] = u, r += 4, n -= 4;
  }
  for (; a(e, r, o) > i; ) r -= 4;
  return r + 4;
};
N.quantize.vecDot = function(e, t, r) {
  return e[t] * r[0] + e[t + 1] * r[1] + e[t + 2] * r[2] + e[t + 3] * r[3];
};
N.quantize.stats = function(e, t, r) {
  for (var n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], o = [0, 0, 0, 0], i = r - t >> 2, a = t; a < r; a += 4) {
    var s = e[a] * 0.00392156862745098, u = e[a + 1] * (1 / 255), l = e[a + 2] * (1 / 255), f = e[a + 3] * (1 / 255);
    o[0] += s, o[1] += u, o[2] += l, o[3] += f, n[0] += s * s, n[1] += s * u, n[2] += s * l, n[3] += s * f, n[5] += u * u, n[6] += u * l, n[7] += u * f, n[10] += l * l, n[11] += l * f, n[15] += f * f;
  }
  return n[4] = n[1], n[8] = n[2], n[9] = n[6], n[12] = n[3], n[13] = n[7], n[14] = n[11], { R: n, m: o, N: i };
};
N.quantize.estats = function(e) {
  var t = e.R, r = e.m, n = e.N, o = r[0], i = r[1], a = r[2], s = r[3], u = n == 0 ? 0 : 1 / n, l = [
    t[0] - o * o * u,
    t[1] - o * i * u,
    t[2] - o * a * u,
    t[3] - o * s * u,
    t[4] - i * o * u,
    t[5] - i * i * u,
    t[6] - i * a * u,
    t[7] - i * s * u,
    t[8] - a * o * u,
    t[9] - a * i * u,
    t[10] - a * a * u,
    t[11] - a * s * u,
    t[12] - s * o * u,
    t[13] - s * i * u,
    t[14] - s * a * u,
    t[15] - s * s * u
  ], f = l, c = N.M4, d = [0.5, 0.5, 0.5, 0.5], p = 0, h = 0;
  if (n != 0)
    for (var g = 0; g < 10 && (d = c.multVec(f, d), h = Math.sqrt(c.dot(d, d)), d = c.sml(1 / h, d), !(Math.abs(h - p) < 1e-9)); g++)
      p = h;
  var b = [o * u, i * u, a * u, s * u], y = c.dot(c.sml(255, b), d);
  return {
    Cov: l,
    q: b,
    e: d,
    L: p,
    eMq255: y,
    eMq: c.dot(d, b),
    rgba: (Math.round(255 * b[3]) << 24 | Math.round(255 * b[2]) << 16 | Math.round(255 * b[1]) << 8 | Math.round(255 * b[0]) << 0) >>> 0
  };
};
N.M4 = {
  multVec: function(e, t) {
    return [
      e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3],
      e[4] * t[0] + e[5] * t[1] + e[6] * t[2] + e[7] * t[3],
      e[8] * t[0] + e[9] * t[1] + e[10] * t[2] + e[11] * t[3],
      e[12] * t[0] + e[13] * t[1] + e[14] * t[2] + e[15] * t[3]
    ];
  },
  dot: function(e, t) {
    return e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3];
  },
  sml: function(e, t) {
    return [e * t[0], e * t[1], e * t[2], e * t[3]];
  }
};
N.encode.concatRGBA = function(e) {
  for (var t = 0, r = 0; r < e.length; r++) t += e[r].byteLength;
  for (var n = new Uint8Array(t), o = 0, r = 0; r < e.length; r++) {
    for (var i = new Uint8Array(e[r]), a = i.length, s = 0; s < a; s += 4) {
      var u = i[s], l = i[s + 1], f = i[s + 2], c = i[s + 3];
      c == 0 && (u = l = f = 0), n[o + s] = u, n[o + s + 1] = l, n[o + s + 2] = f, n[o + s + 3] = c;
    }
    o += a;
  }
  return n.buffer;
};
var Bs = N;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/utils/png.js
var Nm = function(e) {
  if (e === 0)
    return sn.Greyscale;
  if (e === 2)
    return sn.Truecolour;
  if (e === 3)
    return sn.IndexedColour;
  if (e === 4)
    return sn.GreyscaleWithAlpha;
  if (e === 6)
    return sn.TruecolourWithAlpha;
  throw new Error("Unknown color type: " + e);
}, Im = function(e) {
  for (var t = Math.floor(e.length / 4), r = new Uint8Array(t * 3), n = new Uint8Array(t * 1), o = 0, i = 0, a = 0; o < e.length; )
    r[i++] = e[o++], r[i++] = e[o++], r[i++] = e[o++], n[a++] = e[o++];
  return { rgbChannel: r, alphaChannel: n };
}, sn;
(function(e) {
  e.Greyscale = "Greyscale", e.Truecolour = "Truecolour", e.IndexedColour = "IndexedColour", e.GreyscaleWithAlpha = "GreyscaleWithAlpha", e.TruecolourWithAlpha = "TruecolourWithAlpha";
})(sn || (sn = {}));
var Nc = (
  /** @class */
  (function() {
    function e(t) {
      var r = Bs.decode(t), n = Bs.toRGBA8(r);
      if (n.length > 1)
        throw new Error("Animated PNGs are not supported");
      var o = new Uint8Array(n[0]), i = Im(o), a = i.rgbChannel, s = i.alphaChannel;
      this.rgbChannel = a;
      var u = s.some(function(l) {
        return l < 255;
      });
      u && (this.alphaChannel = s), this.type = Nm(r.ctype), this.width = r.width, this.height = r.height, this.bitsPerComponent = 8;
    }
    return e.load = function(t) {
      return new e(t);
    }, e;
  })()
);

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/PngEmbedder.js
var Em = (
  /** @class */
  (function() {
    function e(t) {
      this.image = t, this.bitsPerComponent = t.bitsPerComponent, this.width = t.width, this.height = t.height, this.colorSpace = "DeviceRGB";
    }
    return e.for = function(t) {
      return V(this, void 0, void 0, function() {
        var r;
        return H(this, function(n) {
          return r = Nc.load(t), [2, new e(r)];
        });
      });
    }, e.prototype.embedIntoContext = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n, o;
        return H(this, function(i) {
          return n = this.embedAlphaChannel(t), o = t.flateStream(this.image.rgbChannel, {
            Type: "XObject",
            Subtype: "Image",
            BitsPerComponent: this.image.bitsPerComponent,
            Width: this.image.width,
            Height: this.image.height,
            ColorSpace: this.colorSpace,
            SMask: n
          }), r ? (t.assign(r, o), [2, r]) : [2, t.register(o)];
        });
      });
    }, e.prototype.embedAlphaChannel = function(t) {
      if (this.image.alphaChannel) {
        var r = t.flateStream(this.image.alphaChannel, {
          Type: "XObject",
          Subtype: "Image",
          Height: this.image.height,
          Width: this.image.width,
          BitsPerComponent: this.image.bitsPerComponent,
          ColorSpace: "DeviceGray",
          Decode: [0, 1]
        });
        return t.register(r);
      }
    }, e;
  })()
), Lo = Em;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/Stream.js
var zm = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.bytes = t, this.start = r || 0, this.pos = this.start, this.end = r && n ? r + n : this.bytes.length;
    }
    return Object.defineProperty(e.prototype, "length", {
      get: function() {
        return this.end - this.start;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e.prototype, "isEmpty", {
      get: function() {
        return this.length === 0;
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.getByte = function() {
      return this.pos >= this.end ? -1 : this.bytes[this.pos++];
    }, e.prototype.getUint16 = function() {
      var t = this.getByte(), r = this.getByte();
      return t === -1 || r === -1 ? -1 : (t << 8) + r;
    }, e.prototype.getInt32 = function() {
      var t = this.getByte(), r = this.getByte(), n = this.getByte(), o = this.getByte();
      return (t << 24) + (r << 16) + (n << 8) + o;
    }, e.prototype.getBytes = function(t, r) {
      r === void 0 && (r = !1);
      var n = this.bytes, o = this.pos, i = this.end;
      if (t) {
        var s = o + t;
        s > i && (s = i), this.pos = s;
        var a = n.subarray(o, s);
        return r ? new Uint8ClampedArray(a) : a;
      } else {
        var a = n.subarray(o, i);
        return r ? new Uint8ClampedArray(a) : a;
      }
    }, e.prototype.peekByte = function() {
      var t = this.getByte();
      return this.pos--, t;
    }, e.prototype.peekBytes = function(t, r) {
      r === void 0 && (r = !1);
      var n = this.getBytes(t, r);
      return this.pos -= n.length, n;
    }, e.prototype.skip = function(t) {
      t || (t = 1), this.pos += t;
    }, e.prototype.reset = function() {
      this.pos = this.start;
    }, e.prototype.moveStart = function() {
      this.start = this.pos;
    }, e.prototype.makeSubStream = function(t, r) {
      return new e(this.bytes, t, r);
    }, e.prototype.decode = function() {
      return this.bytes;
    }, e;
  })()
), ra = zm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/DecodeStream.js
var Mm = new Uint8Array(0), Bm = (
  /** @class */
  (function() {
    function e(t) {
      if (this.pos = 0, this.bufferLength = 0, this.eof = !1, this.buffer = Mm, this.minBufferLength = 512, t)
        for (; this.minBufferLength < t; )
          this.minBufferLength *= 2;
    }
    return Object.defineProperty(e.prototype, "isEmpty", {
      get: function() {
        for (; !this.eof && this.bufferLength === 0; )
          this.readBlock();
        return this.bufferLength === 0;
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.getByte = function() {
      for (var t = this.pos; this.bufferLength <= t; ) {
        if (this.eof)
          return -1;
        this.readBlock();
      }
      return this.buffer[this.pos++];
    }, e.prototype.getUint16 = function() {
      var t = this.getByte(), r = this.getByte();
      return t === -1 || r === -1 ? -1 : (t << 8) + r;
    }, e.prototype.getInt32 = function() {
      var t = this.getByte(), r = this.getByte(), n = this.getByte(), o = this.getByte();
      return (t << 24) + (r << 16) + (n << 8) + o;
    }, e.prototype.getBytes = function(t, r) {
      r === void 0 && (r = !1);
      var n, o = this.pos;
      if (t) {
        for (this.ensureBuffer(o + t), n = o + t; !this.eof && this.bufferLength < n; )
          this.readBlock();
        var i = this.bufferLength;
        n > i && (n = i);
      } else {
        for (; !this.eof; )
          this.readBlock();
        n = this.bufferLength;
      }
      this.pos = n;
      var a = this.buffer.subarray(o, n);
      return r && !(a instanceof Uint8ClampedArray) ? new Uint8ClampedArray(a) : a;
    }, e.prototype.peekByte = function() {
      var t = this.getByte();
      return this.pos--, t;
    }, e.prototype.peekBytes = function(t, r) {
      r === void 0 && (r = !1);
      var n = this.getBytes(t, r);
      return this.pos -= n.length, n;
    }, e.prototype.skip = function(t) {
      t || (t = 1), this.pos += t;
    }, e.prototype.reset = function() {
      this.pos = 0;
    }, e.prototype.makeSubStream = function(t, r) {
      for (var n = t + r; this.bufferLength <= n && !this.eof; )
        this.readBlock();
      return new ra(
        this.buffer,
        t,
        r
        /* dict */
      );
    }, e.prototype.decode = function() {
      for (; !this.eof; )
        this.readBlock();
      return this.buffer.subarray(0, this.bufferLength);
    }, e.prototype.readBlock = function() {
      throw new Xe(this.constructor.name, "readBlock");
    }, e.prototype.ensureBuffer = function(t) {
      var r = this.buffer;
      if (t <= r.byteLength)
        return r;
      for (var n = this.minBufferLength; n < t; )
        n *= 2;
      var o = new Uint8Array(n);
      return o.set(r), this.buffer = o;
    }, e;
  })()
), Qt = Bm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/Ascii85Stream.js
var Ic = function(e) {
  return e === 32 || e === 9 || e === 13 || e === 10;
}, jm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, n) || this;
      return o.stream = r, o.input = new Uint8Array(5), n && (n = 0.8 * n), o;
    }
    return t.prototype.readBlock = function() {
      for (var r = 126, n = 122, o = -1, i = this.stream, a = i.getByte(); Ic(a); )
        a = i.getByte();
      if (a === o || a === r) {
        this.eof = !0;
        return;
      }
      var s = this.bufferLength, u, l;
      if (a === n) {
        for (u = this.ensureBuffer(s + 4), l = 0; l < 4; ++l)
          u[s + l] = 0;
        this.bufferLength += 4;
      } else {
        var f = this.input;
        for (f[0] = a, l = 1; l < 5; ++l) {
          for (a = i.getByte(); Ic(a); )
            a = i.getByte();
          if (f[l] = a, a === o || a === r)
            break;
        }
        if (u = this.ensureBuffer(s + l - 1), this.bufferLength += l - 1, l < 5) {
          for (; l < 5; ++l)
            f[l] = 117;
          this.eof = !0;
        }
        var c = 0;
        for (l = 0; l < 5; ++l)
          c = c * 85 + (f[l] - 33);
        for (l = 3; l >= 0; --l)
          u[s + l] = c & 255, c >>= 8;
      }
    }, t;
  })(Qt)
), Ec = jm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/AsciiHexStream.js
var Wm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, n) || this;
      return o.stream = r, o.firstDigit = -1, n && (n = 0.5 * n), o;
    }
    return t.prototype.readBlock = function() {
      var r = 8e3, n = this.stream.getBytes(r);
      if (!n.length) {
        this.eof = !0;
        return;
      }
      for (var o = n.length + 1 >> 1, i = this.ensureBuffer(this.bufferLength + o), a = this.bufferLength, s = this.firstDigit, u = 0, l = n.length; u < l; u++) {
        var f = n[u], c = void 0;
        if (f >= 48 && f <= 57)
          c = f & 15;
        else if (f >= 65 && f <= 70 || f >= 97 && f <= 102)
          c = (f & 15) + 9;
        else if (f === 62) {
          this.eof = !0;
          break;
        } else
          continue;
        s < 0 ? s = c : (i[a++] = s << 4 | c, s = -1);
      }
      s >= 0 && this.eof && (i[a++] = s << 4, s = -1), this.firstDigit = s, this.bufferLength = a;
    }, t;
  })(Qt)
), zc = Wm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/FlateStream.js
var Mc = new Int32Array([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]), Um = new Int32Array([
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  65547,
  65549,
  65551,
  65553,
  131091,
  131095,
  131099,
  131103,
  196643,
  196651,
  196659,
  196667,
  262211,
  262227,
  262243,
  262259,
  327811,
  327843,
  327875,
  327907,
  258,
  258,
  258
]), Lm = new Int32Array([
  1,
  2,
  3,
  4,
  65541,
  65543,
  131081,
  131085,
  196625,
  196633,
  262177,
  262193,
  327745,
  327777,
  393345,
  393409,
  459009,
  459137,
  524801,
  525057,
  590849,
  591361,
  657409,
  658433,
  724993,
  727041,
  794625,
  798721,
  868353,
  876545
]), Vm = [new Int32Array([
  459008,
  524368,
  524304,
  524568,
  459024,
  524400,
  524336,
  590016,
  459016,
  524384,
  524320,
  589984,
  524288,
  524416,
  524352,
  590048,
  459012,
  524376,
  524312,
  589968,
  459028,
  524408,
  524344,
  590032,
  459020,
  524392,
  524328,
  59e4,
  524296,
  524424,
  524360,
  590064,
  459010,
  524372,
  524308,
  524572,
  459026,
  524404,
  524340,
  590024,
  459018,
  524388,
  524324,
  589992,
  524292,
  524420,
  524356,
  590056,
  459014,
  524380,
  524316,
  589976,
  459030,
  524412,
  524348,
  590040,
  459022,
  524396,
  524332,
  590008,
  524300,
  524428,
  524364,
  590072,
  459009,
  524370,
  524306,
  524570,
  459025,
  524402,
  524338,
  590020,
  459017,
  524386,
  524322,
  589988,
  524290,
  524418,
  524354,
  590052,
  459013,
  524378,
  524314,
  589972,
  459029,
  524410,
  524346,
  590036,
  459021,
  524394,
  524330,
  590004,
  524298,
  524426,
  524362,
  590068,
  459011,
  524374,
  524310,
  524574,
  459027,
  524406,
  524342,
  590028,
  459019,
  524390,
  524326,
  589996,
  524294,
  524422,
  524358,
  590060,
  459015,
  524382,
  524318,
  589980,
  459031,
  524414,
  524350,
  590044,
  459023,
  524398,
  524334,
  590012,
  524302,
  524430,
  524366,
  590076,
  459008,
  524369,
  524305,
  524569,
  459024,
  524401,
  524337,
  590018,
  459016,
  524385,
  524321,
  589986,
  524289,
  524417,
  524353,
  590050,
  459012,
  524377,
  524313,
  589970,
  459028,
  524409,
  524345,
  590034,
  459020,
  524393,
  524329,
  590002,
  524297,
  524425,
  524361,
  590066,
  459010,
  524373,
  524309,
  524573,
  459026,
  524405,
  524341,
  590026,
  459018,
  524389,
  524325,
  589994,
  524293,
  524421,
  524357,
  590058,
  459014,
  524381,
  524317,
  589978,
  459030,
  524413,
  524349,
  590042,
  459022,
  524397,
  524333,
  590010,
  524301,
  524429,
  524365,
  590074,
  459009,
  524371,
  524307,
  524571,
  459025,
  524403,
  524339,
  590022,
  459017,
  524387,
  524323,
  589990,
  524291,
  524419,
  524355,
  590054,
  459013,
  524379,
  524315,
  589974,
  459029,
  524411,
  524347,
  590038,
  459021,
  524395,
  524331,
  590006,
  524299,
  524427,
  524363,
  590070,
  459011,
  524375,
  524311,
  524575,
  459027,
  524407,
  524343,
  590030,
  459019,
  524391,
  524327,
  589998,
  524295,
  524423,
  524359,
  590062,
  459015,
  524383,
  524319,
  589982,
  459031,
  524415,
  524351,
  590046,
  459023,
  524399,
  524335,
  590014,
  524303,
  524431,
  524367,
  590078,
  459008,
  524368,
  524304,
  524568,
  459024,
  524400,
  524336,
  590017,
  459016,
  524384,
  524320,
  589985,
  524288,
  524416,
  524352,
  590049,
  459012,
  524376,
  524312,
  589969,
  459028,
  524408,
  524344,
  590033,
  459020,
  524392,
  524328,
  590001,
  524296,
  524424,
  524360,
  590065,
  459010,
  524372,
  524308,
  524572,
  459026,
  524404,
  524340,
  590025,
  459018,
  524388,
  524324,
  589993,
  524292,
  524420,
  524356,
  590057,
  459014,
  524380,
  524316,
  589977,
  459030,
  524412,
  524348,
  590041,
  459022,
  524396,
  524332,
  590009,
  524300,
  524428,
  524364,
  590073,
  459009,
  524370,
  524306,
  524570,
  459025,
  524402,
  524338,
  590021,
  459017,
  524386,
  524322,
  589989,
  524290,
  524418,
  524354,
  590053,
  459013,
  524378,
  524314,
  589973,
  459029,
  524410,
  524346,
  590037,
  459021,
  524394,
  524330,
  590005,
  524298,
  524426,
  524362,
  590069,
  459011,
  524374,
  524310,
  524574,
  459027,
  524406,
  524342,
  590029,
  459019,
  524390,
  524326,
  589997,
  524294,
  524422,
  524358,
  590061,
  459015,
  524382,
  524318,
  589981,
  459031,
  524414,
  524350,
  590045,
  459023,
  524398,
  524334,
  590013,
  524302,
  524430,
  524366,
  590077,
  459008,
  524369,
  524305,
  524569,
  459024,
  524401,
  524337,
  590019,
  459016,
  524385,
  524321,
  589987,
  524289,
  524417,
  524353,
  590051,
  459012,
  524377,
  524313,
  589971,
  459028,
  524409,
  524345,
  590035,
  459020,
  524393,
  524329,
  590003,
  524297,
  524425,
  524361,
  590067,
  459010,
  524373,
  524309,
  524573,
  459026,
  524405,
  524341,
  590027,
  459018,
  524389,
  524325,
  589995,
  524293,
  524421,
  524357,
  590059,
  459014,
  524381,
  524317,
  589979,
  459030,
  524413,
  524349,
  590043,
  459022,
  524397,
  524333,
  590011,
  524301,
  524429,
  524365,
  590075,
  459009,
  524371,
  524307,
  524571,
  459025,
  524403,
  524339,
  590023,
  459017,
  524387,
  524323,
  589991,
  524291,
  524419,
  524355,
  590055,
  459013,
  524379,
  524315,
  589975,
  459029,
  524411,
  524347,
  590039,
  459021,
  524395,
  524331,
  590007,
  524299,
  524427,
  524363,
  590071,
  459011,
  524375,
  524311,
  524575,
  459027,
  524407,
  524343,
  590031,
  459019,
  524391,
  524327,
  589999,
  524295,
  524423,
  524359,
  590063,
  459015,
  524383,
  524319,
  589983,
  459031,
  524415,
  524351,
  590047,
  459023,
  524399,
  524335,
  590015,
  524303,
  524431,
  524367,
  590079
]), 9], Hm = [new Int32Array([
  327680,
  327696,
  327688,
  327704,
  327684,
  327700,
  327692,
  327708,
  327682,
  327698,
  327690,
  327706,
  327686,
  327702,
  327694,
  0,
  327681,
  327697,
  327689,
  327705,
  327685,
  327701,
  327693,
  327709,
  327683,
  327699,
  327691,
  327707,
  327687,
  327703,
  327695,
  0
]), 5], qm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, n) || this;
      o.stream = r;
      var i = r.getByte(), a = r.getByte();
      if (i === -1 || a === -1)
        throw new Error("Invalid header in flate stream: " + i + ", " + a);
      if ((i & 15) !== 8)
        throw new Error("Unknown compression method in flate stream: " + i + ", " + a);
      if (((i << 8) + a) % 31 !== 0)
        throw new Error("Bad FCHECK in flate stream: " + i + ", " + a);
      if (a & 32)
        throw new Error("FDICT bit set in flate stream: " + i + ", " + a);
      return o.codeSize = 0, o.codeBuf = 0, o;
    }
    return t.prototype.readBlock = function() {
      var r, n, o = this.stream, i = this.getBits(3);
      if (i & 1 && (this.eof = !0), i >>= 1, i === 0) {
        var a = void 0;
        if ((a = o.getByte()) === -1)
          throw new Error("Bad block header in flate stream");
        var s = a;
        if ((a = o.getByte()) === -1)
          throw new Error("Bad block header in flate stream");
        if (s |= a << 8, (a = o.getByte()) === -1)
          throw new Error("Bad block header in flate stream");
        var u = a;
        if ((a = o.getByte()) === -1)
          throw new Error("Bad block header in flate stream");
        if (u |= a << 8, u !== (~s & 65535) && (s !== 0 || u !== 0))
          throw new Error("Bad uncompressed block length in flate stream");
        this.codeBuf = 0, this.codeSize = 0;
        var l = this.bufferLength;
        r = this.ensureBuffer(l + s);
        var f = l + s;
        if (this.bufferLength = f, s === 0)
          o.peekByte() === -1 && (this.eof = !0);
        else
          for (var c = l; c < f; ++c) {
            if ((a = o.getByte()) === -1) {
              this.eof = !0;
              break;
            }
            r[c] = a;
          }
        return;
      }
      var d, p;
      if (i === 1)
        d = Vm, p = Hm;
      else if (i === 2) {
        var h = this.getBits(5) + 257, g = this.getBits(5) + 1, b = this.getBits(4) + 4, y = new Uint8Array(Mc.length), w = void 0;
        for (w = 0; w < b; ++w)
          y[Mc[w]] = this.getBits(3);
        var D = this.generateHuffmanTable(y);
        n = 0, w = 0;
        for (var S = h + g, x = new Uint8Array(S), P = void 0, C = void 0, T = void 0; w < S; ) {
          var A = this.getCode(D);
          if (A === 16)
            P = 2, C = 3, T = n;
          else if (A === 17)
            P = 3, C = 3, T = n = 0;
          else if (A === 18)
            P = 7, C = 11, T = n = 0;
          else {
            x[w++] = n = A;
            continue;
          }
          for (var z = this.getBits(P) + C; z-- > 0; )
            x[w++] = T;
        }
        d = this.generateHuffmanTable(x.subarray(0, h)), p = this.generateHuffmanTable(x.subarray(h, S));
      } else
        throw new Error("Unknown block type in flate stream");
      r = this.buffer;
      for (var O = r ? r.length : 0, I = this.bufferLength; ; ) {
        var U = this.getCode(d);
        if (U < 256) {
          I + 1 >= O && (r = this.ensureBuffer(I + 1), O = r.length), r[I++] = U;
          continue;
        }
        if (U === 256) {
          this.bufferLength = I;
          return;
        }
        U -= 257, U = Um[U];
        var E = U >> 16;
        E > 0 && (E = this.getBits(E)), n = (U & 65535) + E, U = this.getCode(p), U = Lm[U], E = U >> 16, E > 0 && (E = this.getBits(E));
        var Z = (U & 65535) + E;
        I + n >= O && (r = this.ensureBuffer(I + n), O = r.length);
        for (var ae = 0; ae < n; ++ae, ++I)
          r[I] = r[I - Z];
      }
    }, t.prototype.getBits = function(r) {
      for (var n = this.stream, o = this.codeSize, i = this.codeBuf, a; o < r; ) {
        if ((a = n.getByte()) === -1)
          throw new Error("Bad encoding in flate stream");
        i |= a << o, o += 8;
      }
      return a = i & (1 << r) - 1, this.codeBuf = i >> r, this.codeSize = o -= r, a;
    }, t.prototype.getCode = function(r) {
      for (var n = this.stream, o = r[0], i = r[1], a = this.codeSize, s = this.codeBuf, u; a < i && (u = n.getByte()) !== -1; )
        s |= u << a, a += 8;
      var l = o[s & (1 << i) - 1];
      typeof o == "number" && console.log("FLATE:", l);
      var f = l >> 16, c = l & 65535;
      if (f < 1 || a < f)
        throw new Error("Bad encoding in flate stream");
      return this.codeBuf = s >> f, this.codeSize = a - f, c;
    }, t.prototype.generateHuffmanTable = function(r) {
      var n = r.length, o = 0, i;
      for (i = 0; i < n; ++i)
        r[i] > o && (o = r[i]);
      for (var a = 1 << o, s = new Int32Array(a), u = 1, l = 0, f = 2; u <= o; ++u, l <<= 1, f <<= 1)
        for (var c = 0; c < n; ++c)
          if (r[c] === u) {
            var d = 0, p = l;
            for (i = 0; i < u; ++i)
              d = d << 1 | p & 1, p >>= 1;
            for (i = d; i < a; i += f)
              s[i] = u << 16 | c;
            ++l;
          }
      return [s, o];
    }, t;
  })(Qt)
), Bc = qm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/LZWStream.js
var Gm = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, n) || this;
      i.stream = r, i.cachedData = 0, i.bitsCached = 0;
      for (var a = 4096, s = {
        earlyChange: o,
        codeLength: 9,
        nextCode: 258,
        dictionaryValues: new Uint8Array(a),
        dictionaryLengths: new Uint16Array(a),
        dictionaryPrevCodes: new Uint16Array(a),
        currentSequence: new Uint8Array(a),
        currentSequenceLength: 0
      }, u = 0; u < 256; ++u)
        s.dictionaryValues[u] = u, s.dictionaryLengths[u] = 1;
      return i.lzwState = s, i;
    }
    return t.prototype.readBlock = function() {
      var r = 512, n = r * 2, o = r, i, a, s, u = this.lzwState;
      if (u) {
        var l = u.earlyChange, f = u.nextCode, c = u.dictionaryValues, d = u.dictionaryLengths, p = u.dictionaryPrevCodes, h = u.codeLength, g = u.prevCode, b = u.currentSequence, y = u.currentSequenceLength, w = 0, D = this.bufferLength, S = this.ensureBuffer(this.bufferLength + n);
        for (i = 0; i < r; i++) {
          var x = this.readBits(h), P = y > 0;
          if (!x || x < 256)
            b[0] = x, y = 1;
          else if (x >= 258)
            if (x < f)
              for (y = d[x], a = y - 1, s = x; a >= 0; a--)
                b[a] = c[s], s = p[s];
            else
              b[y++] = b[0];
          else if (x === 256) {
            h = 9, f = 258, y = 0;
            continue;
          } else {
            this.eof = !0, delete this.lzwState;
            break;
          }
          if (P && (p[f] = g, d[f] = d[g] + 1, c[f] = b[0], f++, h = f + l & f + l - 1 ? h : Math.min(Math.log(f + l) / 0.6931471805599453 + 1, 12) | 0), g = x, w += y, n < w) {
            do
              n += o;
            while (n < w);
            S = this.ensureBuffer(this.bufferLength + n);
          }
          for (a = 0; a < y; a++)
            S[D++] = b[a];
        }
        u.nextCode = f, u.codeLength = h, u.prevCode = g, u.currentSequenceLength = y, this.bufferLength = D;
      }
    }, t.prototype.readBits = function(r) {
      for (var n = this.bitsCached, o = this.cachedData; n < r; ) {
        var i = this.stream.getByte();
        if (i === -1)
          return this.eof = !0, null;
        o = o << 8 | i, n += 8;
      }
      return this.bitsCached = n -= r, this.cachedData = o, o >>> n & (1 << r) - 1;
    }, t;
  })(Qt)
), jc = Gm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/RunLengthStream.js
var Km = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, n) || this;
      return o.stream = r, o;
    }
    return t.prototype.readBlock = function() {
      var r = this.stream.getBytes(2);
      if (!r || r.length < 2 || r[0] === 128) {
        this.eof = !0;
        return;
      }
      var n, o = this.bufferLength, i = r[0];
      if (i < 128) {
        if (n = this.ensureBuffer(o + i + 1), n[o++] = r[1], i > 0) {
          var a = this.stream.getBytes(i);
          n.set(a, o), o += i;
        }
      } else {
        i = 257 - i;
        var s = r[1];
        n = this.ensureBuffer(o + i + 1);
        for (var u = 0; u < i; u++)
          n[o++] = s;
      }
      this.bufferLength = o;
    }, t;
  })(Qt)
), Wc = Km;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/streams/decode.js
var Uc = function(e, t, r) {
  if (t === m.of("FlateDecode"))
    return new Bc(e);
  if (t === m.of("LZWDecode")) {
    var n = 1;
    if (r instanceof W) {
      var o = r.lookup(m.of("EarlyChange"));
      o instanceof B && (n = o.asNumber());
    }
    return new jc(e, void 0, n);
  }
  if (t === m.of("ASCII85Decode"))
    return new Ec(e);
  if (t === m.of("ASCIIHexDecode"))
    return new zc(e);
  if (t === m.of("RunLengthDecode"))
    return new Wc(e);
  throw new nc(t.asString());
}, Vo = function(e) {
  var t = e.dict, r = e.contents, n = new ra(r), o = t.lookup(m.of("Filter")), i = t.lookup(m.of("DecodeParms"));
  if (o instanceof m)
    n = Uc(n, o, i);
  else if (o instanceof Y)
    for (var a = 0, s = o.size(); a < s; a++)
      n = Uc(n, o.lookup(a, m), i && i.lookupMaybe(a, W));
  else if (o)
    throw new rn([m, Y], o);
  return n;
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/PDFPageEmbedder.js
var Xm = function(e) {
  var t = e.MediaBox(), r = t.lookup(2, B).asNumber() - t.lookup(0, B).asNumber(), n = t.lookup(3, B).asNumber() - t.lookup(1, B).asNumber();
  return { left: 0, bottom: 0, right: r, top: n };
}, Zm = function(e) {
  return [1, 0, 0, 1, -e.left, -e.bottom];
}, Ym = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.page = t;
      var o = r ?? Xm(t);
      this.width = o.right - o.left, this.height = o.top - o.bottom, this.boundingBox = o, this.transformationMatrix = n ?? Zm(o);
    }
    return e.for = function(t, r, n) {
      return V(this, void 0, void 0, function() {
        return H(this, function(o) {
          return [2, new e(t, r, n)];
        });
      });
    }, e.prototype.embedIntoContext = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n, o, i, a, s, u, l, f, c, d;
        return H(this, function(p) {
          if (n = this.page.normalizedEntries(), o = n.Contents, i = n.Resources, !o)
            throw new oc();
          return a = this.decodeContents(o), s = this.boundingBox, u = s.left, l = s.bottom, f = s.right, c = s.top, d = t.flateStream(a, {
            Type: "XObject",
            Subtype: "Form",
            FormType: 1,
            BBox: [u, l, f, c],
            Matrix: this.transformationMatrix,
            Resources: i
          }), r ? (t.assign(r, d), [2, r]) : [2, t.register(d)];
        });
      });
    }, e.prototype.decodeContents = function(t) {
      for (var r = Uint8Array.of(v.Newline), n = [], o = 0, i = t.size(); o < i; o++) {
        var a = t.lookup(o, Se), s = void 0;
        if (a instanceof Zt)
          s = Vo(a).decode();
        else if (a instanceof lr)
          s = a.getUnencodedContents();
        else
          throw new ic(a);
        n.push(s, r);
      }
      return kl.apply(void 0, n);
    }, e;
  })()
), Ho = Ym;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/interactive/ViewerPreferences.js
var na = function(e, t) {
  if (e !== void 0)
    return t[e];
}, Un;
(function(e) {
  e.UseNone = "UseNone", e.UseOutlines = "UseOutlines", e.UseThumbs = "UseThumbs", e.UseOC = "UseOC";
})(Un || (Un = {}));
var Ln;
(function(e) {
  e.L2R = "L2R", e.R2L = "R2L";
})(Ln || (Ln = {}));
var Vn;
(function(e) {
  e.None = "None", e.AppDefault = "AppDefault";
})(Vn || (Vn = {}));
var qo;
(function(e) {
  e.Simplex = "Simplex", e.DuplexFlipShortEdge = "DuplexFlipShortEdge", e.DuplexFlipLongEdge = "DuplexFlipLongEdge";
})(qo || (qo = {}));
var Qm = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.lookupBool = function(t) {
      var r = this.dict.lookup(m.of(t));
      if (r instanceof sr)
        return r;
    }, e.prototype.lookupName = function(t) {
      var r = this.dict.lookup(m.of(t));
      if (r instanceof m)
        return r;
    }, e.prototype.HideToolbar = function() {
      return this.lookupBool("HideToolbar");
    }, e.prototype.HideMenubar = function() {
      return this.lookupBool("HideMenubar");
    }, e.prototype.HideWindowUI = function() {
      return this.lookupBool("HideWindowUI");
    }, e.prototype.FitWindow = function() {
      return this.lookupBool("FitWindow");
    }, e.prototype.CenterWindow = function() {
      return this.lookupBool("CenterWindow");
    }, e.prototype.DisplayDocTitle = function() {
      return this.lookupBool("DisplayDocTitle");
    }, e.prototype.NonFullScreenPageMode = function() {
      return this.lookupName("NonFullScreenPageMode");
    }, e.prototype.Direction = function() {
      return this.lookupName("Direction");
    }, e.prototype.PrintScaling = function() {
      return this.lookupName("PrintScaling");
    }, e.prototype.Duplex = function() {
      return this.lookupName("Duplex");
    }, e.prototype.PickTrayByPDFSize = function() {
      return this.lookupBool("PickTrayByPDFSize");
    }, e.prototype.PrintPageRange = function() {
      var t = this.dict.lookup(m.of("PrintPageRange"));
      if (t instanceof Y)
        return t;
    }, e.prototype.NumCopies = function() {
      var t = this.dict.lookup(m.of("NumCopies"));
      if (t instanceof B)
        return t;
    }, e.prototype.getHideToolbar = function() {
      var t, r;
      return (r = (t = this.HideToolbar()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getHideMenubar = function() {
      var t, r;
      return (r = (t = this.HideMenubar()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getHideWindowUI = function() {
      var t, r;
      return (r = (t = this.HideWindowUI()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getFitWindow = function() {
      var t, r;
      return (r = (t = this.FitWindow()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getCenterWindow = function() {
      var t, r;
      return (r = (t = this.CenterWindow()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getDisplayDocTitle = function() {
      var t, r;
      return (r = (t = this.DisplayDocTitle()) === null || t === void 0 ? void 0 : t.asBoolean()) !== null && r !== void 0 ? r : !1;
    }, e.prototype.getNonFullScreenPageMode = function() {
      var t, r, n = (t = this.NonFullScreenPageMode()) === null || t === void 0 ? void 0 : t.decodeText();
      return (r = na(n, Un)) !== null && r !== void 0 ? r : Un.UseNone;
    }, e.prototype.getReadingDirection = function() {
      var t, r, n = (t = this.Direction()) === null || t === void 0 ? void 0 : t.decodeText();
      return (r = na(n, Ln)) !== null && r !== void 0 ? r : Ln.L2R;
    }, e.prototype.getPrintScaling = function() {
      var t, r, n = (t = this.PrintScaling()) === null || t === void 0 ? void 0 : t.decodeText();
      return (r = na(n, Vn)) !== null && r !== void 0 ? r : Vn.AppDefault;
    }, e.prototype.getDuplex = function() {
      var t, r = (t = this.Duplex()) === null || t === void 0 ? void 0 : t.decodeText();
      return na(r, qo);
    }, e.prototype.getPickTrayByPDFSize = function() {
      var t;
      return (t = this.PickTrayByPDFSize()) === null || t === void 0 ? void 0 : t.asBoolean();
    }, e.prototype.getPrintPageRange = function() {
      var t = this.PrintPageRange();
      if (!t)
        return [];
      for (var r = [], n = 0; n < t.size(); n += 2) {
        var o = t.lookup(n, B).asNumber(), i = t.lookup(n + 1, B).asNumber();
        r.push({ start: o, end: i });
      }
      return r;
    }, e.prototype.getNumCopies = function() {
      var t, r;
      return (r = (t = this.NumCopies()) === null || t === void 0 ? void 0 : t.asNumber()) !== null && r !== void 0 ? r : 1;
    }, e.prototype.setHideToolbar = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("HideToolbar"), r);
    }, e.prototype.setHideMenubar = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("HideMenubar"), r);
    }, e.prototype.setHideWindowUI = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("HideWindowUI"), r);
    }, e.prototype.setFitWindow = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("FitWindow"), r);
    }, e.prototype.setCenterWindow = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("CenterWindow"), r);
    }, e.prototype.setDisplayDocTitle = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("DisplayDocTitle"), r);
    }, e.prototype.setNonFullScreenPageMode = function(t) {
      zt(t, "nonFullScreenPageMode", Un);
      var r = m.of(t);
      this.dict.set(m.of("NonFullScreenPageMode"), r);
    }, e.prototype.setReadingDirection = function(t) {
      zt(t, "readingDirection", Ln);
      var r = m.of(t);
      this.dict.set(m.of("Direction"), r);
    }, e.prototype.setPrintScaling = function(t) {
      zt(t, "printScaling", Vn);
      var r = m.of(t);
      this.dict.set(m.of("PrintScaling"), r);
    }, e.prototype.setDuplex = function(t) {
      zt(t, "duplex", qo);
      var r = m.of(t);
      this.dict.set(m.of("Duplex"), r);
    }, e.prototype.setPickTrayByPDFSize = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("PickTrayByPDFSize"), r);
    }, e.prototype.setPrintPageRange = function(t) {
      Array.isArray(t) || (t = [t]);
      for (var r = [], n = 0, o = t.length; n < o; n++)
        r.push(t[n].start), r.push(t[n].end);
      Yi(r, "printPageRange", ["number"]);
      var i = this.dict.context.obj(r);
      this.dict.set(m.of("PrintPageRange"), i);
    }, e.prototype.setNumCopies = function(t) {
      Qe(t, "numCopies", 1, Number.MAX_VALUE), rc(t, "numCopies");
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("NumCopies"), r);
    }, e.fromDict = function(t) {
      return new e(t);
    }, e.create = function(t) {
      var r = t.obj({});
      return new e(r);
    }, e;
  })()
), oa = Qm;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroField.js
var Jm = /\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+Tf/, _m = (
  /** @class */
  (function() {
    function e(t, r) {
      this.dict = t, this.ref = r;
    }
    return e.prototype.T = function() {
      return this.dict.lookupMaybe(m.of("T"), ne, M);
    }, e.prototype.Ff = function() {
      var t = this.getInheritableAttribute(m.of("Ff"));
      return this.dict.context.lookupMaybe(t, B);
    }, e.prototype.V = function() {
      var t = this.getInheritableAttribute(m.of("V"));
      return this.dict.context.lookup(t);
    }, e.prototype.Kids = function() {
      return this.dict.lookupMaybe(m.of("Kids"), Y);
    }, e.prototype.DA = function() {
      var t = this.dict.lookup(m.of("DA"));
      if (t instanceof ne || t instanceof M)
        return t;
    }, e.prototype.setKids = function(t) {
      this.dict.set(m.of("Kids"), this.dict.context.obj(t));
    }, e.prototype.getParent = function() {
      var t = this.dict.get(m.of("Parent"));
      if (t instanceof J) {
        var r = this.dict.lookup(m.of("Parent"), W);
        return new e(r, t);
      }
    }, e.prototype.setParent = function(t) {
      t ? this.dict.set(m.of("Parent"), t) : this.dict.delete(m.of("Parent"));
    }, e.prototype.getFullyQualifiedName = function() {
      var t = this.getParent();
      return t ? t.getFullyQualifiedName() + "." + this.getPartialName() : this.getPartialName();
    }, e.prototype.getPartialName = function() {
      var t;
      return (t = this.T()) === null || t === void 0 ? void 0 : t.decodeText();
    }, e.prototype.setPartialName = function(t) {
      t ? this.dict.set(m.of("T"), M.fromText(t)) : this.dict.delete(m.of("T"));
    }, e.prototype.setDefaultAppearance = function(t) {
      this.dict.set(m.of("DA"), ne.of(t));
    }, e.prototype.getDefaultAppearance = function() {
      var t = this.DA();
      return t instanceof M ? t.decodeText() : t?.asString();
    }, e.prototype.setFontSize = function(t) {
      var r, n = (r = this.getFullyQualifiedName()) !== null && r !== void 0 ? r : "", o = this.getDefaultAppearance();
      if (!o)
        throw new uc(n);
      var i = lo(o, Jm);
      if (!i.match)
        throw new fc(n);
      var a = o.slice(0, i.pos - i.match[0].length), s = i.pos <= o.length ? o.slice(i.pos) : "", u = i.match[1], l = a + " /" + u + " " + t + " Tf " + s;
      this.setDefaultAppearance(l);
    }, e.prototype.getFlags = function() {
      var t, r;
      return (r = (t = this.Ff()) === null || t === void 0 ? void 0 : t.asNumber()) !== null && r !== void 0 ? r : 0;
    }, e.prototype.setFlags = function(t) {
      this.dict.set(m.of("Ff"), B.of(t));
    }, e.prototype.hasFlag = function(t) {
      var r = this.getFlags();
      return (r & t) !== 0;
    }, e.prototype.setFlag = function(t) {
      var r = this.getFlags();
      this.setFlags(r | t);
    }, e.prototype.clearFlag = function(t) {
      var r = this.getFlags();
      this.setFlags(r & ~t);
    }, e.prototype.setFlagTo = function(t, r) {
      r ? this.setFlag(t) : this.clearFlag(t);
    }, e.prototype.getInheritableAttribute = function(t) {
      var r;
      return this.ascend(function(n) {
        r || (r = n.dict.get(t));
      }), r;
    }, e.prototype.ascend = function(t) {
      t(this);
      var r = this.getParent();
      r && r.ascend(t);
    }, e;
  })()
), Go = _m;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/annotation/BorderStyle.js
var $m = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.W = function() {
      var t = this.dict.lookup(m.of("W"));
      if (t instanceof B)
        return t;
    }, e.prototype.getWidth = function() {
      var t, r;
      return (r = (t = this.W()) === null || t === void 0 ? void 0 : t.asNumber()) !== null && r !== void 0 ? r : 1;
    }, e.prototype.setWidth = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("W"), r);
    }, e.fromDict = function(t) {
      return new e(t);
    }, e;
  })()
), ia = $m;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/annotation/PDFAnnotation.js
var ev = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.Rect = function() {
      return this.dict.lookup(m.of("Rect"), Y);
    }, e.prototype.AP = function() {
      return this.dict.lookupMaybe(m.of("AP"), W);
    }, e.prototype.F = function() {
      var t = this.dict.lookup(m.of("F"));
      return this.dict.context.lookupMaybe(t, B);
    }, e.prototype.getRectangle = function() {
      var t, r = this.Rect();
      return (t = r?.asRectangle()) !== null && t !== void 0 ? t : { x: 0, y: 0, width: 0, height: 0 };
    }, e.prototype.setRectangle = function(t) {
      var r = t.x, n = t.y, o = t.width, i = t.height, a = this.dict.context.obj([r, n, r + o, n + i]);
      this.dict.set(m.of("Rect"), a);
    }, e.prototype.getAppearanceState = function() {
      var t = this.dict.lookup(m.of("AS"));
      if (t instanceof m)
        return t;
    }, e.prototype.setAppearanceState = function(t) {
      this.dict.set(m.of("AS"), t);
    }, e.prototype.setAppearances = function(t) {
      this.dict.set(m.of("AP"), t);
    }, e.prototype.ensureAP = function() {
      var t = this.AP();
      return t || (t = this.dict.context.obj({}), this.dict.set(m.of("AP"), t)), t;
    }, e.prototype.getNormalAppearance = function() {
      var t = this.ensureAP(), r = t.get(m.of("N"));
      if (r instanceof J || r instanceof W)
        return r;
      throw new Error("Unexpected N type: " + r?.constructor.name);
    }, e.prototype.setNormalAppearance = function(t) {
      var r = this.ensureAP();
      r.set(m.of("N"), t);
    }, e.prototype.setRolloverAppearance = function(t) {
      var r = this.ensureAP();
      r.set(m.of("R"), t);
    }, e.prototype.setDownAppearance = function(t) {
      var r = this.ensureAP();
      r.set(m.of("D"), t);
    }, e.prototype.removeRolloverAppearance = function() {
      var t = this.AP();
      t?.delete(m.of("R"));
    }, e.prototype.removeDownAppearance = function() {
      var t = this.AP();
      t?.delete(m.of("D"));
    }, e.prototype.getAppearances = function() {
      var t = this.AP();
      if (t) {
        var r = t.lookup(m.of("N"), W, Se), n = t.lookupMaybe(m.of("R"), W, Se), o = t.lookupMaybe(m.of("D"), W, Se);
        return { normal: r, rollover: n, down: o };
      }
    }, e.prototype.getFlags = function() {
      var t, r;
      return (r = (t = this.F()) === null || t === void 0 ? void 0 : t.asNumber()) !== null && r !== void 0 ? r : 0;
    }, e.prototype.setFlags = function(t) {
      this.dict.set(m.of("F"), B.of(t));
    }, e.prototype.hasFlag = function(t) {
      var r = this.getFlags();
      return (r & t) !== 0;
    }, e.prototype.setFlag = function(t) {
      var r = this.getFlags();
      this.setFlags(r | t);
    }, e.prototype.clearFlag = function(t) {
      var r = this.getFlags();
      this.setFlags(r & ~t);
    }, e.prototype.setFlagTo = function(t, r) {
      r ? this.setFlag(t) : this.clearFlag(t);
    }, e.fromDict = function(t) {
      return new e(t);
    }, e;
  })()
), js = ev;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/annotation/AppearanceCharacteristics.js
var tv = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.R = function() {
      var t = this.dict.lookup(m.of("R"));
      if (t instanceof B)
        return t;
    }, e.prototype.BC = function() {
      var t = this.dict.lookup(m.of("BC"));
      if (t instanceof Y)
        return t;
    }, e.prototype.BG = function() {
      var t = this.dict.lookup(m.of("BG"));
      if (t instanceof Y)
        return t;
    }, e.prototype.CA = function() {
      var t = this.dict.lookup(m.of("CA"));
      if (t instanceof M || t instanceof ne)
        return t;
    }, e.prototype.RC = function() {
      var t = this.dict.lookup(m.of("RC"));
      if (t instanceof M || t instanceof ne)
        return t;
    }, e.prototype.AC = function() {
      var t = this.dict.lookup(m.of("AC"));
      if (t instanceof M || t instanceof ne)
        return t;
    }, e.prototype.getRotation = function() {
      var t;
      return (t = this.R()) === null || t === void 0 ? void 0 : t.asNumber();
    }, e.prototype.getBorderColor = function() {
      var t = this.BC();
      if (t) {
        for (var r = [], n = 0, o = t?.size(); n < o; n++) {
          var i = t.get(n);
          i instanceof B && r.push(i.asNumber());
        }
        return r;
      }
    }, e.prototype.getBackgroundColor = function() {
      var t = this.BG();
      if (t) {
        for (var r = [], n = 0, o = t?.size(); n < o; n++) {
          var i = t.get(n);
          i instanceof B && r.push(i.asNumber());
        }
        return r;
      }
    }, e.prototype.getCaptions = function() {
      var t = this.CA(), r = this.RC(), n = this.AC();
      return {
        normal: t?.decodeText(),
        rollover: r?.decodeText(),
        down: n?.decodeText()
      };
    }, e.prototype.setRotation = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("R"), r);
    }, e.prototype.setBorderColor = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("BC"), r);
    }, e.prototype.setBackgroundColor = function(t) {
      var r = this.dict.context.obj(t);
      this.dict.set(m.of("BG"), r);
    }, e.prototype.setCaptions = function(t) {
      var r = M.fromText(t.normal);
      if (this.dict.set(m.of("CA"), r), t.rollover) {
        var n = M.fromText(t.rollover);
        this.dict.set(m.of("RC"), n);
      } else
        this.dict.delete(m.of("RC"));
      if (t.down) {
        var o = M.fromText(t.down);
        this.dict.set(m.of("AC"), o);
      } else
        this.dict.delete(m.of("AC"));
    }, e.fromDict = function(t) {
      return new e(t);
    }, e;
  })()
), Ko = tv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/annotation/PDFWidgetAnnotation.js
var rv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.MK = function() {
      var r = this.dict.lookup(m.of("MK"));
      if (r instanceof W)
        return r;
    }, t.prototype.BS = function() {
      var r = this.dict.lookup(m.of("BS"));
      if (r instanceof W)
        return r;
    }, t.prototype.DA = function() {
      var r = this.dict.lookup(m.of("DA"));
      if (r instanceof ne || r instanceof M)
        return r;
    }, t.prototype.P = function() {
      var r = this.dict.get(m.of("P"));
      if (r instanceof J)
        return r;
    }, t.prototype.setP = function(r) {
      this.dict.set(m.of("P"), r);
    }, t.prototype.setDefaultAppearance = function(r) {
      this.dict.set(m.of("DA"), ne.of(r));
    }, t.prototype.getDefaultAppearance = function() {
      var r = this.DA();
      return r instanceof M ? r.decodeText() : r?.asString();
    }, t.prototype.getAppearanceCharacteristics = function() {
      var r = this.MK();
      if (r)
        return Ko.fromDict(r);
    }, t.prototype.getOrCreateAppearanceCharacteristics = function() {
      var r = this.MK();
      if (r)
        return Ko.fromDict(r);
      var n = Ko.fromDict(this.dict.context.obj({}));
      return this.dict.set(m.of("MK"), n.dict), n;
    }, t.prototype.getBorderStyle = function() {
      var r = this.BS();
      if (r)
        return ia.fromDict(r);
    }, t.prototype.getOrCreateBorderStyle = function() {
      var r = this.BS();
      if (r)
        return ia.fromDict(r);
      var n = ia.fromDict(this.dict.context.obj({}));
      return this.dict.set(m.of("BS"), n.dict), n;
    }, t.prototype.getOnValue = function() {
      var r, n = (r = this.getAppearances()) === null || r === void 0 ? void 0 : r.normal;
      if (n instanceof W)
        for (var o = n.keys(), i = 0, a = o.length; i < a; i++) {
          var s = o[i];
          if (s !== m.of("Off"))
            return s;
        }
    }, t.fromDict = function(r) {
      return new t(r);
    }, t.create = function(r, n) {
      var o = r.obj({
        Type: "Annot",
        Subtype: "Widget",
        Rect: [0, 0, 0, 0],
        Parent: n
      });
      return new t(o);
    }, t;
  })(js)
), Hn = rv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroTerminal.js
var nv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.FT = function() {
      var r = this.getInheritableAttribute(m.of("FT"));
      return this.dict.context.lookup(r, m);
    }, t.prototype.getWidgets = function() {
      var r = this.Kids();
      if (!r)
        return [Hn.fromDict(this.dict)];
      for (var n = new Array(r.size()), o = 0, i = r.size(); o < i; o++) {
        var a = r.lookup(o, W);
        n[o] = Hn.fromDict(a);
      }
      return n;
    }, t.prototype.addWidget = function(r) {
      var n = this.normalizedEntries().Kids;
      n.push(r);
    }, t.prototype.removeWidget = function(r) {
      var n = this.Kids();
      if (n) {
        if (r < 0 || r > n.size())
          throw new zn(r, 0, n.size());
        n.remove(r);
      } else {
        if (r !== 0)
          throw new zn(r, 0, 0);
        this.setKids([]);
      }
    }, t.prototype.normalizedEntries = function() {
      var r = this.Kids();
      return r || (r = this.dict.context.obj([this.ref]), this.dict.set(m.of("Kids"), r)), { Kids: r };
    }, t.fromDict = function(r, n) {
      return new t(r, n);
    }, t;
  })(Go)
), vt = nv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroButton.js
var ov = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.Opt = function() {
      return this.dict.lookupMaybe(m.of("Opt"), ne, M, Y);
    }, t.prototype.setOpt = function(r) {
      this.dict.set(m.of("Opt"), this.dict.context.obj(r));
    }, t.prototype.getExportValues = function() {
      var r = this.Opt();
      if (r) {
        if (r instanceof ne || r instanceof M)
          return [r];
        for (var n = [], o = 0, i = r.size(); o < i; o++) {
          var a = r.lookup(o);
          (a instanceof ne || a instanceof M) && n.push(a);
        }
        return n;
      }
    }, t.prototype.removeExportValue = function(r) {
      var n = this.Opt();
      if (n)
        if (n instanceof ne || n instanceof M) {
          if (r !== 0)
            throw new zn(r, 0, 0);
          this.setOpt([]);
        } else {
          if (r < 0 || r > n.size())
            throw new zn(r, 0, n.size());
          n.remove(r);
        }
    }, t.prototype.normalizeExportValues = function() {
      for (var r, n, o, i, a = (r = this.getExportValues()) !== null && r !== void 0 ? r : [], s = [], u = this.getWidgets(), l = 0, f = u.length; l < f; l++) {
        var c = u[l], d = (n = a[l]) !== null && n !== void 0 ? n : M.fromText((i = (o = c.getOnValue()) === null || o === void 0 ? void 0 : o.decodeText()) !== null && i !== void 0 ? i : "");
        s.push(d);
      }
      this.setOpt(s);
    }, t.prototype.addOpt = function(r, n) {
      var o;
      this.normalizeExportValues();
      var i = r.decodeText(), a;
      if (n)
        for (var s = (o = this.getExportValues()) !== null && o !== void 0 ? o : [], u = 0, l = s.length; u < l; u++) {
          var f = s[u];
          f.decodeText() === i && (a = u);
        }
      var c = this.Opt();
      return c.push(r), a ?? c.size() - 1;
    }, t.prototype.addWidgetWithOpt = function(r, n, o) {
      var i = this.addOpt(n, o), a = m.of(String(i));
      return this.addWidget(r), a;
    }, t;
  })(vt)
), ln = ov;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroCheckBox.js
var iv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.setValue = function(r) {
      var n, o = (n = this.getOnValue()) !== null && n !== void 0 ? n : m.of("Yes");
      if (r !== o && r !== m.of("Off"))
        throw new Mn();
      this.dict.set(m.of("V"), r);
      for (var i = this.getWidgets(), a = 0, s = i.length; a < s; a++) {
        var u = i[a], l = u.getOnValue() === r ? r : m.of("Off");
        u.setAppearanceState(l);
      }
    }, t.prototype.getValue = function() {
      var r = this.V();
      return r instanceof m ? r : m.of("Off");
    }, t.prototype.getOnValue = function() {
      var r = this.getWidgets()[0];
      return r?.getOnValue();
    }, t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Btn",
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(ln)
), Dr = iv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/flags.js
var Ee = function(e) {
  return 1 << e;
}, Pt;
(function(e) {
  e[e.ReadOnly = Ee(0)] = "ReadOnly", e[e.Required = Ee(1)] = "Required", e[e.NoExport = Ee(2)] = "NoExport";
})(Pt || (Pt = {}));
var _e;
(function(e) {
  e[e.NoToggleToOff = Ee(14)] = "NoToggleToOff", e[e.Radio = Ee(15)] = "Radio", e[e.PushButton = Ee(16)] = "PushButton", e[e.RadiosInUnison = Ee(25)] = "RadiosInUnison";
})(_e || (_e = {}));
var Pe;
(function(e) {
  e[e.Multiline = Ee(12)] = "Multiline", e[e.Password = Ee(13)] = "Password", e[e.FileSelect = Ee(20)] = "FileSelect", e[e.DoNotSpellCheck = Ee(22)] = "DoNotSpellCheck", e[e.DoNotScroll = Ee(23)] = "DoNotScroll", e[e.Comb = Ee(24)] = "Comb", e[e.RichText = Ee(25)] = "RichText";
})(Pe || (Pe = {}));
var ue;
(function(e) {
  e[e.Combo = Ee(17)] = "Combo", e[e.Edit = Ee(18)] = "Edit", e[e.Sort = Ee(19)] = "Sort", e[e.MultiSelect = Ee(21)] = "MultiSelect", e[e.DoNotSpellCheck = Ee(22)] = "DoNotSpellCheck", e[e.CommitOnSelChange = Ee(26)] = "CommitOnSelChange";
})(ue || (ue = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroChoice.js
var av = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.setValues = function(r) {
      if (this.hasFlag(ue.Combo) && !this.hasFlag(ue.Edit) && !this.valuesAreValid(r))
        throw new Mn();
      if (r.length === 0 && this.dict.delete(m.of("V")), r.length === 1 && this.dict.set(m.of("V"), r[0]), r.length > 1) {
        if (!this.hasFlag(ue.MultiSelect))
          throw new lc();
        this.dict.set(m.of("V"), this.dict.context.obj(r));
      }
      this.updateSelectedIndices(r);
    }, t.prototype.valuesAreValid = function(r) {
      for (var n = this.getOptions(), o = function(u, l) {
        var f = r[u].decodeText();
        if (!n.find(function(c) {
          return f === (c.display || c.value).decodeText();
        }))
          return { value: !1 };
      }, i = 0, a = r.length; i < a; i++) {
        var s = o(i, a);
        if (typeof s == "object")
          return s.value;
      }
      return !0;
    }, t.prototype.updateSelectedIndices = function(r) {
      if (r.length > 1) {
        for (var n = new Array(r.length), o = this.getOptions(), i = function(u, l) {
          var f = r[u].decodeText();
          n[u] = o.findIndex(function(c) {
            return f === (c.display || c.value).decodeText();
          });
        }, a = 0, s = r.length; a < s; a++)
          i(a, s);
        this.dict.set(m.of("I"), this.dict.context.obj(n.sort()));
      } else
        this.dict.delete(m.of("I"));
    }, t.prototype.getValues = function() {
      var r = this.V();
      if (r instanceof ne || r instanceof M)
        return [r];
      if (r instanceof Y) {
        for (var n = [], o = 0, i = r.size(); o < i; o++) {
          var a = r.lookup(o);
          (a instanceof ne || a instanceof M) && n.push(a);
        }
        return n;
      }
      return [];
    }, t.prototype.Opt = function() {
      return this.dict.lookupMaybe(m.of("Opt"), ne, M, Y);
    }, t.prototype.setOptions = function(r) {
      for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++) {
        var a = r[o], s = a.value, u = a.display;
        n[o] = this.dict.context.obj([s, u || s]);
      }
      this.dict.set(m.of("Opt"), this.dict.context.obj(n));
    }, t.prototype.getOptions = function() {
      var r = this.Opt();
      if (r instanceof ne || r instanceof M)
        return [{ value: r, display: r }];
      if (r instanceof Y) {
        for (var n = [], o = 0, i = r.size(); o < i; o++) {
          var a = r.lookup(o);
          if ((a instanceof ne || a instanceof M) && n.push({ value: a, display: a }), a instanceof Y && a.size() > 0) {
            var s = a.lookup(0, ne, M), u = a.lookupMaybe(1, ne, M);
            n.push({ value: s, display: u || s });
          }
        }
        return n;
      }
      return [];
    }, t;
  })(vt)
), Xo = av;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroComboBox.js
var sv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Ch",
        Ff: ue.Combo,
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(Xo)
), Pr = sv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroNonTerminal.js
var lv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.addField = function(r) {
      var n = this.normalizedEntries().Kids;
      n?.push(r);
    }, t.prototype.normalizedEntries = function() {
      var r = this.Kids();
      return r || (r = this.dict.context.obj([]), this.dict.set(m.of("Kids"), r)), { Kids: r };
    }, t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({}), o = r.register(n);
      return new t(n, o);
    }, t;
  })(Go)
), Tr = lv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroSignature.js
var uv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.fromDict = function(r, n) {
      return new t(r, n);
    }, t;
  })(vt)
), un = uv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroText.js
var fv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.MaxLen = function() {
      var r = this.dict.lookup(m.of("MaxLen"));
      if (r instanceof B)
        return r;
    }, t.prototype.Q = function() {
      var r = this.dict.lookup(m.of("Q"));
      if (r instanceof B)
        return r;
    }, t.prototype.setMaxLength = function(r) {
      this.dict.set(m.of("MaxLen"), B.of(r));
    }, t.prototype.removeMaxLength = function() {
      this.dict.delete(m.of("MaxLen"));
    }, t.prototype.getMaxLength = function() {
      var r;
      return (r = this.MaxLen()) === null || r === void 0 ? void 0 : r.asNumber();
    }, t.prototype.setQuadding = function(r) {
      this.dict.set(m.of("Q"), B.of(r));
    }, t.prototype.getQuadding = function() {
      var r;
      return (r = this.Q()) === null || r === void 0 ? void 0 : r.asNumber();
    }, t.prototype.setValue = function(r) {
      this.dict.set(m.of("V"), r);
    }, t.prototype.removeValue = function() {
      this.dict.delete(m.of("V"));
    }, t.prototype.getValue = function() {
      var r = this.V();
      if (r instanceof ne || r instanceof M)
        return r;
    }, t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Tx",
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(vt)
), Rr = fv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroPushButton.js
var cv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Btn",
        Ff: _e.PushButton,
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(ln)
), Cr = cv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroRadioButton.js
var dv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.setValue = function(r) {
      var n = this.getOnValues();
      if (!n.includes(r) && r !== m.of("Off"))
        throw new Mn();
      this.dict.set(m.of("V"), r);
      for (var o = this.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i], u = s.getOnValue() === r ? r : m.of("Off");
        s.setAppearanceState(u);
      }
    }, t.prototype.getValue = function() {
      var r = this.V();
      return r instanceof m ? r : m.of("Off");
    }, t.prototype.getOnValues = function() {
      for (var r = this.getWidgets(), n = [], o = 0, i = r.length; o < i; o++) {
        var a = r[o].getOnValue();
        a && n.push(a);
      }
      return n;
    }, t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Btn",
        Ff: _e.Radio,
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(ln)
), Ar = dv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroListBox.js
var hv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.fromDict = function(r, n) {
      return new t(r, n);
    }, t.create = function(r) {
      var n = r.obj({
        FT: "Ch",
        Kids: []
      }), o = r.register(n);
      return new t(n, o);
    }, t;
  })(Xo)
), Or = hv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/utils.js
var Zo = function(e) {
  if (!e)
    return [];
  for (var t = [], r = 0, n = e.size(); r < n; r++) {
    var o = e.get(r), i = e.lookup(r);
    o instanceof J && i instanceof W && t.push([Us(i, o), o]);
  }
  return t;
}, Us = function(e, t) {
  var r = pv(e);
  return r ? Tr.fromDict(e, t) : mv(e, t);
}, pv = function(e) {
  var t = e.lookup(m.of("Kids"));
  if (t instanceof Y)
    for (var r = 0, n = t.size(); r < n; r++) {
      var o = t.lookup(r), i = o instanceof W && o.has(m.of("T"));
      if (i)
        return !0;
    }
  return !1;
}, mv = function(e, t) {
  var r = Ls(e, m.of("FT")), n = e.context.lookup(r, m);
  return n === m.of("Btn") ? vv(e, t) : n === m.of("Ch") ? gv(e, t) : n === m.of("Tx") ? Rr.fromDict(e, t) : n === m.of("Sig") ? un.fromDict(e, t) : vt.fromDict(e, t);
}, vv = function(e, t) {
  var r, n = Ls(e, m.of("Ff")), o = e.context.lookupMaybe(n, B), i = (r = o?.asNumber()) !== null && r !== void 0 ? r : 0;
  return Ws(i, _e.PushButton) ? Cr.fromDict(e, t) : Ws(i, _e.Radio) ? Ar.fromDict(e, t) : Dr.fromDict(e, t);
}, gv = function(e, t) {
  var r, n = Ls(e, m.of("Ff")), o = e.context.lookupMaybe(n, B), i = (r = o?.asNumber()) !== null && r !== void 0 ? r : 0;
  return Ws(i, ue.Combo) ? Pr.fromDict(e, t) : Or.fromDict(e, t);
}, Ws = function(e, t) {
  return (e & t) !== 0;
}, Ls = function(e, t) {
  var r;
  return Lc(e, function(n) {
    r || (r = n.get(t));
  }), r;
}, Lc = function(e, t) {
  t(e);
  var r = e.lookupMaybe(m.of("Parent"), W);
  r && Lc(r, t);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/acroform/PDFAcroForm.js
var yv = (
  /** @class */
  (function() {
    function e(t) {
      this.dict = t;
    }
    return e.prototype.Fields = function() {
      var t = this.dict.lookup(m.of("Fields"));
      if (t instanceof Y)
        return t;
    }, e.prototype.getFields = function() {
      for (var t = this.normalizedEntries().Fields, r = new Array(t.size()), n = 0, o = t.size(); n < o; n++) {
        var i = t.get(n), a = t.lookup(n, W);
        r[n] = [Us(a, i), i];
      }
      return r;
    }, e.prototype.getAllFields = function() {
      var t = [], r = function(n) {
        if (n)
          for (var o = 0, i = n.length; o < i; o++) {
            var a = n[o];
            t.push(a);
            var s = a[0];
            s instanceof Tr && r(Zo(s.Kids()));
          }
      };
      return r(this.getFields()), t;
    }, e.prototype.addField = function(t) {
      var r = this.normalizedEntries().Fields;
      r?.push(t);
    }, e.prototype.removeField = function(t) {
      var r = t.getParent(), n = r === void 0 ? this.normalizedEntries().Fields : r.Kids(), o = n?.indexOf(t.ref);
      if (n === void 0 || o === void 0)
        throw new Error("Tried to remove inexistent field " + t.getFullyQualifiedName());
      n.remove(o), r !== void 0 && n.size() === 0 && this.removeField(r);
    }, e.prototype.normalizedEntries = function() {
      var t = this.Fields();
      return t || (t = this.dict.context.obj([]), this.dict.set(m.of("Fields"), t)), { Fields: t };
    }, e.fromDict = function(t) {
      return new e(t);
    }, e.create = function(t) {
      var r = t.obj({ Fields: [] });
      return new e(r);
    }, e;
  })()
), fn = yv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFCatalog.js
var bv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.Pages = function() {
      return this.lookup(m.of("Pages"), W);
    }, t.prototype.AcroForm = function() {
      return this.lookupMaybe(m.of("AcroForm"), W);
    }, t.prototype.getAcroForm = function() {
      var r = this.AcroForm();
      if (r)
        return fn.fromDict(r);
    }, t.prototype.getOrCreateAcroForm = function() {
      var r = this.getAcroForm();
      if (!r) {
        r = fn.create(this.context);
        var n = this.context.register(r.dict);
        this.set(m.of("AcroForm"), n);
      }
      return r;
    }, t.prototype.ViewerPreferences = function() {
      return this.lookupMaybe(m.of("ViewerPreferences"), W);
    }, t.prototype.getViewerPreferences = function() {
      var r = this.ViewerPreferences();
      if (r)
        return oa.fromDict(r);
    }, t.prototype.getOrCreateViewerPreferences = function() {
      var r = this.getViewerPreferences();
      if (!r) {
        r = oa.create(this.context);
        var n = this.context.register(r.dict);
        this.set(m.of("ViewerPreferences"), n);
      }
      return r;
    }, t.prototype.insertLeafNode = function(r, n) {
      var o = this.get(m.of("Pages")), i = this.Pages().insertLeafNode(r, n);
      return i || o;
    }, t.prototype.removeLeafNode = function(r) {
      this.Pages().removeLeafNode(r);
    }, t.withContextAndPages = function(r, n) {
      var o = /* @__PURE__ */ new Map();
      return o.set(m.of("Type"), m.of("Catalog")), o.set(m.of("Pages"), n), new t(o, r);
    }, t.fromMapWithContext = function(r, n) {
      return new t(r, n);
    }, t;
  })(W)
), Yo = bv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/structures/PDFPageTree.js
var xv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t.prototype.Parent = function() {
      return this.lookup(m.of("Parent"));
    }, t.prototype.Kids = function() {
      return this.lookup(m.of("Kids"), Y);
    }, t.prototype.Count = function() {
      return this.lookup(m.of("Count"), B);
    }, t.prototype.pushTreeNode = function(r) {
      var n = this.Kids();
      n.push(r);
    }, t.prototype.pushLeafNode = function(r) {
      var n = this.Kids();
      this.insertLeafKid(n.size(), r);
    }, t.prototype.insertLeafNode = function(r, n) {
      var o = this.Kids(), i = this.Count().asNumber();
      if (n > i)
        throw new Ts(n, i);
      for (var a = n, s = 0, u = o.size(); s < u; s++) {
        if (a === 0) {
          this.insertLeafKid(s, r);
          return;
        }
        var l = o.get(s), f = this.context.lookup(l);
        if (f instanceof t) {
          if (f.Count().asNumber() > a)
            return f.insertLeafNode(r, a) || l;
          a -= f.Count().asNumber();
        }
        f instanceof rt && (a -= 1);
      }
      if (a === 0) {
        this.insertLeafKid(o.size(), r);
        return;
      }
      throw new Rs(n, "insertLeafNode");
    }, t.prototype.removeLeafNode = function(r, n) {
      n === void 0 && (n = !0);
      var o = this.Kids(), i = this.Count().asNumber();
      if (r >= i)
        throw new Ts(r, i);
      for (var a = r, s = 0, u = o.size(); s < u; s++) {
        var l = o.get(s), f = this.context.lookup(l);
        if (f instanceof t)
          if (f.Count().asNumber() > a) {
            f.removeLeafNode(a, n), n && f.Kids().size() === 0 && o.remove(s);
            return;
          } else
            a -= f.Count().asNumber();
        if (f instanceof rt)
          if (a === 0) {
            this.removeKid(s);
            return;
          } else
            a -= 1;
      }
      throw new Rs(r, "removeLeafNode");
    }, t.prototype.ascend = function(r) {
      r(this);
      var n = this.Parent();
      n && n.ascend(r);
    }, t.prototype.traverse = function(r) {
      for (var n = this.Kids(), o = 0, i = n.size(); o < i; o++) {
        var a = n.get(o), s = this.context.lookup(a);
        s instanceof t && s.traverse(r), r(s, a);
      }
    }, t.prototype.insertLeafKid = function(r, n) {
      var o = this.Kids();
      this.ascend(function(i) {
        var a = i.Count().asNumber() + 1;
        i.set(m.of("Count"), B.of(a));
      }), o.insert(r, n);
    }, t.prototype.removeKid = function(r) {
      var n = this.Kids(), o = n.lookup(r);
      o instanceof rt && this.ascend(function(i) {
        var a = i.Count().asNumber() - 1;
        i.set(m.of("Count"), B.of(a));
      }), n.remove(r);
    }, t.withContext = function(r, n) {
      var o = /* @__PURE__ */ new Map();
      return o.set(m.of("Type"), m.of("Pages")), o.set(m.of("Kids"), r.obj([])), o.set(m.of("Count"), r.obj(0)), n && o.set(m.of("Parent"), n), new t(o, r);
    }, t.fromMapWithContext = function(r, n) {
      return new t(r, n);
    }, t;
  })(W)
), Qo = xv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/Numeric.js
var Ve = new Uint8Array(256);
Ve[v.Zero] = 1;
Ve[v.One] = 1;
Ve[v.Two] = 1;
Ve[v.Three] = 1;
Ve[v.Four] = 1;
Ve[v.Five] = 1;
Ve[v.Six] = 1;
Ve[v.Seven] = 1;
Ve[v.Eight] = 1;
Ve[v.Nine] = 1;
var aa = new Uint8Array(256);
aa[v.Period] = 1;
aa[v.Plus] = 1;
aa[v.Minus] = 1;
var Jo = new Uint8Array(256);
for (qn = 0, Vc = 256; qn < Vc; qn++)
  Jo[qn] = Ve[qn] || aa[qn] ? 1 : 0;
var qn, Vc;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/BaseParser.js
var Hc = v.Newline, qc = v.CarriageReturn, Fv = (
  /** @class */
  (function() {
    function e(t, r) {
      r === void 0 && (r = !1), this.bytes = t, this.capNumbers = r;
    }
    return e.prototype.parseRawInt = function() {
      for (var t = ""; !this.bytes.done(); ) {
        var r = this.bytes.peek();
        if (!Ve[r])
          break;
        t += dt(this.bytes.next());
      }
      var n = Number(t);
      if (!t || !isFinite(n))
        throw new Cs(this.bytes.position(), t);
      return n;
    }, e.prototype.parseRawNumber = function() {
      for (var t = ""; !this.bytes.done(); ) {
        var r = this.bytes.peek();
        if (!Jo[r] || (t += dt(this.bytes.next()), r === v.Period))
          break;
      }
      for (; !this.bytes.done(); ) {
        var r = this.bytes.peek();
        if (!Ve[r])
          break;
        t += dt(this.bytes.next());
      }
      var n = Number(t);
      if (!t || !isFinite(n))
        throw new Cs(this.bytes.position(), t);
      if (n > Number.MAX_SAFE_INTEGER)
        if (this.capNumbers) {
          var o = "Parsed number that is too large for some PDF readers: " + t + ", using Number.MAX_SAFE_INTEGER instead.";
          return console.warn(o), Number.MAX_SAFE_INTEGER;
        } else {
          var o = "Parsed number that is too large for some PDF readers: " + t + ", not capping.";
          console.warn(o);
        }
      return n;
    }, e.prototype.skipWhitespace = function() {
      for (; !this.bytes.done() && Dt[this.bytes.peek()]; )
        this.bytes.next();
    }, e.prototype.skipLine = function() {
      for (; !this.bytes.done(); ) {
        var t = this.bytes.peek();
        if (t === Hc || t === qc)
          return;
        this.bytes.next();
      }
    }, e.prototype.skipComment = function() {
      if (this.bytes.peek() !== v.Percent)
        return !1;
      for (; !this.bytes.done(); ) {
        var t = this.bytes.peek();
        if (t === Hc || t === qc)
          return !0;
        this.bytes.next();
      }
      return !0;
    }, e.prototype.skipWhitespaceAndComments = function() {
      for (this.skipWhitespace(); this.skipComment(); )
        this.skipWhitespace();
    }, e.prototype.matchKeyword = function(t) {
      for (var r = this.bytes.offset(), n = 0, o = t.length; n < o; n++)
        if (this.bytes.done() || this.bytes.next() !== t[n])
          return this.bytes.moveTo(r), !1;
      return !0;
    }, e;
  })()
), Gc = Fv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/ByteStream.js
var wv = (
  /** @class */
  (function() {
    function e(t) {
      this.idx = 0, this.line = 0, this.column = 0, this.bytes = t, this.length = this.bytes.length;
    }
    return e.prototype.moveTo = function(t) {
      this.idx = t;
    }, e.prototype.next = function() {
      var t = this.bytes[this.idx++];
      return t === v.Newline ? (this.line += 1, this.column = 0) : this.column += 1, t;
    }, e.prototype.assertNext = function(t) {
      if (this.peek() !== t)
        throw new cc(this.position(), t, this.peek());
      return this.next();
    }, e.prototype.peek = function() {
      return this.bytes[this.idx];
    }, e.prototype.peekAhead = function(t) {
      return this.bytes[this.idx + t];
    }, e.prototype.peekAt = function(t) {
      return this.bytes[t];
    }, e.prototype.done = function() {
      return this.idx >= this.length;
    }, e.prototype.offset = function() {
      return this.idx;
    }, e.prototype.slice = function(t, r) {
      return this.bytes.slice(t, r);
    }, e.prototype.position = function() {
      return { line: this.line, column: this.column, offset: this.idx };
    }, e.of = function(t) {
      return new e(t);
    }, e.fromPDFRawStream = function(t) {
      return e.of(Vo(t).decode());
    }, e;
  })()
), kr = wv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/syntax/Keywords.js
var Sv = v.Space, _o = v.CarriageReturn, $o = v.Newline, ei = [
  v.s,
  v.t,
  v.r,
  v.e,
  v.a,
  v.m
], sa = [
  v.e,
  v.n,
  v.d,
  v.s,
  v.t,
  v.r,
  v.e,
  v.a,
  v.m
], ye = {
  header: [
    v.Percent,
    v.P,
    v.D,
    v.F,
    v.Dash
  ],
  eof: [
    v.Percent,
    v.Percent,
    v.E,
    v.O,
    v.F
  ],
  obj: [v.o, v.b, v.j],
  endobj: [
    v.e,
    v.n,
    v.d,
    v.o,
    v.b,
    v.j
  ],
  xref: [v.x, v.r, v.e, v.f],
  trailer: [
    v.t,
    v.r,
    v.a,
    v.i,
    v.l,
    v.e,
    v.r
  ],
  startxref: [
    v.s,
    v.t,
    v.a,
    v.r,
    v.t,
    v.x,
    v.r,
    v.e,
    v.f
  ],
  true: [v.t, v.r, v.u, v.e],
  false: [v.f, v.a, v.l, v.s, v.e],
  null: [v.n, v.u, v.l, v.l],
  stream: ei,
  streamEOF1: re(ei, [Sv, _o, $o]),
  streamEOF2: re(ei, [_o, $o]),
  streamEOF3: re(ei, [_o]),
  streamEOF4: re(ei, [$o]),
  endstream: sa,
  EOF1endstream: re([_o, $o], sa),
  EOF2endstream: re([_o], sa),
  EOF3endstream: re([$o], sa)
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/PDFObjectParser.js
var Dv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      o === void 0 && (o = !1);
      var i = e.call(this, r, o) || this;
      return i.context = n, i;
    }
    return t.prototype.parseObject = function() {
      if (this.skipWhitespaceAndComments(), this.matchKeyword(ye.true))
        return sr.True;
      if (this.matchKeyword(ye.false))
        return sr.False;
      if (this.matchKeyword(ye.null))
        return qe;
      var r = this.bytes.peek();
      if (r === v.LessThan && this.bytes.peekAhead(1) === v.LessThan)
        return this.parseDictOrStream();
      if (r === v.LessThan)
        return this.parseHexString();
      if (r === v.LeftParen)
        return this.parseString();
      if (r === v.ForwardSlash)
        return this.parseName();
      if (r === v.LeftSquareBracket)
        return this.parseArray();
      if (Jo[r])
        return this.parseNumberOrRef();
      throw new dc(this.bytes.position(), r);
    }, t.prototype.parseNumberOrRef = function() {
      var r = this.parseRawNumber();
      this.skipWhitespaceAndComments();
      var n = this.bytes.offset();
      if (Ve[this.bytes.peek()]) {
        var o = this.parseRawNumber();
        if (this.skipWhitespaceAndComments(), this.bytes.peek() === v.R)
          return this.bytes.assertNext(v.R), J.of(r, o);
      }
      return this.bytes.moveTo(n), B.of(r);
    }, t.prototype.parseHexString = function() {
      var r = "";
      for (this.bytes.assertNext(v.LessThan); !this.bytes.done() && this.bytes.peek() !== v.GreaterThan; )
        r += dt(this.bytes.next());
      return this.bytes.assertNext(v.GreaterThan), M.of(r);
    }, t.prototype.parseString = function() {
      for (var r = 0, n = !1, o = ""; !this.bytes.done(); ) {
        var i = this.bytes.next();
        if (o += dt(i), n || (i === v.LeftParen && (r += 1), i === v.RightParen && (r -= 1)), i === v.BackSlash ? n = !n : n && (n = !1), r === 0)
          return ne.of(o.substring(1, o.length - 1));
      }
      throw new mc(this.bytes.position());
    }, t.prototype.parseName = function() {
      this.bytes.assertNext(v.ForwardSlash);
      for (var r = ""; !this.bytes.done(); ) {
        var n = this.bytes.peek();
        if (Dt[n] || ft[n])
          break;
        r += dt(n), this.bytes.next();
      }
      return m.of(r);
    }, t.prototype.parseArray = function() {
      this.bytes.assertNext(v.LeftSquareBracket), this.skipWhitespaceAndComments();
      for (var r = Y.withContext(this.context); this.bytes.peek() !== v.RightSquareBracket; ) {
        var n = this.parseObject();
        r.push(n), this.skipWhitespaceAndComments();
      }
      return this.bytes.assertNext(v.RightSquareBracket), r;
    }, t.prototype.parseDict = function() {
      this.bytes.assertNext(v.LessThan), this.bytes.assertNext(v.LessThan), this.skipWhitespaceAndComments();
      for (var r = /* @__PURE__ */ new Map(); !this.bytes.done() && this.bytes.peek() !== v.GreaterThan && this.bytes.peekAhead(1) !== v.GreaterThan; ) {
        var n = this.parseName(), o = this.parseObject();
        r.set(n, o), this.skipWhitespaceAndComments();
      }
      this.skipWhitespaceAndComments(), this.bytes.assertNext(v.GreaterThan), this.bytes.assertNext(v.GreaterThan);
      var i = r.get(m.of("Type"));
      return i === m.of("Catalog") ? Yo.fromMapWithContext(r, this.context) : i === m.of("Pages") ? Qo.fromMapWithContext(r, this.context) : i === m.of("Page") ? rt.fromMapWithContext(r, this.context) : W.fromMapWithContext(r, this.context);
    }, t.prototype.parseDictOrStream = function() {
      var r = this.bytes.position(), n = this.parseDict();
      if (this.skipWhitespaceAndComments(), !this.matchKeyword(ye.streamEOF1) && !this.matchKeyword(ye.streamEOF2) && !this.matchKeyword(ye.streamEOF3) && !this.matchKeyword(ye.streamEOF4) && !this.matchKeyword(ye.stream))
        return n;
      var o = this.bytes.offset(), i, a = n.get(m.of("Length"));
      a instanceof B ? (i = o + a.asNumber(), this.bytes.moveTo(i), this.skipWhitespaceAndComments(), this.matchKeyword(ye.endstream) || (this.bytes.moveTo(o), i = this.findEndOfStreamFallback(r))) : i = this.findEndOfStreamFallback(r);
      var s = this.bytes.slice(o, i);
      return Zt.of(n, s);
    }, t.prototype.findEndOfStreamFallback = function(r) {
      for (var n = 1, o = this.bytes.offset(); !this.bytes.done() && (o = this.bytes.offset(), this.matchKeyword(ye.stream) ? n += 1 : this.matchKeyword(ye.EOF1endstream) || this.matchKeyword(ye.EOF2endstream) || this.matchKeyword(ye.EOF3endstream) || this.matchKeyword(ye.endstream) ? n -= 1 : this.bytes.next(), n !== 0); )
        ;
      if (n !== 0)
        throw new pc(r);
      return o;
    }, t.forBytes = function(r, n, o) {
      return new t(kr.of(r), n, o);
    }, t.forByteStream = function(r, n, o) {
      return o === void 0 && (o = !1), new t(r, n, o);
    }, t;
  })(Gc)
), ti = Dv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/PDFObjectStreamParser.js
var Pv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = e.call(this, kr.fromPDFRawStream(r), r.dict.context) || this, i = r.dict;
      return o.alreadyParsed = !1, o.shouldWaitForTick = n || (function() {
        return !1;
      }), o.firstOffset = i.lookup(m.of("First"), B).asNumber(), o.objectCount = i.lookup(m.of("N"), B).asNumber(), o;
    }
    return t.prototype.parseIntoContext = function() {
      return V(this, void 0, void 0, function() {
        var r, n, o, i, a, s, u, l;
        return H(this, function(f) {
          switch (f.label) {
            case 0:
              if (this.alreadyParsed)
                throw new En("PDFObjectStreamParser", "parseIntoContext");
              this.alreadyParsed = !0, r = this.parseOffsetsAndObjectNumbers(), n = 0, o = r.length, f.label = 1;
            case 1:
              return n < o ? (i = r[n], a = i.objectNumber, s = i.offset, this.bytes.moveTo(this.firstOffset + s), u = this.parseObject(), l = J.of(a, 0), this.context.assign(l, u), this.shouldWaitForTick() ? [4, Vt()] : [3, 3]) : [3, 4];
            case 2:
              f.sent(), f.label = 3;
            case 3:
              return n++, [3, 1];
            case 4:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype.parseOffsetsAndObjectNumbers = function() {
      for (var r = [], n = 0, o = this.objectCount; n < o; n++) {
        this.skipWhitespaceAndComments();
        var i = this.parseRawInt();
        this.skipWhitespaceAndComments();
        var a = this.parseRawInt();
        r.push({ objectNumber: i, offset: a });
      }
      return r;
    }, t.forStream = function(r, n) {
      return new t(r, n);
    }, t;
  })(ti)
), Vs = Pv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/PDFXRefStreamParser.js
var Tv = (
  /** @class */
  (function() {
    function e(t) {
      this.alreadyParsed = !1, this.dict = t.dict, this.bytes = kr.fromPDFRawStream(t), this.context = this.dict.context;
      var r = this.dict.lookup(m.of("Size"), B), n = this.dict.lookup(m.of("Index"));
      if (n instanceof Y) {
        this.subsections = [];
        for (var o = 0, i = n.size(); o < i; o += 2) {
          var a = n.lookup(o + 0, B).asNumber(), s = n.lookup(o + 1, B).asNumber();
          this.subsections.push({ firstObjectNumber: a, length: s });
        }
      } else
        this.subsections = [{ firstObjectNumber: 0, length: r.asNumber() }];
      var u = this.dict.lookup(m.of("W"), Y);
      this.byteWidths = [-1, -1, -1];
      for (var o = 0, i = u.size(); o < i; o++)
        this.byteWidths[o] = u.lookup(o, B).asNumber();
    }
    return e.prototype.parseIntoContext = function() {
      if (this.alreadyParsed)
        throw new En("PDFXRefStreamParser", "parseIntoContext");
      this.alreadyParsed = !0, this.context.trailerInfo = {
        Root: this.dict.get(m.of("Root")),
        Encrypt: this.dict.get(m.of("Encrypt")),
        Info: this.dict.get(m.of("Info")),
        ID: this.dict.get(m.of("ID"))
      };
      var t = this.parseEntries();
      return t;
    }, e.prototype.parseEntries = function() {
      for (var t = [], r = this.byteWidths, n = r[0], o = r[1], i = r[2], a = 0, s = this.subsections.length; a < s; a++)
        for (var u = this.subsections[a], l = u.firstObjectNumber, f = u.length, c = 0; c < f; c++) {
          for (var d = 0, p = 0, h = n; p < h; p++)
            d = d << 8 | this.bytes.next();
          for (var g = 0, p = 0, h = o; p < h; p++)
            g = g << 8 | this.bytes.next();
          for (var b = 0, p = 0, h = i; p < h; p++)
            b = b << 8 | this.bytes.next();
          n === 0 && (d = 1);
          var y = l + c, w = {
            ref: J.of(y, b),
            offset: g,
            deleted: d === 0,
            inObjectStream: d === 2
          };
          t.push(w);
        }
      return t;
    }, e.forStream = function(t) {
      return new e(t);
    }, e;
  })()
), Hs = Tv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/parser/PDFParser.js
var Rv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o, i) {
      n === void 0 && (n = 1 / 0), o === void 0 && (o = !1), i === void 0 && (i = !1);
      var a = e.call(this, kr.of(r), jn.create(), i) || this;
      return a.alreadyParsed = !1, a.parsedObjects = 0, a.shouldWaitForTick = function() {
        return a.parsedObjects += 1, a.parsedObjects % a.objectsPerTick === 0;
      }, a.objectsPerTick = n, a.throwOnInvalidObject = o, a;
    }
    return t.prototype.parseDocument = function() {
      return V(this, void 0, void 0, function() {
        var r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              if (this.alreadyParsed)
                throw new En("PDFParser", "parseDocument");
              this.alreadyParsed = !0, this.context.header = this.parseHeader(), o.label = 1;
            case 1:
              return this.bytes.done() ? [3, 3] : [4, this.parseDocumentSection()];
            case 2:
              if (o.sent(), n = this.bytes.offset(), n === r)
                throw new vc(this.bytes.position());
              return r = n, [3, 1];
            case 3:
              return this.maybeRecoverRoot(), this.context.lookup(J.of(0)) && (console.warn("Removing parsed object: 0 0 R"), this.context.delete(J.of(0))), [2, this.context];
          }
        });
      });
    }, t.prototype.maybeRecoverRoot = function() {
      var r = function(f) {
        return f instanceof W && f.lookup(m.of("Type")) === m.of("Catalog");
      }, n = this.context.lookup(this.context.trailerInfo.Root);
      if (!r(n))
        for (var o = this.context.enumerateIndirectObjects(), i = 0, a = o.length; i < a; i++) {
          var s = o[i], u = s[0], l = s[1];
          r(l) && (this.context.trailerInfo.Root = u);
        }
    }, t.prototype.parseHeader = function() {
      for (; !this.bytes.done(); ) {
        if (this.matchKeyword(ye.header)) {
          var r = this.parseRawInt();
          this.bytes.assertNext(v.Period);
          var n = this.parseRawInt(), o = ar.forVersion(r, n);
          return this.skipBinaryHeaderComment(), o;
        }
        this.bytes.next();
      }
      throw new gc(this.bytes.position());
    }, t.prototype.parseIndirectObjectHeader = function() {
      this.skipWhitespaceAndComments();
      var r = this.parseRawInt();
      this.skipWhitespaceAndComments();
      var n = this.parseRawInt();
      if (this.skipWhitespaceAndComments(), !this.matchKeyword(ye.obj))
        throw new yc(this.bytes.position(), ye.obj);
      return J.of(r, n);
    }, t.prototype.matchIndirectObjectHeader = function() {
      var r = this.bytes.offset();
      try {
        return this.parseIndirectObjectHeader(), !0;
      } catch {
        return this.bytes.moveTo(r), !1;
      }
    }, t.prototype.parseIndirectObject = function() {
      return V(this, void 0, void 0, function() {
        var r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              return r = this.parseIndirectObjectHeader(), this.skipWhitespaceAndComments(), n = this.parseObject(), this.skipWhitespaceAndComments(), this.matchKeyword(ye.endobj), n instanceof Zt && n.dict.lookup(m.of("Type")) === m.of("ObjStm") ? [4, Vs.forStream(n, this.shouldWaitForTick).parseIntoContext()] : [3, 2];
            case 1:
              return o.sent(), [3, 3];
            case 2:
              n instanceof Zt && n.dict.lookup(m.of("Type")) === m.of("XRef") ? Hs.forStream(n).parseIntoContext() : this.context.assign(r, n), o.label = 3;
            case 3:
              return [2, r];
          }
        });
      });
    }, t.prototype.tryToParseInvalidIndirectObject = function() {
      var r = this.bytes.position(), n = "Trying to parse invalid object: " + JSON.stringify(r) + ")";
      if (this.throwOnInvalidObject)
        throw new Error(n);
      console.warn(n);
      var o = this.parseIndirectObjectHeader();
      console.warn("Invalid object ref: " + o), this.skipWhitespaceAndComments();
      for (var i = this.bytes.offset(), a = !0; !this.bytes.done() && (this.matchKeyword(ye.endobj) && (a = !1), !!a); )
        this.bytes.next();
      if (a)
        throw new hc(r);
      var s = this.bytes.offset() - ye.endobj.length, u = jo.of(this.bytes.slice(i, s));
      return this.context.assign(o, u), o;
    }, t.prototype.parseIndirectObjects = function() {
      return V(this, void 0, void 0, function() {
        var r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              this.skipWhitespaceAndComments(), o.label = 1;
            case 1:
              if (!(!this.bytes.done() && Ve[this.bytes.peek()])) return [3, 8];
              r = this.bytes.offset(), o.label = 2;
            case 2:
              return o.trys.push([2, 4, , 5]), [4, this.parseIndirectObject()];
            case 3:
              return o.sent(), [3, 5];
            case 4:
              return n = o.sent(), this.bytes.moveTo(r), this.tryToParseInvalidIndirectObject(), [3, 5];
            case 5:
              return this.skipWhitespaceAndComments(), this.skipJibberish(), this.shouldWaitForTick() ? [4, Vt()] : [3, 7];
            case 6:
              o.sent(), o.label = 7;
            case 7:
              return [3, 1];
            case 8:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype.maybeParseCrossRefSection = function() {
      if (this.skipWhitespaceAndComments(), !!this.matchKeyword(ye.xref)) {
        this.skipWhitespaceAndComments();
        for (var r = -1, n = zo.createEmpty(); !this.bytes.done() && Ve[this.bytes.peek()]; ) {
          var o = this.parseRawInt();
          this.skipWhitespaceAndComments();
          var i = this.parseRawInt();
          this.skipWhitespaceAndComments();
          var a = this.bytes.peek();
          if (a === v.n || a === v.f) {
            var s = J.of(r, i);
            this.bytes.next() === v.n ? n.addEntry(s, o) : n.addDeletedEntry(s, o), r += 1;
          } else
            r = o;
          this.skipWhitespaceAndComments();
        }
        return n;
      }
    }, t.prototype.maybeParseTrailerDict = function() {
      if (this.skipWhitespaceAndComments(), !!this.matchKeyword(ye.trailer)) {
        this.skipWhitespaceAndComments();
        var r = this.parseDict(), n = this.context;
        n.trailerInfo = {
          Root: r.get(m.of("Root")) || n.trailerInfo.Root,
          Encrypt: r.get(m.of("Encrypt")) || n.trailerInfo.Encrypt,
          Info: r.get(m.of("Info")) || n.trailerInfo.Info,
          ID: r.get(m.of("ID")) || n.trailerInfo.ID
        };
      }
    }, t.prototype.maybeParseTrailer = function() {
      if (this.skipWhitespaceAndComments(), !!this.matchKeyword(ye.startxref)) {
        this.skipWhitespaceAndComments();
        var r = this.parseRawInt();
        return this.skipWhitespace(), this.matchKeyword(ye.eof), this.skipWhitespaceAndComments(), this.matchKeyword(ye.eof), this.skipWhitespaceAndComments(), on.forLastCrossRefSectionOffset(r);
      }
    }, t.prototype.parseDocumentSection = function() {
      return V(this, void 0, void 0, function() {
        return H(this, function(r) {
          switch (r.label) {
            case 0:
              return [4, this.parseIndirectObjects()];
            case 1:
              return r.sent(), this.maybeParseCrossRefSection(), this.maybeParseTrailerDict(), this.maybeParseTrailer(), this.skipJibberish(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, t.prototype.skipJibberish = function() {
      for (this.skipWhitespaceAndComments(); !this.bytes.done(); ) {
        var r = this.bytes.offset(), n = this.bytes.peek(), o = n >= v.Space && n <= v.Tilde;
        if (o && (this.matchKeyword(ye.xref) || this.matchKeyword(ye.trailer) || this.matchKeyword(ye.startxref) || this.matchIndirectObjectHeader())) {
          this.bytes.moveTo(r);
          break;
        }
        this.bytes.next();
      }
    }, t.prototype.skipBinaryHeaderComment = function() {
      this.skipWhitespaceAndComments();
      try {
        var r = this.bytes.offset();
        this.parseIndirectObjectHeader(), this.bytes.moveTo(r);
      } catch {
        this.bytes.next(), this.skipWhitespaceAndComments();
      }
    }, t.forBytesWithOptions = function(r, n, o, i) {
      return new t(r, n, o, i);
    }, t;
  })(ti)
), qs = Rv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/annotation/flags.js
var Jt = function(e) {
  return 1 << e;
}, Gn;
(function(e) {
  e[e.Invisible = Jt(0)] = "Invisible", e[e.Hidden = Jt(1)] = "Hidden", e[e.Print = Jt(2)] = "Print", e[e.NoZoom = Jt(3)] = "NoZoom", e[e.NoRotate = Jt(4)] = "NoRotate", e[e.NoView = Jt(5)] = "NoView", e[e.ReadOnly = Jt(6)] = "ReadOnly", e[e.Locked = Jt(7)] = "Locked", e[e.ToggleNoView = Jt(8)] = "ToggleNoView", e[e.LockedContents = Jt(9)] = "LockedContents";
})(Gn || (Gn = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/objects.js
var ri = function(e) {
  return e instanceof m ? e : m.of(e);
}, $ = function(e) {
  return e instanceof B ? e : B.of(e);
}, te = function(e) {
  return e instanceof B ? e.asNumber() : e;
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/rotations.js
var ni;
(function(e) {
  e.Degrees = "degrees", e.Radians = "radians";
})(ni || (ni = {}));
var q = function(e) {
  return F(e, "degreeAngle", ["number"]), { type: ni.Degrees, angle: e };
}, Kc = ni.Radians, Xc = ni.Degrees, Gs = function(e) {
  return e * Math.PI / 180;
}, Cv = function(e) {
  return e * 180 / Math.PI;
}, Ge = function(e) {
  return e.type === Kc ? e.angle : e.type === Xc ? Gs(e.angle) : Kr("Invalid rotation: " + JSON.stringify(e));
}, la = function(e) {
  return e.type === Kc ? Cv(e.angle) : e.type === Xc ? e.angle : Kr("Invalid rotation: " + JSON.stringify(e));
}, Mt = function(e) {
  e === void 0 && (e = 0);
  var t = e / 90 % 4;
  return t === 0 ? 0 : t === 1 ? 90 : t === 2 ? 180 : t === 3 ? 270 : 0;
}, ur = function(e, t) {
  t === void 0 && (t = 0);
  var r = Mt(t);
  return r === 90 || r === 270 ? { width: e.height, height: e.width } : { width: e.width, height: e.height };
}, Zc = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  var n = e.x, o = e.y, i = e.width, a = e.height, s = Mt(r), u = t / 2;
  return s === 0 ? { x: n - u, y: o - u, width: i, height: a } : s === 90 ? { x: n - a + u, y: o - u, width: a, height: i } : s === 180 ? { x: n - i + u, y: o - a + u, width: i, height: a } : s === 270 ? { x: n - u, y: o - i + u, width: a, height: i } : { x: n - u, y: o - u, width: i, height: a };
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/operators.js
var Ks = function() {
  return ie.of(le.ClipNonZero);
};
var ua = Math.cos, fa = Math.sin, ca = Math.tan, da = function(e, t, r, n, o, i) {
  return ie.of(le.ConcatTransformationMatrix, [
    $(e),
    $(t),
    $(r),
    $(n),
    $(o),
    $(i)
  ]);
}, nt = function(e, t) {
  return da(1, 0, 0, 1, e, t);
}, dn = function(e, t) {
  return da(e, 0, 0, t, 0, 0);
}, hn = function(e) {
  return da(ua(te(e)), fa(te(e)), -fa(te(e)), ua(te(e)), 0, 0);
}, oi = function(e) {
  return hn(Gs(te(e)));
}, ha = function(e, t) {
  return da(1, ca(te(e)), ca(te(t)), 1, 0, 0);
};
var ii = function(e, t) {
  return ie.of(le.SetLineDashPattern, [
    "[" + e.map($).join(" ") + "]",
    $(t)
  ]);
};
var cn;
(function(e) {
  e[e.Butt = 0] = "Butt", e[e.Round = 1] = "Round", e[e.Projecting = 2] = "Projecting";
})(cn || (cn = {}));
var ai = function(e) {
  return ie.of(le.SetLineCapStyle, [$(e)]);
}, Yc;
(function(e) {
  e[e.Miter = 0] = "Miter", e[e.Round = 1] = "Round", e[e.Bevel = 2] = "Bevel";
})(Yc || (Yc = {}));
var Nr = function(e) {
  return ie.of(le.SetGraphicsStateParams, [ri(e)]);
}, Ce = function() {
  return ie.of(le.PushGraphicsState);
}, Ae = function() {
  return ie.of(le.PopGraphicsState);
}, Kn = function(e) {
  return ie.of(le.SetLineWidth, [$(e)]);
}, ot = function(e, t, r, n, o, i) {
  return ie.of(le.AppendBezierCurve, [
    $(e),
    $(t),
    $(r),
    $(n),
    $(o),
    $(i)
  ]);
}, si = function(e, t, r, n) {
  return ie.of(le.CurveToReplicateInitialPoint, [
    $(e),
    $(t),
    $(r),
    $(n)
  ]);
}, _t = function() {
  return ie.of(le.ClosePath);
}, Tt = function(e, t) {
  return ie.of(le.MoveTo, [$(e), $(t)]);
}, ze = function(e, t) {
  return ie.of(le.LineTo, [$(e), $(t)]);
};
var Xn = function() {
  return ie.of(le.StrokePath);
}, pa = function() {
  return ie.of(le.FillNonZero);
}, ma = function() {
  return ie.of(le.FillNonZeroAndStroke);
}, Xs = function() {
  return ie.of(le.EndPath);
}, Jc = function() {
  return ie.of(le.NextLine);
};
var Zs = function(e) {
  return ie.of(le.ShowText, [e]);
}, Ys = function() {
  return ie.of(le.BeginText);
}, Qs = function() {
  return ie.of(le.EndText);
}, li = function(e, t) {
  return ie.of(le.SetFontAndSize, [ri(e), $(t)]);
};
var _c = function(e) {
  return ie.of(le.SetTextLineHeight, [$(e)]);
};
var Qc;
(function(e) {
  e[e.Fill = 0] = "Fill", e[e.Outline = 1] = "Outline", e[e.FillAndOutline = 2] = "FillAndOutline", e[e.Invisible = 3] = "Invisible", e[e.FillAndClip = 4] = "FillAndClip", e[e.OutlineAndClip = 5] = "OutlineAndClip", e[e.FillAndOutlineAndClip = 6] = "FillAndOutlineAndClip", e[e.Clip = 7] = "Clip";
})(Qc || (Qc = {}));
var Av = function(e, t, r, n, o, i) {
  return ie.of(le.SetTextMatrix, [
    $(e),
    $(t),
    $(r),
    $(n),
    $(o),
    $(i)
  ]);
}, Js = function(e, t, r, n, o) {
  return Av(ua(te(e)), fa(te(e)) + ca(te(t)), -fa(te(e)) + ca(te(r)), ua(te(e)), n, o);
};
var ui = function(e) {
  return ie.of(le.DrawObject, [ri(e)]);
}, $c = function(e) {
  return ie.of(le.NonStrokingColorGray, [$(e)]);
}, ed = function(e) {
  return ie.of(le.StrokingColorGray, [$(e)]);
}, td = function(e, t, r) {
  return ie.of(le.NonStrokingColorRgb, [
    $(e),
    $(t),
    $(r)
  ]);
}, rd = function(e, t, r) {
  return ie.of(le.StrokingColorRgb, [
    $(e),
    $(t),
    $(r)
  ]);
}, nd = function(e, t, r, n) {
  return ie.of(le.NonStrokingColorCmyk, [
    $(e),
    $(t),
    $(r),
    $(n)
  ]);
}, od = function(e, t, r, n) {
  return ie.of(le.StrokingColorCmyk, [
    $(e),
    $(t),
    $(r),
    $(n)
  ]);
}, _s = function(e) {
  return ie.of(le.BeginMarkedContent, [ri(e)]);
}, $s = function() {
  return ie.of(le.EndMarkedContent);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/colors.js
var Ir;
(function(e) {
  e.Grayscale = "Grayscale", e.RGB = "RGB", e.CMYK = "CMYK";
})(Ir || (Ir = {}));
var el = function(e) {
  return Qe(e, "gray", 0, 1), { type: Ir.Grayscale, gray: e };
}, oe = function(e, t, r) {
  return Qe(e, "red", 0, 1), Qe(t, "green", 0, 1), Qe(r, "blue", 0, 1), { type: Ir.RGB, red: e, green: t, blue: r };
}, tl = function(e, t, r, n) {
  return Qe(e, "cyan", 0, 1), Qe(t, "magenta", 0, 1), Qe(r, "yellow", 0, 1), Qe(n, "key", 0, 1), { type: Ir.CMYK, cyan: e, magenta: t, yellow: r, key: n };
}, rl = Ir.Grayscale, nl = Ir.RGB, ol = Ir.CMYK, $t = function(e) {
  return e.type === rl ? $c(e.gray) : e.type === nl ? td(e.red, e.green, e.blue) : e.type === ol ? nd(e.cyan, e.magenta, e.yellow, e.key) : Kr("Invalid color: " + JSON.stringify(e));
}, Zn = function(e) {
  return e.type === rl ? ed(e.gray) : e.type === nl ? rd(e.red, e.green, e.blue) : e.type === ol ? od(e.cyan, e.magenta, e.yellow, e.key) : Kr("Invalid color: " + JSON.stringify(e));
}, $e = function(e, t) {
  return t === void 0 && (t = 1), e?.length === 1 ? el(e[0] * t) : e?.length === 3 ? oe(e[0] * t, e[1] * t, e[2] * t) : e?.length === 4 ? tl(e[0] * t, e[1] * t, e[2] * t, e[3] * t) : void 0;
}, il = function(e) {
  return e.type === rl ? [e.gray] : e.type === nl ? [e.red, e.green, e.blue] : e.type === ol ? [e.cyan, e.magenta, e.yellow, e.key] : Kr("Invalid color: " + JSON.stringify(e));
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/svgPath.js
var K = 0, X = 0, fe = 0, ce = 0, fi = 0, ci = 0, id = /* @__PURE__ */ new Map([
  ["A", 7],
  ["a", 7],
  ["C", 6],
  ["c", 6],
  ["H", 1],
  ["h", 1],
  ["L", 2],
  ["l", 2],
  ["M", 2],
  ["m", 2],
  ["Q", 4],
  ["q", 4],
  ["S", 4],
  ["s", 4],
  ["T", 2],
  ["t", 2],
  ["V", 1],
  ["v", 1],
  ["Z", 0],
  ["z", 0]
]), Ov = function(e) {
  for (var t, r = [], n = [], o = "", i = !1, a = 0, s = 0, u = e; s < u.length; s++) {
    var l = u[s];
    if (id.has(l))
      a = id.get(l), t && (o.length > 0 && (n[n.length] = +o), r[r.length] = { cmd: t, args: n }, n = [], o = "", i = !1), t = l;
    else if ([" ", ","].includes(l) || l === "-" && o.length > 0 && o[o.length - 1] !== "e" || l === "." && i) {
      if (o.length === 0)
        continue;
      n.length === a ? (r[r.length] = { cmd: t, args: n }, n = [+o], t === "M" && (t = "L"), t === "m" && (t = "l")) : n[n.length] = +o, i = l === ".", o = ["-", "."].includes(l) ? l : "";
    } else
      o += l, l === "." && (i = !0);
  }
  return o.length > 0 && (n.length === a ? (r[r.length] = { cmd: t, args: n }, n = [+o], t === "M" && (t = "L"), t === "m" && (t = "l")) : n[n.length] = +o), r[r.length] = { cmd: t, args: n }, r;
}, kv = function(e) {
  K = X = fe = ce = fi = ci = 0;
  for (var t = [], r = 0; r < e.length; r++) {
    var n = e[r];
    if (n.cmd && typeof ad[n.cmd] == "function") {
      var o = ad[n.cmd](n.args);
      Array.isArray(o) ? t = t.concat(o) : t.push(o);
    }
  }
  return t;
}, ad = {
  M: function(e) {
    return K = e[0], X = e[1], fe = ce = null, fi = K, ci = X, Tt(K, X);
  },
  m: function(e) {
    return K += e[0], X += e[1], fe = ce = null, fi = K, ci = X, Tt(K, X);
  },
  C: function(e) {
    return K = e[4], X = e[5], fe = e[2], ce = e[3], ot(e[0], e[1], e[2], e[3], e[4], e[5]);
  },
  c: function(e) {
    var t = ot(e[0] + K, e[1] + X, e[2] + K, e[3] + X, e[4] + K, e[5] + X);
    return fe = K + e[2], ce = X + e[3], K += e[4], X += e[5], t;
  },
  S: function(e) {
    (fe === null || ce === null) && (fe = K, ce = X);
    var t = ot(K - (fe - K), X - (ce - X), e[0], e[1], e[2], e[3]);
    return fe = e[0], ce = e[1], K = e[2], X = e[3], t;
  },
  s: function(e) {
    (fe === null || ce === null) && (fe = K, ce = X);
    var t = ot(K - (fe - K), X - (ce - X), K + e[0], X + e[1], K + e[2], X + e[3]);
    return fe = K + e[0], ce = X + e[1], K += e[2], X += e[3], t;
  },
  Q: function(e) {
    return fe = e[0], ce = e[1], K = e[2], X = e[3], si(e[0], e[1], K, X);
  },
  q: function(e) {
    var t = si(e[0] + K, e[1] + X, e[2] + K, e[3] + X);
    return fe = K + e[0], ce = X + e[1], K += e[2], X += e[3], t;
  },
  T: function(e) {
    fe === null || ce === null ? (fe = K, ce = X) : (fe = K - (fe - K), ce = X - (ce - X));
    var t = si(fe, ce, e[0], e[1]);
    return fe = K - (fe - K), ce = X - (ce - X), K = e[0], X = e[1], t;
  },
  t: function(e) {
    fe === null || ce === null ? (fe = K, ce = X) : (fe = K - (fe - K), ce = X - (ce - X));
    var t = si(fe, ce, K + e[0], X + e[1]);
    return K += e[0], X += e[1], t;
  },
  A: function(e) {
    var t = sd(K, X, e);
    return K = e[5], X = e[6], t;
  },
  a: function(e) {
    e[5] += K, e[6] += X;
    var t = sd(K, X, e);
    return K = e[5], X = e[6], t;
  },
  L: function(e) {
    return K = e[0], X = e[1], fe = ce = null, ze(K, X);
  },
  l: function(e) {
    return K += e[0], X += e[1], fe = ce = null, ze(K, X);
  },
  H: function(e) {
    return K = e[0], fe = ce = null, ze(K, X);
  },
  h: function(e) {
    return K += e[0], fe = ce = null, ze(K, X);
  },
  V: function(e) {
    return X = e[0], fe = ce = null, ze(K, X);
  },
  v: function(e) {
    return X += e[0], fe = ce = null, ze(K, X);
  },
  Z: function() {
    var e = _t();
    return K = fi, X = ci, e;
  },
  z: function() {
    var e = _t();
    return K = fi, X = ci, e;
  }
}, sd = function(e, t, r) {
  for (var n = r[0], o = r[1], i = r[2], a = r[3], s = r[4], u = r[5], l = r[6], f = Nv(u, l, n, o, a, s, i, e, t), c = [], d = 0, p = f; d < p.length; d++) {
    var h = p[d], g = Iv.apply(void 0, h);
    c.push(ot.apply(void 0, g));
  }
  return c;
}, Nv = function(e, t, r, n, o, i, a, s, u) {
  var l = a * (Math.PI / 180), f = Math.sin(l), c = Math.cos(l);
  r = Math.abs(r), n = Math.abs(n), fe = c * (s - e) * 0.5 + f * (u - t) * 0.5, ce = c * (u - t) * 0.5 - f * (s - e) * 0.5;
  var d = fe * fe / (r * r) + ce * ce / (n * n);
  d > 1 && (d = Math.sqrt(d), r *= d, n *= d);
  var p = c / r, h = f / r, g = -f / n, b = c / n, y = p * s + h * u, w = g * s + b * u, D = p * e + h * t, S = g * e + b * t, x = (D - y) * (D - y) + (S - w) * (S - w), P = 1 / x - 0.25;
  P < 0 && (P = 0);
  var C = Math.sqrt(P);
  i === o && (C = -C);
  var T = 0.5 * (y + D) - C * (S - w), A = 0.5 * (w + S) + C * (D - y), z = Math.atan2(w - A, y - T), O = Math.atan2(S - A, D - T), I = O - z;
  I < 0 && i === 1 ? I += 2 * Math.PI : I > 0 && i === 0 && (I -= 2 * Math.PI);
  for (var U = Math.ceil(Math.abs(I / (Math.PI * 0.5 + 1e-3))), E = [], Z = 0; Z < U; Z++) {
    var ae = z + Z * I / U, G = z + (Z + 1) * I / U;
    E[Z] = [T, A, ae, G, r, n, f, c];
  }
  return E;
}, Iv = function(e, t, r, n, o, i, a, s) {
  var u = s * o, l = -a * i, f = a * o, c = s * i, d = 0.5 * (n - r), p = 8 / 3 * Math.sin(d * 0.5) * Math.sin(d * 0.5) / Math.sin(d), h = e + Math.cos(r) - p * Math.sin(r), g = t + Math.sin(r) + p * Math.cos(r), b = e + Math.cos(n), y = t + Math.sin(n), w = b + p * Math.sin(n), D = y - p * Math.cos(n), S = [
    u * h + l * g,
    f * h + c * g,
    u * w + l * D,
    f * w + c * D,
    u * b + l * y,
    f * b + c * y
  ];
  return S;
}, ld = function(e) {
  return kv(Ov(e));
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/operations.js
var ud = function(e, t) {
  for (var r = [
    Ce(),
    t.graphicsState && Nr(t.graphicsState),
    Ys(),
    $t(t.color),
    li(t.font, t.size),
    _c(t.lineHeight),
    Js(Ge(t.rotate), Ge(t.xSkew), Ge(t.ySkew), t.x, t.y)
  ].filter(Boolean), n = 0, o = e.length; n < o; n++)
    r.push(Zs(e[n]), Jc());
  return r.push(Qs(), Ae()), r;
}, ya = function(e, t) {
  return [
    Ce(),
    t.graphicsState && Nr(t.graphicsState),
    nt(t.x, t.y),
    hn(Ge(t.rotate)),
    dn(t.width, t.height),
    ha(Ge(t.xSkew), Ge(t.ySkew)),
    ui(e),
    Ae()
  ].filter(Boolean);
}, fd = function(e, t) {
  return [
    Ce(),
    t.graphicsState && Nr(t.graphicsState),
    nt(t.x, t.y),
    hn(Ge(t.rotate)),
    dn(t.xScale, t.yScale),
    ha(Ge(t.xSkew), Ge(t.ySkew)),
    ui(e),
    Ae()
  ].filter(Boolean);
}, cd = function(e) {
  var t, r;
  return [
    Ce(),
    e.graphicsState && Nr(e.graphicsState),
    e.color && Zn(e.color),
    Kn(e.thickness),
    ii((t = e.dashArray) !== null && t !== void 0 ? t : [], (r = e.dashPhase) !== null && r !== void 0 ? r : 0),
    Tt(e.start.x, e.start.y),
    e.lineCap && ai(e.lineCap),
    Tt(e.start.x, e.start.y),
    ze(e.end.x, e.end.y),
    Xn(),
    Ae()
  ].filter(Boolean);
}, pn = function(e) {
  var t, r;
  return [
    Ce(),
    e.graphicsState && Nr(e.graphicsState),
    e.color && $t(e.color),
    e.borderColor && Zn(e.borderColor),
    Kn(e.borderWidth),
    e.borderLineCap && ai(e.borderLineCap),
    ii((t = e.borderDashArray) !== null && t !== void 0 ? t : [], (r = e.borderDashPhase) !== null && r !== void 0 ? r : 0),
    nt(e.x, e.y),
    hn(Ge(e.rotate)),
    ha(Ge(e.xSkew), Ge(e.ySkew)),
    Tt(0, 0),
    ze(0, e.height),
    ze(e.width, e.height),
    ze(e.width, 0),
    _t(),
    // prettier-ignore
    e.color && e.borderWidth ? ma() : e.color ? pa() : e.borderColor ? Xn() : _t(),
    Ae()
  ].filter(Boolean);
}, va = 4 * ((Math.sqrt(2) - 1) / 3), Ev = function(e) {
  var t = te(e.x), r = te(e.y), n = te(e.xScale), o = te(e.yScale);
  t -= n, r -= o;
  var i = n * va, a = o * va, s = t + n * 2, u = r + o * 2, l = t + n, f = r + o;
  return [
    Ce(),
    Tt(t, f),
    ot(t, f - a, l - i, r, l, r),
    ot(l + i, r, s, f - a, s, f),
    ot(s, f + a, l + i, u, l, u),
    ot(l - i, u, t, f + a, t, f),
    Ae()
  ];
}, zv = function(e) {
  var t = te(e.x), r = te(e.y), n = te(e.xScale), o = te(e.yScale), i = -n, a = -o, s = n * va, u = o * va, l = i + n * 2, f = a + o * 2, c = i + n, d = a + o;
  return [
    nt(t, r),
    hn(Ge(e.rotate)),
    Tt(i, d),
    ot(i, d - u, c - s, a, c, a),
    ot(c + s, a, l, d - u, l, d),
    ot(l, d + u, c + s, f, c, f),
    ot(c - s, f, i, d + u, i, d)
  ];
}, ga = function(e) {
  var t, r, n;
  return re([
    Ce(),
    e.graphicsState && Nr(e.graphicsState),
    e.color && $t(e.color),
    e.borderColor && Zn(e.borderColor),
    Kn(e.borderWidth),
    e.borderLineCap && ai(e.borderLineCap),
    ii((t = e.borderDashArray) !== null && t !== void 0 ? t : [], (r = e.borderDashPhase) !== null && r !== void 0 ? r : 0)
  ], e.rotate === void 0 ? Ev({
    x: e.x,
    y: e.y,
    xScale: e.xScale,
    yScale: e.yScale
  }) : zv({
    x: e.x,
    y: e.y,
    xScale: e.xScale,
    yScale: e.yScale,
    rotate: (n = e.rotate) !== null && n !== void 0 ? n : q(0)
  }), [
    // prettier-ignore
    e.color && e.borderWidth ? ma() : e.color ? pa() : e.borderColor ? Xn() : _t(),
    Ae()
  ]).filter(Boolean);
}, dd = function(e, t) {
  var r, n, o;
  return re([
    Ce(),
    t.graphicsState && Nr(t.graphicsState),
    nt(t.x, t.y),
    hn(Ge((r = t.rotate) !== null && r !== void 0 ? r : q(0))),
    // SVG path Y axis is opposite pdf-lib's
    t.scale ? dn(t.scale, -t.scale) : dn(1, -1),
    t.color && $t(t.color),
    t.borderColor && Zn(t.borderColor),
    t.borderWidth && Kn(t.borderWidth),
    t.borderLineCap && ai(t.borderLineCap),
    ii((n = t.borderDashArray) !== null && n !== void 0 ? n : [], (o = t.borderDashPhase) !== null && o !== void 0 ? o : 0)
  ], ld(e), [
    // prettier-ignore
    t.color && t.borderWidth ? ma() : t.color ? pa() : t.borderColor ? Xn() : _t(),
    Ae()
  ]).filter(Boolean);
}, Mv = function(e) {
  var t = te(e.size), r = -1 + 0.75, n = -1 + 0.51, o = 1 - 0.525, i = 1 - 0.31, a = -1 + 0.325, s = -((a - r) * (i - r)) / (o - n) + n;
  return [
    Ce(),
    e.color && Zn(e.color),
    Kn(e.thickness),
    nt(e.x, e.y),
    Tt(a * t, s * t),
    ze(r * t, n * t),
    ze(i * t, o * t),
    Xn(),
    Ae()
  ].filter(Boolean);
}, Bt = function(e) {
  return e.rotation === 0 ? [
    nt(0, 0),
    oi(0)
  ] : e.rotation === 90 ? [
    nt(e.width, 0),
    oi(90)
  ] : e.rotation === 180 ? [
    nt(e.width, e.height),
    oi(180)
  ] : e.rotation === 270 ? [
    nt(0, e.height),
    oi(270)
  ] : [];
}, di = function(e) {
  var t = pn({
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height,
    borderWidth: e.borderWidth,
    color: e.color,
    borderColor: e.borderColor,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  });
  if (!e.filled)
    return t;
  var r = te(e.width), n = te(e.height), o = Math.min(r, n) / 2, i = Mv({
    x: r / 2,
    y: n / 2,
    size: o,
    thickness: e.thickness,
    color: e.markColor
  });
  return re([Ce()], t, i, [Ae()]);
}, hi = function(e) {
  var t = te(e.width), r = te(e.height), n = Math.min(t, r) / 2, o = ga({
    x: e.x,
    y: e.y,
    xScale: n,
    yScale: n,
    color: e.color,
    borderColor: e.borderColor,
    borderWidth: e.borderWidth
  });
  if (!e.filled)
    return o;
  var i = ga({
    x: e.x,
    y: e.y,
    xScale: n * 0.45,
    yScale: n * 0.45,
    color: e.dotColor,
    borderColor: void 0,
    borderWidth: 0
  });
  return re([Ce()], o, i, [Ae()]);
}, al = function(e) {
  var t = te(e.x), r = te(e.y), n = te(e.width), o = te(e.height), i = pn({
    x: t,
    y: r,
    width: n,
    height: o,
    borderWidth: e.borderWidth,
    color: e.color,
    borderColor: e.borderColor,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  }), a = sl(e.textLines, {
    color: e.textColor,
    font: e.font,
    size: e.fontSize,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  });
  return re([Ce()], i, a, [Ae()]);
}, sl = function(e, t) {
  for (var r = [
    Ys(),
    $t(t.color),
    li(t.font, t.size)
  ], n = 0, o = e.length; n < o; n++) {
    var i = e[n], a = i.encoded, s = i.x, u = i.y;
    r.push(Js(Ge(t.rotate), Ge(t.xSkew), Ge(t.ySkew), s, u), Zs(a));
  }
  return r.push(Qs()), r;
}, ll = function(e) {
  var t = te(e.x), r = te(e.y), n = te(e.width), o = te(e.height), i = te(e.borderWidth), a = te(e.padding), s = t + i / 2 + a, u = r + i / 2 + a, l = n - (i / 2 + a) * 2, f = o - (i / 2 + a) * 2, c = [
    Tt(s, u),
    ze(s, u + f),
    ze(s + l, u + f),
    ze(s + l, u),
    _t(),
    Ks(),
    Xs()
  ], d = pn({
    x: t,
    y: r,
    width: n,
    height: o,
    borderWidth: e.borderWidth,
    color: e.color,
    borderColor: e.borderColor,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  }), p = sl(e.textLines, {
    color: e.textColor,
    font: e.font,
    size: e.fontSize,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  }), h = re([
    _s("Tx"),
    Ce()
  ], p, [
    Ae(),
    $s()
  ]);
  return re([
    Ce()
  ], d, c, h, [
    Ae()
  ]);
}, hd = function(e) {
  for (var t = te(e.x), r = te(e.y), n = te(e.width), o = te(e.height), i = te(e.lineHeight), a = te(e.borderWidth), s = te(e.padding), u = t + a / 2 + s, l = r + a / 2 + s, f = n - (a / 2 + s) * 2, c = o - (a / 2 + s) * 2, d = [
    Tt(u, l),
    ze(u, l + c),
    ze(u + f, l + c),
    ze(u + f, l),
    _t(),
    Ks(),
    Xs()
  ], p = pn({
    x: t,
    y: r,
    width: n,
    height: o,
    borderWidth: e.borderWidth,
    color: e.color,
    borderColor: e.borderColor,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  }), h = [], g = 0, b = e.selectedLines.length; g < b; g++) {
    var y = e.textLines[e.selectedLines[g]];
    h.push.apply(h, pn({
      x: y.x - s,
      y: y.y - (i - y.height) / 2,
      width: n - a,
      height: y.height + (i - y.height) / 2,
      borderWidth: 0,
      color: e.selectedColor,
      borderColor: void 0,
      rotate: q(0),
      xSkew: q(0),
      ySkew: q(0)
    }));
  }
  var w = sl(e.textLines, {
    color: e.textColor,
    font: e.font,
    size: e.fontSize,
    rotate: q(0),
    xSkew: q(0),
    ySkew: q(0)
  }), D = re([
    _s("Tx"),
    Ce()
  ], w, [
    Ae(),
    $s()
  ]);
  return re([
    Ce()
  ], p, h, d, D, [
    Ae()
  ]);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/errors.js
var pd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Input document to `PDFDocument.load` is encrypted. You can use `PDFDocument.load(..., { ignoreEncryption: true })` if you wish to load the document anyways.";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var md = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "Input to `PDFDocument.embedFont` was a custom font, but no `fontkit` instance was found. You must register a `fontkit` instance with `PDFDocument.registerFontkit(...)` before embedding custom fonts.";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var vd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "A `page` passed to `PDFDocument.addPage` or `PDFDocument.insertPage` was from a different (foreign) PDF document. If you want to copy pages from one PDFDocument to another, you must use `PDFDocument.copyPages(...)` to copy the pages before adding or inserting them.";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var gd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t() {
      var r = this, n = "PDFDocument has no pages so `PDFDocument.removePage` cannot be called";
      return r = e.call(this, n) || this, r;
    }
    return t;
  })(Error)
);
var yd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'PDFDocument has no form field with the name "' + r + '"';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var Er = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i, a, s = this, u = n?.name, l = (a = (i = o?.constructor) === null || i === void 0 ? void 0 : i.name) !== null && a !== void 0 ? a : o, f = 'Expected field "' + r + '" to be of type ' + u + ", " + ("but it is actually of type " + l);
      return s = e.call(this, f) || this, s;
    }
    return t;
  })(Error)
);
var gC = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'Failed to select check box due to missing onValue: "' + r + '"';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var ul = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'A field already exists with the specified name: "' + r + '"';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var bd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'Field name contains invalid component: "' + r + '"';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var yC = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = 'A non-terminal field already exists with the specified name: "' + r + '"';
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var xd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r) {
      var n = this, o = "Reading rich text fields is not supported: Attempted to read rich text field: " + r;
      return n = e.call(this, o) || this, n;
    }
    return t;
  })(Error)
);
var Fd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n) {
      var o = this, i = "Failed to layout combed text as lineLength=" + r + " is greater than cellCount=" + n;
      return o = e.call(this, i) || this, o;
    }
    return t;
  })(Error)
);
var wd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = this, a = "Attempted to set text with length=" + r + " for TextField with maxLength=" + n + " and name=" + o;
      return i = e.call(this, a) || this, i;
    }
    return t;
  })(Error)
);
var Sd = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = this, a = "Attempted to set maxLength=" + n + ", which is less than " + r + ", the length of this field's current value (name=" + o + ")";
      return i = e.call(this, a) || this, i;
    }
    return t;
  })(Error)
);

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/text/alignment.js
var Oe;
(function(e) {
  e[e.Left = 0] = "Left", e[e.Center = 1] = "Center", e[e.Right = 2] = "Right";
})(Oe || (Oe = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/text/layout.js
var Dd = 4, Pd = 500, Td = function(e, t, r, n) {
  n === void 0 && (n = !1);
  for (var o = Dd; o < Pd; ) {
    for (var i = 0, a = 0, s = e.length; a < s; a++) {
      i += 1;
      for (var u = e[a], l = u.split(" "), f = r.width, c = 0, d = l.length; c < d; c++) {
        var p = c === d - 1, h = p ? l[c] : l[c] + " ", g = t.widthOfTextAtSize(h, o);
        f -= g, f <= 0 && (i += 1, f = r.width - g);
      }
    }
    if (!n && i > e.length)
      return o - 1;
    var b = t.heightAtSize(o), y = b + b * 0.2, w = y * i;
    if (w > Math.abs(r.height))
      return o - 1;
    o += 1;
  }
  return o;
}, Bv = function(e, t, r, n) {
  for (var o = r.width / n, i = r.height, a = Dd, s = Al(e); a < Pd; ) {
    for (var u = 0, l = s.length; u < l; u++) {
      var f = s[u], c = t.widthOfTextAtSize(f, a) > o * 0.75;
      if (c)
        return a - 1;
    }
    var d = t.heightAtSize(a, { descender: !1 });
    if (d > i)
      return a - 1;
    a += 1;
  }
  return a;
}, jv = function(e) {
  for (var t = e.length; t > 0; t--)
    if (/\s/.test(e[t]))
      return t;
}, Wv = function(e, t, r, n) {
  for (var o, i = e.length; i > 0; ) {
    var a = e.substring(0, i), s = r.encodeText(a), u = r.widthOfTextAtSize(a, n);
    if (u < t) {
      var l = e.substring(i) || void 0;
      return { line: a, encoded: s, width: u, remainder: l };
    }
    i = (o = jv(a)) !== null && o !== void 0 ? o : 0;
  }
  return {
    line: e,
    encoded: r.encodeText(e),
    width: r.widthOfTextAtSize(e, n),
    remainder: void 0
  };
}, fl = function(e, t) {
  var r = t.alignment, n = t.fontSize, o = t.font, i = t.bounds, a = Ti(Hr(e));
  (n === void 0 || n === 0) && (n = Td(a, o, i, !0));
  for (var s = o.heightAtSize(n), u = s + s * 0.2, l = [], f = i.x, c = i.y, d = i.x + i.width, p = i.y + i.height, h = i.y + i.height, g = 0, b = a.length; g < b; g++)
    for (var y = a[g]; y !== void 0; ) {
      var w = Wv(y, i.width, o, n), D = w.line, S = w.encoded, x = w.width, P = w.remainder, C = r === Oe.Left ? i.x : r === Oe.Center ? i.x + i.width / 2 - x / 2 : r === Oe.Right ? i.x + i.width - x : i.x;
      h -= u, C < f && (f = C), h < c && (c = h), C + x > d && (d = C + x), h + s > p && (p = h + s), l.push({ text: D, encoded: S, width: x, height: s, x: C, y: h }), y = P?.trim();
    }
  return {
    fontSize: n,
    lineHeight: u,
    lines: l,
    bounds: {
      x: f,
      y: c,
      width: d - f,
      height: p - c
    }
  };
}, Rd = function(e, t) {
  var r = t.fontSize, n = t.font, o = t.bounds, i = t.cellCount, a = Wa(Hr(e));
  if (a.length > i)
    throw new Fd(a.length, i);
  (r === void 0 || r === 0) && (r = Bv(a, n, o, i));
  for (var s = o.width / i, u = n.heightAtSize(r, { descender: !1 }), l = o.y + (o.height / 2 - u / 2), f = [], c = o.x, d = o.y, p = o.x + o.width, h = o.y + o.height, g = 0, b = 0; g < i; ) {
    var y = Ua(a, b), w = y[0], D = y[1], S = n.encodeText(w), x = n.widthOfTextAtSize(w, r), P = o.x + (s * g + s / 2), C = P - x / 2;
    C < c && (c = C), l < d && (d = l), C + x > p && (p = C + x), l + u > h && (h = l + u), f.push({ text: a, encoded: S, width: x, height: u, x: C, y: l }), g += 1, b += D;
  }
  return {
    fontSize: r,
    cells: f,
    bounds: {
      x: c,
      y: d,
      width: p - c,
      height: h - d
    }
  };
}, pi = function(e, t) {
  var r = t.alignment, n = t.fontSize, o = t.font, i = t.bounds, a = Wa(Hr(e));
  (n === void 0 || n === 0) && (n = Td([a], o, i));
  var s = o.encodeText(a), u = o.widthOfTextAtSize(a, n), l = o.heightAtSize(n, { descender: !1 }), f = r === Oe.Left ? i.x : r === Oe.Center ? i.x + i.width / 2 - u / 2 : r === Oe.Right ? i.x + i.width - u : i.x, c = i.y + (i.height / 2 - l / 2);
  return {
    fontSize: n,
    line: { text: a, encoded: s, width: u, height: l, x: f, y: c },
    bounds: { x: f, y: c, width: u, height: l }
  };
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/appearances.js
var At = function(e) {
  return "normal" in e ? e : { normal: e };
}, Uv = /\/([^\0\t\n\f\r\ ]+)[\0\t\n\f\r\ ]+(\d*\.\d+|\d+)[\0\t\n\f\r\ ]+Tf/, zr = function(e) {
  var t, r, n = (t = e.getDefaultAppearance()) !== null && t !== void 0 ? t : "", o = (r = lo(n, Uv).match) !== null && r !== void 0 ? r : [], i = Number(o[2]);
  return isFinite(i) ? i : void 0;
}, Lv = /(\d*\.\d+|\d+)[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]*(\d*\.\d+|\d+)?[\0\t\n\f\r\ ]+(g|rg|k)/, Rt = function(e) {
  var t, r = (t = e.getDefaultAppearance()) !== null && t !== void 0 ? t : "", n = lo(r, Lv).match, o = n ?? [], i = o[1], a = o[2], s = o[3], u = o[4], l = o[5];
  if (l === "g" && i)
    return el(Number(i));
  if (l === "rg" && i && a && s)
    return oe(Number(i), Number(a), Number(s));
  if (l === "k" && i && a && s && u)
    return tl(Number(i), Number(a), Number(s), Number(u));
}, Ct = function(e, t, r, n) {
  var o;
  n === void 0 && (n = 0);
  var i = [
    $t(t).toString(),
    li((o = r?.name) !== null && o !== void 0 ? o : "dummy__noop", n).toString()
  ].join(`
`);
  e.setDefaultAppearance(i);
}, Cd = function(e, t) {
  var r, n, o, i = Rt(t), a = Rt(e.acroField), s = t.getRectangle(), u = t.getAppearanceCharacteristics(), l = t.getBorderStyle(), f = (r = l?.getWidth()) !== null && r !== void 0 ? r : 0, c = Mt(u?.getRotation()), d = ur(s, c), p = d.width, h = d.height, g = Bt(Q(Q({}, s), { rotation: c })), b = oe(0, 0, 0), y = (n = $e(u?.getBorderColor())) !== null && n !== void 0 ? n : b, w = $e(u?.getBackgroundColor()), D = $e(u?.getBackgroundColor(), 0.8), S = (o = i ?? a) !== null && o !== void 0 ? o : b;
  Ct(i ? t : e.acroField, S);
  var x = {
    x: 0 + f / 2,
    y: 0 + f / 2,
    width: p - f,
    height: h - f,
    thickness: 1.5,
    borderWidth: f,
    borderColor: y,
    markColor: S
  };
  return {
    normal: {
      on: re(g, di(Q(Q({}, x), { color: w, filled: !0 }))),
      off: re(g, di(Q(Q({}, x), { color: w, filled: !1 })))
    },
    down: {
      on: re(g, di(Q(Q({}, x), { color: D, filled: !0 }))),
      off: re(g, di(Q(Q({}, x), { color: D, filled: !1 })))
    }
  };
}, Ad = function(e, t) {
  var r, n, o, i = Rt(t), a = Rt(e.acroField), s = t.getRectangle(), u = t.getAppearanceCharacteristics(), l = t.getBorderStyle(), f = (r = l?.getWidth()) !== null && r !== void 0 ? r : 0, c = Mt(u?.getRotation()), d = ur(s, c), p = d.width, h = d.height, g = Bt(Q(Q({}, s), { rotation: c })), b = oe(0, 0, 0), y = (n = $e(u?.getBorderColor())) !== null && n !== void 0 ? n : b, w = $e(u?.getBackgroundColor()), D = $e(u?.getBackgroundColor(), 0.8), S = (o = i ?? a) !== null && o !== void 0 ? o : b;
  Ct(i ? t : e.acroField, S);
  var x = {
    x: p / 2,
    y: h / 2,
    width: p - f,
    height: h - f,
    borderWidth: f,
    borderColor: y,
    dotColor: S
  };
  return {
    normal: {
      on: re(g, hi(Q(Q({}, x), { color: w, filled: !0 }))),
      off: re(g, hi(Q(Q({}, x), { color: w, filled: !1 })))
    },
    down: {
      on: re(g, hi(Q(Q({}, x), { color: D, filled: !0 }))),
      off: re(g, hi(Q(Q({}, x), { color: D, filled: !1 })))
    }
  };
}, Od = function(e, t, r) {
  var n, o, i, a, s, u = Rt(t), l = Rt(e.acroField), f = zr(t), c = zr(e.acroField), d = t.getRectangle(), p = t.getAppearanceCharacteristics(), h = t.getBorderStyle(), g = p?.getCaptions(), b = (n = g?.normal) !== null && n !== void 0 ? n : "", y = (i = (o = g?.down) !== null && o !== void 0 ? o : b) !== null && i !== void 0 ? i : "", w = (a = h?.getWidth()) !== null && a !== void 0 ? a : 0, D = Mt(p?.getRotation()), S = ur(d, D), x = S.width, P = S.height, C = Bt(Q(Q({}, d), { rotation: D })), T = oe(0, 0, 0), A = $e(p?.getBorderColor()), z = $e(p?.getBackgroundColor()), O = $e(p?.getBackgroundColor(), 0.8), I = {
    x: w,
    y: w,
    width: x - w * 2,
    height: P - w * 2
  }, U = pi(b, {
    alignment: Oe.Center,
    fontSize: f ?? c,
    font: r,
    bounds: I
  }), E = pi(y, {
    alignment: Oe.Center,
    fontSize: f ?? c,
    font: r,
    bounds: I
  }), Z = Math.min(U.fontSize, E.fontSize), ae = (s = u ?? l) !== null && s !== void 0 ? s : T;
  Ct(u || f !== void 0 ? t : e.acroField, ae, r, Z);
  var G = {
    x: 0 + w / 2,
    y: 0 + w / 2,
    width: x - w,
    height: P - w,
    borderWidth: w,
    borderColor: A,
    textColor: ae,
    font: r.name,
    fontSize: Z
  };
  return {
    normal: re(C, al(Q(Q({}, G), { color: z, textLines: [U.line] }))),
    down: re(C, al(Q(Q({}, G), { color: O, textLines: [E.line] })))
  };
}, kd = function(e, t, r) {
  var n, o, i, a, s = Rt(t), u = Rt(e.acroField), l = zr(t), f = zr(e.acroField), c = t.getRectangle(), d = t.getAppearanceCharacteristics(), p = t.getBorderStyle(), h = (n = e.getText()) !== null && n !== void 0 ? n : "", g = (o = p?.getWidth()) !== null && o !== void 0 ? o : 0, b = Mt(d?.getRotation()), y = ur(c, b), w = y.width, D = y.height, S = Bt(Q(Q({}, c), { rotation: b })), x = oe(0, 0, 0), P = $e(d?.getBorderColor()), C = $e(d?.getBackgroundColor()), T, A, z = e.isCombed() ? 0 : 1, O = {
    x: g + z,
    y: g + z,
    width: w - (g + z) * 2,
    height: D - (g + z) * 2
  };
  if (e.isMultiline()) {
    var I = fl(h, {
      alignment: e.getAlignment(),
      fontSize: l ?? f,
      font: r,
      bounds: O
    });
    T = I.lines, A = I.fontSize;
  } else if (e.isCombed()) {
    var I = Rd(h, {
      fontSize: l ?? f,
      font: r,
      bounds: O,
      cellCount: (i = e.getMaxLength()) !== null && i !== void 0 ? i : 0
    });
    T = I.cells, A = I.fontSize;
  } else {
    var I = pi(h, {
      alignment: e.getAlignment(),
      fontSize: l ?? f,
      font: r,
      bounds: O
    });
    T = [I.line], A = I.fontSize;
  }
  var U = (a = s ?? u) !== null && a !== void 0 ? a : x;
  Ct(s || l !== void 0 ? t : e.acroField, U, r, A);
  var E = {
    x: 0 + g / 2,
    y: 0 + g / 2,
    width: w - g,
    height: D - g,
    borderWidth: g ?? 0,
    borderColor: P,
    textColor: U,
    font: r.name,
    fontSize: A,
    color: C,
    textLines: T,
    padding: z
  };
  return re(S, ll(E));
}, Nd = function(e, t, r) {
  var n, o, i, a = Rt(t), s = Rt(e.acroField), u = zr(t), l = zr(e.acroField), f = t.getRectangle(), c = t.getAppearanceCharacteristics(), d = t.getBorderStyle(), p = (n = e.getSelected()[0]) !== null && n !== void 0 ? n : "", h = (o = d?.getWidth()) !== null && o !== void 0 ? o : 0, g = Mt(c?.getRotation()), b = ur(f, g), y = b.width, w = b.height, D = Bt(Q(Q({}, f), { rotation: g })), S = oe(0, 0, 0), x = $e(c?.getBorderColor()), P = $e(c?.getBackgroundColor()), C = 1, T = {
    x: h + C,
    y: h + C,
    width: y - (h + C) * 2,
    height: w - (h + C) * 2
  }, A = pi(p, {
    alignment: Oe.Left,
    fontSize: u ?? l,
    font: r,
    bounds: T
  }), z = A.line, O = A.fontSize, I = (i = a ?? s) !== null && i !== void 0 ? i : S;
  Ct(a || u !== void 0 ? t : e.acroField, I, r, O);
  var U = {
    x: 0 + h / 2,
    y: 0 + h / 2,
    width: y - h,
    height: w - h,
    borderWidth: h ?? 0,
    borderColor: x,
    textColor: I,
    font: r.name,
    fontSize: O,
    color: P,
    textLines: [z],
    padding: C
  };
  return re(D, ll(U));
}, Id = function(e, t, r) {
  var n, o, i = Rt(t), a = Rt(e.acroField), s = zr(t), u = zr(e.acroField), l = t.getRectangle(), f = t.getAppearanceCharacteristics(), c = t.getBorderStyle(), d = (n = c?.getWidth()) !== null && n !== void 0 ? n : 0, p = Mt(f?.getRotation()), h = ur(l, p), g = h.width, b = h.height, y = Bt(Q(Q({}, l), { rotation: p })), w = oe(0, 0, 0), D = $e(f?.getBorderColor()), S = $e(f?.getBackgroundColor()), x = e.getOptions(), P = e.getSelected();
  e.isSorted() && x.sort();
  for (var C = "", T = 0, A = x.length; T < A; T++)
    C += x[T], T < A - 1 && (C += `
`);
  for (var z = 1, O = {
    x: d + z,
    y: d + z,
    width: g - (d + z) * 2,
    height: b - (d + z) * 2
  }, I = fl(C, {
    alignment: Oe.Left,
    fontSize: s ?? u,
    font: r,
    bounds: O
  }), U = I.lines, E = I.fontSize, Z = I.lineHeight, ae = [], T = 0, A = U.length; T < A; T++) {
    var G = U[T];
    P.includes(G.text) && ae.push(T);
  }
  var ge = oe(153 / 255, 193 / 255, 218 / 255), We = (o = i ?? a) !== null && o !== void 0 ? o : w;
  return Ct(i || s !== void 0 ? t : e.acroField, We, r, E), re(y, hd({
    x: 0 + d / 2,
    y: 0 + d / 2,
    width: g - d,
    height: b - d,
    borderWidth: d ?? 0,
    borderColor: D,
    textColor: We,
    font: r.name,
    fontSize: E,
    color: S,
    textLines: U,
    lineHeight: Z,
    selectedColor: ge,
    selectedLines: ae,
    padding: z
  }));
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFEmbeddedPage.js
var Vv = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.alreadyEmbedded = !1, F(t, "ref", [[J, "PDFRef"]]), F(r, "doc", [[he, "PDFDocument"]]), F(n, "embedder", [[Ho, "PDFPageEmbedder"]]), this.ref = t, this.doc = r, this.width = n.width, this.height = n.height, this.embedder = n;
    }
    return e.prototype.scale = function(t) {
      return F(t, "factor", ["number"]), { width: this.width * t, height: this.height * t };
    }, e.prototype.size = function() {
      return this.scale(1);
    }, e.prototype.embed = function() {
      return V(this, void 0, void 0, function() {
        return H(this, function(t) {
          switch (t.label) {
            case 0:
              return this.alreadyEmbedded ? [3, 2] : [4, this.embedder.embedIntoContext(this.doc.context, this.ref)];
            case 1:
              t.sent(), this.alreadyEmbedded = !0, t.label = 2;
            case 2:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e;
  })()
), mi = Vv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFFont.js
var Hv = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.modified = !0, F(t, "ref", [[J, "PDFRef"]]), F(r, "doc", [[he, "PDFDocument"]]), F(n, "embedder", [
        [an, "CustomFontEmbedder"],
        [Yt, "StandardFontEmbedder"]
      ]), this.ref = t, this.doc = r, this.name = n.fontName, this.embedder = n;
    }
    return e.prototype.encodeText = function(t) {
      return F(t, "text", ["string"]), this.modified = !0, this.embedder.encodeText(t);
    }, e.prototype.widthOfTextAtSize = function(t, r) {
      return F(t, "text", ["string"]), F(r, "size", ["number"]), this.embedder.widthOfTextAtSize(t, r);
    }, e.prototype.heightAtSize = function(t, r) {
      var n;
      return F(t, "size", ["number"]), k(r?.descender, "options.descender", ["boolean"]), this.embedder.heightOfFontAtSize(t, {
        descender: (n = r?.descender) !== null && n !== void 0 ? n : !0
      });
    }, e.prototype.sizeAtHeight = function(t) {
      return F(t, "height", ["number"]), this.embedder.sizeOfFontAtHeight(t);
    }, e.prototype.getCharacterSet = function() {
      return this.embedder instanceof Yt ? this.embedder.encoding.supportedCodePoints : this.embedder.font.characterSet;
    }, e.prototype.embed = function() {
      return V(this, void 0, void 0, function() {
        return H(this, function(t) {
          switch (t.label) {
            case 0:
              return this.modified ? [4, this.embedder.embedIntoContext(this.doc.context, this.ref)] : [3, 2];
            case 1:
              t.sent(), this.modified = !1, t.label = 2;
            case 2:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e;
  })()
), Ie = Hv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFImage.js
var qv = (
  /** @class */
  (function() {
    function e(t, r, n) {
      F(t, "ref", [[J, "PDFRef"]]), F(r, "doc", [[he, "PDFDocument"]]), F(n, "embedder", [
        [Uo, "JpegEmbedder"],
        [Lo, "PngEmbedder"]
      ]), this.ref = t, this.doc = r, this.width = n.width, this.height = n.height, this.embedder = n;
    }
    return e.prototype.scale = function(t) {
      return F(t, "factor", ["number"]), { width: this.width * t, height: this.height * t };
    }, e.prototype.scaleToFit = function(t, r) {
      F(t, "width", ["number"]), F(r, "height", ["number"]);
      var n = t / this.width, o = r / this.height, i = Math.min(n, o);
      return this.scale(i);
    }, e.prototype.size = function() {
      return this.scale(1);
    }, e.prototype.embed = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              return this.embedder ? (this.embedTask || (t = this, r = t.doc, n = t.ref, this.embedTask = this.embedder.embedIntoContext(r.context, n)), [4, this.embedTask]) : [
                2
                /*return*/
              ];
            case 1:
              return o.sent(), this.embedder = void 0, [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e;
  })()
), Yn = qv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/image/alignment.js
var jt;
(function(e) {
  e[e.Left = 0] = "Left", e[e.Center = 1] = "Center", e[e.Right = 2] = "Right";
})(jt || (jt = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFField.js
var Ot = function(e) {
  k(e?.x, "options.x", ["number"]), k(e?.y, "options.y", ["number"]), k(e?.width, "options.width", ["number"]), k(e?.height, "options.height", ["number"]), k(e?.textColor, "options.textColor", [
    [Object, "Color"]
  ]), k(e?.backgroundColor, "options.backgroundColor", [
    [Object, "Color"]
  ]), k(e?.borderColor, "options.borderColor", [
    [Object, "Color"]
  ]), k(e?.borderWidth, "options.borderWidth", ["number"]), k(e?.rotate, "options.rotate", [[Object, "Rotation"]]);
}, Gv = (
  /** @class */
  (function() {
    function e(t, r, n) {
      F(t, "acroField", [[vt, "PDFAcroTerminal"]]), F(r, "ref", [[J, "PDFRef"]]), F(n, "doc", [[he, "PDFDocument"]]), this.acroField = t, this.ref = r, this.doc = n;
    }
    return e.prototype.getName = function() {
      var t;
      return (t = this.acroField.getFullyQualifiedName()) !== null && t !== void 0 ? t : "";
    }, e.prototype.isReadOnly = function() {
      return this.acroField.hasFlag(Pt.ReadOnly);
    }, e.prototype.enableReadOnly = function() {
      this.acroField.setFlagTo(Pt.ReadOnly, !0);
    }, e.prototype.disableReadOnly = function() {
      this.acroField.setFlagTo(Pt.ReadOnly, !1);
    }, e.prototype.isRequired = function() {
      return this.acroField.hasFlag(Pt.Required);
    }, e.prototype.enableRequired = function() {
      this.acroField.setFlagTo(Pt.Required, !0);
    }, e.prototype.disableRequired = function() {
      this.acroField.setFlagTo(Pt.Required, !1);
    }, e.prototype.isExported = function() {
      return !this.acroField.hasFlag(Pt.NoExport);
    }, e.prototype.enableExporting = function() {
      this.acroField.setFlagTo(Pt.NoExport, !1);
    }, e.prototype.disableExporting = function() {
      this.acroField.setFlagTo(Pt.NoExport, !0);
    }, e.prototype.needsAppearancesUpdate = function() {
      throw new Xe(this.constructor.name, "needsAppearancesUpdate");
    }, e.prototype.defaultUpdateAppearances = function(t) {
      throw new Xe(this.constructor.name, "defaultUpdateAppearances");
    }, e.prototype.markAsDirty = function() {
      this.doc.getForm().markFieldAsDirty(this.ref);
    }, e.prototype.markAsClean = function() {
      this.doc.getForm().markFieldAsClean(this.ref);
    }, e.prototype.isDirty = function() {
      return this.doc.getForm().fieldIsDirty(this.ref);
    }, e.prototype.createWidget = function(t) {
      var r, n = t.textColor, o = t.backgroundColor, i = t.borderColor, a = t.borderWidth, s = la(t.rotate), u = t.caption, l = t.x, f = t.y, c = t.width + a, d = t.height + a, p = !!t.hidden, h = t.page;
      Qi(s, "degreesAngle", 90);
      var g = Hn.create(this.doc.context, this.ref), b = Zc({ x: l, y: f, width: c, height: d }, a, s);
      g.setRectangle(b), h && g.setP(h);
      var y = g.getOrCreateAppearanceCharacteristics();
      o && y.setBackgroundColor(il(o)), y.setRotation(s), u && y.setCaptions({ normal: u }), i && y.setBorderColor(il(i));
      var w = g.getOrCreateBorderStyle();
      if (a !== void 0 && w.setWidth(a), g.setFlagTo(Gn.Print, !0), g.setFlagTo(Gn.Hidden, p), g.setFlagTo(Gn.Invisible, !1), n) {
        var D = (r = this.acroField.getDefaultAppearance()) !== null && r !== void 0 ? r : "", S = D + `
` + $t(n).toString();
        this.acroField.setDefaultAppearance(S);
      }
      return g;
    }, e.prototype.updateWidgetAppearanceWithFont = function(t, r, n) {
      var o = n.normal, i = n.rollover, a = n.down;
      this.updateWidgetAppearances(t, {
        normal: this.createAppearanceStream(t, o, r),
        rollover: i && this.createAppearanceStream(t, i, r),
        down: a && this.createAppearanceStream(t, a, r)
      });
    }, e.prototype.updateOnOffWidgetAppearance = function(t, r, n) {
      var o = n.normal, i = n.rollover, a = n.down;
      this.updateWidgetAppearances(t, {
        normal: this.createAppearanceDict(t, o, r),
        rollover: i && this.createAppearanceDict(t, i, r),
        down: a && this.createAppearanceDict(t, a, r)
      });
    }, e.prototype.updateWidgetAppearances = function(t, r) {
      var n = r.normal, o = r.rollover, i = r.down;
      t.setNormalAppearance(n), o ? t.setRolloverAppearance(o) : t.removeRolloverAppearance(), i ? t.setDownAppearance(i) : t.removeDownAppearance();
    }, e.prototype.createAppearanceStream = function(t, r, n) {
      var o, i = this.acroField.dict.context, a = t.getRectangle(), s = a.width, u = a.height, l = n && { Font: (o = {}, o[n.name] = n.ref, o) }, f = i.formXObject(r, {
        Resources: l,
        BBox: i.obj([0, 0, s, u]),
        Matrix: i.obj([1, 0, 0, 1, 0, 0])
      }), c = i.register(f);
      return c;
    }, e.prototype.createImageAppearanceStream = function(t, r, n) {
      var o, i, a = this.acroField.dict.context, s = t.getRectangle(), u = t.getAppearanceCharacteristics(), l = t.getBorderStyle(), f = (i = l?.getWidth()) !== null && i !== void 0 ? i : 0, c = Mt(u?.getRotation()), d = Bt(Q(Q({}, s), { rotation: c })), p = ur(s, c), h = r.scaleToFit(p.width - f * 2, p.height - f * 2), g = {
        x: f,
        y: f,
        width: h.width,
        height: h.height,
        //
        rotate: q(0),
        xSkew: q(0),
        ySkew: q(0)
      };
      n === jt.Center ? (g.x += (p.width - f * 2) / 2 - h.width / 2, g.y += (p.height - f * 2) / 2 - h.height / 2) : n === jt.Right && (g.x = p.width - f - h.width, g.y = p.height - f - h.height);
      var b = this.doc.context.addRandomSuffix("Image", 10), y = re(d, ya(b, g)), w = { XObject: (o = {}, o[b] = r.ref, o) }, D = a.formXObject(y, {
        Resources: w,
        BBox: a.obj([0, 0, s.width, s.height]),
        Matrix: a.obj([1, 0, 0, 1, 0, 0])
      });
      return a.register(D);
    }, e.prototype.createAppearanceDict = function(t, r, n) {
      var o = this.acroField.dict.context, i = this.createAppearanceStream(t, r.on), a = this.createAppearanceStream(t, r.off), s = o.obj({});
      return s.set(n, i), s.set(m.of("Off"), a), s;
    }, e;
  })()
), it = Gv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFCheckBox.js
var Kv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroCheckBox", [
        [Dr, "PDFAcroCheckBox"]
      ]), i.acroField = r, i;
    }
    return t.prototype.check = function() {
      var r, n = (r = this.acroField.getOnValue()) !== null && r !== void 0 ? r : m.of("Yes");
      this.markAsDirty(), this.acroField.setValue(n);
    }, t.prototype.uncheck = function() {
      this.markAsDirty(), this.acroField.setValue(m.of("Off"));
    }, t.prototype.isChecked = function() {
      var r = this.acroField.getOnValue();
      return !!r && r === this.acroField.getValue();
    }, t.prototype.addToPage = function(r, n) {
      var o, i, a, s, u, l;
      F(r, "page", [[Me, "PDFPage"]]), Ot(n), n || (n = {}), "textColor" in n || (n.textColor = oe(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = oe(1, 1, 1)), "borderColor" in n || (n.borderColor = oe(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
      var f = this.createWidget({
        x: (o = n.x) !== null && o !== void 0 ? o : 0,
        y: (i = n.y) !== null && i !== void 0 ? i : 0,
        width: (a = n.width) !== null && a !== void 0 ? a : 50,
        height: (s = n.height) !== null && s !== void 0 ? s : 50,
        textColor: n.textColor,
        backgroundColor: n.backgroundColor,
        borderColor: n.borderColor,
        borderWidth: (u = n.borderWidth) !== null && u !== void 0 ? u : 0,
        rotate: (l = n.rotate) !== null && l !== void 0 ? l : q(0),
        hidden: n.hidden,
        page: r.ref
      }), c = this.doc.context.register(f.dict);
      this.acroField.addWidget(c), f.setAppearanceState(m.of("Off")), this.updateWidgetAppearance(f, m.of("Yes")), r.node.addAnnot(c);
    }, t.prototype.needsAppearancesUpdate = function() {
      for (var r, n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a.getAppearanceState(), u = (r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal;
        if (!(u instanceof W) || s && !u.has(s))
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function() {
      this.updateAppearances();
    }, t.prototype.updateAppearances = function(r) {
      var n;
      k(r, "provider", [Function]);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i], u = (n = s.getOnValue()) !== null && n !== void 0 ? n : m.of("Yes");
        u && this.updateWidgetAppearance(s, u, r);
      }
      this.markAsClean();
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? Cd, a = At(i(this, r));
      this.updateOnOffWidgetAppearance(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), mn = Kv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFDropdown.js
var Xv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroComboBox", [
        [Pr, "PDFAcroComboBox"]
      ]), i.acroField = r, i;
    }
    return t.prototype.getOptions = function() {
      for (var r = this.acroField.getOptions(), n = new Array(r.length), o = 0, i = n.length; o < i; o++) {
        var a = r[o], s = a.display, u = a.value;
        n[o] = (s ?? u).decodeText();
      }
      return n;
    }, t.prototype.getSelected = function() {
      for (var r = this.acroField.getValues(), n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = r[o].decodeText();
      return n;
    }, t.prototype.setOptions = function(r) {
      F(r, "options", [Array]);
      for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = { value: M.fromText(r[o]) };
      this.acroField.setOptions(n);
    }, t.prototype.addOptions = function(r) {
      F(r, "options", ["string", Array]);
      for (var n = Array.isArray(r) ? r : [r], o = this.acroField.getOptions(), i = new Array(n.length), a = 0, s = n.length; a < s; a++)
        i[a] = { value: M.fromText(n[a]) };
      this.acroField.setOptions(o.concat(i));
    }, t.prototype.select = function(r, n) {
      n === void 0 && (n = !1), F(r, "options", ["string", Array]), F(n, "merge", ["boolean"]);
      var o = Array.isArray(r) ? r : [r], i = this.getOptions(), a = o.find(function(c) {
        return !i.includes(c);
      });
      a && this.enableEditing(), this.markAsDirty(), (o.length > 1 || o.length === 1 && n) && this.enableMultiselect();
      for (var s = new Array(o.length), u = 0, l = o.length; u < l; u++)
        s[u] = M.fromText(o[u]);
      if (n) {
        var f = this.acroField.getValues();
        this.acroField.setValues(f.concat(s));
      } else
        this.acroField.setValues(s);
    }, t.prototype.clear = function() {
      this.markAsDirty(), this.acroField.setValues([]);
    }, t.prototype.setFontSize = function(r) {
      Fr(r, "fontSize"), this.acroField.setFontSize(r), this.markAsDirty();
    }, t.prototype.isEditable = function() {
      return this.acroField.hasFlag(ue.Edit);
    }, t.prototype.enableEditing = function() {
      this.acroField.setFlagTo(ue.Edit, !0);
    }, t.prototype.disableEditing = function() {
      this.acroField.setFlagTo(ue.Edit, !1);
    }, t.prototype.isSorted = function() {
      return this.acroField.hasFlag(ue.Sort);
    }, t.prototype.enableSorting = function() {
      this.acroField.setFlagTo(ue.Sort, !0);
    }, t.prototype.disableSorting = function() {
      this.acroField.setFlagTo(ue.Sort, !1);
    }, t.prototype.isMultiselect = function() {
      return this.acroField.hasFlag(ue.MultiSelect);
    }, t.prototype.enableMultiselect = function() {
      this.acroField.setFlagTo(ue.MultiSelect, !0);
    }, t.prototype.disableMultiselect = function() {
      this.acroField.setFlagTo(ue.MultiSelect, !1);
    }, t.prototype.isSpellChecked = function() {
      return !this.acroField.hasFlag(ue.DoNotSpellCheck);
    }, t.prototype.enableSpellChecking = function() {
      this.acroField.setFlagTo(ue.DoNotSpellCheck, !1);
    }, t.prototype.disableSpellChecking = function() {
      this.acroField.setFlagTo(ue.DoNotSpellCheck, !0);
    }, t.prototype.isSelectOnClick = function() {
      return this.acroField.hasFlag(ue.CommitOnSelChange);
    }, t.prototype.enableSelectOnClick = function() {
      this.acroField.setFlagTo(ue.CommitOnSelChange, !0);
    }, t.prototype.disableSelectOnClick = function() {
      this.acroField.setFlagTo(ue.CommitOnSelChange, !1);
    }, t.prototype.addToPage = function(r, n) {
      var o, i, a, s, u, l, f;
      F(r, "page", [[Me, "PDFPage"]]), Ot(n), n || (n = {}), "textColor" in n || (n.textColor = oe(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = oe(1, 1, 1)), "borderColor" in n || (n.borderColor = oe(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
      var c = this.createWidget({
        x: (o = n.x) !== null && o !== void 0 ? o : 0,
        y: (i = n.y) !== null && i !== void 0 ? i : 0,
        width: (a = n.width) !== null && a !== void 0 ? a : 200,
        height: (s = n.height) !== null && s !== void 0 ? s : 50,
        textColor: n.textColor,
        backgroundColor: n.backgroundColor,
        borderColor: n.borderColor,
        borderWidth: (u = n.borderWidth) !== null && u !== void 0 ? u : 0,
        rotate: (l = n.rotate) !== null && l !== void 0 ? l : q(0),
        hidden: n.hidden,
        page: r.ref
      }), d = this.doc.context.register(c.dict);
      this.acroField.addWidget(d);
      var p = (f = n.font) !== null && f !== void 0 ? f : this.doc.getForm().getDefaultFont();
      this.updateWidgetAppearance(c, p), r.node.addAnnot(d);
    }, t.prototype.needsAppearancesUpdate = function() {
      var r;
      if (this.isDirty())
        return !0;
      for (var n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = ((r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal) instanceof Se;
        if (!s)
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function(r) {
      F(r, "font", [[Ie, "PDFFont"]]), this.updateAppearances(r);
    }, t.prototype.updateAppearances = function(r, n) {
      F(r, "font", [[Ie, "PDFFont"]]), k(n, "provider", [Function]);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i];
        this.updateWidgetAppearance(s, r, n);
      }
      this.markAsClean();
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? Nd, a = At(i(this, r, n));
      this.updateWidgetAppearanceWithFont(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), Qn = Xv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFOptionList.js
var Zv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroListBox", [[Or, "PDFAcroListBox"]]), i.acroField = r, i;
    }
    return t.prototype.getOptions = function() {
      for (var r = this.acroField.getOptions(), n = new Array(r.length), o = 0, i = n.length; o < i; o++) {
        var a = r[o], s = a.display, u = a.value;
        n[o] = (s ?? u).decodeText();
      }
      return n;
    }, t.prototype.getSelected = function() {
      for (var r = this.acroField.getValues(), n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = r[o].decodeText();
      return n;
    }, t.prototype.setOptions = function(r) {
      F(r, "options", [Array]), this.markAsDirty();
      for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++)
        n[o] = { value: M.fromText(r[o]) };
      this.acroField.setOptions(n);
    }, t.prototype.addOptions = function(r) {
      F(r, "options", ["string", Array]), this.markAsDirty();
      for (var n = Array.isArray(r) ? r : [r], o = this.acroField.getOptions(), i = new Array(n.length), a = 0, s = n.length; a < s; a++)
        i[a] = { value: M.fromText(n[a]) };
      this.acroField.setOptions(o.concat(i));
    }, t.prototype.select = function(r, n) {
      n === void 0 && (n = !1), F(r, "options", ["string", Array]), F(n, "merge", ["boolean"]);
      var o = Array.isArray(r) ? r : [r], i = this.getOptions();
      tc(o, "option", i), this.markAsDirty(), (o.length > 1 || o.length === 1 && n) && this.enableMultiselect();
      for (var a = new Array(o.length), s = 0, u = o.length; s < u; s++)
        a[s] = M.fromText(o[s]);
      if (n) {
        var l = this.acroField.getValues();
        this.acroField.setValues(l.concat(a));
      } else
        this.acroField.setValues(a);
    }, t.prototype.clear = function() {
      this.markAsDirty(), this.acroField.setValues([]);
    }, t.prototype.setFontSize = function(r) {
      Fr(r, "fontSize"), this.acroField.setFontSize(r), this.markAsDirty();
    }, t.prototype.isSorted = function() {
      return this.acroField.hasFlag(ue.Sort);
    }, t.prototype.enableSorting = function() {
      this.acroField.setFlagTo(ue.Sort, !0);
    }, t.prototype.disableSorting = function() {
      this.acroField.setFlagTo(ue.Sort, !1);
    }, t.prototype.isMultiselect = function() {
      return this.acroField.hasFlag(ue.MultiSelect);
    }, t.prototype.enableMultiselect = function() {
      this.acroField.setFlagTo(ue.MultiSelect, !0);
    }, t.prototype.disableMultiselect = function() {
      this.acroField.setFlagTo(ue.MultiSelect, !1);
    }, t.prototype.isSelectOnClick = function() {
      return this.acroField.hasFlag(ue.CommitOnSelChange);
    }, t.prototype.enableSelectOnClick = function() {
      this.acroField.setFlagTo(ue.CommitOnSelChange, !0);
    }, t.prototype.disableSelectOnClick = function() {
      this.acroField.setFlagTo(ue.CommitOnSelChange, !1);
    }, t.prototype.addToPage = function(r, n) {
      var o, i, a, s, u, l, f;
      F(r, "page", [[Me, "PDFPage"]]), Ot(n), n || (n = {}), "textColor" in n || (n.textColor = oe(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = oe(1, 1, 1)), "borderColor" in n || (n.borderColor = oe(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
      var c = this.createWidget({
        x: (o = n.x) !== null && o !== void 0 ? o : 0,
        y: (i = n.y) !== null && i !== void 0 ? i : 0,
        width: (a = n.width) !== null && a !== void 0 ? a : 200,
        height: (s = n.height) !== null && s !== void 0 ? s : 100,
        textColor: n.textColor,
        backgroundColor: n.backgroundColor,
        borderColor: n.borderColor,
        borderWidth: (u = n.borderWidth) !== null && u !== void 0 ? u : 0,
        rotate: (l = n.rotate) !== null && l !== void 0 ? l : q(0),
        hidden: n.hidden,
        page: r.ref
      }), d = this.doc.context.register(c.dict);
      this.acroField.addWidget(d);
      var p = (f = n.font) !== null && f !== void 0 ? f : this.doc.getForm().getDefaultFont();
      this.updateWidgetAppearance(c, p), r.node.addAnnot(d);
    }, t.prototype.needsAppearancesUpdate = function() {
      var r;
      if (this.isDirty())
        return !0;
      for (var n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = ((r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal) instanceof Se;
        if (!s)
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function(r) {
      F(r, "font", [[Ie, "PDFFont"]]), this.updateAppearances(r);
    }, t.prototype.updateAppearances = function(r, n) {
      F(r, "font", [[Ie, "PDFFont"]]), k(n, "provider", [Function]);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i];
        this.updateWidgetAppearance(s, r, n);
      }
      this.markAsClean();
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? Id, a = At(i(this, r, n));
      this.updateWidgetAppearanceWithFont(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), Jn = Zv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFRadioGroup.js
var Yv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroRadioButton", [
        [Ar, "PDFAcroRadioButton"]
      ]), i.acroField = r, i;
    }
    return t.prototype.getOptions = function() {
      var r = this.acroField.getExportValues();
      if (r) {
        for (var n = new Array(r.length), o = 0, i = r.length; o < i; o++)
          n[o] = r[o].decodeText();
        return n;
      }
      for (var a = this.acroField.getOnValues(), s = new Array(a.length), o = 0, i = s.length; o < i; o++)
        s[o] = a[o].decodeText();
      return s;
    }, t.prototype.getSelected = function() {
      var r = this.acroField.getValue();
      if (r !== m.of("Off")) {
        var n = this.acroField.getExportValues();
        if (n) {
          for (var o = this.acroField.getOnValues(), i = 0, a = o.length; i < a; i++)
            if (o[i] === r)
              return n[i].decodeText();
        }
        return r.decodeText();
      }
    }, t.prototype.select = function(r) {
      F(r, "option", ["string"]);
      var n = this.getOptions();
      zt(r, "option", n), this.markAsDirty();
      var o = this.acroField.getOnValues(), i = this.acroField.getExportValues();
      if (i)
        for (var a = 0, s = i.length; a < s; a++)
          i[a].decodeText() === r && this.acroField.setValue(o[a]);
      else
        for (var a = 0, s = o.length; a < s; a++) {
          var u = o[a];
          u.decodeText() === r && this.acroField.setValue(u);
        }
    }, t.prototype.clear = function() {
      this.markAsDirty(), this.acroField.setValue(m.of("Off"));
    }, t.prototype.isOffToggleable = function() {
      return !this.acroField.hasFlag(_e.NoToggleToOff);
    }, t.prototype.enableOffToggling = function() {
      this.acroField.setFlagTo(_e.NoToggleToOff, !1);
    }, t.prototype.disableOffToggling = function() {
      this.acroField.setFlagTo(_e.NoToggleToOff, !0);
    }, t.prototype.isMutuallyExclusive = function() {
      return !this.acroField.hasFlag(_e.RadiosInUnison);
    }, t.prototype.enableMutualExclusion = function() {
      this.acroField.setFlagTo(_e.RadiosInUnison, !1);
    }, t.prototype.disableMutualExclusion = function() {
      this.acroField.setFlagTo(_e.RadiosInUnison, !0);
    }, t.prototype.addOptionToPage = function(r, n, o) {
      var i, a, s, u, l, f, c, d, p;
      F(r, "option", ["string"]), F(n, "page", [[Me, "PDFPage"]]), Ot(o);
      var h = this.createWidget({
        x: (i = o?.x) !== null && i !== void 0 ? i : 0,
        y: (a = o?.y) !== null && a !== void 0 ? a : 0,
        width: (s = o?.width) !== null && s !== void 0 ? s : 50,
        height: (u = o?.height) !== null && u !== void 0 ? u : 50,
        textColor: (l = o?.textColor) !== null && l !== void 0 ? l : oe(0, 0, 0),
        backgroundColor: (f = o?.backgroundColor) !== null && f !== void 0 ? f : oe(1, 1, 1),
        borderColor: (c = o?.borderColor) !== null && c !== void 0 ? c : oe(0, 0, 0),
        borderWidth: (d = o?.borderWidth) !== null && d !== void 0 ? d : 1,
        rotate: (p = o?.rotate) !== null && p !== void 0 ? p : q(0),
        hidden: o?.hidden,
        page: n.ref
      }), g = this.doc.context.register(h.dict), b = this.acroField.addWidgetWithOpt(g, M.fromText(r), !this.isMutuallyExclusive());
      h.setAppearanceState(m.of("Off")), this.updateWidgetAppearance(h, b), n.node.addAnnot(g);
    }, t.prototype.needsAppearancesUpdate = function() {
      for (var r, n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a.getAppearanceState(), u = (r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal;
        if (!(u instanceof W) || s && !u.has(s))
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function() {
      this.updateAppearances();
    }, t.prototype.updateAppearances = function(r) {
      k(r, "provider", [Function]);
      for (var n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a.getOnValue();
        s && this.updateWidgetAppearance(a, s, r);
      }
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? Ad, a = At(i(this, r));
      this.updateOnOffWidgetAppearance(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), vn = Yv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFSignature.js
var Qv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroSignature", [
        [un, "PDFAcroSignature"]
      ]), i.acroField = r, i;
    }
    return t.prototype.needsAppearancesUpdate = function() {
      return !1;
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), vi = Qv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFTextField.js
var Jv = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroText", [[Rr, "PDFAcroText"]]), i.acroField = r, i;
    }
    return t.prototype.getText = function() {
      var r = this.acroField.getValue();
      if (!r && this.isRichFormatted())
        throw new xd(this.getName());
      return r?.decodeText();
    }, t.prototype.setText = function(r) {
      k(r, "text", ["string"]);
      var n = this.getMaxLength();
      if (n !== void 0 && r && r.length > n)
        throw new wd(r.length, n, this.getName());
      this.markAsDirty(), this.disableRichFormatting(), r ? this.acroField.setValue(M.fromText(r)) : this.acroField.removeValue();
    }, t.prototype.getAlignment = function() {
      var r = this.acroField.getQuadding();
      return r === 0 ? Oe.Left : r === 1 ? Oe.Center : r === 2 ? Oe.Right : Oe.Left;
    }, t.prototype.setAlignment = function(r) {
      zt(r, "alignment", Oe), this.markAsDirty(), this.acroField.setQuadding(r);
    }, t.prototype.getMaxLength = function() {
      return this.acroField.getMaxLength();
    }, t.prototype.setMaxLength = function(r) {
      if (mt(r, "maxLength", 0, Number.MAX_SAFE_INTEGER), this.markAsDirty(), r === void 0)
        this.acroField.removeMaxLength();
      else {
        var n = this.getText();
        if (n && n.length > r)
          throw new Sd(n.length, r, this.getName());
        this.acroField.setMaxLength(r);
      }
    }, t.prototype.removeMaxLength = function() {
      this.markAsDirty(), this.acroField.removeMaxLength();
    }, t.prototype.setImage = function(r) {
      for (var n = this.getAlignment(), o = n === Oe.Center ? jt.Center : n === Oe.Right ? jt.Right : jt.Left, i = this.acroField.getWidgets(), a = 0, s = i.length; a < s; a++) {
        var u = i[a], l = this.createImageAppearanceStream(u, r, o);
        this.updateWidgetAppearances(u, { normal: l });
      }
      this.markAsClean();
    }, t.prototype.setFontSize = function(r) {
      Fr(r, "fontSize"), this.acroField.setFontSize(r), this.markAsDirty();
    }, t.prototype.isMultiline = function() {
      return this.acroField.hasFlag(Pe.Multiline);
    }, t.prototype.enableMultiline = function() {
      this.markAsDirty(), this.acroField.setFlagTo(Pe.Multiline, !0);
    }, t.prototype.disableMultiline = function() {
      this.markAsDirty(), this.acroField.setFlagTo(Pe.Multiline, !1);
    }, t.prototype.isPassword = function() {
      return this.acroField.hasFlag(Pe.Password);
    }, t.prototype.enablePassword = function() {
      this.acroField.setFlagTo(Pe.Password, !0);
    }, t.prototype.disablePassword = function() {
      this.acroField.setFlagTo(Pe.Password, !1);
    }, t.prototype.isFileSelector = function() {
      return this.acroField.hasFlag(Pe.FileSelect);
    }, t.prototype.enableFileSelection = function() {
      this.acroField.setFlagTo(Pe.FileSelect, !0);
    }, t.prototype.disableFileSelection = function() {
      this.acroField.setFlagTo(Pe.FileSelect, !1);
    }, t.prototype.isSpellChecked = function() {
      return !this.acroField.hasFlag(Pe.DoNotSpellCheck);
    }, t.prototype.enableSpellChecking = function() {
      this.acroField.setFlagTo(Pe.DoNotSpellCheck, !1);
    }, t.prototype.disableSpellChecking = function() {
      this.acroField.setFlagTo(Pe.DoNotSpellCheck, !0);
    }, t.prototype.isScrollable = function() {
      return !this.acroField.hasFlag(Pe.DoNotScroll);
    }, t.prototype.enableScrolling = function() {
      this.acroField.setFlagTo(Pe.DoNotScroll, !1);
    }, t.prototype.disableScrolling = function() {
      this.acroField.setFlagTo(Pe.DoNotScroll, !0);
    }, t.prototype.isCombed = function() {
      return this.acroField.hasFlag(Pe.Comb) && !this.isMultiline() && !this.isPassword() && !this.isFileSelector() && this.getMaxLength() !== void 0;
    }, t.prototype.enableCombing = function() {
      if (this.getMaxLength() === void 0) {
        var r = "PDFTextFields must have a max length in order to be combed";
        console.warn(r);
      }
      this.markAsDirty(), this.disableMultiline(), this.disablePassword(), this.disableFileSelection(), this.acroField.setFlagTo(Pe.Comb, !0);
    }, t.prototype.disableCombing = function() {
      this.markAsDirty(), this.acroField.setFlagTo(Pe.Comb, !1);
    }, t.prototype.isRichFormatted = function() {
      return this.acroField.hasFlag(Pe.RichText);
    }, t.prototype.enableRichFormatting = function() {
      this.acroField.setFlagTo(Pe.RichText, !0);
    }, t.prototype.disableRichFormatting = function() {
      this.acroField.setFlagTo(Pe.RichText, !1);
    }, t.prototype.addToPage = function(r, n) {
      var o, i, a, s, u, l, f;
      F(r, "page", [[Me, "PDFPage"]]), Ot(n), n || (n = {}), "textColor" in n || (n.textColor = oe(0, 0, 0)), "backgroundColor" in n || (n.backgroundColor = oe(1, 1, 1)), "borderColor" in n || (n.borderColor = oe(0, 0, 0)), "borderWidth" in n || (n.borderWidth = 1);
      var c = this.createWidget({
        x: (o = n.x) !== null && o !== void 0 ? o : 0,
        y: (i = n.y) !== null && i !== void 0 ? i : 0,
        width: (a = n.width) !== null && a !== void 0 ? a : 200,
        height: (s = n.height) !== null && s !== void 0 ? s : 50,
        textColor: n.textColor,
        backgroundColor: n.backgroundColor,
        borderColor: n.borderColor,
        borderWidth: (u = n.borderWidth) !== null && u !== void 0 ? u : 0,
        rotate: (l = n.rotate) !== null && l !== void 0 ? l : q(0),
        hidden: n.hidden,
        page: r.ref
      }), d = this.doc.context.register(c.dict);
      this.acroField.addWidget(d);
      var p = (f = n.font) !== null && f !== void 0 ? f : this.doc.getForm().getDefaultFont();
      this.updateWidgetAppearance(c, p), r.node.addAnnot(d);
    }, t.prototype.needsAppearancesUpdate = function() {
      var r;
      if (this.isDirty())
        return !0;
      for (var n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = ((r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal) instanceof Se;
        if (!s)
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function(r) {
      F(r, "font", [[Ie, "PDFFont"]]), this.updateAppearances(r);
    }, t.prototype.updateAppearances = function(r, n) {
      F(r, "font", [[Ie, "PDFFont"]]), k(n, "provider", [Function]);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i];
        this.updateWidgetAppearance(s, r, n);
      }
      this.markAsClean();
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? kd, a = At(i(this, r, n));
      this.updateWidgetAppearanceWithFont(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), _n = Jv;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/StandardFonts.js
var se;
(function(e) {
  e.Courier = "Courier", e.CourierBold = "Courier-Bold", e.CourierOblique = "Courier-Oblique", e.CourierBoldOblique = "Courier-BoldOblique", e.Helvetica = "Helvetica", e.HelveticaBold = "Helvetica-Bold", e.HelveticaOblique = "Helvetica-Oblique", e.HelveticaBoldOblique = "Helvetica-BoldOblique", e.TimesRoman = "Times-Roman", e.TimesRomanBold = "Times-Bold", e.TimesRomanItalic = "Times-Italic", e.TimesRomanBoldItalic = "Times-BoldItalic", e.Symbol = "Symbol", e.ZapfDingbats = "ZapfDingbats";
})(se || (se = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFForm.js
var _v = (
  /** @class */
  (function() {
    function e(t, r) {
      var n = this;
      this.embedDefaultFont = function() {
        return n.doc.embedStandardFont(se.Helvetica);
      }, F(t, "acroForm", [[fn, "PDFAcroForm"]]), F(r, "doc", [[he, "PDFDocument"]]), this.acroForm = t, this.doc = r, this.dirtyFields = /* @__PURE__ */ new Set(), this.defaultFontCache = Je.populatedBy(this.embedDefaultFont);
    }
    return e.prototype.hasXFA = function() {
      return this.acroForm.dict.has(m.of("XFA"));
    }, e.prototype.deleteXFA = function() {
      this.acroForm.dict.delete(m.of("XFA"));
    }, e.prototype.getFields = function() {
      for (var t = this.acroForm.getAllFields(), r = [], n = 0, o = t.length; n < o; n++) {
        var i = t[n], a = i[0], s = i[1], u = $v(a, s, this.doc);
        u && r.push(u);
      }
      return r;
    }, e.prototype.getFieldMaybe = function(t) {
      F(t, "name", ["string"]);
      for (var r = this.getFields(), n = 0, o = r.length; n < o; n++) {
        var i = r[n];
        if (i.getName() === t)
          return i;
      }
    }, e.prototype.getField = function(t) {
      F(t, "name", ["string"]);
      var r = this.getFieldMaybe(t);
      if (r)
        return r;
      throw new yd(t);
    }, e.prototype.getButton = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof to)
        return r;
      throw new Er(t, to, r);
    }, e.prototype.getCheckBox = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof mn)
        return r;
      throw new Er(t, mn, r);
    }, e.prototype.getDropdown = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof Qn)
        return r;
      throw new Er(t, Qn, r);
    }, e.prototype.getOptionList = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof Jn)
        return r;
      throw new Er(t, Jn, r);
    }, e.prototype.getRadioGroup = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof vn)
        return r;
      throw new Er(t, vn, r);
    }, e.prototype.getSignature = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof vi)
        return r;
      throw new Er(t, vi, r);
    }, e.prototype.getTextField = function(t) {
      F(t, "name", ["string"]);
      var r = this.getField(t);
      if (r instanceof _n)
        return r;
      throw new Er(t, _n, r);
    }, e.prototype.createButton = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Cr.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), to.of(o, o.ref, this.doc);
    }, e.prototype.createCheckBox = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Dr.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), mn.of(o, o.ref, this.doc);
    }, e.prototype.createDropdown = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Pr.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), Qn.of(o, o.ref, this.doc);
    }, e.prototype.createOptionList = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Or.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), Jn.of(o, o.ref, this.doc);
    }, e.prototype.createRadioGroup = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Ar.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), vn.of(o, o.ref, this.doc);
    }, e.prototype.createTextField = function(t) {
      F(t, "name", ["string"]);
      var r = $n(t), n = this.findOrCreateNonTerminals(r.nonTerminal), o = Rr.create(this.doc.context);
      return o.setPartialName(r.terminal), eo(n, [o, o.ref], r.terminal), _n.of(o, o.ref, this.doc);
    }, e.prototype.flatten = function(t) {
      t === void 0 && (t = { updateFieldAppearances: !0 }), t.updateFieldAppearances && this.updateFieldAppearances();
      for (var r = this.getFields(), n = 0, o = r.length; n < o; n++) {
        for (var i = r[n], a = i.acroField.getWidgets(), s = 0, u = a.length; s < u; s++) {
          var l = a[s], f = this.findWidgetPage(l), c = this.findWidgetAppearanceRef(i, l), d = f.node.newXObject("FlatWidget", c), p = l.getRectangle(), h = re([
            Ce(),
            nt(p.x, p.y)
          ], Bt(Q(Q({}, p), { rotation: 0 })), [
            ui(d),
            Ae()
          ]).filter(Boolean);
          f.pushOperators.apply(f, h);
        }
        this.removeField(i);
      }
    }, e.prototype.removeField = function(t) {
      for (var r = t.acroField.getWidgets(), n = /* @__PURE__ */ new Set(), o = 0, i = r.length; o < i; o++) {
        var a = r[o], s = this.findWidgetAppearanceRef(t, a), u = this.findWidgetPage(a);
        n.add(u), u.node.removeAnnot(s);
      }
      n.forEach(function(p) {
        return p.node.removeAnnot(t.ref);
      }), this.acroForm.removeField(t.acroField);
      for (var l = t.acroField.normalizedEntries().Kids, f = l.size(), c = 0; c < f; c++) {
        var d = l.get(c);
        d instanceof J && this.doc.context.delete(d);
      }
      this.doc.context.delete(t.ref);
    }, e.prototype.updateFieldAppearances = function(t) {
      k(t, "font", [[Ie, "PDFFont"]]), t = t ?? this.getDefaultFont();
      for (var r = this.getFields(), n = 0, o = r.length; n < o; n++) {
        var i = r[n];
        i.needsAppearancesUpdate() && i.defaultUpdateAppearances(t);
      }
    }, e.prototype.markFieldAsDirty = function(t) {
      k(t, "fieldRef", [[J, "PDFRef"]]), this.dirtyFields.add(t);
    }, e.prototype.markFieldAsClean = function(t) {
      k(t, "fieldRef", [[J, "PDFRef"]]), this.dirtyFields.delete(t);
    }, e.prototype.fieldIsDirty = function(t) {
      return k(t, "fieldRef", [[J, "PDFRef"]]), this.dirtyFields.has(t);
    }, e.prototype.getDefaultFont = function() {
      return this.defaultFontCache.access();
    }, e.prototype.findWidgetPage = function(t) {
      var r = t.P(), n = this.doc.getPages().find(function(i) {
        return i.ref === r;
      });
      if (n === void 0) {
        var o = this.doc.context.getObjectRef(t.dict);
        if (o === void 0)
          throw new Error("Could not find PDFRef for PDFObject");
        if (n = this.doc.findPageForAnnotationRef(o), n === void 0)
          throw new Error("Could not find page for PDFRef " + o);
      }
      return n;
    }, e.prototype.findWidgetAppearanceRef = function(t, r) {
      var n, o = r.getNormalAppearance();
      if (o instanceof W && (t instanceof mn || t instanceof vn)) {
        var i = t.acroField.getValue(), a = (n = o.get(i)) !== null && n !== void 0 ? n : o.get(m.of("Off"));
        a instanceof J && (o = a);
      }
      if (!(o instanceof J)) {
        var s = t.getName();
        throw new Error("Failed to extract appearance ref for: " + s);
      }
      return o;
    }, e.prototype.findOrCreateNonTerminals = function(t) {
      for (var r = [
        this.acroForm
      ], n = 0, o = t.length; n < o; n++) {
        var i = t[n];
        if (!i)
          throw new bd(i);
        var a = r[0], s = r[1], u = this.findNonTerminal(i, a);
        if (u)
          r = u;
        else {
          var l = Tr.create(this.doc.context);
          l.setPartialName(i), l.setParent(s);
          var f = this.doc.context.register(l.dict);
          a.addField(f), r = [l, f];
        }
      }
      return r;
    }, e.prototype.findNonTerminal = function(t, r) {
      for (var n = r instanceof fn ? this.acroForm.getFields() : Zo(r.Kids()), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = a[0], u = a[1];
        if (s.getPartialName() === t) {
          if (s instanceof Tr)
            return [s, u];
          throw new ul(t);
        }
      }
    }, e.of = function(t, r) {
      return new e(t, r);
    }, e;
  })()
), cl = _v, $v = function(e, t, r) {
  if (e instanceof Cr)
    return to.of(e, t, r);
  if (e instanceof Dr)
    return mn.of(e, t, r);
  if (e instanceof Pr)
    return Qn.of(e, t, r);
  if (e instanceof Or)
    return Jn.of(e, t, r);
  if (e instanceof Rr)
    return _n.of(e, t, r);
  if (e instanceof Ar)
    return vn.of(e, t, r);
  if (e instanceof un)
    return vi.of(e, t, r);
}, $n = function(e) {
  if (e.length === 0)
    throw new Error("PDF field names must not be empty strings");
  for (var t = e.split("."), r = 0, n = t.length; r < n; r++)
    if (t[r] === "")
      throw new Error('Periods in PDF field names must be separated by at least one character: "' + e + '"');
  return t.length === 1 ? { nonTerminal: [], terminal: t[0] } : {
    nonTerminal: t.slice(0, t.length - 1),
    terminal: t[t.length - 1]
  };
}, eo = function(e, t, r) {
  for (var n = e[0], o = e[1], i = t[0], a = t[1], s = n.normalizedEntries(), u = Zo("Kids" in s ? s.Kids : s.Fields), l = 0, f = u.length; l < f; l++)
    if (u[l][0].getPartialName() === r)
      throw new ul(r);
  n.addField(a), i.setParent(o);
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/sizes.js
var Fe = {
  "4A0": [4767.87, 6740.79],
  "2A0": [3370.39, 4767.87],
  A0: [2383.94, 3370.39],
  A1: [1683.78, 2383.94],
  A2: [1190.55, 1683.78],
  A3: [841.89, 1190.55],
  A4: [595.28, 841.89],
  A5: [419.53, 595.28],
  A6: [297.64, 419.53],
  A7: [209.76, 297.64],
  A8: [147.4, 209.76],
  A9: [104.88, 147.4],
  A10: [73.7, 104.88],
  B0: [2834.65, 4008.19],
  B1: [2004.09, 2834.65],
  B2: [1417.32, 2004.09],
  B3: [1000.63, 1417.32],
  B4: [708.66, 1000.63],
  B5: [498.9, 708.66],
  B6: [354.33, 498.9],
  B7: [249.45, 354.33],
  B8: [175.75, 249.45],
  B9: [124.72, 175.75],
  B10: [87.87, 124.72],
  C0: [2599.37, 3676.54],
  C1: [1836.85, 2599.37],
  C2: [1298.27, 1836.85],
  C3: [918.43, 1298.27],
  C4: [649.13, 918.43],
  C5: [459.21, 649.13],
  C6: [323.15, 459.21],
  C7: [229.61, 323.15],
  C8: [161.57, 229.61],
  C9: [113.39, 161.57],
  C10: [79.37, 113.39],
  RA0: [2437.8, 3458.27],
  RA1: [1729.13, 2437.8],
  RA2: [1218.9, 1729.13],
  RA3: [864.57, 1218.9],
  RA4: [609.45, 864.57],
  SRA0: [2551.18, 3628.35],
  SRA1: [1814.17, 2551.18],
  SRA2: [1275.59, 1814.17],
  SRA3: [907.09, 1275.59],
  SRA4: [637.8, 907.09],
  Executive: [521.86, 756],
  Folio: [612, 936],
  Legal: [612, 1008],
  Letter: [612, 792],
  Tabloid: [792, 1224]
};

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFDocumentOptions.js
var ba;
(function(e) {
  e[e.Fastest = 1 / 0] = "Fastest", e[e.Fast = 1500] = "Fast", e[e.Medium = 500] = "Medium", e[e.Slow = 100] = "Slow";
})(ba || (ba = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFEmbeddedFile.js
var eg = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.alreadyEmbedded = !1, this.ref = t, this.doc = r, this.embedder = n;
    }
    return e.prototype.embed = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n, o, i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return this.alreadyEmbedded ? [3, 2] : [4, this.embedder.embedIntoContext(this.doc.context, this.ref)];
            case 1:
              t = a.sent(), this.doc.catalog.has(m.of("Names")) || this.doc.catalog.set(m.of("Names"), this.doc.context.obj({})), r = this.doc.catalog.lookup(m.of("Names"), W), r.has(m.of("EmbeddedFiles")) || r.set(m.of("EmbeddedFiles"), this.doc.context.obj({})), n = r.lookup(m.of("EmbeddedFiles"), W), n.has(m.of("Names")) || n.set(m.of("Names"), this.doc.context.obj([])), o = n.lookup(m.of("Names"), Y), o.push(M.fromText(this.embedder.fileName)), o.push(t), this.doc.catalog.has(m.of("AF")) || this.doc.catalog.set(m.of("AF"), this.doc.context.obj([])), i = this.doc.catalog.lookup(m.of("AF"), Y), i.push(t), this.alreadyEmbedded = !0, a.label = 2;
            case 2:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e;
  })()
), Ed = eg;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFJavaScript.js
var tg = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.alreadyEmbedded = !1, this.ref = t, this.doc = r, this.embedder = n;
    }
    return e.prototype.embed = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n, o, i, a, s;
        return H(this, function(u) {
          switch (u.label) {
            case 0:
              return this.alreadyEmbedded ? [3, 2] : (t = this.doc, r = t.catalog, n = t.context, [4, this.embedder.embedIntoContext(this.doc.context, this.ref)]);
            case 1:
              o = u.sent(), r.has(m.of("Names")) || r.set(m.of("Names"), n.obj({})), i = r.lookup(m.of("Names"), W), i.has(m.of("JavaScript")) || i.set(m.of("JavaScript"), n.obj({})), a = i.lookup(m.of("JavaScript"), W), a.has(m.of("Names")) || a.set(m.of("Names"), n.obj([])), s = a.lookup(m.of("Names"), Y), s.push(M.fromText(this.embedder.scriptName)), s.push(o), this.alreadyEmbedded = !0, u.label = 2;
            case 2:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e;
  })()
), dl = tg;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/core/embedders/JavaScriptEmbedder.js
var rg = (
  /** @class */
  (function() {
    function e(t, r) {
      this.script = t, this.scriptName = r;
    }
    return e.for = function(t, r) {
      return new e(t, r);
    }, e.prototype.embedIntoContext = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n;
        return H(this, function(o) {
          return n = t.obj({
            Type: "Action",
            S: "JavaScript",
            JS: M.fromText(this.script)
          }), r ? (t.assign(r, n), [2, r]) : [2, t.register(n)];
        });
      });
    }, e;
  })()
), zd = rg;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFDocument.js
var ng = (
  /** @class */
  (function() {
    function e(t, r, n) {
      var o = this;
      if (this.defaultWordBreaks = [" "], this.computePages = function() {
        var i = [];
        return o.catalog.Pages().traverse(function(a, s) {
          if (a instanceof rt) {
            var u = o.pageMap.get(a);
            u || (u = Me.of(a, s, o), o.pageMap.set(a, u)), i.push(u);
          }
        }), i;
      }, this.getOrCreateForm = function() {
        var i = o.catalog.getOrCreateAcroForm();
        return cl.of(i, o);
      }, F(t, "context", [[jn, "PDFContext"]]), F(r, "ignoreEncryption", ["boolean"]), this.context = t, this.catalog = t.lookup(t.trailerInfo.Root), this.isEncrypted = !!t.lookup(t.trailerInfo.Encrypt), this.pageCache = Je.populatedBy(this.computePages), this.pageMap = /* @__PURE__ */ new Map(), this.formCache = Je.populatedBy(this.getOrCreateForm), this.fonts = [], this.images = [], this.embeddedPages = [], this.embeddedFiles = [], this.javaScripts = [], !r && this.isEncrypted)
        throw new pd();
      n && this.updateInfoDict();
    }
    return e.load = function(t, r) {
      return r === void 0 && (r = {}), V(this, void 0, void 0, function() {
        var n, o, i, a, s, u, l, f, c, d, p, h;
        return H(this, function(g) {
          switch (g.label) {
            case 0:
              return n = r.ignoreEncryption, o = n === void 0 ? !1 : n, i = r.parseSpeed, a = i === void 0 ? ba.Slow : i, s = r.throwOnInvalidObject, u = s === void 0 ? !1 : s, l = r.updateMetadata, f = l === void 0 ? !0 : l, c = r.capNumbers, d = c === void 0 ? !1 : c, F(t, "pdf", ["string", Uint8Array, ArrayBuffer]), F(o, "ignoreEncryption", ["boolean"]), F(a, "parseSpeed", ["number"]), F(u, "throwOnInvalidObject", ["boolean"]), p = wn(t), [4, qs.forBytesWithOptions(p, a, u, d).parseDocument()];
            case 1:
              return h = g.sent(), [2, new e(h, o, f)];
          }
        });
      });
    }, e.create = function(t) {
      return t === void 0 && (t = {}), V(this, void 0, void 0, function() {
        var r, n, o, i, a, s;
        return H(this, function(u) {
          return r = t.updateMetadata, n = r === void 0 ? !0 : r, o = jn.create(), i = Qo.withContext(o), a = o.register(i), s = Yo.withContextAndPages(o, a), o.trailerInfo.Root = o.register(s), [2, new e(o, !1, n)];
        });
      });
    }, e.prototype.registerFontkit = function(t) {
      this.fontkit = t;
    }, e.prototype.getForm = function() {
      var t = this.formCache.access();
      return t.hasXFA() && (console.warn("Removing XFA form data as pdf-lib does not support reading or writing XFA"), t.deleteXFA()), t;
    }, e.prototype.getTitle = function() {
      var t = this.getInfoDict().lookup(m.Title);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getAuthor = function() {
      var t = this.getInfoDict().lookup(m.Author);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getSubject = function() {
      var t = this.getInfoDict().lookup(m.Subject);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getKeywords = function() {
      var t = this.getInfoDict().lookup(m.Keywords);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getCreator = function() {
      var t = this.getInfoDict().lookup(m.Creator);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getProducer = function() {
      var t = this.getInfoDict().lookup(m.Producer);
      if (t)
        return Mr(t), t.decodeText();
    }, e.prototype.getCreationDate = function() {
      var t = this.getInfoDict().lookup(m.CreationDate);
      if (t)
        return Mr(t), t.decodeDate();
    }, e.prototype.getModificationDate = function() {
      var t = this.getInfoDict().lookup(m.ModDate);
      if (t)
        return Mr(t), t.decodeDate();
    }, e.prototype.setTitle = function(t, r) {
      F(t, "title", ["string"]);
      var n = m.of("Title");
      if (this.getInfoDict().set(n, M.fromText(t)), r?.showInWindowTitleBar) {
        var o = this.catalog.getOrCreateViewerPreferences();
        o.setDisplayDocTitle(!0);
      }
    }, e.prototype.setAuthor = function(t) {
      F(t, "author", ["string"]);
      var r = m.of("Author");
      this.getInfoDict().set(r, M.fromText(t));
    }, e.prototype.setSubject = function(t) {
      F(t, "author", ["string"]);
      var r = m.of("Subject");
      this.getInfoDict().set(r, M.fromText(t));
    }, e.prototype.setKeywords = function(t) {
      F(t, "keywords", [Array]);
      var r = m.of("Keywords");
      this.getInfoDict().set(r, M.fromText(t.join(" ")));
    }, e.prototype.setCreator = function(t) {
      F(t, "creator", ["string"]);
      var r = m.of("Creator");
      this.getInfoDict().set(r, M.fromText(t));
    }, e.prototype.setProducer = function(t) {
      F(t, "creator", ["string"]);
      var r = m.of("Producer");
      this.getInfoDict().set(r, M.fromText(t));
    }, e.prototype.setLanguage = function(t) {
      F(t, "language", ["string"]);
      var r = m.of("Lang");
      this.catalog.set(r, ne.of(t));
    }, e.prototype.setCreationDate = function(t) {
      F(t, "creationDate", [[Date, "Date"]]);
      var r = m.of("CreationDate");
      this.getInfoDict().set(r, ne.fromDate(t));
    }, e.prototype.setModificationDate = function(t) {
      F(t, "modificationDate", [[Date, "Date"]]);
      var r = m.of("ModDate");
      this.getInfoDict().set(r, ne.fromDate(t));
    }, e.prototype.getPageCount = function() {
      return this.pageCount === void 0 && (this.pageCount = this.getPages().length), this.pageCount;
    }, e.prototype.getPages = function() {
      return this.pageCache.access();
    }, e.prototype.getPage = function(t) {
      var r = this.getPages();
      return Qe(t, "index", 0, r.length - 1), r[t];
    }, e.prototype.getPageIndices = function() {
      return Ml(0, this.getPageCount());
    }, e.prototype.removePage = function(t) {
      var r = this.getPageCount();
      if (this.pageCount === 0)
        throw new gd();
      Qe(t, "index", 0, r - 1), this.catalog.removeLeafNode(t), this.pageCount = r - 1;
    }, e.prototype.addPage = function(t) {
      return F(t, "page", ["undefined", [Me, "PDFPage"], Array]), this.insertPage(this.getPageCount(), t);
    }, e.prototype.insertPage = function(t, r) {
      var n = this.getPageCount();
      if (Qe(t, "index", 0, n), F(r, "page", ["undefined", [Me, "PDFPage"], Array]), !r || Array.isArray(r)) {
        var o = Array.isArray(r) ? r : Fe.A4;
        r = Me.create(this), r.setSize.apply(r, o);
      } else if (r.doc !== this)
        throw new vd();
      var i = this.catalog.insertLeafNode(r.ref, t);
      return r.node.setParent(i), this.pageMap.set(r.node, r), this.pageCache.invalidate(), this.pageCount = n + 1, r;
    }, e.prototype.copyPages = function(t, r) {
      return V(this, void 0, void 0, function() {
        var n, o, i, a, s, u, l, f;
        return H(this, function(c) {
          switch (c.label) {
            case 0:
              return F(t, "srcDoc", [[e, "PDFDocument"]]), F(r, "indices", [Array]), [4, t.flush()];
            case 1:
              for (c.sent(), n = ea.for(t.context, this.context), o = t.getPages(), i = new Array(r.length), a = 0, s = r.length; a < s; a++)
                u = o[r[a]], l = n.copy(u.node), f = this.context.register(l), i[a] = Me.of(l, f, this);
              return [2, i];
          }
        });
      });
    }, e.prototype.copy = function() {
      return V(this, void 0, void 0, function() {
        var t, r, n, o;
        return H(this, function(i) {
          switch (i.label) {
            case 0:
              return [4, e.create()];
            case 1:
              return t = i.sent(), [4, t.copyPages(this, this.getPageIndices())];
            case 2:
              for (r = i.sent(), n = 0, o = r.length; n < o; n++)
                t.addPage(r[n]);
              return this.getAuthor() !== void 0 && t.setAuthor(this.getAuthor()), this.getCreationDate() !== void 0 && t.setCreationDate(this.getCreationDate()), this.getCreator() !== void 0 && t.setCreator(this.getCreator()), this.getModificationDate() !== void 0 && t.setModificationDate(this.getModificationDate()), this.getProducer() !== void 0 && t.setProducer(this.getProducer()), this.getSubject() !== void 0 && t.setSubject(this.getSubject()), this.getTitle() !== void 0 && t.setTitle(this.getTitle()), t.defaultWordBreaks = this.defaultWordBreaks, [2, t];
          }
        });
      });
    }, e.prototype.addJavaScript = function(t, r) {
      F(t, "name", ["string"]), F(r, "script", ["string"]);
      var n = zd.for(r, t), o = this.context.nextRef(), i = dl.of(o, this, n);
      this.javaScripts.push(i);
    }, e.prototype.attach = function(t, r, n) {
      return n === void 0 && (n = {}), V(this, void 0, void 0, function() {
        var o, i, a, s;
        return H(this, function(u) {
          return F(t, "attachment", ["string", Uint8Array, ArrayBuffer]), F(r, "name", ["string"]), k(n.mimeType, "mimeType", ["string"]), k(n.description, "description", ["string"]), k(n.creationDate, "options.creationDate", [Date]), k(n.modificationDate, "options.modificationDate", [
            Date
          ]), ut(n.afRelationship, "options.afRelationship", Wo), o = wn(t), i = Ms.for(o, r, n), a = this.context.nextRef(), s = Ed.of(a, this, i), this.embeddedFiles.push(s), [
            2
            /*return*/
          ];
        });
      });
    }, e.prototype.embedFont = function(t, r) {
      return r === void 0 && (r = {}), V(this, void 0, void 0, function() {
        var n, o, i, a, s, u, l, f, c, d;
        return H(this, function(p) {
          switch (p.label) {
            case 0:
              return n = r.subset, o = n === void 0 ? !1 : n, i = r.customName, a = r.features, F(t, "font", ["string", Uint8Array, ArrayBuffer]), F(o, "subset", ["boolean"]), Ps(t) ? (s = Yt.for(t, i), [3, 7]) : [3, 1];
            case 1:
              return jl(t) ? (u = wn(t), l = this.assertFontkit(), o ? [4, zs.for(l, u, i, a)] : [3, 3]) : [3, 6];
            case 2:
              return f = p.sent(), [3, 5];
            case 3:
              return [4, an.for(l, u, i, a)];
            case 4:
              f = p.sent(), p.label = 5;
            case 5:
              return s = f, [3, 7];
            case 6:
              throw new TypeError("`font` must be one of `StandardFonts | string | Uint8Array | ArrayBuffer`");
            case 7:
              return c = this.context.nextRef(), d = Ie.of(c, this, s), this.fonts.push(d), [2, d];
          }
        });
      });
    }, e.prototype.embedStandardFont = function(t, r) {
      if (F(t, "font", ["string"]), !Ps(t))
        throw new TypeError("`font` must be one of type `StandardFonts`");
      var n = Yt.for(t, r), o = this.context.nextRef(), i = Ie.of(o, this, n);
      return this.fonts.push(i), i;
    }, e.prototype.embedJpg = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n, o, i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return F(t, "jpg", ["string", Uint8Array, ArrayBuffer]), r = wn(t), [4, Uo.for(r)];
            case 1:
              return n = a.sent(), o = this.context.nextRef(), i = Yn.of(o, this, n), this.images.push(i), [2, i];
          }
        });
      });
    }, e.prototype.embedPng = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n, o, i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return F(t, "png", ["string", Uint8Array, ArrayBuffer]), r = wn(t), [4, Lo.for(r)];
            case 1:
              return n = a.sent(), o = this.context.nextRef(), i = Yn.of(o, this, n), this.images.push(i), [2, i];
          }
        });
      });
    }, e.prototype.embedPdf = function(t, r) {
      return r === void 0 && (r = [0]), V(this, void 0, void 0, function() {
        var n, o, i;
        return H(this, function(a) {
          switch (a.label) {
            case 0:
              return F(t, "pdf", [
                "string",
                Uint8Array,
                ArrayBuffer,
                [e, "PDFDocument"]
              ]), F(r, "indices", [Array]), t instanceof e ? (o = t, [3, 3]) : [3, 1];
            case 1:
              return [4, e.load(t)];
            case 2:
              o = a.sent(), a.label = 3;
            case 3:
              return n = o, i = Bl(n.getPages(), r), [2, this.embedPages(i)];
          }
        });
      });
    }, e.prototype.embedPage = function(t, r, n) {
      return V(this, void 0, void 0, function() {
        var o;
        return H(this, function(i) {
          switch (i.label) {
            case 0:
              return F(t, "page", [[Me, "PDFPage"]]), [4, this.embedPages([t], [r], [n])];
            case 1:
              return o = i.sent()[0], [2, o];
          }
        });
      });
    }, e.prototype.embedPages = function(t, r, n) {
      return r === void 0 && (r = []), n === void 0 && (n = []), V(this, void 0, void 0, function() {
        var l, f, o, i, a, s, u, l, f, c, d, p, h, g, b;
        return H(this, function(y) {
          switch (y.label) {
            case 0:
              if (t.length === 0)
                return [2, []];
              for (l = 0, f = t.length - 1; l < f; l++)
                if (o = t[l], i = t[l + 1], o.node.context !== i.node.context)
                  throw new ac();
              a = t[0].node.context, s = a === this.context ? function(w) {
                return w;
              } : ea.for(a, this.context).copy, u = new Array(t.length), l = 0, f = t.length, y.label = 1;
            case 1:
              return l < f ? (c = s(t[l].node), d = r[l], p = n[l], [4, Ho.for(c, d, p)]) : [3, 4];
            case 2:
              h = y.sent(), g = this.context.nextRef(), u[l] = mi.of(g, this, h), y.label = 3;
            case 3:
              return l++, [3, 1];
            case 4:
              return (b = this.embeddedPages).push.apply(b, u), [2, u];
          }
        });
      });
    }, e.prototype.flush = function() {
      return V(this, void 0, void 0, function() {
        return H(this, function(t) {
          switch (t.label) {
            case 0:
              return [4, this.embedAll(this.fonts)];
            case 1:
              return t.sent(), [4, this.embedAll(this.images)];
            case 2:
              return t.sent(), [4, this.embedAll(this.embeddedPages)];
            case 3:
              return t.sent(), [4, this.embedAll(this.embeddedFiles)];
            case 4:
              return t.sent(), [4, this.embedAll(this.javaScripts)];
            case 5:
              return t.sent(), [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.prototype.save = function(t) {
      return t === void 0 && (t = {}), V(this, void 0, void 0, function() {
        var r, n, o, i, a, s, u, l, f, c;
        return H(this, function(d) {
          switch (d.label) {
            case 0:
              return r = t.useObjectStreams, n = r === void 0 ? !0 : r, o = t.addDefaultPage, i = o === void 0 ? !0 : o, a = t.objectsPerTick, s = a === void 0 ? 50 : a, u = t.updateFieldAppearances, l = u === void 0 ? !0 : u, F(n, "useObjectStreams", ["boolean"]), F(i, "addDefaultPage", ["boolean"]), F(s, "objectsPerTick", ["number"]), F(l, "updateFieldAppearances", ["boolean"]), i && this.getPageCount() === 0 && this.addPage(), l && (f = this.formCache.getValue(), f && f.updateFieldAppearances()), [4, this.flush()];
            case 1:
              return d.sent(), c = n ? Es : Bo, [2, c.forContext(this.context, s).serializeToBuffer()];
          }
        });
      });
    }, e.prototype.saveAsBase64 = function(t) {
      return t === void 0 && (t = {}), V(this, void 0, void 0, function() {
        var r, n, o, i, a;
        return H(this, function(s) {
          switch (s.label) {
            case 0:
              return r = t.dataUri, n = r === void 0 ? !1 : r, o = wl(t, ["dataUri"]), F(n, "dataUri", ["boolean"]), [4, this.save(o)];
            case 1:
              return i = s.sent(), a = Dl(i), [2, n ? "data:application/pdf;base64," + a : a];
          }
        });
      });
    }, e.prototype.findPageForAnnotationRef = function(t) {
      for (var r = this.getPages(), n = 0, o = r.length; n < o; n++) {
        var i = r[n], a = i.node.Annots();
        if (a?.indexOf(t) !== void 0)
          return i;
      }
    }, e.prototype.embedAll = function(t) {
      return V(this, void 0, void 0, function() {
        var r, n;
        return H(this, function(o) {
          switch (o.label) {
            case 0:
              r = 0, n = t.length, o.label = 1;
            case 1:
              return r < n ? [4, t[r].embed()] : [3, 4];
            case 2:
              o.sent(), o.label = 3;
            case 3:
              return r++, [3, 1];
            case 4:
              return [
                2
                /*return*/
              ];
          }
        });
      });
    }, e.prototype.updateInfoDict = function() {
      var t = "pdf-lib (https://github.com/Hopding/pdf-lib)", r = /* @__PURE__ */ new Date(), n = this.getInfoDict();
      this.setProducer(t), this.setModificationDate(r), n.get(m.of("Creator")) || this.setCreator(t), n.get(m.of("CreationDate")) || this.setCreationDate(r);
    }, e.prototype.getInfoDict = function() {
      var t = this.context.lookup(this.context.trailerInfo.Info);
      if (t instanceof W)
        return t;
      var r = this.context.obj({});
      return this.context.trailerInfo.Info = this.context.register(r), r;
    }, e.prototype.assertFontkit = function() {
      if (!this.fontkit)
        throw new md();
      return this.fontkit;
    }, e;
  })()
), he = ng;
function Mr(e) {
  if (!(e instanceof M) && !(e instanceof ne))
    throw new rn([M, ne], e);
}

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFPageOptions.js
var er;
(function(e) {
  e.Normal = "Normal", e.Multiply = "Multiply", e.Screen = "Screen", e.Overlay = "Overlay", e.Darken = "Darken", e.Lighten = "Lighten", e.ColorDodge = "ColorDodge", e.ColorBurn = "ColorBurn", e.HardLight = "HardLight", e.SoftLight = "SoftLight", e.Difference = "Difference", e.Exclusion = "Exclusion";
})(er || (er = {}));

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/PDFPage.js
var og = (
  /** @class */
  (function() {
    function e(t, r, n) {
      this.fontSize = 24, this.fontColor = oe(0, 0, 0), this.lineHeight = 24, this.x = 0, this.y = 0, F(t, "leafNode", [[rt, "PDFPageLeaf"]]), F(r, "ref", [[J, "PDFRef"]]), F(n, "doc", [[he, "PDFDocument"]]), this.node = t, this.ref = r, this.doc = n;
    }
    return e.prototype.setRotation = function(t) {
      var r = la(t);
      Qi(r, "degreesAngle", 90), this.node.set(m.of("Rotate"), this.doc.context.obj(r));
    }, e.prototype.getRotation = function() {
      var t = this.node.Rotate();
      return q(t ? t.asNumber() : 0);
    }, e.prototype.setSize = function(t, r) {
      F(t, "width", ["number"]), F(r, "height", ["number"]);
      var n = this.getMediaBox();
      this.setMediaBox(n.x, n.y, t, r);
      var o = this.getCropBox(), i = this.getBleedBox(), a = this.getTrimBox(), s = this.getArtBox(), u = this.node.CropBox(), l = this.node.BleedBox(), f = this.node.TrimBox(), c = this.node.ArtBox();
      u && Io(o, n) && this.setCropBox(n.x, n.y, t, r), l && Io(i, n) && this.setBleedBox(n.x, n.y, t, r), f && Io(a, n) && this.setTrimBox(n.x, n.y, t, r), c && Io(s, n) && this.setArtBox(n.x, n.y, t, r);
    }, e.prototype.setWidth = function(t) {
      F(t, "width", ["number"]), this.setSize(t, this.getSize().height);
    }, e.prototype.setHeight = function(t) {
      F(t, "height", ["number"]), this.setSize(this.getSize().width, t);
    }, e.prototype.setMediaBox = function(t, r, n, o) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), F(n, "width", ["number"]), F(o, "height", ["number"]);
      var i = this.doc.context.obj([t, r, t + n, r + o]);
      this.node.set(m.MediaBox, i);
    }, e.prototype.setCropBox = function(t, r, n, o) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), F(n, "width", ["number"]), F(o, "height", ["number"]);
      var i = this.doc.context.obj([t, r, t + n, r + o]);
      this.node.set(m.CropBox, i);
    }, e.prototype.setBleedBox = function(t, r, n, o) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), F(n, "width", ["number"]), F(o, "height", ["number"]);
      var i = this.doc.context.obj([t, r, t + n, r + o]);
      this.node.set(m.BleedBox, i);
    }, e.prototype.setTrimBox = function(t, r, n, o) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), F(n, "width", ["number"]), F(o, "height", ["number"]);
      var i = this.doc.context.obj([t, r, t + n, r + o]);
      this.node.set(m.TrimBox, i);
    }, e.prototype.setArtBox = function(t, r, n, o) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), F(n, "width", ["number"]), F(o, "height", ["number"]);
      var i = this.doc.context.obj([t, r, t + n, r + o]);
      this.node.set(m.ArtBox, i);
    }, e.prototype.getSize = function() {
      var t = this.getMediaBox(), r = t.width, n = t.height;
      return { width: r, height: n };
    }, e.prototype.getWidth = function() {
      return this.getSize().width;
    }, e.prototype.getHeight = function() {
      return this.getSize().height;
    }, e.prototype.getMediaBox = function() {
      var t = this.node.MediaBox();
      return t.asRectangle();
    }, e.prototype.getCropBox = function() {
      var t, r = this.node.CropBox();
      return (t = r?.asRectangle()) !== null && t !== void 0 ? t : this.getMediaBox();
    }, e.prototype.getBleedBox = function() {
      var t, r = this.node.BleedBox();
      return (t = r?.asRectangle()) !== null && t !== void 0 ? t : this.getCropBox();
    }, e.prototype.getTrimBox = function() {
      var t, r = this.node.TrimBox();
      return (t = r?.asRectangle()) !== null && t !== void 0 ? t : this.getCropBox();
    }, e.prototype.getArtBox = function() {
      var t, r = this.node.ArtBox();
      return (t = r?.asRectangle()) !== null && t !== void 0 ? t : this.getCropBox();
    }, e.prototype.translateContent = function(t, r) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), this.node.normalize(), this.getContentStream();
      var n = this.createContentStream(Ce(), nt(t, r)), o = this.doc.context.register(n), i = this.createContentStream(Ae()), a = this.doc.context.register(i);
      this.node.wrapContentStreams(o, a);
    }, e.prototype.scale = function(t, r) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), this.setSize(this.getWidth() * t, this.getHeight() * r), this.scaleContent(t, r), this.scaleAnnotations(t, r);
    }, e.prototype.scaleContent = function(t, r) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), this.node.normalize(), this.getContentStream();
      var n = this.createContentStream(Ce(), dn(t, r)), o = this.doc.context.register(n), i = this.createContentStream(Ae()), a = this.doc.context.register(i);
      this.node.wrapContentStreams(o, a);
    }, e.prototype.scaleAnnotations = function(t, r) {
      F(t, "x", ["number"]), F(r, "y", ["number"]);
      var n = this.node.Annots();
      if (n)
        for (var o = 0; o < n.size(); o++) {
          var i = n.lookup(o);
          i instanceof W && this.scaleAnnot(i, t, r);
        }
    }, e.prototype.resetPosition = function() {
      this.getContentStream(!1), this.x = 0, this.y = 0;
    }, e.prototype.setFont = function(t) {
      F(t, "font", [[Ie, "PDFFont"]]), this.font = t, this.fontKey = this.node.newFontDictionary(this.font.name, this.font.ref);
    }, e.prototype.setFontSize = function(t) {
      F(t, "fontSize", ["number"]), this.fontSize = t;
    }, e.prototype.setFontColor = function(t) {
      F(t, "fontColor", [[Object, "Color"]]), this.fontColor = t;
    }, e.prototype.setLineHeight = function(t) {
      F(t, "lineHeight", ["number"]), this.lineHeight = t;
    }, e.prototype.getPosition = function() {
      return { x: this.x, y: this.y };
    }, e.prototype.getX = function() {
      return this.x;
    }, e.prototype.getY = function() {
      return this.y;
    }, e.prototype.moveTo = function(t, r) {
      F(t, "x", ["number"]), F(r, "y", ["number"]), this.x = t, this.y = r;
    }, e.prototype.moveDown = function(t) {
      F(t, "yDecrease", ["number"]), this.y -= t;
    }, e.prototype.moveUp = function(t) {
      F(t, "yIncrease", ["number"]), this.y += t;
    }, e.prototype.moveLeft = function(t) {
      F(t, "xDecrease", ["number"]), this.x -= t;
    }, e.prototype.moveRight = function(t) {
      F(t, "xIncrease", ["number"]), this.x += t;
    }, e.prototype.pushOperators = function() {
      for (var t = [], r = 0; r < arguments.length; r++)
        t[r] = arguments[r];
      Yi(t, "operator", [[ie, "PDFOperator"]]);
      var n = this.getContentStream();
      n.push.apply(n, t);
    }, e.prototype.drawText = function(t, r) {
      var n, o, i, a, s, u, l;
      r === void 0 && (r = {}), F(t, "text", ["string"]), k(r.color, "options.color", [[Object, "Color"]]), mt(r.opacity, "opacity.opacity", 0, 1), k(r.font, "options.font", [[Ie, "PDFFont"]]), k(r.size, "options.size", ["number"]), k(r.rotate, "options.rotate", [[Object, "Rotation"]]), k(r.xSkew, "options.xSkew", [[Object, "Rotation"]]), k(r.ySkew, "options.ySkew", [[Object, "Rotation"]]), k(r.x, "options.x", ["number"]), k(r.y, "options.y", ["number"]), k(r.lineHeight, "options.lineHeight", ["number"]), k(r.maxWidth, "options.maxWidth", ["number"]), k(r.wordBreaks, "options.wordBreaks", [Array]), ut(r.blendMode, "options.blendMode", er);
      for (var f = this.setOrEmbedFont(r.font), c = f.oldFont, d = f.newFont, p = f.newFontKey, h = r.size || this.fontSize, g = r.wordBreaks || this.doc.defaultWordBreaks, b = function(C) {
        return d.widthOfTextAtSize(C, h);
      }, y = r.maxWidth === void 0 ? Ti(Hr(t)) : Ol(t, g, r.maxWidth, b), w = new Array(y.length), D = 0, S = y.length; D < S; D++)
        w[D] = d.encodeText(y[D]);
      var x = this.maybeEmbedGraphicsState({
        opacity: r.opacity,
        blendMode: r.blendMode
      }), P = this.getContentStream();
      P.push.apply(P, ud(w, {
        color: (n = r.color) !== null && n !== void 0 ? n : this.fontColor,
        font: p,
        size: h,
        rotate: (o = r.rotate) !== null && o !== void 0 ? o : q(0),
        xSkew: (i = r.xSkew) !== null && i !== void 0 ? i : q(0),
        ySkew: (a = r.ySkew) !== null && a !== void 0 ? a : q(0),
        x: (s = r.x) !== null && s !== void 0 ? s : this.x,
        y: (u = r.y) !== null && u !== void 0 ? u : this.y,
        lineHeight: (l = r.lineHeight) !== null && l !== void 0 ? l : this.lineHeight,
        graphicsState: x
      })), r.font && (c ? this.setFont(c) : this.resetFont());
    }, e.prototype.drawImage = function(t, r) {
      var n, o, i, a, s, u, l;
      r === void 0 && (r = {}), F(t, "image", [[Yn, "PDFImage"]]), k(r.x, "options.x", ["number"]), k(r.y, "options.y", ["number"]), k(r.width, "options.width", ["number"]), k(r.height, "options.height", ["number"]), k(r.rotate, "options.rotate", [[Object, "Rotation"]]), k(r.xSkew, "options.xSkew", [[Object, "Rotation"]]), k(r.ySkew, "options.ySkew", [[Object, "Rotation"]]), mt(r.opacity, "opacity.opacity", 0, 1), ut(r.blendMode, "options.blendMode", er);
      var f = this.node.newXObject("Image", t.ref), c = this.maybeEmbedGraphicsState({
        opacity: r.opacity,
        blendMode: r.blendMode
      }), d = this.getContentStream();
      d.push.apply(d, ya(f, {
        x: (n = r.x) !== null && n !== void 0 ? n : this.x,
        y: (o = r.y) !== null && o !== void 0 ? o : this.y,
        width: (i = r.width) !== null && i !== void 0 ? i : t.size().width,
        height: (a = r.height) !== null && a !== void 0 ? a : t.size().height,
        rotate: (s = r.rotate) !== null && s !== void 0 ? s : q(0),
        xSkew: (u = r.xSkew) !== null && u !== void 0 ? u : q(0),
        ySkew: (l = r.ySkew) !== null && l !== void 0 ? l : q(0),
        graphicsState: c
      }));
    }, e.prototype.drawPage = function(t, r) {
      var n, o, i, a, s;
      r === void 0 && (r = {}), F(t, "embeddedPage", [
        [mi, "PDFEmbeddedPage"]
      ]), k(r.x, "options.x", ["number"]), k(r.y, "options.y", ["number"]), k(r.xScale, "options.xScale", ["number"]), k(r.yScale, "options.yScale", ["number"]), k(r.width, "options.width", ["number"]), k(r.height, "options.height", ["number"]), k(r.rotate, "options.rotate", [[Object, "Rotation"]]), k(r.xSkew, "options.xSkew", [[Object, "Rotation"]]), k(r.ySkew, "options.ySkew", [[Object, "Rotation"]]), mt(r.opacity, "opacity.opacity", 0, 1), ut(r.blendMode, "options.blendMode", er);
      var u = this.node.newXObject("EmbeddedPdfPage", t.ref), l = this.maybeEmbedGraphicsState({
        opacity: r.opacity,
        blendMode: r.blendMode
      }), f = r.width !== void 0 ? r.width / t.width : r.xScale !== void 0 ? r.xScale : 1, c = r.height !== void 0 ? r.height / t.height : r.yScale !== void 0 ? r.yScale : 1, d = this.getContentStream();
      d.push.apply(d, fd(u, {
        x: (n = r.x) !== null && n !== void 0 ? n : this.x,
        y: (o = r.y) !== null && o !== void 0 ? o : this.y,
        xScale: f,
        yScale: c,
        rotate: (i = r.rotate) !== null && i !== void 0 ? i : q(0),
        xSkew: (a = r.xSkew) !== null && a !== void 0 ? a : q(0),
        ySkew: (s = r.ySkew) !== null && s !== void 0 ? s : q(0),
        graphicsState: l
      }));
    }, e.prototype.drawSvgPath = function(t, r) {
      var n, o, i, a, s, u, l, f, c;
      r === void 0 && (r = {}), F(t, "path", ["string"]), k(r.x, "options.x", ["number"]), k(r.y, "options.y", ["number"]), k(r.scale, "options.scale", ["number"]), k(r.rotate, "options.rotate", [[Object, "Rotation"]]), k(r.borderWidth, "options.borderWidth", ["number"]), k(r.color, "options.color", [[Object, "Color"]]), mt(r.opacity, "opacity.opacity", 0, 1), k(r.borderColor, "options.borderColor", [
        [Object, "Color"]
      ]), k(r.borderDashArray, "options.borderDashArray", [
        Array
      ]), k(r.borderDashPhase, "options.borderDashPhase", [
        "number"
      ]), ut(r.borderLineCap, "options.borderLineCap", cn), mt(r.borderOpacity, "options.borderOpacity", 0, 1), ut(r.blendMode, "options.blendMode", er);
      var d = this.maybeEmbedGraphicsState({
        opacity: r.opacity,
        borderOpacity: r.borderOpacity,
        blendMode: r.blendMode
      });
      !("color" in r) && !("borderColor" in r) && (r.borderColor = oe(0, 0, 0));
      var p = this.getContentStream();
      p.push.apply(p, dd(t, {
        x: (n = r.x) !== null && n !== void 0 ? n : this.x,
        y: (o = r.y) !== null && o !== void 0 ? o : this.y,
        scale: r.scale,
        rotate: (i = r.rotate) !== null && i !== void 0 ? i : q(0),
        color: (a = r.color) !== null && a !== void 0 ? a : void 0,
        borderColor: (s = r.borderColor) !== null && s !== void 0 ? s : void 0,
        borderWidth: (u = r.borderWidth) !== null && u !== void 0 ? u : 0,
        borderDashArray: (l = r.borderDashArray) !== null && l !== void 0 ? l : void 0,
        borderDashPhase: (f = r.borderDashPhase) !== null && f !== void 0 ? f : void 0,
        borderLineCap: (c = r.borderLineCap) !== null && c !== void 0 ? c : void 0,
        graphicsState: d
      }));
    }, e.prototype.drawLine = function(t) {
      var r, n, o, i, a;
      F(t.start, "options.start", [
        [Object, "{ x: number, y: number }"]
      ]), F(t.end, "options.end", [
        [Object, "{ x: number, y: number }"]
      ]), F(t.start.x, "options.start.x", ["number"]), F(t.start.y, "options.start.y", ["number"]), F(t.end.x, "options.end.x", ["number"]), F(t.end.y, "options.end.y", ["number"]), k(t.thickness, "options.thickness", ["number"]), k(t.color, "options.color", [[Object, "Color"]]), k(t.dashArray, "options.dashArray", [Array]), k(t.dashPhase, "options.dashPhase", ["number"]), ut(t.lineCap, "options.lineCap", cn), mt(t.opacity, "opacity.opacity", 0, 1), ut(t.blendMode, "options.blendMode", er);
      var s = this.maybeEmbedGraphicsState({
        borderOpacity: t.opacity,
        blendMode: t.blendMode
      });
      "color" in t || (t.color = oe(0, 0, 0));
      var u = this.getContentStream();
      u.push.apply(u, cd({
        start: t.start,
        end: t.end,
        thickness: (r = t.thickness) !== null && r !== void 0 ? r : 1,
        color: (n = t.color) !== null && n !== void 0 ? n : void 0,
        dashArray: (o = t.dashArray) !== null && o !== void 0 ? o : void 0,
        dashPhase: (i = t.dashPhase) !== null && i !== void 0 ? i : void 0,
        lineCap: (a = t.lineCap) !== null && a !== void 0 ? a : void 0,
        graphicsState: s
      }));
    }, e.prototype.drawRectangle = function(t) {
      var r, n, o, i, a, s, u, l, f, c, d, p, h;
      t === void 0 && (t = {}), k(t.x, "options.x", ["number"]), k(t.y, "options.y", ["number"]), k(t.width, "options.width", ["number"]), k(t.height, "options.height", ["number"]), k(t.rotate, "options.rotate", [[Object, "Rotation"]]), k(t.xSkew, "options.xSkew", [[Object, "Rotation"]]), k(t.ySkew, "options.ySkew", [[Object, "Rotation"]]), k(t.borderWidth, "options.borderWidth", ["number"]), k(t.color, "options.color", [[Object, "Color"]]), mt(t.opacity, "opacity.opacity", 0, 1), k(t.borderColor, "options.borderColor", [
        [Object, "Color"]
      ]), k(t.borderDashArray, "options.borderDashArray", [
        Array
      ]), k(t.borderDashPhase, "options.borderDashPhase", [
        "number"
      ]), ut(t.borderLineCap, "options.borderLineCap", cn), mt(t.borderOpacity, "options.borderOpacity", 0, 1), ut(t.blendMode, "options.blendMode", er);
      var g = this.maybeEmbedGraphicsState({
        opacity: t.opacity,
        borderOpacity: t.borderOpacity,
        blendMode: t.blendMode
      });
      !("color" in t) && !("borderColor" in t) && (t.color = oe(0, 0, 0));
      var b = this.getContentStream();
      b.push.apply(b, pn({
        x: (r = t.x) !== null && r !== void 0 ? r : this.x,
        y: (n = t.y) !== null && n !== void 0 ? n : this.y,
        width: (o = t.width) !== null && o !== void 0 ? o : 150,
        height: (i = t.height) !== null && i !== void 0 ? i : 100,
        rotate: (a = t.rotate) !== null && a !== void 0 ? a : q(0),
        xSkew: (s = t.xSkew) !== null && s !== void 0 ? s : q(0),
        ySkew: (u = t.ySkew) !== null && u !== void 0 ? u : q(0),
        borderWidth: (l = t.borderWidth) !== null && l !== void 0 ? l : 0,
        color: (f = t.color) !== null && f !== void 0 ? f : void 0,
        borderColor: (c = t.borderColor) !== null && c !== void 0 ? c : void 0,
        borderDashArray: (d = t.borderDashArray) !== null && d !== void 0 ? d : void 0,
        borderDashPhase: (p = t.borderDashPhase) !== null && p !== void 0 ? p : void 0,
        graphicsState: g,
        borderLineCap: (h = t.borderLineCap) !== null && h !== void 0 ? h : void 0
      }));
    }, e.prototype.drawSquare = function(t) {
      t === void 0 && (t = {});
      var r = t.size;
      k(r, "size", ["number"]), this.drawRectangle(Q(Q({}, t), { width: r, height: r }));
    }, e.prototype.drawEllipse = function(t) {
      var r, n, o, i, a, s, u, l, f, c, d;
      t === void 0 && (t = {}), k(t.x, "options.x", ["number"]), k(t.y, "options.y", ["number"]), k(t.xScale, "options.xScale", ["number"]), k(t.yScale, "options.yScale", ["number"]), k(t.rotate, "options.rotate", [[Object, "Rotation"]]), k(t.color, "options.color", [[Object, "Color"]]), mt(t.opacity, "opacity.opacity", 0, 1), k(t.borderColor, "options.borderColor", [
        [Object, "Color"]
      ]), mt(t.borderOpacity, "options.borderOpacity", 0, 1), k(t.borderWidth, "options.borderWidth", ["number"]), k(t.borderDashArray, "options.borderDashArray", [
        Array
      ]), k(t.borderDashPhase, "options.borderDashPhase", [
        "number"
      ]), ut(t.borderLineCap, "options.borderLineCap", cn), ut(t.blendMode, "options.blendMode", er);
      var p = this.maybeEmbedGraphicsState({
        opacity: t.opacity,
        borderOpacity: t.borderOpacity,
        blendMode: t.blendMode
      });
      !("color" in t) && !("borderColor" in t) && (t.color = oe(0, 0, 0));
      var h = this.getContentStream();
      h.push.apply(h, ga({
        x: (r = t.x) !== null && r !== void 0 ? r : this.x,
        y: (n = t.y) !== null && n !== void 0 ? n : this.y,
        xScale: (o = t.xScale) !== null && o !== void 0 ? o : 100,
        yScale: (i = t.yScale) !== null && i !== void 0 ? i : 100,
        rotate: (a = t.rotate) !== null && a !== void 0 ? a : void 0,
        color: (s = t.color) !== null && s !== void 0 ? s : void 0,
        borderColor: (u = t.borderColor) !== null && u !== void 0 ? u : void 0,
        borderWidth: (l = t.borderWidth) !== null && l !== void 0 ? l : 0,
        borderDashArray: (f = t.borderDashArray) !== null && f !== void 0 ? f : void 0,
        borderDashPhase: (c = t.borderDashPhase) !== null && c !== void 0 ? c : void 0,
        borderLineCap: (d = t.borderLineCap) !== null && d !== void 0 ? d : void 0,
        graphicsState: p
      }));
    }, e.prototype.drawCircle = function(t) {
      t === void 0 && (t = {});
      var r = t.size, n = r === void 0 ? 100 : r;
      k(n, "size", ["number"]), this.drawEllipse(Q(Q({}, t), { xScale: n, yScale: n }));
    }, e.prototype.setOrEmbedFont = function(t) {
      var r = this.font, n = this.fontKey;
      t ? this.setFont(t) : this.getFont();
      var o = this.font, i = this.fontKey;
      return { oldFont: r, oldFontKey: n, newFont: o, newFontKey: i };
    }, e.prototype.getFont = function() {
      if (!this.font || !this.fontKey) {
        var t = this.doc.embedStandardFont(se.Helvetica);
        this.setFont(t);
      }
      return [this.font, this.fontKey];
    }, e.prototype.resetFont = function() {
      this.font = void 0, this.fontKey = void 0;
    }, e.prototype.getContentStream = function(t) {
      return t === void 0 && (t = !0), t && this.contentStream ? this.contentStream : (this.contentStream = this.createContentStream(), this.contentStreamRef = this.doc.context.register(this.contentStream), this.node.addContentStream(this.contentStreamRef), this.contentStream);
    }, e.prototype.createContentStream = function() {
      for (var t = [], r = 0; r < arguments.length; r++)
        t[r] = arguments[r];
      var n = this.doc.context.obj({}), o = lr.of(n, t);
      return o;
    }, e.prototype.maybeEmbedGraphicsState = function(t) {
      var r = t.opacity, n = t.borderOpacity, o = t.blendMode;
      if (!(r === void 0 && n === void 0 && o === void 0)) {
        var i = this.doc.context.obj({
          Type: "ExtGState",
          ca: r,
          CA: n,
          BM: o
        }), a = this.node.newExtGState("GS", i);
        return a;
      }
    }, e.prototype.scaleAnnot = function(t, r, n) {
      for (var o = ["RD", "CL", "Vertices", "QuadPoints", "L", "Rect"], i = 0, a = o.length; i < a; i++) {
        var s = t.lookup(m.of(o[i]));
        s instanceof Y && s.scalePDFNumbers(r, n);
      }
      var u = t.lookup(m.of("InkList"));
      if (u instanceof Y)
        for (var i = 0, a = u.size(); i < a; i++) {
          var l = u.lookup(i);
          l instanceof Y && l.scalePDFNumbers(r, n);
        }
    }, e.of = function(t, r, n) {
      return new e(t, r, n);
    }, e.create = function(t) {
      F(t, "doc", [[he, "PDFDocument"]]);
      var r = J.of(-1), n = rt.withContextAndParent(t.context, r), o = t.context.register(n);
      return new e(n, o, t);
    }, e;
  })()
), Me = og;

// ../mnt/lc-pdf/node_modules/pdf-lib/es/api/form/PDFButton.js
var ig = (
  /** @class */
  (function(e) {
    R(t, e);
    function t(r, n, o) {
      var i = e.call(this, r, n, o) || this;
      return F(r, "acroButton", [
        [Cr, "PDFAcroPushButton"]
      ]), i.acroField = r, i;
    }
    return t.prototype.setImage = function(r, n) {
      n === void 0 && (n = jt.Center);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i], u = this.createImageAppearanceStream(s, r, n);
        this.updateWidgetAppearances(s, { normal: u });
      }
      this.markAsClean();
    }, t.prototype.setFontSize = function(r) {
      Fr(r, "fontSize"), this.acroField.setFontSize(r), this.markAsDirty();
    }, t.prototype.addToPage = function(r, n, o) {
      var i, a, s, u, l, f, c, d, p, h, g;
      k(r, "text", ["string"]), k(n, "page", [[Me, "PDFPage"]]), Ot(o);
      var b = this.createWidget({
        x: ((i = o?.x) !== null && i !== void 0 ? i : 0) - ((a = o?.borderWidth) !== null && a !== void 0 ? a : 0) / 2,
        y: ((s = o?.y) !== null && s !== void 0 ? s : 0) - ((u = o?.borderWidth) !== null && u !== void 0 ? u : 0) / 2,
        width: (l = o?.width) !== null && l !== void 0 ? l : 100,
        height: (f = o?.height) !== null && f !== void 0 ? f : 50,
        textColor: (c = o?.textColor) !== null && c !== void 0 ? c : oe(0, 0, 0),
        backgroundColor: (d = o?.backgroundColor) !== null && d !== void 0 ? d : oe(0.75, 0.75, 0.75),
        borderColor: o?.borderColor,
        borderWidth: (p = o?.borderWidth) !== null && p !== void 0 ? p : 0,
        rotate: (h = o?.rotate) !== null && h !== void 0 ? h : q(0),
        caption: r,
        hidden: o?.hidden,
        page: n.ref
      }), y = this.doc.context.register(b.dict);
      this.acroField.addWidget(y);
      var w = (g = o?.font) !== null && g !== void 0 ? g : this.doc.getForm().getDefaultFont();
      this.updateWidgetAppearance(b, w), n.node.addAnnot(y);
    }, t.prototype.needsAppearancesUpdate = function() {
      var r;
      if (this.isDirty())
        return !0;
      for (var n = this.acroField.getWidgets(), o = 0, i = n.length; o < i; o++) {
        var a = n[o], s = ((r = a.getAppearances()) === null || r === void 0 ? void 0 : r.normal) instanceof Se;
        if (!s)
          return !0;
      }
      return !1;
    }, t.prototype.defaultUpdateAppearances = function(r) {
      F(r, "font", [[Ie, "PDFFont"]]), this.updateAppearances(r);
    }, t.prototype.updateAppearances = function(r, n) {
      F(r, "font", [[Ie, "PDFFont"]]), k(n, "provider", [Function]);
      for (var o = this.acroField.getWidgets(), i = 0, a = o.length; i < a; i++) {
        var s = o[i];
        this.updateWidgetAppearance(s, r, n);
      }
    }, t.prototype.updateWidgetAppearance = function(r, n, o) {
      var i = o ?? Od, a = At(i(this, r, n));
      this.updateWidgetAppearanceWithFont(r, n, a);
    }, t.of = function(r, n, o) {
      return new t(r, n, o);
    }, t;
  })(it)
), to = ig;

// src/utils/format.ts
var ag = "en-US", Md = "en-GB", we = "Not available", sg = {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
}, lg = new Intl.DateTimeFormat(Md, {
  day: "2-digit",
  month: "short",
  year: "numeric"
}), hl = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function j(e) {
  return e == null || e === "" ? we : String(e);
}
var at = (e) => Array.isArray(e) ? e : [];
function Br(e, t = 0) {
  let r = Number(e);
  return Number.isFinite(r) ? r : t;
}
var me = (e) => Br(e, 0), Te = (e) => e == null || e === "" ? null : me(e);
function kt(e) {
  return Math.round((me(e) + Number.EPSILON) * 100) / 100;
}
function ke(e, t = {}) {
  return new Intl.NumberFormat(ag, {
    ...sg,
    ...t
  }).format(me(e));
}
function gt(e) {
  return ke(e, { maximumFractionDigits: 0 });
}
function st(e) {
  return ke(kt(e), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
function Be(e) {
  if (e == null || e === "")
    return null;
  if (e instanceof Date)
    return Number.isNaN(e.getTime()) ? null : e;
  if (typeof e == "string") {
    let r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
    if (r) {
      let [, n, o, i] = r;
      return new Date(Number(n), Number(o) - 1, Number(i));
    }
  }
  let t = new Date(e);
  return Number.isNaN(t.getTime()) ? null : t;
}
function xa(e) {
  let t = Be(e);
  return t ? lg.format(t) : we;
}
function Fa(e) {
  let t = Be(e);
  return t ? t.toLocaleString(Md) : we;
}
function fr(e) {
  let t = Be(e);
  return t ? `${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()}` : we;
}
function Bd(e) {
  let t = Be(e);
  return t ? `${String(t.getDate()).padStart(2, "0")}-${hl[t.getMonth()]}` : we;
}
function Nt(e) {
  let t = Be(e);
  if (!t)
    return we;
  let r = t.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: !0
  });
  return `${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()} ${r}`;
}
function yt(e) {
  return String(e ?? "").replace(/\r\n/g, `
`).replace(/\u00a0/g, " ").replace(/[\u2010-\u2015]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[^\n\r\t\x20-\x7e\xa0-\xff]/g, "?");
}

// src/utils/pdf.ts
var cr = oe(0, 0, 0);
function L(e, t, r) {
  let n = r.size ?? 10, o = r.lineHeight ?? n * 1.3, i = wa(yt(t), r.font, n, r.maxWidth);
  return i.forEach((a, s) => {
    if (!a)
      return;
    let u = r.font.widthOfTextAtSize(a, n), l = r.align === "right" && r.maxWidth ? r.x + r.maxWidth - u : r.align === "center" && r.maxWidth ? r.x + (r.maxWidth - u) / 2 : r.x;
    e.drawText(a, {
      x: l,
      y: r.y - n - s * o,
      size: n,
      font: r.font,
      color: r.color ?? cr
    });
  }), r.y - i.length * o;
}
function je(e, t) {
  e.drawLine({
    start: { x: t.startX, y: t.startY },
    end: { x: t.endX, y: t.endY },
    color: t.color ?? cr,
    thickness: t.thickness ?? 1
  });
}
function He(e, t, r) {
  return t - r >= e.margins.bottom ? { page: e.page, y: t } : (e.page = e.pdfDoc.addPage(e.pageSize), {
    page: e.page,
    y: e.pageSize[1] - e.margins.top
  });
}
function ro(e, t, r, n) {
  let o = He(e, r, 22), i = n.x ?? e.margins.left, a = n.size ?? 9, s = L(e.page, t.toUpperCase(), {
    x: i,
    y: o.y,
    font: n.font,
    size: a,
    color: n.color ?? cr,
    lineHeight: a + 2
  });
  return { page: e.page, y: s - (n.gapAfter ?? 4) };
}
function Ze(e) {
  let {
    context: t,
    columns: r,
    headerRows: n = [],
    rows: o,
    font: i,
    boldFont: a,
    x: s,
    padding: u = 6,
    fontSize: l = 8,
    headerFontSize: f = l,
    rowMinHeight: c = 20,
    headerMinHeight: d = 18,
    lineHeight: p = l * 1.25,
    borderColor: h = cr,
    borderWidth: g = 0.75,
    textColor: b = cr,
    headerBackgroundColor: y,
    repeatHeader: w = !0
  } = e, D = t.pageSize[0] - s - t.margins.right, S = ug(r, D), x = e.y, P = () => {
    n.forEach((T) => {
      let A = pl(T, S, {
        font: i,
        boldFont: a,
        fontSize: f,
        lineHeight: f * 1.2,
        minHeight: d,
        padding: u
      });
      jd({
        page: t.page,
        x: s,
        y: x,
        height: A,
        columns: S,
        cells: T,
        font: i,
        boldFont: a,
        fontSize: f,
        lineHeight: f * 1.2,
        padding: u,
        borderColor: h,
        borderWidth: g,
        defaultTextColor: b,
        defaultBackgroundColor: y,
        defaultBold: !0,
        isHeader: !0
      }), x -= A;
    });
  }, C = n.reduce(
    (T, A) => T + pl(A, S, {
      font: i,
      boldFont: a,
      fontSize: f,
      lineHeight: f * 1.2,
      minHeight: d,
      padding: u
    }),
    0
  );
  return n.length && (x = He(t, x, C + c).y, P()), o.forEach((T) => {
    let A = pl(T.cells, S, {
      font: i,
      boldFont: a,
      fontSize: l,
      lineHeight: p,
      minHeight: T.minHeight ?? c,
      padding: u
    });
    x - A < t.margins.bottom && (t.page = t.pdfDoc.addPage(t.pageSize), x = t.pageSize[1] - t.margins.top, w && n.length && P()), jd({
      page: t.page,
      x: s,
      y: x,
      height: A,
      columns: S,
      cells: T.cells,
      font: i,
      boldFont: a,
      fontSize: l,
      lineHeight: p,
      padding: u,
      borderColor: h,
      borderWidth: g,
      defaultTextColor: b,
      defaultBackgroundColor: T.backgroundColor,
      defaultBold: T.bold ?? !1,
      isHeader: !1
    }), x -= A;
  }), { page: t.page, y: x };
}
function jd(e) {
  let t = Wd(e.cells, e.columns), r = e.x;
  t.forEach(({ cell: n, columnIndex: o, width: i }) => {
    let a = n.fontSize ?? e.fontSize, s = n.fontSize === void 0 ? e.lineHeight : n.fontSize * 1.25, u = n.bold ?? e.defaultBold ? e.boldFont : e.font, l = n.backgroundColor ?? e.defaultBackgroundColor ?? void 0;
    e.page.drawRectangle({
      x: r,
      y: e.y - e.height,
      width: i,
      height: e.height,
      color: l,
      borderColor: e.borderColor,
      borderWidth: e.borderWidth
    });
    let f = wa(
      yt(n.text),
      u,
      a,
      Math.max(1, i - e.padding * 2)
    ), c = e.isHeader ? e.columns[o]?.headerAlign : e.columns[o]?.align, d = n.align ?? c ?? "left", p = f.length * s, h = e.y - (e.height - p) / 2;
    f.forEach((g, b) => {
      if (!g)
        return;
      let y = u.widthOfTextAtSize(g, a), w = d === "right" ? r + i - e.padding - y : d === "center" ? r + (i - y) / 2 : r + e.padding;
      e.page.drawText(g, {
        x: w,
        y: h - a - b * s,
        size: a,
        font: u,
        color: n.color ?? e.defaultTextColor
      });
    }), r += i;
  });
}
function ug(e, t) {
  let r = e.reduce((o, i) => o + i.width, 0);
  if (r <= t)
    return e;
  let n = t / r;
  return e.map((o) => ({
    ...o,
    width: o.width * n
  }));
}
function pl(e, t, r) {
  let o = Wd(e, t).reduce((i, { cell: a, width: s }) => {
    let u = a.fontSize ?? r.fontSize, l = a.fontSize === void 0 ? r.lineHeight : a.fontSize * 1.25, f = a.bold ? r.boldFont : r.font, c = wa(
      yt(a.text),
      f,
      u,
      Math.max(1, s - r.padding * 2)
    );
    return Math.max(i, c.length * l + r.padding * 2);
  }, 0);
  return Math.max(r.minHeight, o);
}
function Wd(e, t) {
  let r = [], n = 0;
  for (e.forEach((o) => {
    if (n >= t.length)
      return;
    let i = fg(o), a = Math.max(1, Math.min(i.colSpan ?? 1, t.length - n)), s = t.slice(n, n + a).reduce((u, l) => u + l.width, 0);
    r.push({ cell: i, columnIndex: n, width: s }), n += a;
  }); n < t.length; )
    r.push({
      cell: { text: "" },
      columnIndex: n,
      width: t[n]?.width ?? 0
    }), n += 1;
  return r;
}
function fg(e) {
  return typeof e == "object" && e !== null && "text" in e ? e : { text: e };
}
var cg = Yt.for(se.Helvetica), dg = Yt.for(se.HelveticaBold), Ud = (e) => e ? dg : cg;
function hg(e, t, r, n = !1) {
  return wa(e, Ud(n), t, r).length;
}
function pg(e, t, r = !1) {
  return Ud(r).widthOfTextAtSize(yt(e), t);
}
function wa(e, t, r, n) {
  let o = yt(e);
  return !n || n <= 0 ? o.split(`
`) : o.split(`
`).flatMap((i) => mg(i, t, r, n));
}
function mg(e, t, r, n) {
  if (!e)
    return [""];
  let o = e.split(/\s+/), i = [], a = "";
  return o.forEach((s) => {
    let u = a ? `${a} ${s}` : s;
    if (t.widthOfTextAtSize(u, r) <= n) {
      a = u;
      return;
    }
    a && i.push(a), a = vg(s, t, r, n, i);
  }), a && i.push(a), i.length ? i : [""];
}
function vg(e, t, r, n, o) {
  let i = "";
  return [...e].forEach((a) => {
    let s = `${i}${a}`;
    if (t.widthOfTextAtSize(s, r) <= n) {
      i = s;
      return;
    }
    i && o.push(i), i = a;
  }), i;
}

// src/generators/generateDeliveryOrderPdf.ts
var Ld = {
  totalQuantityUnit: "pcs",
  totalWeightUnit: "kg"
};
async function gg(e) {
  let t = yg(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = Fe.A4, a = { top: 40, right: 36, bottom: 40, left: 36 }, s = {
    pdfDoc: r,
    page: r.addPage(i),
    pageSize: i,
    margins: a
  }, u = i[0] - a.left - a.right, l = i[1] - a.top;
  l = bg(s, t, l, u, n, o), l = xg(
    s,
    t,
    l - 16,
    u,
    n,
    o
  );
  let f = ro(s, "Delivered Items", l - 14, {
    font: o
  });
  l = f.y;
  let c = t.items.length ? t.items.map((d, p) => ({
    cells: [
      { text: p + 1, align: "center" },
      d.name,
      d.department,
      { text: ke(d.quantity), align: "right" },
      { text: d.unit, align: "center" }
    ]
  })) : [
    {
      cells: [{ text: "No items provided.", colSpan: 5, align: "center" }],
      minHeight: 32
    }
  ];
  return c.push(
    {
      cells: [
        { text: "Total Quantity", colSpan: 3, bold: !0 },
        { text: ke(t.totals.totalQuantity), align: "right", bold: !0 },
        { text: t.totals.totalQuantityUnit, align: "center", bold: !0 }
      ]
    }
  ), f = Ze({
    context: s,
    x: a.left,
    y: l,
    columns: [
      { width: 34, align: "center", headerAlign: "center" },
      { width: 180 },
      { width: 110 },
      { width: 80, align: "right", headerAlign: "right" },
      { width: u - 34 - 180 - 110 - 80, align: "center", headerAlign: "center" }
    ],
    headerRows: [["No.", "Item", "Department", "Quantity", "Unit"]],
    rows: c,
    font: n,
    boldFont: o,
    fontSize: 8.8,
    headerFontSize: 8,
    rowMinHeight: 24
  }), l = f.y, l = Fg(s, l - 16, u, n), wg(s, l - 16, u, n, o, t), r.save();
}
function yg(e = {}) {
  let t = at(e.items).map((r = {}) => ({
    name: j(r.name),
    department: j(r.department),
    quantity: me(r.quantity),
    unit: j(r.unit)
  }));
  return {
    company: {
      name: j(e.company?.name),
      address: j(e.company?.address)
    },
    doNumber: j(e.doNumber),
    driver: j(e.driver),
    date: e.date,
    customerAddress: j(e.customer?.address),
    deliverTo: {
      name: j(e.deliverTo?.name),
      address: j(e.deliverTo?.address)
    },
    items: t,
    trolleyQty: Te(e.trolleyQty),
    trolleyIds: e.trolleyIds ?? "",
    servicing: j(e.servicing),
    totals: {
      totalQuantity: Br(e.totals?.totalQuantity, 0),
      totalQuantityUnit: e.totals?.totalQuantityUnit ?? e.totalQuantityUnit ?? Ld.totalQuantityUnit,
      totalWeight: Te(e.totals?.totalWeight ?? e.totalWeight),
      totalWeightUnit: e.totals?.totalWeightUnit ?? e.totalWeightUnit ?? Ld.totalWeightUnit
    }
  };
}
function gi(e, t, r, n) {
  let o = 0;
  for (let i of e.split(`
`)) {
    if (!i) {
      o++;
      continue;
    }
    let a = i.split(/\s+/), s = "";
    for (let u of a) {
      let l = s ? `${s} ${u}` : u;
      t.widthOfTextAtSize(l, r) <= n ? s = l : (s && o++, s = u);
    }
    s && o++;
  }
  return Math.max(1, o);
}
function Hd(e, t, r, n, o, i) {
  let a = r;
  for (; a > n; ) {
    if (gi(e, t, a, o) <= i) return a;
    a -= 0.5;
  }
  return n;
}
function bg(e, t, r, n, o, i) {
  let s = e.margins.left + n - 210, u = n - 210 - 16, l = Hd(t.company.name, i, 16, 8, u, 3), f = l * 1.3, c = r;
  c = L(e.page, t.company.name, {
    x: e.margins.left,
    y: c,
    font: i,
    size: l,
    maxWidth: u,
    lineHeight: f
  });
  let d = 12, h = gi(t.company.address, o, 9, u) * d;
  L(e.page, t.company.address, {
    x: e.margins.left,
    y: c - 3,
    font: o,
    size: 9,
    maxWidth: u,
    lineHeight: d
  });
  let g = c - 3 - h;
  L(e.page, "Delivery Order", {
    x: s,
    y: r,
    font: i,
    size: 16,
    maxWidth: 210,
    align: "right"
  });
  let b = Ze({
    context: e,
    x: s,
    y: r - 26,
    columns: [
      { width: 76 },
      { width: 134 }
    ],
    rows: [
      { cells: [{ text: "DO Number", bold: !0 }, t.doNumber] },
      { cells: [{ text: "Date", bold: !0 }, xa(t.date)] },
      { cells: [{ text: "Driver", bold: !0 }, t.driver] },
      {
        cells: [
          { text: "Total Weight", bold: !0 },
          t.totals.totalWeight === null ? we : `${ke(t.totals.totalWeight)} ${t.totals.totalWeightUnit}`
        ]
      },
      { cells: [{ text: "Servicing", bold: !0 }, t.servicing] }
    ],
    font: o,
    boldFont: i,
    fontSize: 8.5,
    rowMinHeight: 18
  }), y = Math.min(g - 8, b.y - 4);
  return je(e.page, {
    startX: e.margins.left,
    startY: y,
    endX: e.margins.left + n,
    endY: y,
    thickness: 1.4
  }), y;
}
function xg(e, t, r, n, o, i) {
  let s = (n - 10) / 2, u = 10, l = s - u * 2, f = 12, d = gi(t.customerAddress, o, 9, l) * f, p = Hd(t.deliverTo.name, i, 10, 7, l, 2), g = gi(t.deliverTo.name, i, p, l) * (p * 1.3), y = gi(t.deliverTo.address, o, 9, l) * f, w = 10 + g + 6 + y, D = Math.max(d, w) + u * 2, S = 16, P = He(e, r, D + 28 + S + 12), C = e.margins.left, T = C + s + 10, A = P.y;
  ro(e, "Bill To", A, { x: C, font: i });
  let O = ro(e, "Deliver To", A, { x: T, font: i }).y;
  Vd(e, C, O, s, D), L(e.page, t.customerAddress, {
    x: C + u,
    y: O - u,
    font: o,
    size: 9,
    maxWidth: l,
    lineHeight: f
  }), Vd(e, T, O, s, D);
  let I = O - u;
  L(e.page, t.deliverTo.name, {
    x: T + u,
    y: I,
    font: i,
    size: p,
    maxWidth: l,
    lineHeight: p * 1.3
  }), L(e.page, t.deliverTo.address, {
    x: T + u,
    y: I - g - 4,
    font: o,
    size: 9,
    maxWidth: l,
    lineHeight: f
  });
  let U = "Attention to:", E = 9, Z = i.widthOfTextAtSize(U, E), ae = 220, G = 6, ge = Z + G + ae, We = e.margins.left + (n - ge) / 2, Wt = O - D - S;
  return L(e.page, U, {
    x: We,
    y: Wt,
    font: i,
    size: E
  }), je(e.page, {
    startX: We + Z + G,
    startY: Wt - 9,
    // aligns with Helvetica baseline at size 9
    endX: We + ge,
    endY: Wt - 9,
    thickness: 1
  }), Wt - 20;
}
function Fg(e, t, r, n) {
  let o = "Goods should be examined at the time of delivery. Any claims/complaints must notify us within 7 days from the delivery date, otherwise such claims shall not be entertained.", a = He(e, t, 50).y;
  return L(e.page, o, {
    x: e.margins.left,
    y: a,
    font: n,
    size: 8,
    maxWidth: r,
    lineHeight: 11
  }) - 8;
}
function wg(e, t, r, n, o, i) {
  let s = (r - 30) / 2, u = e.margins.left, l = e.margins.left + s + 30, f = 9, c = 25, d = ["Received By:", "NAME:", "DATE:", "TIME:"], p = Math.max(
    ...d.map((S) => o.widthOfTextAtSize(S, f))
  ), h = l + p + 4, g = l + s, b = d.length * c + 24, w = He(e, t, b).y;
  ((i.trolleyQty ?? 0) > 0 || i.trolleyIds) && (L(e.page, "Trolley/Canvas Qty:", {
    x: u,
    y: w,
    font: o,
    size: 9
  }), L(e.page, i.trolleyQty === null ? we : ke(i.trolleyQty), {
    x: u + 105,
    y: w,
    font: n,
    size: 9
  }), L(e.page, "Trolley/Canvas IDs:", {
    x: u,
    y: w - c,
    font: o,
    size: 9
  }), L(e.page, j(i.trolleyIds), {
    x: u + 105,
    y: w - c,
    font: n,
    size: 9,
    maxWidth: s - 105,
    lineHeight: 12
  }));
  let D = w;
  for (let S of d)
    L(e.page, S, {
      x: l,
      y: D,
      font: o,
      size: f,
      maxWidth: s
    }), je(e.page, {
      startX: h,
      startY: D - 9,
      endX: g,
      endY: D - 9
    }), D -= c;
  return L(e.page, "Please Chop, Sign, Write Name", {
    x: l,
    y: D,
    font: o,
    size: f,
    maxWidth: s
  }), D - 14;
}
function Vd(e, t, r, n, o) {
  e.page.drawRectangle({
    x: t,
    y: r - o,
    width: n,
    height: o,
    borderColor: cr,
    borderWidth: 0.75
  });
}

// src/generators/generateSummaryReportPdf.ts
var qd = {
  reportTitle: "Billing Report",
  taxRate: 0.08
};
async function Sg(e) {
  let t = Dg(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = { top: 28, right: 24, bottom: 28, left: 24 }, a = Fe.A4[1], s = Fe.A4[0], u = zg(t.deliveries.length, i), f = [Math.max(a, u), s], c = {
    pdfDoc: r,
    page: r.addPage(f),
    pageSize: f,
    margins: i
  }, d = f[0] - i.left - i.right, p = f[1] - i.top;
  return p = Og(c, t, p, d, n, o), p = kg(
    c,
    t,
    p - 12,
    d,
    n,
    o
  ), He(c, p, 16), L(c.page, `Generated on ${t.generatedOn}`, {
    x: i.left,
    y: Math.max(p - 6, i.bottom + 12),
    font: n,
    size: 8,
    maxWidth: d,
    align: "right"
  }), r.save();
}
function Dg(e = {}) {
  let t = Pg(e.period ?? e.dateRange ?? {}), r = Rg(e.deliveries ?? e.days, t), n = Cg(e.items, r.length), o = Tg(e.taxRate ?? e.sstRate), i = Ag(e.summary ?? e.summaryOverrides, r.length), a = e.taxLabel ?? `SST ${ke(o * 100)}%`;
  return {
    reportTitle: e.reportTitle ?? qd.reportTitle,
    hotelName: j(e.hotelName),
    department: j(e.department),
    period: t,
    deliveries: r,
    items: n,
    summary: i,
    taxLabel: a,
    generatedOn: Nt(e.generatedOn)
  };
}
function Pg(e) {
  let t = Be(e.month) ?? Be(e.from) ?? Be(e.to);
  return t ? {
    from: new Date(t.getFullYear(), t.getMonth(), 1),
    to: new Date(t.getFullYear(), t.getMonth() + 1, 0)
  } : { from: null, to: null };
}
function Tg(e) {
  let t = me(e);
  return t ? t > 1 ? t / 100 : t : qd.taxRate;
}
function Rg(e, t) {
  let r = at(e).map((n) => {
    let o = Be(n.date ?? n.deliveryDate);
    return o ? {
      date: o,
      doNumber: j(n.doNumber)
    } : null;
  }).filter((n) => n !== null).sort((n, o) => n.date.getTime() - o.date.getTime());
  return r.length ? r : [{ date: t.from, doNumber: we }];
}
function Cg(e = [], t) {
  return at(e).map((r, n) => {
    let o = at(r.quantities).slice(0, t).map(me);
    for (; o.length < t; )
      o.push(0);
    let i = Br(r.totalQty, 0), a = Br(r.billableQty, 0), s = me(r.unitPrice), u = kt(r.totalValue ?? 0);
    return {
      no: r.no ?? n + 1,
      description: j(r.description),
      servicing: j(r.servicing),
      unit: j(r.unit),
      unitPrice: s,
      quantities: o,
      totalQty: i,
      billableQty: a,
      totalValue: u
    };
  });
}
function Ag(e, t) {
  let r = Array(t).fill(0);
  return {
    totalQtyPerDay: Sa(e?.totalQtyPerDay, r, me),
    totalValuePerDay: Sa(e?.totalValuePerDay, r, kt),
    taxPerDay: Sa(e?.taxPerDay, r, kt),
    subtotalPerDay: Sa(e?.subtotalPerDay, r, kt),
    totalQty: Br(e?.totalQty, 0),
    billableQty: Br(e?.billableQty, 0),
    totalValue: kt(e?.totalValue ?? 0),
    taxTotal: kt(e?.taxTotal ?? 0),
    subtotalTotal: kt(e?.subtotalTotal ?? 0)
  };
}
function Sa(e, t, r) {
  if (!Array.isArray(e))
    return [...t];
  let n = [...t];
  return e.forEach((o, i) => {
    i < n.length && (n[i] = r(o));
  }), n;
}
function Og(e, t, r, n, o, i) {
  return L(e.page, t.reportTitle, {
    x: e.margins.left,
    y: r,
    font: i,
    size: 16,
    maxWidth: n
  }), L(e.page, t.hotelName, {
    x: e.margins.left,
    y: r - 22,
    font: i,
    size: 11,
    maxWidth: n
  }), L(
    e.page,
    `${t.department}  |  From ${fr(t.period.from)} To ${fr(t.period.to)}`,
    {
      x: e.margins.left,
      y: r - 38,
      font: o,
      size: 9,
      maxWidth: n
    }
  ), je(e.page, {
    startX: e.margins.left,
    startY: r - 52,
    endX: e.margins.left + n,
    endY: r - 52,
    thickness: 1.4
  }), r - 52;
}
function kg(e, t, r, n, o, i) {
  let a = Mg(t.deliveries.length, n), s = Bg(t.deliveries), u = jg(t);
  return Ze({
    context: e,
    x: e.margins.left,
    y: r,
    columns: a,
    headerRows: s,
    rows: u,
    font: o,
    boldFont: i,
    fontSize: 5.8,
    headerFontSize: 5,
    rowMinHeight: 18,
    headerMinHeight: 14,
    lineHeight: 7
  }).y;
}
var Ng = 42, Ig = 84, Eg = 412;
function Gd(e) {
  return Math.max(Ng, Ig / e);
}
function zg(e, t) {
  return Eg + e * Gd(e) + t.left + t.right;
}
function Mg(e, t) {
  let r = {
    no: 22,
    description: 108,
    servicing: 44,
    unit: 30,
    unitPrice: 56,
    totalQty: 46,
    billableQty: 50,
    totalValue: 56
  }, n = Gd(e);
  return [
    { width: r.no, align: "center", headerAlign: "center" },
    { width: r.description },
    { width: r.servicing, align: "center", headerAlign: "center" },
    { width: r.unit, align: "center", headerAlign: "center" },
    { width: r.unitPrice, align: "right", headerAlign: "right" },
    ...Array.from({ length: e }, () => ({
      width: n,
      align: "right",
      headerAlign: "center"
    })),
    { width: r.totalQty, align: "right", headerAlign: "right" },
    { width: r.billableQty, align: "right", headerAlign: "right" },
    { width: r.totalValue, align: "right", headerAlign: "right" }
  ];
}
function Bg(e) {
  let t = ["", "", "", "", ""], r = ["", "", ""];
  return [
    [
      "No",
      "Description",
      "Servicing",
      "Unit",
      `Unit Price
(RM)`,
      { text: "Delivered Quantity (Including rewash)", colSpan: e.length, align: "center" },
      "Total Qty",
      "Billable Qty",
      "Total Value (RM)"
    ],
    [
      ...t,
      ...e.map((n) => ({
        text: Bd(n.date),
        align: "center"
      })),
      ...r
    ],
    [
      ...t,
      ...e.map((n) => ({
        text: n.doNumber,
        align: "center",
        fontSize: 4.2
      })),
      ...r
    ]
  ];
}
function jg(e) {
  return e.items.length ? [
    ...e.items.map((t) => ({
      cells: [
        { text: t.no, align: "center" },
        t.description,
        { text: t.servicing, align: "center" },
        { text: t.unit, align: "center" },
        { text: st(t.unitPrice), align: "right" },
        ...t.quantities.map((r) => ({
          text: gt(r),
          align: "right"
        })),
        { text: gt(t.totalQty), align: "right" },
        { text: gt(t.billableQty), align: "right" },
        { text: st(t.totalValue), align: "right" }
      ]
    })),
    {
      cells: [
        { text: "Total Pcs Per Day", colSpan: 5, bold: !0 },
        ...e.summary.totalQtyPerDay.map((t) => ({
          text: gt(t),
          align: "right",
          bold: !0
        })),
        { text: gt(e.summary.totalQty), align: "right", bold: !0 },
        { text: gt(e.summary.billableQty), align: "right", bold: !0 },
        { text: st(e.summary.totalValue), align: "right", bold: !0 }
      ]
    },
    {
      cells: [
        { text: "Total Value Per Day", colSpan: 5, bold: !0 },
        ...e.summary.totalValuePerDay.map((t) => ({
          text: st(t),
          align: "right",
          bold: !0
        })),
        "",
        "",
        { text: st(e.summary.totalValue), align: "right", bold: !0 }
      ]
    },
    {
      cells: [
        { text: e.taxLabel, colSpan: 5, bold: !0 },
        ...e.summary.taxPerDay.map((t) => ({
          text: st(t),
          align: "right",
          bold: !0
        })),
        "",
        "",
        { text: st(e.summary.taxTotal), align: "right", bold: !0 }
      ]
    },
    {
      cells: [
        { text: "Subtotal W Tax", colSpan: 5, bold: !0 },
        ...e.summary.subtotalPerDay.map((t) => ({
          text: st(t),
          align: "right",
          bold: !0
        })),
        "",
        "",
        { text: st(e.summary.subtotalTotal), align: "right", bold: !0 }
      ]
    }
  ] : [
    {
      cells: [
        {
          text: "No monthly bill items provided.",
          colSpan: e.deliveries.length + 8,
          align: "center"
        }
      ],
      minHeight: 30
    }
  ];
}

// src/generators/generateDailyReport.ts
var Wg = {
  reportTitle: "Daily Summary"
};
async function Ug(e) {
  let t = Lg(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = Fe.A4, a = { top: 40, right: 36, bottom: 40, left: 36 }, s = {
    pdfDoc: r,
    page: r.addPage(i),
    pageSize: i,
    margins: a
  }, u = i[0] - a.left - a.right, l = i[1] - a.top;
  return l = Vg(s, t, l, u, n, o), l = Hg(s, t, l - 14, u, n, o), He(s, l, 18), L(s.page, `Generated on ${Fa(t.generatedOn)}`, {
    x: a.left,
    y: Math.max(l - 6, a.bottom + 12),
    font: n,
    size: 8,
    maxWidth: u,
    align: "right"
  }), r.save();
}
function Lg(e = {}) {
  let t = (e.Items ?? []).map((r) => ({
    linenType: j(r.linenType),
    department: j(r.department),
    linenIn: me(r.LinenIn),
    linenOut: me(r.LinenOut),
    stock: me(r.Stock),
    par: me(r.PAR)
  }));
  return {
    reportTitle: e.reportTitle ?? Wg.reportTitle,
    hotelName: j(e.hotelName),
    date: e.date,
    generatedOn: e.generatedOn,
    items: t
  };
}
function ml(e, t, r, n) {
  let o = 0;
  for (let i of e.split(`
`)) {
    if (!i) {
      o++;
      continue;
    }
    let a = i.split(/\s+/), s = "";
    for (let u of a) {
      let l = s ? `${s} ${u}` : u;
      t.widthOfTextAtSize(l, r) <= n ? s = l : (s && o++, s = u);
    }
    s && o++;
  }
  return Math.max(1, o);
}
function Kd(e, t, r, n, o, i) {
  let a = r;
  for (; a > n; ) {
    if (ml(e, t, a, o) <= i) return a;
    a -= 0.5;
  }
  return n;
}
function Vg(e, t, r, n, o, i) {
  let a = Kd(t.reportTitle, i, 16, 9, n, 2), s = a * 1.3, l = ml(t.reportTitle, i, a, n) * s;
  L(e.page, t.reportTitle, {
    x: e.margins.left,
    y: r,
    font: i,
    size: a,
    maxWidth: n,
    lineHeight: s
  });
  let f = r - l - 4, c = Kd(t.hotelName, i, 11, 7, n, 2), d = c * 1.3, h = ml(t.hotelName, i, c, n) * d;
  L(e.page, t.hotelName, {
    x: e.margins.left,
    y: f,
    font: i,
    size: c,
    maxWidth: n,
    lineHeight: d
  });
  let g = f - h - 4;
  L(e.page, xa(t.date), {
    x: e.margins.left,
    y: g,
    font: o,
    size: 9,
    maxWidth: n
  });
  let b = g - 14;
  return je(e.page, {
    startX: e.margins.left,
    startY: b,
    endX: e.margins.left + n,
    endY: b,
    thickness: 1.4
  }), b;
}
function Hg(e, t, r, n, o, i) {
  let u = n - 400, l = [
    { width: 80, align: "left", headerAlign: "left" },
    { width: u },
    { width: 80, align: "right", headerAlign: "right" },
    { width: 80, align: "right", headerAlign: "right" },
    { width: 80, align: "right", headerAlign: "right" },
    { width: 80, align: "right", headerAlign: "right" }
  ], f = t.items.length ? t.items.map((d) => ({
    cells: [
      d.department,
      d.linenType,
      { text: ke(d.linenIn), align: "right" },
      { text: ke(d.linenOut), align: "right" },
      { text: ke(d.stock), align: "right" },
      { text: ke(d.par), align: "right" }
    ]
  })) : [
    {
      cells: [{ text: "No items provided.", colSpan: 6, align: "center" }],
      minHeight: 32
    }
  ];
  return Ze({
    context: e,
    x: e.margins.left,
    y: r,
    columns: l,
    headerRows: [
      ["Department", "Linen Type", "Collected", "Delivered", "Stock Level", "Par Level"]
    ],
    rows: f,
    font: o,
    boldFont: i,
    fontSize: 9,
    headerFontSize: 8.5,
    rowMinHeight: 26,
    headerMinHeight: 22
  }).y;
}

// src/generators/generateNonMovementReport.ts
var qg = {
  reportTitle: "Inventory Aging Report"
};
async function Gg(e) {
  let t = Kg(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = Fe.A4, a = { top: 36, right: 36, bottom: 36, left: 36 }, s = {
    pdfDoc: r,
    page: r.addPage(i),
    pageSize: i,
    margins: a
  }, u = i[0] - a.left - a.right, l = i[1] - a.top;
  return l = Xg(s, t, l, u, n, o), l = Zg(s, t, l - 16, u, n, o), He(s, l, 18), L(s.page, `Generated on ${Fa(t.generatedOn)}`, {
    x: a.left,
    y: Math.max(l - 6, a.bottom + 12),
    font: n,
    size: 8,
    maxWidth: u,
    align: "right"
  }), r.save();
}
function Kg(e = {}) {
  let t = (e.items ?? []).map((r) => ({
    customer: j(r.customer),
    item: j(r.item),
    days31to60: me(r.days31to60),
    days60plus: me(r.days60plus),
    total: me(r.total)
  }));
  return {
    reportTitle: e.reportTitle ?? qg.reportTitle,
    hotelName: j(e.hotelName),
    generatedOn: e.generatedOn,
    items: t
  };
}
function vl(e, t, r, n) {
  let o = 0;
  for (let i of e.split(`
`)) {
    if (!i) {
      o++;
      continue;
    }
    let a = i.split(/\s+/), s = "";
    for (let u of a) {
      let l = s ? `${s} ${u}` : u;
      t.widthOfTextAtSize(l, r) <= n ? s = l : (s && o++, s = u);
    }
    s && o++;
  }
  return Math.max(1, o);
}
function Xd(e, t, r, n, o, i) {
  let a = r;
  for (; a > n; ) {
    if (vl(e, t, a, o) <= i) return a;
    a -= 0.5;
  }
  return n;
}
function Xg(e, t, r, n, o, i) {
  let a = Xd(t.reportTitle, i, 16, 9, n, 2), s = a * 1.3, l = vl(t.reportTitle, i, a, n) * s;
  L(e.page, t.reportTitle, {
    x: e.margins.left,
    y: r,
    font: i,
    size: a,
    maxWidth: n,
    lineHeight: s
  });
  let f = r - l - 4, c = Xd(t.hotelName, i, 11, 7, n, 2), d = c * 1.3, h = vl(t.hotelName, i, c, n) * d;
  return L(e.page, t.hotelName, {
    x: e.margins.left,
    y: f,
    font: i,
    size: c,
    maxWidth: n,
    lineHeight: d
  }), f - h;
}
function Zg(e, t, r, n, o, i) {
  let a = n * 0.22, s = (n - a) / 3, u = [
    { width: a },
    { width: s, align: "right", headerAlign: "center" },
    { width: s, align: "right", headerAlign: "center" },
    { width: s, align: "right", headerAlign: "center" }
  ], l = [
    { text: "Item", bold: !0, align: "center" },
    { text: "No. of Days Since Last Seen", colSpan: 2, align: "center", bold: !0 },
    { text: "Total", bold: !0, align: "center" }
  ], f = [
    { text: "" },
    { text: "31 - 60", align: "left", bold: !0 },
    { text: "> 60", align: "left", bold: !0 },
    { text: "" }
  ], c = [];
  if (!t.items.length)
    c.push({
      cells: [{ text: "No items provided.", colSpan: 4, align: "center" }],
      minHeight: 32
    });
  else {
    let p = "";
    for (let h of t.items)
      h.customer !== p && (p = h.customer, c.push({
        cells: [{ text: `Customer: ${h.customer}`, colSpan: 4, bold: !0 }],
        minHeight: 20
      })), c.push({
        cells: [
          { text: h.item },
          { text: ke(h.days31to60), align: "right" },
          { text: ke(h.days60plus), align: "right" },
          { text: ke(h.total), align: "right" }
        ]
      });
  }
  return Ze({
    context: e,
    x: e.margins.left,
    y: r,
    columns: u,
    headerRows: [l, f],
    rows: c,
    font: o,
    boldFont: i,
    fontSize: 9,
    headerFontSize: 8.5,
    rowMinHeight: 28,
    headerMinHeight: 20,
    repeatHeader: !0
  }).y;
}

// src/generators/generateLinenDeliveryOrders.ts
var Yg = "Linen Delivery Order", Qg = [
  { width: 65, headerAlign: "center" },
  { width: 92 },
  { width: 125 },
  { width: 55, align: "right", headerAlign: "right" },
  { width: 62, align: "right", headerAlign: "right" },
  { width: 55, align: "right", headerAlign: "right" },
  { width: 122 },
  { width: 90 },
  { width: 105 }
], Jg = [
  "D.O Date",
  "D.O. Number",
  "Customer",
  "Quantity",
  "Trolley Qty",
  "Weight",
  "Delivered Date",
  "Department",
  "Driver"
];
async function _g(e) {
  let t = await he.create(), r = await t.embedFont(se.Helvetica), n = await t.embedFont(se.HelveticaBold), o = [Fe.A4[1], Fe.A4[0]], i = { top: 36, right: 24, bottom: 32, left: 24 }, a = {
    pdfDoc: t,
    page: t.addPage(o),
    pageSize: o,
    margins: i
  }, s = o[0] - i.left - i.right, u = o[1] - i.top;
  L(a.page, Yg, {
    x: i.left,
    y: u,
    font: n,
    size: 16,
    maxWidth: s * 0.6
  }), L(a.page, j(e.hotelName), {
    x: i.left,
    y: u - 21,
    font: n,
    size: 11,
    maxWidth: s * 0.6
  }), L(a.page, `From ${j(e.from)} To ${j(e.to)}`, {
    x: i.left,
    y: u - 37,
    font: r,
    size: 9,
    maxWidth: s * 0.6
  }), L(a.page, `Generated On ${Nt(e.generatedOn)}`, {
    x: i.left,
    y: u,
    font: r,
    size: 8,
    maxWidth: s,
    align: "right"
  });
  let l = e.orders.length ? e.orders.map((f) => ({
    cells: [
      j(f.doDate),
      j(f.doNumber),
      j(f.customer),
      { text: j(f.quantity), align: "right" },
      { text: j(f.trolleyQty), align: "right" },
      { text: j(f.weight), align: "right" },
      j(f.deliveredDate),
      j(f.department),
      j(f.driver)
    ]
  })) : [
    {
      cells: [{ text: "No linen delivery orders provided.", colSpan: 9, align: "center" }],
      minHeight: 32
    }
  ];
  return Ze({
    context: a,
    x: i.left,
    y: u - 52,
    columns: Qg,
    headerRows: [Jg],
    rows: l,
    font: r,
    boldFont: n,
    fontSize: 7.5,
    headerFontSize: 7.5,
    rowMinHeight: 28,
    headerMinHeight: 24,
    padding: 4,
    repeatHeader: !0
  }), t.save();
}

// src/generators/generateRewashReport.ts
var Zd = {
  reportTitle: "Daily Linen Delivery Report",
  currencySymbol: "$"
}, $g = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Yd(e) {
  let t = me(e.quantity), r = Te(e.unitPrice), n = Te(e.totalValue) === null ? null : kt(e.totalValue);
  return {
    description: j(e.description),
    department: j(e.department),
    quantity: t,
    unitPrice: r,
    totalValue: n
  };
}
function ey(e = {}) {
  let t = at(e.orders).map((i) => ({
    doNumber: j(i.doNumber),
    quantity: me(i.quantity),
    totalValue: kt(i.totalValue)
  })), r = at(e.items).map(Yd), n = at(e.rewashItems).map(Yd), o = e.totals ?? {};
  return {
    reportTitle: e.reportTitle ?? Zd.reportTitle,
    hotelName: j(e.hotelName),
    date: Be(e.date),
    generatedOn: Nt(e.generatedOn),
    currency: e.currencySymbol ?? Zd.currencySymbol,
    orders: t,
    items: r,
    rewashItems: n,
    totals: {
      totalOrders: Te(o.totalOrders),
      totalQty: Te(o.totalQty),
      totalValue: Te(o.totalValue),
      ordersTotalQty: Te(o.ordersTotalQty),
      ordersTotalValue: Te(o.ordersTotalValue),
      itemsTotalQty: Te(o.itemsTotalQty),
      itemsTotalValue: Te(o.itemsTotalValue),
      rewashTotalQty: Te(o.rewashTotalQty),
      rewashTotalValue: Te(o.rewashTotalValue)
    }
  };
}
async function ty(e) {
  let t = ey(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = [Fe.A4[1], Fe.A4[0]], a = { top: 40, right: 40, bottom: 40, left: 40 }, s = {
    pdfDoc: r,
    page: r.addPage(i),
    pageSize: i,
    margins: a
  }, u = i[0] - a.left - a.right, l = { regular: n, bold: o }, f = t.currency, c = i[1] - a.top;
  c = ny(s, t, c, u, l), c = gn(s, "Summary", c - 18, u, l, !1), c = Ze({
    context: s,
    x: a.left,
    y: c - 4,
    columns: [
      { width: u * 0.25, align: "center", headerAlign: "center" },
      { width: u * 0.25, align: "center", headerAlign: "center" },
      { width: u * 0.5, align: "center", headerAlign: "center" }
    ],
    headerRows: [[
      { text: "Total Orders", bold: !1 },
      { text: "Total Quantity", bold: !1 },
      { text: `Total Order Amount (${f})`, bold: !1 }
    ]],
    rows: [{
      cells: [
        Da(t.totals.totalOrders),
        Da(t.totals.totalQty),
        gl(t.totals.totalValue)
      ]
    }],
    font: n,
    boldFont: o,
    fontSize: 9,
    headerFontSize: 9,
    rowMinHeight: 24,
    headerMinHeight: 18
  }).y, c = gn(s, "Orders", c - 22, u, l, !0), c = yi(s, {
    y: c - 8,
    contentWidth: u,
    fonts: l,
    columns: [
      { label: "Order No.", weight: 0.45, align: "left" },
      { label: "Quantity", weight: 0.15, align: "right" },
      { label: `Amount (${f}) (Exclude Tax)`, weight: 0.4, align: "right" }
    ],
    rows: t.orders.map((g) => [g.doNumber, gt(g.quantity), st(g.totalValue)]),
    totalRow: t.orders.length ? [
      "Total",
      Da(t.totals.ordersTotalQty),
      gl(t.totals.ordersTotalValue)
    ] : void 0,
    emptyText: "No orders."
  });
  let d = [
    { label: "Description", weight: 0.38, align: "left" },
    { label: "Department", weight: 0.25, align: "left" },
    { label: "Quantity", weight: 0.11, align: "right" },
    { label: `Unit Price (${f})`, weight: 0.13, align: "right" },
    { label: `Amount (${f})`, weight: 0.13, align: "right" }
  ], p = (g) => g.map((b) => [
    b.description,
    b.department,
    gt(b.quantity),
    b.unitPrice === null ? we : b.unitPrice === 0 ? "-" : st(b.unitPrice),
    b.totalValue === null ? we : b.totalValue === 0 ? "-" : st(b.totalValue)
  ]), h = (g, b, y) => g.length ? ["Total", "", Da(b), "-", y ? gl(y) : "-"] : void 0;
  return c = gn(s, "Items", c - 22, u, l, !0), c = yi(s, {
    y: c - 8,
    contentWidth: u,
    fonts: l,
    columns: d,
    rows: p(t.items),
    totalRow: h(t.items, t.totals.itemsTotalQty, t.totals.itemsTotalValue),
    emptyText: "No items."
  }), c = gn(s, "Rewash Items", c - 22, u, l, !0), yi(s, {
    y: c - 8,
    contentWidth: u,
    fonts: l,
    columns: d,
    rows: p(t.rewashItems),
    totalRow: h(t.rewashItems, t.totals.rewashTotalQty, t.totals.rewashTotalValue),
    emptyText: "No rewash items."
  }), r.save();
}
var Da = (e) => e === null ? we : gt(e), gl = (e) => e === null ? we : st(e);
function ry(e) {
  return e ? `${e.getDate()} ${$g[e.getMonth()]} ${e.getFullYear()}` : we;
}
function ny(e, t, r, n, o) {
  let i = e.margins.left + 6, a = 160, s = i + a, u = `Generated On ${t.generatedOn}`, l = o.regular.widthOfTextAtSize(u, 10), f = n - a - l - 30;
  L(e.page, `${t.reportTitle}:`, {
    x: i,
    y: r,
    font: o.regular,
    size: 10,
    maxWidth: a - 6
  });
  let c = L(e.page, ry(t.date), {
    x: s,
    y: r,
    font: o.bold,
    size: 10,
    maxWidth: f
  });
  L(e.page, u, {
    x: e.margins.left,
    y: r,
    font: o.regular,
    size: 10,
    maxWidth: n,
    align: "right"
  });
  let d = yl(`${t.reportTitle}:`, o.regular, 10, a - 6).length, p = Math.min(c, r - d * 13) - 10;
  return L(e.page, "Hotel:", {
    x: i,
    y: p - 2,
    font: o.regular,
    size: 10
  }), L(e.page, t.hotelName, {
    x: s,
    y: p,
    font: o.bold,
    size: 14,
    maxWidth: n - a
  });
}
function gn(e, t, r, n, o, i) {
  let a = He(e, r, 80), s = L(e.page, t, {
    x: e.margins.left,
    y: a.y,
    font: o.bold,
    size: 9
  });
  return i ? (je(e.page, {
    startX: e.margins.left,
    startY: s - 4,
    endX: e.margins.left + n,
    endY: s - 4,
    thickness: 0.75
  }), s - 4) : s;
}
function yi(e, t) {
  let { fonts: r, columns: n } = t, o = 10, i = e.margins.left + o, a = t.contentWidth - o, s = 9, u = 11, l = 4, f = 8, c = n.map((D) => D.weight * a), d = (D, S) => Math.max(
    ...D.map((x, P) => yl(x, S, s, c[P] - l * 2).length)
  ) * u + f * 2, p = (D, S, x, P) => {
    let C = i;
    D.forEach((T, A) => {
      let z = yl(T, P, s, c[A] - l * 2), O = S - (x - z.length * u) / 2;
      L(e.page, T, {
        x: C + l,
        y: O + (u - s) / 2,
        font: P,
        size: s,
        lineHeight: u,
        maxWidth: c[A] - l * 2,
        align: n[A].align
      }), C += c[A];
    });
  }, h = n.map((D) => D.label), g = d(h, r.regular) - 2, b = (D) => {
    je(e.page, { startX: i, startY: D, endX: i + a, endY: D, thickness: 0.75 }), p(h, D, g, r.regular);
    let S = D - g;
    return je(e.page, { startX: i, startY: S, endX: i + a, endY: S, thickness: 0.75 }), S;
  }, y = He(e, t.y, g + 30).y;
  y = b(y);
  let w = t.rows.length ? t.rows : [];
  if (w.forEach((D) => {
    let S = d(D, r.regular);
    y - S < e.margins.bottom && (e.page = e.pdfDoc.addPage(e.pageSize), y = b(e.pageSize[1] - e.margins.top)), p(D, y, S, r.regular), y -= S;
  }), w.length || (L(e.page, t.emptyText, {
    x: i,
    y: y - (28 - s) / 2,
    font: r.regular,
    size: s,
    maxWidth: a,
    align: "center"
  }), y -= 28), t.totalRow) {
    let D = d(t.totalRow, r.bold) - 4;
    y - D - 4 < e.margins.bottom && (e.page = e.pdfDoc.addPage(e.pageSize), y = b(e.pageSize[1] - e.margins.top)), y -= 4, je(e.page, { startX: i, startY: y, endX: i + a, endY: y, thickness: 1.5 }), p(t.totalRow, y, D, r.bold), y -= D;
  }
  return y;
}
function yl(e, t, r, n) {
  let o = [];
  return yt(e).split(`
`).forEach((i) => {
    let a = "";
    i.split(/\s+/).forEach((s) => {
      let u = a ? `${a} ${s}` : s;
      if (t.widthOfTextAtSize(u, r) <= n) {
        a = u;
        return;
      }
      a && o.push(a), a = "", [...s].forEach((l) => {
        a && t.widthOfTextAtSize(a + l, r) > n ? (o.push(a), a = l) : a += l;
      });
    }), o.push(a);
  }), o.length ? o : [""];
}

// src/generators/generateWeightSummaryReport.ts
var oy = {
  reportTitle: "Weight Summary Report"
};
function iy(e) {
  let t = Be(e);
  if (!t) return we;
  let r = String(t.getDate()).padStart(2, "0"), n = String(t.getMonth() + 1).padStart(2, "0");
  return `${r}/${n}/${t.getFullYear()}`;
}
function ay(e = {}) {
  let t = at(e.items).map((r) => ({
    date: iy(r.date),
    doNumber: j(r.doNumber),
    customer: j(r.customer),
    deliveredBy: j(r.deliveredBy),
    plNumber: j(r.plNumber),
    trolley: j(r.trolley),
    weightIncTrolley: Te(r.weightIncTrolley),
    weight: Te(r.weight)
  }));
  return {
    reportTitle: e.reportTitle ?? oy.reportTitle,
    driver: j(e.driver),
    from: Be(e.period?.from),
    to: Be(e.period?.to),
    generatedOn: Nt(e.generatedOn),
    items: t,
    totalGrossWeight: Te(e.totalGrossWeight)
  };
}
var bl = (e) => e === null ? we : ke(e);
async function sy(e) {
  let t = ay(e), r = await he.create(), n = await r.embedFont(se.Helvetica), o = await r.embedFont(se.HelveticaBold), i = [Fe.A4[1], Fe.A4[0]], a = { top: 32, right: 32, bottom: 32, left: 32 }, s = {
    pdfDoc: r,
    page: r.addPage(i),
    pageSize: i,
    margins: a
  }, u = i[0] - a.left - a.right, l = i[1] - a.top;
  return l = ly(s, t, l, u, n, o), uy(s, t, l - 14, u, n, o), r.save();
}
function ly(e, t, r, n, o, i) {
  let a = e.margins.left;
  L(e.page, `Generated On ${t.generatedOn}`, {
    x: a,
    y: r - 4,
    font: o,
    size: 8,
    maxWidth: n,
    align: "right"
  });
  let s = L(e.page, t.reportTitle, {
    x: a,
    y: r,
    font: i,
    size: 17,
    maxWidth: n * 0.7
  }), u = L(e.page, t.driver, {
    x: a,
    y: s - 10,
    font: i,
    size: 10,
    maxWidth: n
  });
  return L(
    e.page,
    `From ${fr(t.from)} To ${fr(t.to)}`,
    {
      x: a,
      y: u - 2,
      font: i,
      size: 7.5,
      maxWidth: n
    }
  );
}
var xl = [
  { label: "D.O. Date", weight: 0.08, align: "left" },
  { label: "D.O. Number", weight: 0.1, align: "left" },
  { label: "Customer", weight: 0.31, align: "left" },
  { label: "Delivered By", weight: 0.08, align: "left" },
  { label: "P.L. Number", weight: 0.1, align: "left" },
  { label: "Trolley", weight: 0.11, align: "left" },
  { label: "Weight (inc. Trolley)", weight: 0.13, align: "right" },
  { label: "Weight (kg)", weight: 0.09, align: "right" }
];
function uy(e, t, r, n, o, i) {
  let a = e.margins.left, s = 7.5, u = 9.5, l = 4, f = 5.5, c = xl.map((x) => x.weight * n), d = (x, P) => Math.max(
    ...x.map((C, T) => Qd(C, P, s, c[T] - l * 2).length)
  ) * u + f * 2, p = (x, P, C, T) => {
    let A = a;
    x.forEach((z, O) => {
      let I = Qd(z, T, s, c[O] - l * 2).length, U = P - (C - I * u) / 2;
      L(e.page, z, {
        x: A + l,
        y: U + (u - s) / 2,
        font: T,
        size: s,
        lineHeight: u,
        maxWidth: c[O] - l * 2,
        align: xl[O].align
      }), A += c[O];
    });
  }, h = xl.map((x) => x.label), g = d(h, o), b = (x) => (je(e.page, {
    startX: a,
    startY: x,
    endX: a + n,
    endY: x,
    thickness: 0.75
  }), p(h, x, g, o), x - g), y = () => (e.page = e.pdfDoc.addPage(e.pageSize), b(e.pageSize[1] - e.margins.top)), w = b(r);
  t.items.forEach((x) => {
    let P = [
      x.date,
      x.doNumber,
      x.customer,
      x.deliveredBy,
      x.plNumber,
      x.trolley,
      bl(x.weightIncTrolley),
      bl(x.weight)
    ], C = d(P, o);
    w - C < e.margins.bottom && (w = y()), p(P, w, C, o), w -= C;
  }), t.items.length || (L(e.page, "No deliveries in this period.", {
    x: a,
    y: w - 8,
    font: o,
    size: s,
    maxWidth: n,
    align: "center"
  }), w -= 26);
  let D = [
    "Total",
    "",
    "",
    "",
    "",
    "",
    "",
    bl(t.totalGrossWeight)
  ], S = d(D, i);
  return w - S - 2 < e.margins.bottom && (w = y()), w -= 2, je(e.page, {
    startX: a,
    startY: w,
    endX: a + n,
    endY: w,
    thickness: 1.25
  }), p(D, w, S, i), w - S;
}
function Qd(e, t, r, n) {
  let o = [];
  return yt(e).split(`
`).forEach((i) => {
    let a = "";
    i.split(/\s+/).forEach((s) => {
      let u = a ? `${a} ${s}` : s;
      if (t.widthOfTextAtSize(u, r) <= n) {
        a = u;
        return;
      }
      a && o.push(a), a = "", [...s].forEach((l) => {
        a && t.widthOfTextAtSize(a + l, r) > n ? (o.push(a), a = l) : a += l;
      });
    }), o.push(a);
  }), o.length ? o : [""];
}

// src/utils/dayGrid.ts
var xi = 24, Pa = 24, jr = 40, fy = 14, cy = 8, yn = 20, bn = 110, Wr = 42, bi = 34, Ta = (e = []) => (t) => e.map((r, n) => me(t?.[n])), Ra = (e = []) => `From ${fr(e[0])} To ${fr(e[e.length - 1])}`;
function Ca(e) {
  let t = Be(e);
  return t ? `${t.getDate()}-${hl[t.getMonth()]}-${String(t.getFullYear()).slice(-2)}` : we;
}
async function Aa(e) {
  let t = await he.create(), r = {
    regular: await t.embedFont(se.Helvetica),
    bold: await t.embedFont(se.HelveticaBold)
  }, n = [Fe.A4[1], Fe.A4[0]], o = (n[0] - xi * 2 - yn - bn - Wr - bi) / Math.max(e.dayLabels.length, 1), i = t.addPage(n), a = dy(i, e, n, r), s = e.rows.length * 2 + e.totalLines.length, u = Math.min(
    fy,
    Math.max(cy, (a - jr - Pa) / s)
  ), l = { dayWidth: o, rowHeight: u, fontSize: Math.min(7.5, u - 3) };
  a = Jd(i, e, a, l, r);
  let f = () => {
    i = t.addPage(n), a = Jd(i, e, n[1] - Pa, l, r);
  }, c = (d) => a - d > Pa - 0.01;
  for (let [d, p] of e.rows.entries())
    c(u * 2) || f(), hy(i, p, d + 1, a, l, r), a -= u * 2;
  return c(u * e.totalLines.length) || f(), py(i, e, a, l, r), t.save();
}
function dy(e, t, r, n) {
  let o = r[1] - Pa;
  return [
    { text: t.reportTitle, size: 16 },
    { text: t.hotelName, size: 11 },
    { text: t.periodText, size: 11 }
  ].forEach(({ text: i, size: a }) => {
    i && (e.drawText(yt(i), { x: xi, y: o - a, size: a, font: n.bold }), o -= a * 1.3 + 4);
  }), o - 8;
}
function ct(e, t, r, n, o, i, a) {
  e.drawRectangle({
    x: t,
    y: r - o,
    width: n,
    height: o,
    borderColor: cr,
    borderWidth: 0.75
  });
  let s = yt(i);
  if (!s)
    return;
  let u = a.size;
  for (; u > 4 && a.font.widthOfTextAtSize(s, u) > n - 4; )
    u -= 0.5;
  let l = a.font.widthOfTextAtSize(s, u);
  e.drawText(s, {
    x: t + (n - l) / 2,
    y: r - o / 2 - u * 0.35,
    size: u,
    font: a.font
  });
}
function Jd(e, t, r, n, o) {
  let { dayWidth: i } = n, a = { font: o.bold, size: n.fontSize }, s = xi;
  ct(e, s, r, yn, jr, "NO", a), s += yn, ct(e, s, r, bn, jr, "ITEM", a), s += bn, ct(e, s, r, Wr, jr, "", a), s += Wr;
  let u = Math.min(5.5, i * 0.3);
  return t.dayLabels.forEach((l) => {
    ct(e, s, r, i, jr, "", a), e.drawText(l, {
      x: s + (i + u * 0.7) / 2,
      y: r - jr + 3,
      size: u,
      font: o.bold,
      rotate: q(90)
    }), s += i;
  }), ct(e, s, r, bi, jr, "TOTAL", a), r - jr;
}
function hy(e, t, r, n, o, i) {
  let { dayWidth: a, rowHeight: s, fontSize: u } = o, l = { font: i.regular, size: u }, f = { font: i.bold, size: u }, c = xi;
  ct(e, c, n, yn, s * 2, r, l), c += yn, ct(e, c, n, bn, s * 2, t.item, l), c += bn, t.lines.forEach((d, p) => {
    let h = n - s * p, g = c;
    ct(e, g, h, Wr, s, d.label, f), g += Wr, d.values.forEach((b) => {
      ct(e, g, h, a, s, b || "", l), g += a;
    }), t.total === void 0 && ct(e, g, h, bi, s, d.total ?? "", f);
  }), t.total !== void 0 && ct(e, c + Wr + a * t.lines[0].values.length, n, bi, s * 2, t.total, {
    font: i.bold,
    size: u + 1.5
  });
}
function py(e, t, r, n, o) {
  let { dayWidth: i, rowHeight: a } = n, s = { font: o.bold, size: n.fontSize };
  t.totalLines.forEach((u, l) => {
    let f = r - a * l, c = xi;
    ct(e, c, f, yn + bn + Wr, a, u.label, s), c += yn + bn + Wr, u.values.forEach((d) => {
      ct(e, c, f, i, a, d, s), c += i;
    }), ct(e, c, f, bi, a, u.total, s);
  });
}

// src/generators/generateQcReport.ts
function _d(e = {}) {
  let t = Ta(e.days);
  return {
    reportTitle: e.reportTitle ?? "LC TORN & DISCARD",
    periodText: Ra(e.days),
    dayLabels: (e.days ?? []).map(Ca),
    rows: (e.items ?? []).map((r) => ({
      item: j(r.item),
      lines: [
        { label: "TORN", values: t(r.torn) },
        { label: "DISCARD", values: t(r.discard) }
      ],
      total: me(r.total)
    })),
    totalLines: [{ label: "TOTAL", values: t(e.totalPerDay), total: me(e.total) }]
  };
}
var my = (e = {}) => Aa(_d(e));

// src/generators/generateLinenMovementReport.ts
function $d(e = {}) {
  let t = Ta(e.days);
  return {
    reportTitle: e.reportTitle ?? "LINEN MOVEMENT",
    hotelName: j(e.hotelName),
    periodText: Ra(e.days),
    dayLabels: (e.days ?? []).map(Ca),
    rows: (e.items ?? []).map((r) => ({
      item: j(r.item),
      lines: [
        { label: "COLLECTED", values: t(r.collected), total: me(r.totalCollected) },
        { label: "DELIVERED", values: t(r.delivered), total: me(r.totalDelivered) }
      ]
    })),
    totalLines: [
      { label: "TOTAL COLLECTED", values: t(e.collectedPerDay), total: me(e.totalCollected) },
      { label: "TOTAL DELIVERED", values: t(e.deliveredPerDay), total: me(e.totalDelivered) }
    ]
  };
}
var vy = (e = {}) => Aa($d(e));

// src/generators/generateInventoryReport.ts
var eh = [
  {
    title: "Linen",
    dataField: "linen",
    totalField: "linenTotal",
    nameField: "linenType",
    nameWidth: 124,
    headers: ["Linen Type", "Total", "At Customer", "Processing", "Stored", "Delivery", "Forfeited"],
    counts: ["total", "customer", "processing", "stored", "delivery", "forfeited"],
    emptyText: "No linen.",
    // Printed under the table so the reader knows what Total adds up
    note: "Total = At Customer + Processing + Stored + Delivery. Forfeited is not in Total."
  },
  {
    title: "Trolleys",
    dataField: "trolleys",
    totalField: "trolleyTotal",
    nameField: "kind",
    nameWidth: 124,
    headers: ["Kind", "Total", "At Customer", "Pick-up", "Processing", "Stored", "Delivery"],
    counts: ["total", "customer", "pickUp", "processing", "stored", "delivery"],
    emptyText: "No trolleys.",
    note: "Total = At Customer + Pick-up + Processing + Stored + Delivery."
  },
  {
    title: "At Customer",
    dataField: "customers",
    totalField: "customerTotal",
    nameField: "customer",
    nameWidth: 283,
    headers: ["Customer", "Linen", "Trolleys"],
    counts: ["linen", "trolleys"],
    emptyText: "No linen or trolleys at customers.",
    note: void 0
  }
], gy = (e) => {
  let t = Te(e);
  return t === null ? we : ke(t);
};
async function yy(e = {}) {
  let t = await he.create(), r = await t.embedFont(se.Helvetica), n = await t.embedFont(se.HelveticaBold), o = Fe.A4, i = { top: 40, right: 36, bottom: 40, left: 36 }, a = { pdfDoc: t, page: t.addPage(o), pageSize: o, margins: i }, s = o[0] - i.left - i.right, u = o[1] - i.top;
  u = L(a.page, e.reportTitle ?? "Linen & Trolley Inventory", {
    x: i.left,
    y: u,
    font: n,
    size: 16,
    maxWidth: s
  }), u = L(a.page, `As at ${Nt(e.generatedOn)}`, {
    x: i.left,
    y: u - 4,
    font: r,
    size: 9,
    maxWidth: s
  }), je(a.page, { startX: i.left, startY: u - 8, endX: i.left + s, endY: u - 8, thickness: 1.4 }), u -= 8;
  let l = (c, d) => [
    { width: d },
    ...Array.from({ length: c - 1 }, () => ({
      width: (s - d) / (c - 1),
      align: "right",
      headerAlign: "right"
    }))
  ], f = (c) => {
    let d = e, p = d[c.dataField] ?? [], h = (y) => c.counts.map((w) => ({ text: gy(y[w]), bold: w === "total" || void 0 })), g = p.length ? [
      ...p.map((y) => ({ cells: [j(y[c.nameField]), ...h(y)] })),
      { cells: ["Total", ...h(d[c.totalField] ?? {})], bold: !0 }
    ] : [{ cells: [{ text: c.emptyText, colSpan: c.headers.length, align: "center" }], minHeight: 28 }], b = ro(a, c.title, u - 16, { font: n });
    u = Ze({
      context: a,
      x: i.left,
      y: b.y,
      columns: l(c.headers.length, c.nameWidth),
      headerRows: [[...c.headers]],
      rows: g,
      font: r,
      boldFont: n,
      fontSize: 8.5,
      headerFontSize: 8,
      rowMinHeight: 20
    }).y, c.note && (u = L(a.page, c.note, { x: i.left, y: He(a, u - 4, 11).y, font: r, size: 8, maxWidth: s }));
  };
  return eh.forEach(f), t.save();
}

// src/generators/generateCollectionOrderReport.ts
var ka = {
  reportTitle: "Collection Order",
  itemsTitle: "Items",
  rewashItemsTitle: "Rewash Items",
  signatureLabel: "Signature"
}, th = (e) => e === null ? we : gt(e), Oa = (e) => String(e).padStart(2, "0");
function by(e) {
  let t = Be(e);
  return t ? `${Oa(t.getDate())}/${Oa(t.getMonth() + 1)}/${t.getFullYear()} ${Oa(t.getHours())}:${Oa(t.getMinutes())}` : we;
}
function rh(e) {
  return {
    item: j(e.name ?? e.description),
    department: j(e.department),
    quantity: Te(e.quantity),
    remarks: e.remarks ?? ""
  };
}
function xy(e = {}) {
  return {
    reportTitle: e.reportTitle ?? ka.reportTitle,
    orderNumber: j(e.orderNumber),
    hotelName: j(e.hotelName),
    generatedOn: Nt(e.generatedOn),
    createdDate: by(e.createdDate),
    createdBy: j(e.createdBy),
    quantity: Te(e.quantity),
    itemsTitle: e.itemsTitle ?? ka.itemsTitle,
    items: at(e.items).map(rh),
    rewashItems: at(e.rewashItems).map(rh),
    signature: {
      label: e.signature?.label ?? ka.signatureLabel,
      name: e.signature?.name ?? "",
      image: e.signature?.image
    }
  };
}
async function Fy(e) {
  let t = xy(e), r = await he.create(), n = {
    regular: await r.embedFont(se.Helvetica),
    bold: await r.embedFont(se.HelveticaBold)
  }, o = [Fe.A4[1], Fe.A4[0]], i = { top: 40, right: 40, bottom: 40, left: 40 }, a = { pdfDoc: r, page: r.addPage(o), pageSize: o, margins: i }, s = o[0] - i.left - i.right, u = o[1] - i.top;
  u = wy(a, t, u, s, n), u = gn(a, "Summary", u - 18, s, n, !1);
  let l = s / 3;
  u = Ze({
    context: a,
    x: i.left,
    y: u - 4,
    columns: Array.from({ length: 3 }, () => ({ width: l, align: "center", headerAlign: "center" })),
    headerRows: [[
      { text: "Created Date", bold: !1 },
      { text: "Created By", bold: !1 },
      { text: "Quantity", bold: !1 }
    ]],
    rows: [{
      cells: [
        t.createdDate,
        t.createdBy,
        th(t.quantity)
      ]
    }],
    font: n.regular,
    boldFont: n.bold,
    fontSize: 9,
    headerFontSize: 9,
    rowMinHeight: 24,
    headerMinHeight: 18
  }).y;
  let f = [
    { label: "Item", weight: 0.35, align: "left" },
    { label: "Department", weight: 0.25, align: "left" },
    { label: "Quantity", weight: 0.1, align: "center" },
    { label: "Remarks", weight: 0.3, align: "left" }
  ], c = (d, p) => {
    u = gn(a, d, u - 22, s, n, !0), u = yi(a, {
      y: u - 8,
      contentWidth: s,
      fonts: n,
      columns: f,
      rows: p.map((h) => [h.item, h.department, th(h.quantity), h.remarks]),
      emptyText: "No items."
    });
  };
  return (t.items.length || !t.rewashItems.length) && c(t.itemsTitle, t.items), t.rewashItems.length && c(ka.rewashItemsTitle, t.rewashItems), await Dy(a, t, u - 30, n), r.save();
}
function wy(e, t, r, n, o) {
  let i = e.margins.left + 6, a = 160, s = i + a, u = `Generated On ${t.generatedOn}`, l = o.regular.widthOfTextAtSize(u, 10);
  L(e.page, `${t.reportTitle}:`, {
    x: i,
    y: r,
    font: o.regular,
    size: 10,
    maxWidth: a - 6
  });
  let f = L(e.page, t.orderNumber, {
    x: s,
    y: r,
    font: o.bold,
    size: 10,
    maxWidth: n - a - l - 30
  });
  L(e.page, u, {
    x: e.margins.left,
    y: r,
    font: o.regular,
    size: 10,
    maxWidth: n,
    align: "right"
  });
  let c = f - 10;
  return L(e.page, "Hotel:", { x: i, y: c - 2, font: o.regular, size: 10 }), L(e.page, t.hotelName, {
    x: s,
    y: c,
    font: o.bold,
    size: 14,
    maxWidth: n - a
  });
}
async function Sy(e, t) {
  if (!t) return null;
  try {
    return t.startsWith("data:image/jpeg") || t.startsWith("data:image/jpg") || t.startsWith("/9j/") ? await e.embedJpg(t) : await e.embedPng(t);
  } catch {
    return null;
  }
}
async function Dy(e, t, r, n) {
  let a = e.margins.left + 6, u = He(e, r, 90).y - 50, l = await Sy(e.pdfDoc, t.signature.image);
  if (l) {
    let c = l.scaleToFit(180, 46);
    e.page.drawImage(l, { x: a, y: u + 2, width: c.width, height: c.height });
  }
  je(e.page, { startX: a, startY: u, endX: a + 180, endY: u, thickness: 0.75 });
  let f = L(e.page, t.signature.label, {
    x: a,
    y: u - 4,
    font: n.regular,
    size: 9,
    maxWidth: 180
  });
  t.signature.name && L(e.page, t.signature.name, { x: a, y: f, font: n.bold, size: 9, maxWidth: 180 });
}

// src/utils/browser.ts
function Py(e) {
  let t = new Blob([nh(e)], { type: "application/pdf" }), r = URL.createObjectURL(t);
  window.open(r, "_blank", "noopener,noreferrer");
}
function Ty(e, t) {
  let r = new Blob([nh(e)], { type: "application/pdf" }), n = URL.createObjectURL(r), o = document.createElement("a");
  o.href = n, o.download = t, o.click(), URL.revokeObjectURL(n);
}
function nh(e) {
  let t = new ArrayBuffer(e.byteLength);
  return new Uint8Array(t).set(e), t;
}
export {
  eh as INVENTORY_TABLES,
  we as NOT_AVAILABLE,
  hg as countWrappedLines,
  mh as createCollectionOrderData,
  dh as createDailyReportData,
  vh as createDeliveryOrderData,
  ch as createNonMovementReportData,
  Fh as createQcReportData,
  hh as createRewashReportData,
  gh as createSummaryReportData,
  ph as createWeightSummaryReportData,
  Ty as downloadPdf,
  ve as extractObject,
  Fy as generateCollectionOrderReportPdf,
  Ug as generateDailyReportPdf,
  gg as generateDeliveryOrderPdf,
  yy as generateInventoryReportPdf,
  _g as generateLinenDeliveryOrdersPdf,
  vy as generateLinenMovementReportPdf,
  Gg as generateNonMovementReportPdf,
  my as generateQcReportPdf,
  ty as generateRewashReportPdf,
  Sg as generateSummaryReportPdf,
  sy as generateWeightSummaryReportPdf,
  $d as linenMovementDayGrid,
  pg as measureTextWidth,
  Py as openPdfInNewTab,
  _d as qcDayGrid,
  Ba as resolveField,
  j as textOrNotAvailable
};
