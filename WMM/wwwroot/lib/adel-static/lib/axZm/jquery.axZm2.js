(function (a) {
    var pf, qf;
    function U() {
        return a.axZm && a.axZm.js ? !0 : !1
    }
    function hj() {
        return a.axZm.icon + "broken_image.png"
    }
    function rl(b) {
        return a.zoomCache && a.zoomCache.err && a.zoomCache.err[b] ? hj() : b
    }
    function fc(a) {
        if ("object" == typeof window.console)
            try {
                x && t(a) && (a = JSON.stringify(a)),
                    console.log(a)
            } catch (c) { }
    }
    function Lc() {
        return a.axZm && a.axZm.fsi && "window" == a.axZm.fullScreenRel
    }
    function Hn() {
        return a.axZm && a.axZm.fullScreenRel && -1 != a.axZm.fullScreenRel.indexOf("fancy")
    }
    function ta() {
        return a.axZm && a.axZm.spinMod
    }
    function sc() {
        return a.axZm && a.axZm.spinPreloading
    }
    function bd(b, c) {
        c || (c = a.axZm.lang);
        return t(b) ? b[c] ? b[c] : b["default"] ? b["default"] : b.en ? b.en : "" : b
    }
    function sl() {
        return window.fullScreen || document.webkitIsFullScreen || document.fullscreenElement || document.mozFullScreenElement || document.webkitFullscreenElement ? !0 : !1
    }
    function In(a) {
        return "string" == typeof a ? a.replace(/&#34;/g, '"') : ""
    }
    function ye(a) {
        return Math.log(a) / Math.log(2)
    }
    function Jn() {
        ij = !0
    }
    function Kn() {
        ij = !1
    }
    function Nh() {
        return x && "android" != D.name && jj
    }
    function tl() {
        return a.axZm.zmData || a.axZm.zoomWIDTH
    }
    function Ln(a) {
        return "string" === typeof a || a instanceof String
    }
    function Ub() {
        if (U() && a.axZm.userFunc) {
            if (!t(a.axZm.userFunc.onZoomSpinPanOnce)) {
                var b = a.axZm.userFunc.onZoomSpinPanOnce;
                if (K(b))
                    a.axZm.userFunc.onZoomSpinPanOnce = {},
                        a.axZm.userFunc.onZoomSpinPanOnce[za(1)] = b;
                else
                    return
            }
            tc(a.axZm.userFunc.onZoomSpinPanOnce) || a.each(a.axZm.userFunc.onZoomSpinPanOnce, function (b, d) {
                K(d) && (d(),
                    delete a.axZm.userFunc.onZoomSpinPanOnce[b])
            })
        }
    }
    function Mn(a) {
        a()
    }
    function cd() {
        return w(window.pageYOffset || document.documentElement.scrollTop)
    }
    function ul() {
        return w(window.pageXOffset || document.documentElement.scrollLeft)
    }
    function xg() {
        return window.devicePixelRatio && !1 != window.devicePixelRatio && !0 !== window.devicePixelRatio && rf(window.devicePixelRatio) && (Ob(window.devicePixelRatio) || kj(window.devicePixelRatio)) ? parseFloat(window.devicePixelRatio) : 1
    }
    function yg() {
        return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement
    }
    function Nn(a) {
        return a ? (a = a.match(/url\((.*?)\)/)) && a[1] ? (a = yb('"', "", a[1]),
            a = yb("'", "", a)) : !1 : !1
    }
    function Eq(a) {
        for (var c = {}, d = /\+/g, f = /([^&=]+)=?([^&]*)/g, g = a || window.location.search.substring(1); a = f.exec(g);)
            c[decodeURIComponent(a[1].replace(d, " "))] = decodeURIComponent(a[2].replace(d, " "));
        return c
    }
    function Fq(b, c) {
        c = c || [];
        t(b) || (b = Eq(b));
        a.each(c, function (a, c) {
            b[c] && delete b[c]
        });
        return a.param(b)
    }
    function lj() {
        return Fq(a.axZm.parToPass, ["_"])
    }
    function uc(a) {
        a = a.split("&");
        for (var c = {}, d = 0; d < a.length; d++) {
            var f = a[d].split("=");
            c[f[0]] = f[1]
        }
        return c
    }
    function ze() {
        a.axZm.numGA || (a.axZm.numGA = mj(a.axZm.zoomGA))
    }
    function On(a) {
        a = yb(" ", "%20", a);
        a = yb("(", "%28", a);
        return a = yb(")", "%29", a)
    }
    function Oh(a, c, d, f) {
        if (Nh()) {
            a = a || {};
            c = c || {};
            d = d || {};
            var g = {};
            g[ia("transform")] = "";
            g[ia("transition")] = "";
            g[ia("animation-name")] = "";
            g[ia("animation-fill-mode")] = "";
            M && (ca || (a.left || a.top || 0 == a.left || 0 == a.top) && Q.css(g).css(a).css(Sa()));
            M && !f || !c.left && !c.top && 0 != c.left && 0 != c.top || Y.css(g).css(c).css(Sa());
            if (d.left || d.top || 0 == d.left || 0 == d.top)
                G.css(g).css(d).css(Sa()),
                    $ && $.css(g).css(d).css(Sa()),
                    ca && M && Q.css(g).css(d).css(Sa())
        }
    }
    function vl(a, c) {
        c = On(c);
        pa(c, null, function (c) {
            a.attr("src", c).removeAttr("width").removeAttr("height");
            a.parent().removeClass("axZm_loadingThumb")
        })
    }
    function wl(b, c, d, f) {
        b || (b = a.axZm.orgPath);
        return Mc + "?previewDir=" + b + "&previewPic=" + c + "&width=" + d + "&height=" + f + "&qual=" + a.axZm.galleryPicQual
    }
    function Gq(a) {
        a = escape(a);
        return a.replace(/[*+\/@]|%20/g, function (a) {
            switch (a) {
                case "*":
                    a = "%2A";
                    break;
                case "+":
                    a = "%2B";
                    break;
                case "/":
                    a = "%2F";
                    break;
                case "@":
                    a = "%40";
                    break;
                case "%20":
                    a = "+"
            }
            return a
        })
    }
    function Ph() {
        nj && "chrome" == D.name && 0 != G.css("opacity") && G.css("opacity", 0.99999)
    }
    function Hq() {
        var b = D.name;
        "msie" == b && 7 >= D.versionNumber && (a.axZm.emulIE7 = !0);
        return "msie" == b && 6 > D.versionNumber || "opera" == b && 9.5 > D.versionNumber ? !1 : !0
    }
    function Pn() {
        return null !== oj ? oj : "fixed" === a('[data-role="header"]').css("position") == !1 ? oj = !0 : oj = !1
    }
    function Nc() {
        return !Pn() || pj
    }
    function Yd(a, c, d, f) {
        return t(a) ? "str=1&x1=" + a.x1 + "&y1=" + a.y1 + "&x2=" + a.x2 + "&y2=" + a.y2 : "str=1&x1=" + r(a) + "&y1=" + r(c) + "&x2=" + r(d) + "&y2=" + r(f)
    }
    function Iq() {
        var b = [];
        a.each(Qn, function (a, d) {
            "on" == a.substring(0, 2) && b.push(a)
        });
        return b
    }
    function La(b) {
        return a.axZm && a.axZm.userFunc && (K(a.axZm.userFunc[b]) || t(a.axZm.userFunc[b])) ? !0 : !1
    }
    function N(b, c) {
        if (La(b))
            if (c = c || null,
                t(a.axZm.userFunc[b]))
                a.each(a.axZm.userFunc[b], function (a, b) {
                    if (K(b))
                        return b(c);
                    if (t(b))
                        return Rn(b, c)
                });
            else
                return a.axZm.userFunc[b](c)
    }
    function Rn(b, c) {
        t(b) && a.each(b, function (a, b) {
            return t(b) ? Rn(b, c) : b(c)
        })
    }
    function Sn(b, c) {
        var d = {}
            , f = t(b)
            , g = t(c);
        if (f || g) {
            if (!f)
                return c;
            if (!g)
                return b
        } else
            return d;
        a.each(b, function (b, f) {
            if (c[b]) {
                d[b] = {};
                var g = t(f)
                    , m = t(c[b])
                    , n = 0;
                g ? (d[b] = f,
                    n = Jq(f)) : (n = 1,
                        d[b][n] = f);
                m ? a.each(c[b], function (a, c) {
                    d[b][a] ? (n++ ,
                        d[b][n] = c) : d[b][a] = c
                }) : d[b][n + 1] = c[b]
            } else
                d[b] = f
        });
        a.each(c, function (a, b) {
            d[a] || (d[a] = b)
        });
        return d
    }
    function Jq(b) {
        var c = 1;
        a.each(b, function (a, b) {
            c = Math.max(c, Ob(a) ? a : 1)
        });
        return c
    }
    function w(a, c) {
        var d = parseInt(a);
        return c ? d : isNaN(d) || void 0 === d ? 0 : d
    }
    function sf(b) {
        return "string" == a.type(b) ? b.charAt(0).toUpperCase() + b.substr(1) : b
    }
    function Dd() {
        return a(window).width()
    }
    function dd() {
        var b = w(window.innerHeight ? window.innerHeight : a(window).height());
        xl && zg() && window.screen && b > window.screen.height && (b = window.screen.height - 100);
        return b
    }
    function vc(a) {
        if (a && "string" == typeof a) {
            if (Wa(a, "'") || Wa(a, '"'))
                try {
                    a = eval("(" + a.replace(/(\r\n|\n|\r)/gm, "") + ")")
                } catch (c) {
                    return !1
                }
            if ("string" == typeof a)
                return a
        }
        return !1
    }
    function yl() {
        var a = {};
        a[ia("transform")] = "none";
        a[ia("transition")] = "none";
        a[ia("animation-name")] = "";
        return a
    }
    function Qh() {
        return tf ? {
            msInterpolationMode: "bicubic"
        } : {}
    }
    function Kq(b) {
        if (!t(b))
            return b;
        var c = {};
        a.each(b, function (a, b) {
            c[a] = r(b)
        });
        return c
    }
    function zg() {
        return window.self !== window.top
    }
    function Tn() {
        return zg() ? !1 : a("body").hasClass("axZmLock") || a("body").hasClass("az_fancybox") || "hidden" == a("body").css("overflow-y") ? 1 : a(document).height() <= a(window).height()
    }
    function Un(b) {
        a.axZm.hotspotDefaults || (a.axZm.hotspotDefaults = Ta(Ag));
        Ag = a.extend(!0, {}, a.axZm.hotspotDefaults, b)
    }
    function Vb() {
        Bg && qj && (qj = !1,
            Q.children().each(function () {
                var b = a(this).clone().css("backgroundColor", "rgba(255,255,255,0.01)");
                a(this).remove();
                b.appendTo(Q)
            }))
    }
    function rj() {
        return a.axZm ? 0 < a("#" + a.axZm.backLayer).length ? !0 : !1 : !1
    }
    function Vn() {
        a("#" + zb).html() && 0 < a("#axZmAlertBox").length && a("#axZmAlertBox").appendTo("#" + gc)
    }
    function Wn(a) {
        a.replace(/<br\s*[\/]?>/gi, "\r\n");
        return a.replace(/<\/?[^>]+(>|$)/g, " ")
    }
    function Ae(b, c, d, f, g, h) {
        if (!a.axZm)
            return setTimeout(function () {
                Ae(b, c, d, f)
            }, 1E3),
                !1;
        if (a("#" + gc).length || a("#" + zb).length) {
            var k = a("<div />")
                , l = ""
                , m = !1;
            "string" == typeof c && (k.append('<span style="font-weight: bold; font-size: 125%;">' + c + "</span><br>"),
                d || k.append("<br>"),
                l = k + "\r\n\r\n");
            "string" == typeof d && (k.append('<span style="font-size: 80%;">' + d + "</span><br><br>"),
                l += d + "\r\n\r\n");
            K(b) && (b = b(),
                b instanceof a && k.append(b));
            "string" == typeof b && (k.append(b),
                l += yb("<br>", "\r\n", b));
            Wa(k, "error") && (m = !0);
            k = a("<div />").addClass("axZm_zoomDialog").append(k);
            Lq(k, f, m, g, h)
        } else
            c && (c = Wn(c)),
                b = Wn(b),
                c ? alert(c + "\r\n" + b) : alert(b)
    }
    function Lq(b, c, d, f, g) {
        var h = gc;
        0 < a("#" + zb).length && (h = zb);
        var k = a.axZm ? a.axZm.boxH : a("#" + h).height()
            , l = a("#axZmAlertBox")
            , m = !1;
        if (0 < a("#axZmAlertBoxRM").length || 0 < l.length && c)
            m = 0 < l.length && c ? "axZmAlertBox" : "axZmAlertBoxRM";
        m && (l = a("#" + m).attr("id", "axZmAlertBoxTmp"),
            g = l.data("cClb"),
            K(g) && (l.data("cClb", null),
                g()),
            sj(l, {
                top: parseInt(k),
                opacity: 0
            }, 500));
        l = a("#axZmAlertBox");
        if (0 < l.length)
            c = 2 * w(l.css("paddingTop")) + 2 * w(l.css("borderTopWidth")),
                a("<hr>").css({
                    marginTop: 20,
                    marginBottom: 10
                }).appendTo(b),
                a("#" + Cg).prepend(b).css({
                    height: k - c - 30 - 2 * w(a("#" + Cg).css("paddingTop")),
                    overflow: "hidden",
                    overflowY: "scroll"
                }),
                a("#axZmAlertBox").css({
                    height: parseInt(k - c - 30)
                })[da]({
                    top: 15
                }, {
                        queue: !1,
                        duration: 500
                    }),
                d && a("#axZmAlertBox").css("borderColor", "#CC1100").data("er", 1);
        else {
            var n = a("<div />").attr("style", Mq).addClass("axZmAlertBox").css({
                opacity: 0
            }).appendTo("#" + h);
            b = a("<div />").attr("id", Cg).append(b).css({
                padding: 15
            }).appendTo(n);
            c ? (n.attr("id", "axZmAlertBoxRM"),
                b.attr("id", "axZmAlertInnerRM")) : (n.attr("id", "axZmAlertBox"),
                    b.attr("id", Cg));
            d && n.css("borderColor", "#CC1100").data("er", 1);
            a("<div />").addClass("axZmClose").css({
                position: V,
                zIndex: 123
            }).bind("click", function (a) {
                a.stopPropagation();
                a.preventDefault();
                sj(n)
            }).appendTo(n);
            n.data("cClb", g);
            zl(n, !1, f)
        }
    }
    function sj(b, c, d) {
        c = t(c) ? c : {
            opacity: 0
        };
        b[da](c, {
            queue: !1,
            duration: d ? d : 150,
            complete: function () {
                Al && (Al.destroy(),
                    Al = null);
                var b = a(this).data("cClb");
                K(b) && b();
                a(this).axZmRemove(!0)
            }
        })
    }
    function zl(b, c, d) {
        var f = gc;
        0 < a("#" + zb).length && (f = zb);
        var g = a.axZm ? a.axZm.boxW : a("#" + f).width()
            , h = a.axZm ? a.axZm.boxH : a("#" + f).height();
        f == zb && (g = a("#" + f).width(),
            h = a("#" + f).height());
        var k = w(b.css("width"))
            , l = w(b.css("height"))
            , m = 2 * w(b.css("paddingLeft")) + 2 * w(b.css("borderLeftWidth"));
        w(b.css("top"));
        (function () {
            if (1 > b.length)
                return !1;
            void 0 === d && a("input", b).length && (d = !0);
            if (!k || !l)
                return k && 0 != k || b.css("width", 430),
                    setTimeout(function () {
                        zl(b, !0, d)
                    }, 100),
                    !1;
            var f;
            g - 30 < k + m ? k = f = g - m - 30 : 430 > k && 430 + m + 30 < g && (k = f = 430);
            var q = {
                left: (g - k - m) / 2,
                top: (h - l - m) / 2,
                opacity: 0.95
            };
            f && (q.width = f);
            f = {
                left: (g - k - m) / 2,
                top: (h - l - m) / 2 - (c ? 0 : 100)
            };
            l + m + 100 >= h && (q.height = parseInt(h - m - 30),
                q.top = 15);
            if (q.height || q.width)
                a("#" + Cg).css({
                    overflow: "hidden",
                    overflowY: "scroll"
                })[da]({
                    height: q.height - 2 * w(a("#" + Cg).css("paddingTop"))
                }, {
                        queue: !1,
                        duration: 100,
                        complete: function () {
                            a("#axZmAlertBox").css("overflow", "");
                            a(this).css({
                                overflow: "hidden",
                                overflowY: "scroll"
                            })
                        }
                    });
            b.css(f).unbind().bind("click", function () {
                d || sj(a(this))
            }).bind(Ua, function () {
                a(this)[da]({
                    opacity: 1
                }, {
                        queue: !1
                    })
            }).bind(Ga, function (a) {
                a.stopPropagation()
            }).bind(oa, function () {
                a(this)[da]({
                    opacity: 0.95
                }, {
                        queue: !1
                    })
            })[da](q, {
                queue: !1,
                duration: 300
            })
        }
        )()
    }
    function tj(b) {
        var c = a(".axZmAlertBox");
        0 < c.length && zl(c, b)
    }
    function ed(a) {
        if (!a || D.msie && 10 > D.versionNumber)
            a = "mouse";
        else {
            var c = a.type;
            a.originalEvent && a.originalEvent.type && (c = a.originalEvent.type);
            a = c
        }
        if ("string" == typeof a) {
            a = a.toLowerCase();
            if (-1 != a.indexOf("mouse"))
                return "mouse";
            if (-1 != a.indexOf("pointer"))
                return "pointer";
            if (-1 != a.indexOf("touch"))
                return "touch"
        } else
            return !1
    }
    function fd(a, c) {
        var d = ed(a)
            , f = !1;
        if ("touch" == d)
            f = !0;
        else if ("pointer" == d)
            a.originalEvent && "touch" == a.originalEvent.pointerType && (f = !0);
        else if (a.originalEvent && a.originalEvent.mozInputSource) {
            if (d = a.originalEvent.mozInputSource,
                5 == d || 2 == d)
                f = !0
        } else
            a.originalEvent && a.originalEvent.sourceCapabilities && a.originalEvent.sourceCapabilities.firesTouchEvents && (f = !0);
        return f
    }
    function uf(b) {
        return a.trim(b.replace(/(\s+)/gm, " "))
    }
    function Ed(a, c) {
        var d = c ? "." + c + " " : " ";
        if (navigator.pointerEnabled)
            return uf("pointer" + (a ? a : "") + d);
        if (navigator.msPointerEnabled)
            return uf("MSPointer" + (a ? sf(a) : "") + d)
    }
    function gd(a) {
        a = a ? "." + a + " " : " ";
        return uf("touchstart" + a + (navigator.pointerEnabled ? "pointerenter" + a : navigator.msPointerEnabled ? "MSPointerOver" + a : Ua + a))
    }
    function Be(a) {
        a = a ? "." + a + " " : " ";
        return uf("touchend" + a + (navigator.pointerEnabled ? "pointerleave" + a : oa + a))
    }
    function uj(a) {
        a = a ? "." + a + " " : " ";
        return uf("touchmove" + a + (navigator.pointerEnabled ? "pointermove" + a : navigator.msPointerEnabled ? "MSPointerMove" + a : Ma + a))
    }
    function Ha() {
        if (Bl)
            return Bl;
        var a;
        (a = L("end", "nav", !0, !1, !0)) && -1 == a.toLowerCase().indexOf("pointer") ? a += " click.nav" : a || (a = "click.nav");
        return Bl = a = uf(a)
    }
    function L(a, c, d, f, g) {
        var h = "";
        c = c ? "." + c + " " : " ";
        var k = !1;
        f = f || {
            start: "down",
            move: "move",
            end: "up"
        };
        navigator.pointerEnabled ? (h = "pointer" + f[a] + c,
            k = 1) : navigator.msPointerEnabled && (h = "MSPointer" + sf(f[a]) + c,
                k = 1);
        "ontouchstart" in window && !k && (h = "touch" + a + c);
        xl && (d = 1);
        k || d || (d = "onmouseenter" in window && "oncontextmenu" in window,
            a = " mouse" + f[a] + c,
            D.msie && 10 > D.versionNumber && (d = 1),
            h && d ? h += a : d && (h = a));
        (h = uf(h)) || g || (h = "azerror");
        return h
    }
    function Ce(a, c) {
        var d = "translate";
        Ob(a) && (a += "px");
        Ob(c) && (c += "px");
        return D.webkit ? d + "3d(" + a + ", " + c + ", 0)" : d + "(" + a + ", " + c + ")"
    }
    function ia(a) {
        return D.msie && 9 < D.version ? a : D.msie ? "-ms-" + a : D.webkit ? "-webkit-" + a : D.mozilla ? "-moz-" + a : D.opera ? "-o-" + a : a
    }
    function Xn() {
        if (Cl || Dl)
            return {};
        if (ca) {
            var a = {};
            "android" == D.name || D.mozilla || (a[ia("backface-visibility")] = "hidden",
                nj && (a[ia("transform")] = "translate3d(0,0,0)",
                    a["image-rendering"] = "optimizeQuality"));
            return a
        }
        return Sa()
    }
    function Sa(a) {
        if (!a && Cl || Dl)
            return {};
        a = {};
        "android" != D.name && (a[ia("backface-visibility")] = "hidden",
            x ? (a[ia("transform")] = "translate3d(0,0,0)",
                a["image-rendering"] = "optimizeQuality") : nj && (a[ia("transform")] = "translate3d(0,0,0)",
                    a["image-rendering"] = "optimizeQuality"));
        return a
    }
    function K(b) {
        return a.isFunction(b) ? !0 : !1
    }
    function Wa(a, c, d) {
        var f = 0;
        a += "";
        f = a.toLowerCase().indexOf((c + "").toLowerCase());
        return -1 == f ? !1 : d ? a.substr(0, f) : a.slice(f)
    }
    function Oc(a, c) {
        return c.substring(c.lastIndexOf(a) + 1)
    }
    function kb(a, c) {
        var d = Oc(a, c).length;
        return c.substring(0, c.length - d - 1)
    }
    function t(a) {
        return "object" === typeof a && !(a instanceof Array) && null !== a
    }
    function Yn(a) {
        return "object" === typeof a && a instanceof Array && null !== a
    }
    function tc(b) {
        return a.isEmptyObject(b)
    }
    function za(a) {
        return Nq() / (a ? 1 : 1E3)
    }
    function T(a) {
        a && clearTimeout(a)
    }
    function Fd(a) {
        return "string" == typeof a ? a.toLowerCase() : a
    }
    function ea(a) {
        return a + (0 < a ? 0.5 : -0.5) >> 0
    }
    function r(a, c) {
        c || (c = 4);
        if (c) {
            var d = Math.pow(10, c);
            return ea(a * d) / d
        }
        return a + (0 < a ? 0.5 : -0.5) >> 0
    }
    function Aa(a) {
        return Math.floor(a)
    }
    function Ba(a) {
        return Math.ceil(a)
    }
    function R(a) {
        return Math.abs(a)
    }
    function yb(a, c, d) {
        if (d)
            return d.split(a).join(c)
    }
    function Zn(a) {
        var c, d = {};
        for (c in a)
            d[a[c]] = c;
        return d
    }
    function Ob(a) {
        var c = parseInt(a);
        return isNaN(c) ? !1 : a == c && a.toString() == c.toString()
    }
    function kj(a) {
        return a === Number(a) && 0 !== a % 1
    }
    function rf(a) {
        return void 0 === a ? !1 : !0
    }
    function Oq(b) {
        var c = {};
        a.each(b, function (a, b) {
            c[b] = a
        });
        return c
    }
    function Ta(b) {
        return t(b) ? a.extend(!0, {}, b) : {}
    }
    function mj(b) {
        var c = 0;
        t(b) && a.each(b, function (a) {
            c++
        });
        return c
    }
    function $n(b, c) {
        a.each(b, function (d) {
            -1 < a.inArray(d, c) || delete b[d]
        });
        return b
    }
    function hc(b, c) {
        return -1 < a.inArray(b, c) ? !0 : !1
    }
    function Dg(a) {
        for (var c = "", d = 0; d < a.length; d += 2)
            c += String.fromCharCode(parseInt(parseInt(a.substr(d, 1)) + 2 + a.substr(d + 1, 1), 16));
        return c
    }
    function vf() {
        return Wb ? a.axZm.icon + "empty.gif" : vj
    }
    function hd() {
        if (Y) {
            var a = vf();
            Y.attr("src") != a && Y.attr("src", a)
        }
    }
    function wf(b) {
        return !a.axZm.maxZ || b ? (b = wj - 10,
            a.axZm.maxZ = b) : a.axZm.maxZ
    }
    function Eg(b, c) {
        if (a.axZm.zoomGA && a.axZm.zoomGA[b]) {
            if ("init" == c)
                var d = Zd(a.axZm.zoomGA[b].img, !0, !0);
            else
                d = a.axZm.zoomGA[b].img,
                    //d = a.axZm.gallery + Db(d) + ao(d, c);
                    d = a.axZm.gallery + ao(d, c);
                    //d = a.axZm.gallery + ao(d, c);
            return d
        }
    }
    function Rh(b) {
        return b ? b.substr(0, 4) == El || "/" == b.substr(0, 1) ? b : a.axZm.icon + b : ""
    }
    function Eb(b, c) {
        return !0 === a.axZm.pngMode || "auto" == a.axZm.pngMode && (b && (b = b.toLowerCase()),
            !c && b && (c = Oc(".", b)),
            c && (c = c.toLowerCase()),
            c && ("png" == c || ".png" == c)) ? "png" : "jpg"
    }
    function xf() {
        a.axZm.ratioX = H / I;
        a.axZm.ratioY = F / W;
        a.axZm.zmLeftOffset = tb && z != I ? r((z - I) / 2) : 0;
        a.axZm.zmTopOffset = ub && y != W ? r((y - W) / 2) : 0
    }
    function Fl(a) {
        var c = pb();
        return id(c.w, c.h, !0, a)
    }
    function id(b, c, d, f) {
        b = parseFloat(b);
        c = parseFloat(c);
        var g = 0
            , h = 0;
        if (0 < b && 0 < c)
            g = b,
                h = c;
        else if (a.axZm.zoomWIDTH)
            g = a.axZm.zoomWIDTH,
                h = a.axZm.zoomHEIGHT;
        else if (I)
            g = H,
                h = F;
        else
            return !1;
        var k = I / g * 100
            , l = W / h * 100
            , m = Math.max(k, l);
        f || (g == H && h == F ? $d = 1 : 99.99 < k || 99.99 < l ? $d = 2 : 0 < b && 0 < c && ($d = 3),
            z >= H && y >= F && ($d = 4),
            B && $d && (4 == $d ? (Xb && De(Xb, !0),
                wc && De(wc, !0)) : 3 == $d ? (wc && wc.data("dis") && De(wc, !1),
                    Xb && Xb.data("dis") && De(Xb, !1)) : 2 == $d ? (Xb && !1 != Xb.data("dis") && De(Xb, !1),
                        wc && !0 != wc.data("dis") && De(wc, !0)) : 1 == $d && (Xb && !0 != Xb.data("dis") && De(Xb, !0),
                            wc && !1 != Xb.data("dis") && De(wc, !1))));
        100 < m && (m = 100);
        Fg = m;
        d || (m = ea(m, 10 > m ? 1 : 0));
        return a.axZm.globalZoomLevel = m
    }
    function De(a, c) {
        var d = Ia(a.data("btn"), "_dis")
            , f = Ia(a.data("btn"), "");
        c ? (a.data("dis", !0).data("btnSrc", d),
            f == a.attr("src") && a.attr("src", d)) : a.data("dis", !1).data("btnSrc", f).attr("src", f)
    }
    function Sh(a) {
        var c = document.documentElement, d = document.body, f, g;
        if (a && a.originalEvent) {
            if (f = a.originalEvent.pageX,
                g = a.originalEvent.pageY,
                a.originalEvent.touches && a.originalEvent.touches[0] && (f = a.originalEvent.touches[0].pageX,
                    g = a.originalEvent.touches[0].pageY),
                void 0 === f || void 0 === g)
                f = a.pageX,
                    g = a.pageY
        } else
            a && (g = (c && c.scrollTop || d && d.scrollTop || 0) - (c && c.clientTop || d && d.clientTop || 0),
                f = a.clientX + ((c && c.scrollLeft || d && d.scrollLeft || 0) - (c && c.clientLeft || d && d.clientLeft || 0)),
                g = a.clientY + g);
        return {
            left: f,
            top: g
        }
    }
    function Va(a) {
        var c, d, f = D.win;
        if (a && x && f && !yf) {
            var g = a.originalEvent;
            g || (g = a);
            if (g && (g.layerX || g.layerY))
                return {
                    x: g.layerX,
                    y: g.layerY
                }
        }
        if (!(!x || c || d || f || c || d))
            try {
                var h = S.offset()
                    , k = cd();
                0 === h.top && 0 !== k && (h.top = k);
                c = a.pageX - h.left;
                d = a.pageY - h.top
            } catch (l) { }
        c || d || (d = xj.offset(),
            f = S.position(),
            a = Sh(a),
            f.left || (f.left = 0),
            f.top || (f.top = 0),
            c = a.left - d.left - f.left,
            d = a.top - d.top - f.top);
        return {
            x: c,
            y: d
        }
    }
    function Gl(a) {
        var c, d;
        if (a.originalEvent) {
            if (c = a.originalEvent.pageX,
                d = a.originalEvent.pageY,
                a.originalEvent.touches && a.originalEvent.touches[0] && (c = a.originalEvent.touches[0].pageX,
                    d = a.originalEvent.touches[0].pageY),
                void 0 === c || void 0 === d)
                c = a.pageX,
                    d = a.pageY
        } else
            c = a.pageX,
                d = a.pageY;
        return {
            pageX: c,
            pageY: d
        }
    }
    function Xa(a, c) {
        c = c || 0;
        return "pointer" == ed(a) ? a.originalEvent : x ? a.touches ? a.touches[c] : a.originalEvent && a.originalEvent.touches ? a.originalEvent.touches[c] : a.targetTouches ? a.targetTouches[c] : a[c] ? a[c] : a : a
    }
    function zf() {
        if (!U())
            return !1;
        qb = null;
        try {
            delete a.axZm.zoomX1,
                delete a.axZm.zoomY1,
                delete a.axZm.zoomWIDTH,
                delete a.axZm.zoomHEIGHT,
                delete a.axZm.crpWIDTH,
                delete a.axZm.crpHEIGHT,
                delete a.axZm.lastZoom,
                delete a.axZm.lastSel
        } catch (b) {
            return !1
        }
    }
    function ae() {
        return D.msie && a.axZm.quirks ? !0 : !1
    }
    function ic(b) {
        if (!(b instanceof jQuery))
            if (b)
                b = a(b);
            else {
                Ph();
                return
            }
        if (D.msie) {
            b.css({
                zoom: "",
                filter: ""
            });
            try {
                b[0].style.removeAttribute("filter")
            } catch (c) {
                return !1
            }
        }
        1 != b.css("opacity") && b.css("opacity", "");
        Ph()
    }
    function bo(b) {
        if (Hl)
            return Hl;
        b = b || "jquery.axZm.js";
        var c = document.getElementsByTagName("script"), d;
        a.each(c, function (a, c) {
            var h = c.src;
            if (h && -1 != h.indexOf(b)) {
                var k = document.createElement("a");
                k.href = h;
                h = k.pathname;
                h = yb("\\", "/", h);
                "/" != h.substr(0, 1) && ".." != h.substr(0, 2) && (h = "/" + h);
                h = yb("//", "/", h);
                Hl = d = h.replace(b, "")
            }
        });
        return d
    }
    function Gd(b) {
        if (x) {
            if (a.axZm.disableMultitouch)
                return !1;
            b = b.originalEvent || b;
            return "pointer" == ed(b) ? Ya && 1 < Ya.length ? !0 : !1 : b.touches && 1 < b.touches.length ? !0 : !1
        }
        return !1
    }
    function co(a) {
        if (!a)
            return [];
        a = a.substr(7);
        a = a.substr(0, a.length - 1);
        return a.split(", ")
    }
    function eo(b) {
        var c = za(1);
        a.axZm.avgTime || (a.axZm.avgTime = {},
            a.axZm.avgTime.n = 0,
            a.axZm.avgTime.t = 0);
        "start" == b ? a.axZm.avgTime.s = c : "end" == b && (10 > a.axZm.avgTime.n && a.axZm.avgTime.n++ ,
            b = c - a.axZm.avgTime.s,
            1 < a.axZm.avgTime.n ? (c = 1 / a.axZm.avgTime.n,
                a.axZm.avgTime.t = ea(Aa(b * c + a.axZm.avgTime.t * (1 - c)))) : a.axZm.avgTime.t = b)
    }
    function Pq() {
        var b = a.axZm.zoomID;
        Af.ID || (Af.ID = []);
        Af[b] || (Af[b] = []);
        t(a.axZm.lastZoom) && (Af[b].unshift(a.axZm.lastZoom),
            Af.ID.unshift(b))
    }
    function Th(a, c, d, f, g) {
        var h = ""
            , k = ""
            , l = ""
            , m = ""
            , n = ""
            , q = ""
            , u = {};
        a = Fd(a);
        f = f || 0;
        g = g || 0;
        c = r(-c / 2) || 0;
        d = r(-d / 2) || 0;
        switch (a) {
            case "topleft":
                k = f;
                h = g;
                break;
            case "top":
                k = "50%";
                n = c;
                h = g;
                break;
            case "topright":
                m = f;
                h = g;
                break;
            case "right":
                q = d;
                m = f;
                h = "50%";
                break;
            case "bottomright":
                m = f;
                l = g;
                break;
            case "bottom":
                k = "50%";
                n = c;
                l = g;
                break;
            case "bottomleft":
                k = f;
                l = g;
                break;
            case "left":
                q = d;
                k = f;
                h = "50%";
                break;
            case "center":
                k = h = "50%",
                    q = d,
                    n = c
        }
        u.top = h;
        u.left = k;
        u.bottom = l;
        u.right = m;
        u.marginLeft = n;
        u.marginTop = q;
        u.position = V;
        return u
    }
    function yj(a, c, d, f, g, h) {
        var k = ""
            , l = ""
            , m = ""
            , n = ""
            , q = ""
            , u = ""
            , C = {};
        h = h || 0;
        f = f || 0;
        g = g || 0;
        switch (Fd(a)) {
            case "topleft":
                l = -w(c) - h - f;
                k = -w(d) - h - g;
                break;
            case "topleftflag1":
                q = "50%";
                k = -d - h - g;
                l = -c - f;
                break;
            case "topleftflag2":
                k = -d - h - g;
                n = 0 + f;
                break;
            case "top":
                q = "50%";
                l = -w(c / 2) + f;
                k = -d - h - g;
                break;
            case "topright":
                n = -c - h - f;
                k = -d - h - g;
                break;
            case "toprightflag1":
                q = "50%";
                k = -d - h - g;
                l = 0 + f;
                break;
            case "toprightflag2":
                k = -d - h - g;
                l = 0 + f;
                break;
            case "right":
                u = "50%";
                n = -c - h - f;
                k = -w(d / 2) + g;
                break;
            case "righttopflag1":
                u = "50%";
                n = -c - h - f;
                k = -d + g;
                break;
            case "righttopflag2":
                u = "100%";
                n = -c - h - f;
                k = -d + g;
                break;
            case "rightbottomflag1":
                u = "50%";
                n = -c - h - f;
                break;
            case "rightbottomflag2":
                n = -c - h - f;
                break;
            case "bottomright":
                n = -c - h - f;
                m = -d - h - g;
                break;
            case "bottomrightflag1":
                q = "50%";
                m = -d - h - g;
                l = 0 + f;
                break;
            case "bottomrightflag2":
                m = -d - h - g;
                l = 0 + f;
                break;
            case "bottom":
                q = "50%";
                l = -w(c / 2) + f;
                m = -d - h - g;
                break;
            case "bottomleft":
                l = -c - h - f;
                m = -d - h - g;
                break;
            case "bottomleftflag1":
                q = "50%";
                m = -d - h - g;
                l = -c - f;
                break;
            case "bottomleftflag2":
                m = -w(d) - h - g;
                n = 0 + f;
                break;
            case "left":
                u = "50%";
                l = -c - h - f;
                k = -w(d / 2) + g;
                break;
            case "lefttopflag1":
                u = "50%";
                l = -c - h - f;
                k = -d + g;
                break;
            case "lefttopflag2":
                u = "100%";
                l = -c - h - f;
                k = -d + g;
                break;
            case "leftbottomflag1":
                u = "50%";
                l = -c - h - f;
                break;
            case "leftbottomflag2":
                l = -c - h - f;
                break;
            case "center":
                q = u = "50%";
                l = -w(c / 2) + f;
                k = -w(d / 2) + g;
                break;
            case "direct":
                l = f;
                k = g;
                break;
            default:
                u = "50%",
                    n = -c - h - f,
                    k = -w(d / 2) + g
        }
        C.top = k;
        C.left = l;
        C.bottom = m;
        C.right = n;
        C.marginLeft = q;
        C.marginTop = u;
        C.marginBottom = "";
        C.marginRight = "";
        C.position = V;
        return C
    }
    function zj(b) {
        if (U()) {
            var c = za(1);
            a.axZm.bandWidth || (a.axZm.bandWidth = {},
                a.axZm.bandWidth.n = 0,
                a.axZm.bandWidth.t = 0);
            "start" == b ? a.axZm.strT = c : "end" == b && a.axZm.smallFileSize && (10 > a.axZm.bandWidth.n && a.axZm.bandWidth.n++ ,
                b = ea(Aa(8 * w(a.axZm.smallFileSize) / ((c - a.axZm.strT) / 1E3) / 1024 * 10) / 10),
                1200 < b && (b = 1200),
                1 < a.axZm.bandWidth.n ? (c = 1 / a.axZm.bandWidth.n,
                    a.axZm.bandWidth.t = ea(Aa(b * c + a.axZm.bandWidth.t * (1 - c)))) : a.axZm.bandWidth.t = b,
                a.axZm.smallFileSize = !1)
        }
    }
    function Uh(a, c, d, f) {
        var g = [];
        g[0] = r((d - a) / 2) || 0;
        g[1] = r((f - c) / 2) || 0;
        return g
    }
    function Gg(b) {
        if (Y && (Y.css({
            position: V
        }).css(Sa()),
            tb || ub)) {
            var c = I
                , d = W;
            a.axZm.crpWIDTH && (c = r(a.axZm.crpWIDTH));
            a.axZm.crpHEIGHT && (d = r(a.axZm.crpHEIGHT));
            var f = Uh(c, d, z, y);
            tb && (b && c && Y.css({
                width: c
            }),
                Y.css({
                    left: f[0]
                }));
            ub && (b && d && Y.css({
                height: d
            }),
                Y.css({
                    top: f[1]
                }))
        }
    }
    function Hg(b, c, d, f, g) {
        if (0 <= a.axZm.zoomWIDTH || 0 < d && 0 < f) {
            var h = b
                , k = b;
            d = d ? d : a.axZm.zoomWIDTH;
            f = f ? f : a.axZm.zoomHEIGHT;
            if ("max" == c) {
                c = g || a.axZm.fullZoomBorder;
                if (H / d * b * I > H || H / (H / d * b * I) < c)
                    h = tb && z ? d / z : d / I;
                if (F / f * b * W > F || F / (F / f * b * W) < c)
                    k = ub && y ? f / y : f / W;
                b = Math.min(h, k)
            } else if ("min" == c) {
                c = g || a.axZm.fullZoomOutBorder;
                if (d * h > H || d * h * c > H)
                    h = H / d;
                if (f * k > F || f * k * c > F)
                    k = F / f;
                b = Math.max(h, k)
            }
        }
        1 > b && (b = 1);
        return b
    }
    function fo(b) {
        "disable" == b ? Aj() : "enable" == b && (Aj(),
            Bf(Vh),
            Ig(!1, !1, !1),
            S.unbind(".azStp").unbind("." + O).bind(L("start", O), Jg).css({
                cursor: a.axZm.cursor.crop
            }),
            Pc(S))
    }
    function Kg(b) {
        a.axZm.falseBrowser && (b = "disable");
        "disable" == b ? fo("disable") : "enable" == b && (S.css({
            cursor: a.axZm.cursor.crop
        }),
            fo("enable"))
    }
    function Aj(b) {
        S.unbind(L("start", O), Jg).unbind(L("move", O), Ee).unbind(L("end", O), Qc);
        a(document).unbind(Ma + ".az " + Ga + ".az", Ee).unbind(Ja + ".az", Qc);
        wa = {};
        !0 === b && jd ? (a(".axZm_zoomCropOuter", jd).axZmRemove(),
            Wh = {},
            Cf && (Cf.axZmRemove(!0),
                Cf = null),
            Df[da]({
                left: 0,
                top: 0,
                width: z,
                height: y,
                opacity: 0
            }, {
                    queue: !1,
                    duration: a.axZm.cropSpeed - 100,
                    easing: a.axZm.zoomEaseCrop,
                    complete: function () {
                        jd && (jd.axZmRemove(),
                            Df = jd = null)
                    }
                })) : jd && (jd.axZmRemove(),
                    Df = jd = null,
                    Wh = {})
    }
    function Jg(b) {
        b && (b.stopPropagation(),
            b.preventDefault());
        ga.cancel();
        Za(!1, !1, !0);
        Yb = !0;
        kd(b);
        Fe(b, 1);
        S.unbind(L("start", O), Jg).unbind(L("move", O), Ee).bind(L("move", O), Ee).unbind(L("end", O), Qc).bind(L("end", O), Qc);
        x || (a(document).bind(Ma + ".az " + Ga + ".az", Ee).bind(Ja + ".az", Qc),
            S.unbind(Ja + "." + O + " " + oa + "." + O, Qc).bind(Ja + "." + O + " " + oa + "." + O, Qc));
        var c = Va(Xa(b));
        Il();
        wa.start = c;
        wa.sel = {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 0,
            width: 0,
            height: 0
        };
        wa.time = za();
        Xh(1);
        if (ha)
            return x && b && b.preventDefault(),
                Qc();
        wa.scrlTop = cd();
        Yh(wf(), wa.scrlTop)
    }
    function Ee(b, c) {
        if (b || c)
            if (b && (b.preventDefault(),
                b.stopPropagation()),
                wa || (wa = {}),
                !("msie" == D.name && wa.time && 0.025 > za() - wa.time)) {
                if (3 === Fe(b))
                    return !1;
                wa.time = za();
                S.unbind(L("start", O), Jg);
                wa.moved = !0;
                var d = 0
                    , f = 0
                    , g = a.axZm.zoomBorderWidth;
                if (b) {
                    var h = Va(Xa(b, 0));
                    if (Gd(b))
                        var k = Va(Xa(b, 1))
                            , d = k.x
                            , f = k.y;
                    "opera" == D.name || x || (h.y += Math.max(wa.scrlTop, document.body.scrollTop))
                } else
                    wa.start = {
                        x: c.x1,
                        y: c.y1
                    },
                        h = {
                            x: c.x2,
                            y: c.y2
                        },
                        wa.sel = {};
                0 > h.x && (h.x = 0);
                0 > h.y && (h.y = 0);
                h.x > z && (h.x = z);
                h.y > y && (h.y = y);
                x && !D.win && (g = Math.max(g, 2));
                d && f || (d = wa.start.x,
                    f = wa.start.y);
                var l = g;
                ae() && (l = 0);
                k = {};
                k.width = R(d - h.x);
                k.height = R(f - h.y);
                var m = a.axZm.zoomSelectionProp;
                m && (k.height = "box" == m ? y / z * k.width : k.width / parseFloat(m));
                0 > d - h.x && (k.width -= 2 * l);
                0 > f - h.y && (k.height -= 2 * l);
                0 > k.width && (k.width = 0);
                0 > k.height && (k.height = 0);
                k.width + 2 * l > z && (k.width = z - 2 * l);
                k.height + 2 * l > y && (k.height = y - 2 * l);
                k.left = h.x >= d ? d : d - k.width;
                k.top = h.y >= f ? f : f - k.height;
                k.left + k.width + 2 * l > z && (k.width = z - k.left - 2 * l);
                k.top + k.height + 2 * l > y && (k.height = y - k.top - 2 * l);
                k.left = r(k.left);
                k.top = r(k.top);
                0 > k.left && (k.left = 0);
                0 > k.top && (k.top = 0);
                wa.sel.x1 = k.left;
                wa.sel.y1 = k.top;
                wa.sel.x2 = k.left + k.width + 2 * l;
                wa.sel.y2 = k.top + k.height + 2 * l;
                wa.sel.width = k.width + 2 * l;
                wa.sel.height = k.height + 2 * l;
                var n;
                a.axZm.zoomOuterOpacity && (!x || x && D.win) && (n = {
                    t: {},
                    r: {},
                    b: {},
                    l: {}
                },
                    n.t.left = 0,
                    n.t.top = 0,
                    n.t.width = z,
                    n.t.height = k.top,
                    n.r.left = k.left + k.width + 2 * l,
                    n.r.top = k.top,
                    n.r.width = z - k.left - k.width - 2 * l,
                    n.r.height = k.height + 2 * l,
                    n.b.left = 0,
                    n.b.top = k.top + k.height + 2 * l,
                    n.b.width = z,
                    n.b.height = y - k.top - k.height - 2 * l,
                    n.l.left = 0,
                    n.l.top = k.top,
                    n.l.width = k.left,
                    n.l.height = k.height + 2 * l);
                if (a.axZm.zoomSelectionCross) {
                    var q = {};
                    q.opacity = k.width > wa.crossW + 10 && k.height > wa.crossH + 10 ? a.axZm.zoomSelectionCrossOp : 0;
                    q.left = r((k.width - wa.crossW) / 2);
                    q.top = r((k.height - wa.crossH) / 2)
                }
                wa.cropArea ? (Df.css(k),
                    a.axZm.zoomSelectionCross && Cf.css(q),
                    0 < a.axZm.zoomOuterOpacity && n && (!x || x && D.win) && a.each(n, function (a, b) {
                        Wh[a].css(n[a])
                    })) : (k.borderWidth = g,
                        a.axZm.zoomBorderColor && (k.borderColor = a.axZm.zoomBorderColor),
                        "android" != D.name && (k[ia("backface-visibility")] = "hidden"),
                        jd = a("<div />").attr("id", go).addClass(go).css({
                            width: z,
                            height: y,
                            backgroundColor: Ge
                        }).css(Sa()),
                        0 < a.axZm.zoomSelectionOpacity ? (d = a("<div />").attr("id", "axZm_zoomCropArea").addClass("axZm_zoomCropArea").css({
                            width: "100%",
                            height: "100%",
                            opacity: a.axZm.zoomSelectionOpacity
                        }).css(Sa()),
                            a.axZm.zoomSelectionColor && d.css({
                                backgroundColor: a.axZm.zoomSelectionColor
                            })) : d = "",
                        Df = a("<div />").attr("id", ho).addClass(ho).css(k).append(d),
                        jd.append(Df).appendTo("#" + lb),
                        0 < a.axZm.zoomOuterOpacity && n && (!x || x && D.win) && (Wh = {},
                            a.each(n, function (b, c) {
                                a.axZm.zoomOuterColor && (n[b].backgroundColor = a.axZm.zoomOuterColor);
                                n[b].opacity = a.axZm.zoomOuterOpacity;
                                Wh[b] = a("<div />").addClass("axZm_zoomCropOuter").attr("id", "axZm_zoomCropOuter" + b.toUpperCase()).css(n[b]).appendTo(jd)
                            })),
                        a.axZm.zoomSelectionCross && (Cf = a("<div />").attr("id", io).addClass(io).css({
                            opacity: 0
                        }).appendTo(Df),
                            wa.crossW = w(Cf.css("width")),
                            wa.crossH = w(Cf.css("height"))));
                d = {};
                d.selector = wa.sel;
                N("onSelection", d);
                wa.cropArea = !0
            }
    }
    function Qc(b) {
        b && b.stopPropagation();
        Yb = !1;
        Ig(b, !1, !1);
        Qq(wa, b);
        wa.cropArea ? Aj(a.axZm.zoomSelectionAnm) : (S.unbind(L("move", O), Ee).unbind(L("end", O), Qc).unbind(L("start", O), Jg).bind(L("start", O), Jg),
            a(document).unbind(Ma + ".az " + Ga + ".az", Ee).unbind(Ja + ".az", Qc));
        setTimeout(function () {
            Jl(b)
        }, 1);
        if (x)
            return !1
    }
    function Kl(b) {
        return a.axZm.zoomOutClick && 3 != b.which && 2 != b.button && 1 != b.shiftKey && 1 != b.altKey && a.axZm.zoomWIDTH <= z + 1 && a.axZm.zoomHEIGHT <= y + 1 && !a.axZm.zmData || x && a.axZm.zmData && 99.9 < Fl() ? !0 : !1
    }
    function Qq(b, c) {
        if (c && t(b)) {
            c && c.preventDefault();
            S.unbind(L("end", O), Qc).unbind(Ja + "." + O + " " + oa + "." + O, Qc);
            var d = He ? !0 : !1;
            He = null;
            if (3 < b.sel.width && 3 < b.sel.height && !Qa && !bb)
                return Vb(),
                    Hb(b.sel.x1, b.sel.y1, {
                        sel: b.sel,
                        motion: a.axZm.zoomEaseCrop,
                        realAction: "onAreaSelect",
                        speed: a.axZm.cropSpeed
                    });
            if (d || !cb)
                if (a.axZm.disableClickZoom)
                    c.preventDefault(),
                        Bj();
                else {
                    d = Kl(c);
                    if (3 == c.which || 2 == c.button || 1 == c.shiftKey || 1 == c.altKey || d)
                        return Vb(),
                            c.preventDefault(),
                            d && z < H && y < F && ld(!0),
                            Hb(b.start.x, b.start.y, {
                                action: "Wheel",
                                realAction: "zoomOutClick",
                                dir: "OUT",
                                pZoom: d ? 999999 : a.axZm.pZoomOut,
                                motion: a.axZm.zoomEaseOut,
                                speed: a.axZm.zoomOutSpeed,
                                ovr: !0
                            });
                    if (0 < b.start.x && 0 < b.start.y)
                        return Vb(),
                            Hb(b.start.x, b.start.y, {
                                action: "Wheel",
                                realAction: "zoomInClick",
                                pZoom: a.axZm.pZoom,
                                ovr: !0
                            })
                }
            else
                0 < cb && !d && (a.axZm.tapHideAll && 0 < cb && (Cj = setTimeout(Dj, cb)),
                    Ef = setTimeout(Ej, cb))
        }
    }
    function jo(b, c) {
        kd(!1);
        Ll = b.ctrlKey || b.altKey;
        var d = Hn() || Lc() ? !0 : !1
            , f = a.axZm.scroll && !d || d && a.axZm.scrollFS
            , d = !d && !a.axZm.mouseScrollEnable || d && !a.axZm.mouseScrollEnableFS;
        f || d || !Ll ? !Ll && Ff.enable && Ff.txt && !d && (Rc ? (Rc.stop(!0, !1).animate({
            opacity: 1
        }, {
                duration: 200
            }),
            T(Zh),
            Zh = null) : (Rc = a("<div />").addClass("axZm_ctrlZoomTxt"),
                a("<p />").addClass("axZm_ctrlZoomTxtInner").html(Ff.txt).appendTo(Rc),
                Rc.appendTo(na).animate({
                    opacity: 1
                }, {
                        duration: Ff.fadeIn
                    })),
            Zh = setTimeout(Xh, Ff.remove)) : d = f = !0;
        f && (Xh(1),
            f = Va(Xa(b)),
            f.x > z || f.y > y || 0 > f.x || 0 > f.y ? (f.x = z / 2,
                f.y = y / 2) : 0 > c && a.axZm.scrollOutReversed ? (f.x = z - f.x,
                    f.y = y - f.y) : 0 > c && a.axZm.scrollOutCenter && (f.x = z / 2,
                        f.y = y / 2),
            ha || xc(),
            0 < c ? (kd(!1),
                Hb(f.x, f.y, {
                    action: "Wheel",
                    dir: "IN",
                    realAction: "onMouseWheelZoomIn"
                })) : 0 > c && (kd(!1),
                    Hb(f.x, f.y, {
                        action: "Wheel",
                        dir: "OUT",
                        realAction: "onMouseWheelZoomOut"
                    })),
            Hd());
        if (d || b.ctrlKey || b.altKey)
            return b.preventDefault(),
                !1
    }
    function ko(b, c) {
        var d = Hn() || Lc() ? !0 : !1;
        if (!d && !a.axZm.mouseScrollEnable || d && !a.axZm.mouseScrollEnableFS)
            return b.preventDefault(),
                !1
    }
    function Xh(a) {
        Rc && (T(Zh),
            Zh = null,
            a ? (Rc.remove(),
                Rc = null) : Rc.animate({
                    opacity: 0
                }, {
                        duration: Ff.fadeOut,
                        complete: function () {
                            Rc && (Rc.remove(),
                                Rc = null)
                        }
                    }))
    }
    function Ie(a) {
        Ml = "enable" == a ? !1 : !0;
        S.data("aZmWL") || (S.data("aZmWL", 1),
            S.axZmWheel(function (a, b) {
                Ml ? ko(a, b) : jo(a, b)
            }))
    }
    function Gf() {
        Kg("enable");
        Ie("enable")
    }
    function Lg() {
        a.axZm.cursorWait && S.css({
            cursor: a.axZm.cursor.wait
        })
    }
    function Rq() {
        mb || (mb = a("#" + Hf));
        var b = w(mb.css("width"))
            , c = w(mb.css("height"));
        w(mb.css("margin-top"));
        var d = a.axZm.zoomLoaderMargin;
        mb.css(Th(a.axZm.zoomLoaderPos, b, c, d, d))
    }
    function Sq() {
        be && (clearInterval(be),
            be = null);
        be = setInterval(function () {
            mb || (mb = a("#" + Hf));
            var b = w(mb.css("height"))
                , c = mb.css("background-position");
            if (!c) {
                var d = document.getElementById(Hf);
                d && d.length ? c = d.style.backgroundPosition : (clearInterval(be),
                    be = null)
            }
            c ? (c = c.split(" "),
                c = w(c[1]),
                c = ea(c - b),
                R(c) > b * If && (c = 0),
                mb.css("background-position", "0px " + c + "px")) : Sc(!0)
        }, ea(a.axZm.zoomLoaderCycle / If))
    }
    function md(b, c) {
        Ca || Fj || a.axZm.zoomLoaderOnlyAjax && M && !c || (za(),
            a.axZm.zoomLoaderEnable && !Gj && (Gj = !0,
                mb || (mb = a("#" + Hf)),
                1 < If && mb.css({
                    backgroundPosition: "0px 0px"
                }),
                a("#axZm_zoomLoaderHolder").css({
                    zIndex: 10,
                    display: fa,
                    width: z,
                    height: y,
                    pointerEvents: E
                }),
                mb.css({
                    display: fa,
                    opacity: 0
                }),
                "msie" != D.name || "msie" == D.name && 9 <= D.versionNumber || !If ? mb.fadeTo(a.axZm.zoomLoaderFadeIn, a.axZm.zoomLoaderTransp) : ic(Hf),
                Rq(),
                1 < If && Sq()),
            !b && a.axZm.zoomLogInfo && (a("#axZm_zoomTime").fadeTo(200, 0, function () {
                a(this).html(a.axZm.zoomLogLoading).fadeTo(200, 1)
            }),
                Zb.fadeTo(200, 0),
                a("#axZm_zoomTraffic").fadeTo(200, 0)))
    }
    function Sc(b) {
        !Ca && Gj && a.axZm.zoomLoaderEnable && (mb || (mb = a("#" + Hf)),
            If && (b = !0),
            b ? (mb.css({
                display: E
            }),
                a("#axZm_zoomLoaderHolder").css({
                    zIndex: 1,
                    display: E
                })) : mb.fadeTo(a.axZm.zoomLoaderFadeOut, 0, function () {
                    mb.css({
                        display: E
                    });
                    a("#axZm_zoomLoaderHolder").css({
                        zIndex: 1,
                        display: E
                    })
                }),
            be && (clearInterval(be),
                be = null),
            Gj = !1)
    }
    function Hj() {
        var b = [];
        if (!na)
            return b;
        na.children().each(function () {
            var c = a(this)
                , f = c.attr("id");
            !0 == c.data("hidden") && (c.css("visibility", c.data("visble") || ""),
                f && b.push(f),
                c.data("hidden", ""))
        });
        if (qa && !$b) {
            var c = a("#" + ka);
            !0 == c.data("hidden") && (c.css("visibility", c.data("visble") || ""),
                b.push(ka),
                c.data("hidden", ""))
        }
        Mg = !0;
        return b
    }
    function Ij(b, c, d) {
        c = a.isArray(c) ? c : a.isArray(a.axZm.tapHideExcl) ? a.axZm.tapHideExcl : [];
        var f = [Vh, ka, "axZmHotspot"].concat(c)
            , g = [];
        na.children().each(function () {
            var c = a(this)
                , d = c.attr("id")
                , l = []
                , m = c.attr("class")
                , n = c.text()
                , q = 1;
            m && (l = m.split(/\s+/));
            if (hc(d, f) || 0 < a(f).filter(l).length)
                q = !1;
            n && -1 != n.indexOf("AJAX-ZOOM") && (q = !1,
                c.prev().data("hidden", "").css("visibility", "visible"),
                g.pop());
            q && (c.data("hidden", !0).data("visble", b ? "" : c.css("visibility")).css("visibility", "hidden"),
                d && g.push(d))
        });
        qa && !$b && hc(ka, f) && (c = a("#" + ka),
            c.data("hidden", !0).data("visble", b ? "" : c.css("visibility")).css("visibility", "hidden"),
            g.push(ka));
        Mg = !1;
        return g
    }
    function Dj(a, c) {
        return !0 === Mg ? Ij(!1, a, c) : Hj()
    }
    function Nl(b, c) {
        if (a.axZm.zoomSlider && a.axZm.zoomSliderInit && Ab) {
            if (!b || !c) {
                var d = lo();
                b = d.x2 - d.x1;
                c = d.y2 - d.y1
            }
            var f = Math.min(b / H, c / F)
                , d = Math.min(z / H, y / F)
                , f = 1 + d - f;
            1 < f && (f = 1);
            f < d && (f = d);
            f = -Math.sqrt(Math.pow(1 - d, 2) - Math.pow(d - f, 2)) + 1;
            Ab.slider("option", "values", [1E3 * f])
        }
    }
    function Jj() {
        Ng && (T($h),
            $h = null,
            Je(Ng))
    }
    function Ol(b, c) {
        if (Yb || x || !Ng)
            return !1;
        c ? Jf(Ng) : (T($h),
            $h = null,
            $h = setTimeout(function () {
                Ol(b, 1)
            }, a.axZm.autoHideEllDelay))
    }
    function ai(b, c) {
        if (a.axZm.zoomSlider) {
            var d = a.axZm.zoomSliderContainerPadding || 0
                , f = a.axZm.zoomSliderOpacity
                , g = a.axZm.zoomSliderMouseOver
                , h = a.axZm.zoomSliderHorizontal
                , k = a.axZm.zoomSliderHandleSize
                , l = a.axZm.zoomSliderHeight;
            x && (g = !1);
            var m = "msie" == D.name || 1 == f || g ? !1 : !0;
            if (!a.axZm.zoomSliderInit || b) {
                if (b) {
                    setTimeout(function () {
                        Ab && Ab.length && Ab.is(".ui-slider") && Ab.slider("destroy").unbind().removeAttr("slide")
                    }, 0);
                    setTimeout(function () {
                        a("#" + Kf).axZmRemove(!0);
                        a.axZm.zoomSliderInit = !1;
                        Ab = null;
                        ai(!1, c)
                    }, 0);
                    return
                }
                var n = Fd(a.axZm.zoomSliderPosition), q = a.axZm.zoomSliderMarginV, u = a.axZm.zoomSliderMarginH, C = l, v = a.axZm.zoomSliderWidth, p, s, J, r;
                s = p = 0;
                h && v < C && (C = v,
                    v = l);
                var l = z / 2 - (h ? v / 2 : 0) - d
                    , w = y / 2 - (h ? 0 : C / 2) - d;
                "topright" == n ? (s = q,
                    J = u) : "bottomright" == n ? (r = q,
                        J = u) : "topleft" == n ? (p = u,
                            s = q) : "bottomleft" == n ? (p = u,
                                r = q) : "top" == n ? (p = l,
                                    s = q) : "bottom" == n ? (p = l,
                                        r = q) : "left" == n ? (p = u,
                                            s = w) : "right" == n && (J = u,
                                                s = w);
                Ab = a("<div />").attr("id", "axZm_zoomSliderZoom").addClass("axZm_zoomSliderZoom").css({
                    width: v,
                    height: C,
                    fontSize: k + "px"
                });
                Ng = a("<div />").attr("id", Kf).addClass(a.axZm.zoomSliderClass).addClass("axZm_noSelect").css({
                    width: "auto",
                    height: "auto",
                    paddingTop: h ? d : d + k / 2,
                    paddingRight: h ? d + k / 2 : d,
                    paddingBottom: h ? d : d + k / 2,
                    paddingLeft: h ? d + k / 2 : d,
                    position: V,
                    zIndex: 8,
                    left: p ? p : "",
                    top: s ? s : "",
                    right: J ? J : "",
                    bottom: r ? r : "",
                    opacity: g ? 0 : 1
                }).css(Kj()).append(Ab).appendTo(na);
                if (g)
                    na.unbind(Ua, Jj).unbind(oa, Ol).bind(Ua, Jj).bind(oa, Ol).one(Ma, Jj);
                m && Ng.css("opacity", f)
            }
            var t = Aa(Math.min(z / H * 1E3, y / F * 1E3));
            Ab && K(a.prop) && Ab.prop("slide", null);
            Ab && Ab.length && Ab.is(".ui-slider") && Ab.slider("destroy");
            Ab.unbind().removeAttr("slide").slider({
                min: t,
                max: 1E3,
                step: 1,
                animate: "msie" == D.name || x ? !1 : 750,
                value: t,
                orientation: h ? "horizontal" : "vertical",
                start: function (b, c) {
                    a.axZm.slSt = {};
                    a.axZm.slSt.runnung = ha ? !0 : !1;
                    a.axZm.slSt.start = !0;
                    a.axZm.slSt.crp = pb();
                    a.axZm.slSt.pos = Fb(G);
                    m && a("#" + Kf).stop(!0, !1).css("opacity", 1);
                    Vb()
                },
                slide: function (b, c) {
                    if (Na || ha || a.axZm.slSt.runnung)
                        return x && b && b.preventDefault(),
                            !1;
                    var d = t / 1E3
                        , f = 1 + d - c.value / 1E3;
                    1 < f && (f = 1);
                    f < d && (f = d);
                    f = -Math.sqrt(Math.pow(1 - d, 2) - Math.pow(d - f, 2)) + 1;
                    d = H * f;
                    f *= F;
                    f = Og(d, f);
                    d = f.w;
                    f = f.h;
                    d > H && (d = H);
                    f > F && (f = F);
                    var g = a.axZm.slSt.crp.x1 + a.axZm.slSt.crp.w / 2 - d / 2
                        , k = a.axZm.slSt.crp.y1 + a.axZm.slSt.crp.h / 2 - f / 2;
                    0 > g && (g = 0);
                    0 > k && (k = 0);
                    var h = g + d
                        , l = k + f;
                    g + d > H && (g = H - d);
                    k + f > F && (k = F - f);
                    a.axZm.slSt.crp = {
                        x1: g,
                        y1: k,
                        w: d,
                        h: f
                    };
                    Hb(z / 2, y / 2, {
                        action: "Wheel",
                        crp: {
                            x1: g,
                            y1: k,
                            x2: h,
                            y2: l
                        },
                        realAction: "onSliderZoom",
                        pZoom: 0,
                        ovr: !0,
                        deaktBut: !1,
                        anm: Lj ? !1 : !0,
                        ajxTo: a.axZm.buttonAjax,
                        waitNext: 20
                    })
                },
                stop: function (b, c) {
                    Lj = !1;
                    m && a("#" + Kf).fadeTo(500, f)
                }
            });
            a.axZm.zoomSliderInit = !0;
            var ja = Ab.find("a, span").first().css({
                outline: E,
                zIndex: 10,
                cursor: yc
            }).attr("id", "axZm_zoomSliderZoomHandle").addClass("axZm_zoomSliderZoomHandle").bind(L("start"), function () {
                Lj = !0
            }).bind(L("end"), function () {
                Lj = !1
            });
            "a" == Fd(ja.prop("nodeName")) && ja.removeAttr("href");
            var Pl = function () {
                var a = parseInt(ja.css("borderLeftWidth"))
                    , b = h ? ja.outerHeight() : ja.outerWidth();
                b ? h ? ja.css({
                    top: (Ab.outerHeight() - b) / 2 - a,
                    marginTop: 0
                }) : ja.css({
                    left: (Ab.outerWidth() - b) / 2 - a,
                    marginLeft: 0
                }) : setTimeout(Pl, 50)
            };
            (d = Nn(ja.css("backgroundImage"))) ? pa(d, !1, function () {
                Pl()
            }) : Pl();
            a("#" + Kf).unbind().bind(Ga, function (a) {
                a.stopPropagation()
            });
            Pg("axZm_zoomSliderZoom");
            c && Nl()
        }
    }
    function mo() {
        Pb.axZmEmpty(!0).css(yl()).css("left", "");
        G = a("<img>").attr("src", vf()).attr("id", a.axZm.backLayer).attr("unselectable", "on").css({
            width: I,
            height: W,
            position: V,
            zIndex: 1
        }).css(Sa()).appendTo(Pb);
        Ph()
    }
    function ce(b) {
        try {
            delete a.axZm.backWidth,
                delete a.axZm.backHeight,
                delete a.axZm.backLeft,
                delete a.axZm.backTop
        } catch (c) {
            return !1
        }
    }
    function Ql() {
        if (!G)
            return !1;
        ce();
        a.axZm.backWidth = I;
        a.axZm.backHeight = W;
        if (tb || ub) {
            var b = Uh(I, W, z, y);
            a.axZm.backLeft = tb ? b[0] : 0;
            a.axZm.backTop = ub ? b[1] : 0
        } else
            a.axZm.backLeft = 0,
                a.axZm.backTop = 0;
        G.attr("src", ac()).css({
            position: V,
            width: a.axZm.backWidth,
            height: a.axZm.backHeight,
            left: a.axZm.backLeft,
            top: a.axZm.backTop,
            zIndex: 1
        });
        $ && $.css({
            width: a.axZm.backWidth,
            height: a.axZm.backHeight,
            left: a.axZm.backLeft,
            top: a.axZm.backTop
        });
        ca && M && Q.css({
            width: a.axZm.backWidth,
            height: a.axZm.backHeight,
            left: a.axZm.backLeft,
            top: a.axZm.backTop
        });
        ic(G);
        tf && G.css(Qh());
        return !0
    }
    function bi(b, c, d) {
        if (U()) {
            d || ce();
            if (0 < a.axZm.zoomWIDTH) {
                tb && z ? (b = z,
                    a.axZm.crpWIDTH && (b = a.axZm.crpWIDTH),
                    a.axZm.backWidth = H / a.axZm.zoomWIDTH * b,
                    a.axZm.backLeft = -(b / a.axZm.zoomWIDTH * a.axZm.zoomX1),
                    a.axZm.backWidth < z && (a.axZm.backLeft += (z - a.axZm.backWidth) / 2)) : (a.axZm.backWidth = H / a.axZm.zoomWIDTH * I,
                        a.axZm.backLeft = -(I / a.axZm.zoomWIDTH * a.axZm.zoomX1));
                ub && y ? (b = y,
                    a.axZm.crpHEIGHT && (b = a.axZm.crpHEIGHT),
                    a.axZm.backHeight = F / a.axZm.zoomHEIGHT * b,
                    a.axZm.backTop = -(b / a.axZm.zoomHEIGHT * a.axZm.zoomY1),
                    a.axZm.backHeight < y && (a.axZm.backTop += (y - a.axZm.backHeight) / 2)) : (a.axZm.backHeight = F / a.axZm.zoomHEIGHT * W,
                        a.axZm.backTop = -(W / a.axZm.zoomHEIGHT * a.axZm.zoomY1));
                var f = function () {
                    U() && (G.attr("src", ac()).css({
                        position: V,
                        zIndex: 1,
                        width: r(a.axZm.backWidth),
                        height: r(a.axZm.backHeight),
                        left: r(a.axZm.backLeft),
                        top: r(a.axZm.backTop)
                    }),
                        $ && $.css({
                            width: r(a.axZm.backWidth),
                            height: r(a.axZm.backHeight),
                            left: r(a.axZm.backLeft),
                            top: r(a.axZm.backTop)
                        }),
                        ca && M && Q.css({
                            width: r(a.axZm.backWidth),
                            height: r(a.axZm.backHeight),
                            left: r(a.axZm.backLeft),
                            top: r(a.axZm.backTop)
                        }))
                };
                c ? setTimeout(function () {
                    f()
                }, c) : f();
                ic(G);
                tf && G.css(Qh());
                return !0
            }
            if (!b || a.axZm.zoomWIDTH || a.axZm.zoomHEIGHT)
                return !1;
            Ql();
            return !0
        }
    }
    function Le(a) {
        a ? G.attr("src", a) : fc("Error preview image src: " + a)
    }
    function Tq() {
        if (a.axZm.useMap && !(0 < a("#" + ka).length)) {
            ci();
            Id = r(I * a.axZm.mapFract);
            Jd = r(W * a.axZm.mapFract);
            var b = 0
                , c = Ta(a.axZm.mapBorder)
                , d = a.axZm.mapHorzMargin || 0
                , f = a.axZm.mapVertMargin || 0;
            if (a.axZm.mapPos && !$b) {
                Mf = {};
                var g = !1
                    , h = 0
                    , k = a.axZm.mapPos;
                c.right && c.bottom && !c.top && !c.left && (Ib || 0 != d || 0 != f ? (c.left = Math.max(c.bottom, c.right),
                    c.top = c.left) : (g = !0,
                        h = Math.max(c.bottom, c.right)));
                "topright" == Fd(k) ? (Mf = {
                    right: d,
                    top: f
                },
                    g && h && (c.top = 0,
                        c.right = 0,
                        c.bottom = h,
                        c.left = h)) : "bottomleft" == Fd(k) ? (Mf = {
                            bottom: f,
                            left: d
                        },
                            g && h && (c.top = h,
                                c.right = h,
                                c.bottom = 0,
                                c.left = 0)) : "bottomright" == Fd(k) ? (Mf = {
                                    bottom: f,
                                    right: d
                                },
                                    g && h && (c.top = h,
                                        c.right = 0,
                                        c.bottom = 0,
                                        c.left = h)) : Mf = {
                                            left: d,
                                            top: f
                                        };
                Ib && (Mf = {
                    left: d,
                    top: f
                })
            }
            f = {
                borderTopWidth: c.top,
                borderRightWidth: c.right,
                borderBottomWidth: c.bottom,
                borderLeftWidth: c.left
            };
            d = 2 * a.axZm.zoomMapSelBorder;
            ae() && (d = 0,
                Id += c.left + c.right,
                Jd += c.top + c.bottom);
            g = "";
            Ib && a.axZm.mapHolderHeight && (b = a.axZm.mapHolderHeight,
                g = a("<div />").attr("id", Tc).addClass(Tc).css({
                    width: Id,
                    height: a.axZm.mapHolderHeight
                }),
                a("<div />").css({
                    height: a.axZm.mapHolderHeight,
                    "float": "left",
                    marginLeft: 2
                }).html(a.axZm.mapHolderText).appendTo(g),
                a.axZm.mapButton && (c = a("<img>").attr("src", Ia("close")).css({
                    width: a.axZm.icons.close.w,
                    height: a.axZm.icons.close.h
                }).addClass("axZm_zoomMapClose").attr("id", "axZm_zoomMapClose"),
                    a("<div />").css({
                        width: a.axZm.icons.close.w,
                        height: a.axZm.mapHolderHeight,
                        "float": "right"
                    }).append(c).appendTo(g)));
            c = a("<div />").attr("id", ka).addClass(ka).css(Sa(1)).css({
                width: Id,
                height: Jd + b
            }).css(f);
            Ib || c.css(Mf);
            g && c.append(g);
            b = a.axZm.zoomMapAnimate ? -(Jd + 20 - b) : b;
            b = a("<div />").attr("id", di).addClass(di).css({
                width: Id,
                height: Jd,
                top: b
            }).appendTo(c);
            a("<img>").attr({
                id: Nf,
                alt: "",
                src: vf()
            }).addClass(Nf).css({
                width: Id,
                height: Jd
            }).appendTo(b);
            b = a("<div />").attr("id", Mj).addClass(Mj).css({
                width: Id - d,
                height: Jd - d,
                borderWidth: a.axZm.zoomMapSelBorder,
                backgroundImage: "url(" + vf() + ")"
            }).appendTo(b);
            a("<div />").attr("id", Nj).addClass(Nj).css("opacity", 0).css({
                width: "100%",
                height: "100%"
            }).appendTo(b);
            c.appendTo(na);
            1 > a.axZm.mapOpacity && c.css("opacity", a.axZm.mapOpacity).unbind().bind(gd(), function () {
                a(this).stop(!0, !1)[da]({
                    opacity: 1
                }, {
                        queue: !1,
                        duration: 300
                    })
            }).bind(Be(), function () {
                a(this).stop(!0, !1)[da]({
                    opacity: a.axZm.mapOpacity
                }, {
                        queue: !1,
                        duration: 300
                    })
            });
            setTimeout(Oj, 1)
        }
    }
    function ci() {
        var b = a.axZm.mapWidth, c = a.axZm.mapHeight, d;
        a.axZm.fsi && (a.axZm.fullScreenMapWidth || a.axZm.fullScreenMapHeight) && (b = a.axZm.fullScreenMapWidth,
            c = a.axZm.fullScreenMapHeight);
        a.axZm.mapFractSave || (a.axZm.mapFractSave = a.axZm.mapFract);
        if (!qa || !b && !c || a.axZm.fsi && a.fullScreenMapFract)
            a.axZm.mapFract = a.axZm.mapFractSave;
        else {
            if (b && c) {
                d = b / I;
                var f = c / W;
                d = I * f > b ? d : W * d > c ? f : Math.max(d, f)
            } else
                b ? d = b / I : c && (d = c / W);
            a.axZm.mapFract = d
        }
        !$b && 1 < a.axZm.mapFract && (a.axZm.mapFract = 1);
        !$b && a.axZm.fsi && a.axZm.fullScreenMapFract && (a.axZm.mapFract = a.axZm.fullScreenMapFract)
    }
    function no() {
        var b = null
            , b = setTimeout(function () {
                b && clearTimeout(b);
                var c = a("#" + ka);
                if (c.css("position") == V) {
                    var d = $b ? a("#" + $b).offset() : xj.offset();
                    c.css({
                        top: Aa(d.top),
                        left: Aa(d.left)
                    })
                }
            }, 100)
    }
    function Uq() {
        if (ae() && Ib) {
            var b = xj.position()
                , b = a("#" + ka).clone().css({
                    position: V,
                    top: b.top,
                    left: b.left
                });
            a("#" + ka).axZmRemove();
            a("body").append(b);
            va = a("#" + Mj);
            Da = a("#" + Nf);
            rb = a("#" + di);
            bc = a("#" + Nj)
        }
    }
    function oo(a, c, d, f, g, h, k, l, m) {
        K(l) || (l = function () { }
        );
        a = ea(a);
        c = ea(c);
        d = ea(d);
        f = ea(f);
        if (m)
            if (m = !1,
                de && va.css("display", ""),
                Me && w(va.css("width")) == a && w(va.css("height")) == c && (m = !0),
                va.stop(!0, !1)[da]({
                    width: a,
                    height: c,
                    left: d,
                    top: f
                }, {
                        queue: !1,
                        duration: g,
                        easing: h,
                        complete: l
                    }),
                !m && Me)
                bc.stop(!0, !1)[da]({
                    width: a,
                    height: c,
                    opacity: k
                }, {
                        queue: !1,
                        duration: g,
                        easing: h
                    });
            else
                bc[da]({
                    opacity: k
                }, {
                        queue: !1,
                        duration: g,
                        easing: h
                    });
        else
            de && va.css("display", ""),
                va.stop(!0, !1).css({
                    width: a,
                    height: c,
                    left: d,
                    top: f,
                    opacity: ""
                }),
                Me ? bc.stop(!0, !1).css({
                    width: a,
                    height: c,
                    opacity: k
                }) : bc.stop(!0, !1).css({
                    opacity: k
                })
    }
    function Rl() {
        a("#" + ka).is(".ui-draggable") && a("#" + ka).draggable("destroy");
        var b = r(I * a.axZm.mapFract)
            , c = a("#" + ka);
        c.css({
            cursor: "move",
            width: b
        });
        1 != c.css("z-index") && c.css({
            display: fa
        });
        b = a.axZm.zoomMapContainment;
        a.axZm.fsi && (b = "#zFsO");
        "off" != nd && a("#" + ka).css("zIndex", 505);
        a("#" + ka).draggable({
            refreshPositions: !1,
            delay: 0,
            distance: 0,
            scroll: !1,
            containment: b,
            handle: "#" + Tc,
            appendTo: "body",
            start: function (b) {
                b = a("#" + ka);
                b.data.bgImage = b.css("backgroundImage");
                b.data.bgColor = b.css("backgroundColor");
                rb.css({
                    backgroundColor: Ge
                });
                b.css({
                    backgroundColor: Ge,
                    backgroundImage: E
                });
                a("#" + Tc + ", #" + Nf).fadeTo(200, a.axZm.zoomMapDragOpacity)
            },
            stop: function (b) {
                var c = a("#" + ka);
                a("#" + Tc).fadeTo(200, 1);
                Da.fadeTo(200, 1, function () {
                    rb.css({
                        backgroundColor: "black"
                    });
                    c.data.bgImage != E && c.css("backgroundImage", c.data.bgImage);
                    c.data.bgColor && c.css("backgroundColor", c.data.bgColor)
                })
            }
        })
    }
    function Ne() {
        if ($a) {
            var a = $a.split("x");
            return w(a[0]) >= Id && w(a[1]) >= Jd ? !0 : !1
        }
        return !1
    }
    function Qg(b, c) {
        if (!qa)
            return !1;
        var d = ea(I * a.axZm.mapFract)
            , f = ea(W * a.axZm.mapFract);
        Id = d;
        Jd = f;
        a.axZm.mapW = d - ra;
        a.axZm.mapH = f - ra;
        a.axZm.mapL = 0;
        a.axZm.mapT = 0;
        var g = d
            , h = f + a.axZm.mapHolderHeight
            , k = a.axZm.mapBorder;
        ae() && (g += k.left + k.right,
            h += k.top + k.bottom);
        var l = function (b) {
            K(b) || (b = function () { }
            );
            var c = 150;
            Sl(!0, !1) && (c = 0);
            var k = a("#" + ka)
                , l = {
                    width: g,
                    height: h
                };
            if ($b && a.axZm.mapParCenter) {
                var C = k.parent().parent()
                    , c = C.width()
                    , C = C.height()
                    , c = (c - g) / 2
                    , C = (C - h) / 2;
                0 > Aa(c) && (c = 0);
                0 > Aa(C) && (c = 0);
                l.top = C;
                l.left = c;
                c = 0
            }
            Da[da]({
                width: d,
                height: f
            }, {
                    queue: !1,
                    duration: c,
                    easing: "swing"
                });
            k[da](l, {
                queue: !1,
                duration: c,
                easing: "swing",
                complete: b
            });
            rb[da]({
                width: d,
                height: f
            }, {
                    queue: !1,
                    duration: c,
                    easing: "swing"
                });
            if (Ib)
                a("#" + Tc)[da]({
                    width: d
                }, {
                        queue: !1,
                        duration: c,
                        easing: "swing"
                    });
            if (!a.axZm.zoomMapAnimate)
                a("#" + ee)[da]({
                    width: d,
                    height: f
                }, {
                        queue: !1,
                        duration: c,
                        easing: "swing"
                    })
        };
        if ("off" == nd || !jc || b) {
            if (!rb)
                return !1;
            k = {
                zIndex: 1,
                width: g,
                height: h
            };
            "off" != nd && jc || (k.zIndex = 1);
            a("#" + ka).css(k);
            rb.css({
                width: d,
                height: f
            });
            c || Tl();
            a("#" + ee).css({
                width: d,
                height: f
            });
            Da.css({
                width: d,
                height: f
            }).attr("src", Rg());
            va.stop().css({
                width: a.axZm.mapW,
                height: a.axZm.mapH,
                left: 0,
                top: 0
            });
            Me && bc.stop().css({
                width: a.axZm.mapW,
                height: a.axZm.mapH,
                left: 0,
                top: 0
            });
            Ib && (a("#" + Tc).stop().css({
                width: d
            }),
                Rl());
            $b && l();
            return !0
        }
        k = function () {
            l(function () {
                Uc = !1;
                va.css({
                    width: ea(a.axZm.mapW),
                    height: ea(a.axZm.mapH),
                    left: 0,
                    top: 0
                });
                Me && bc.css({
                    width: a.axZm.mapW,
                    height: a.axZm.mapH,
                    left: 0,
                    top: 0
                });
                Ib && Rl()
            })
        }
            ;
        Uc = !0;
        Tl();
        if (a.axZm.zoomMapAnimate)
            rb[da]({
                top: -(f + 20 + a.axZm.mapHolderHeight)
            }, {
                    queue: !1,
                    duration: 250,
                    easing: "swing",
                    complete: k
                });
        else
            k()
    }
    function Tl() {
        Pj();
        a.axZm.zoomMapAnimate ? a("#" + ka).addClass(ee + "Anm") : a("<div />").attr("id", ee).addClass(ee).css({
            width: w(rb.css("width")),
            height: w(rb.css("height")),
            top: 0,
            left: 0
        }).appendTo("#" + di)
    }
    function po() {
        a.axZm.zoomMapAnimate ? a("#" + ka).removeClass(ee + "Anm") : a("#" + ee).fadeTo(350, 0, function () {
            a(this).axZmRemove(!0)
        })
    }
    function Pj() {
        a.axZm.zoomMapAnimate ? a("#" + ka).removeClass(ee + "Anm") : a("#" + ee).axZmRemove(!0)
    }
    function qo() {
        Da.unbind("click");
        Pc("#" + Nf);
        Da.css("cursor", "crosshair");
        Da.bind("click", function (b) {
            b.stopPropagation();
            Da.unbind("click").bind("click", function (a) {
                return !1
            });
            var c = a("#" + ka).offset();
            Qb();
            Ub();
            Vq(b.pageX - c.left, b.pageY - c.top - a.axZm.mapHolderHeight)
        })
    }
    function Of() {
        if (!qa || !va)
            return !1;
        va.stop();
        bc.stop();
        Uc = a.axZm.zoomMapSetting = !0;
        if ($b) {
            var b = a("#" + ka)
                , c = b.parent().attr("id");
            if (c && c != $b) {
                var c = a("#" + $b)
                    , d = c.width()
                    , f = c.height()
                    , g = a("<div />").css({
                        position: V,
                        width: "100%",
                        height: "100%"
                    }).addClass("axZm_mapParentWrapper");
                a.axZm.mapParCenter && (d = (d - b.width()) / 2,
                    f = (f - b.height()) / 2,
                    0 > Aa(d) && (d = 0),
                    0 > Aa(f) && (f = 0),
                    b.css({
                        left: d,
                        top: f
                    }));
                b.appendTo(g);
                g.appendTo(c)
            }
        }
        g = a.axZm.mapFract;
        if (0 < a.axZm.zoomWIDTH)
            if (b = a.axZm.zoomWIDTH / H * I * g - ra,
                c = a.axZm.zoomHEIGHT / F * W * g - ra,
                f = a.axZm.zoomX1 / H * I * g,
                d = a.axZm.zoomY1 / F * W * g,
                b > I * g - ra && (b = I * g - ra),
                c > W * g - ra && (c = W * g - ra),
                0 > f && (f = 0),
                0 > d && (d = 0),
                f + b > I * g - ra && (f = I * g - ra - b),
                d + c > W * g - ra && (d = W * g - ra - c),
                a.axZm.mapW = b,
                a.axZm.mapH = c,
                a.axZm.mapL = f,
                a.axZm.mapT = d,
                b = ea(b),
                c = ea(c),
                f = ea(f),
                d = ea(d),
                de && va.css("display", ""),
                va[da]({
                    width: b,
                    height: c,
                    left: f,
                    top: d,
                    opacity: 1
                }, {
                        duration: 150,
                        easing: "swing",
                        queue: !1,
                        complete: function () {
                            Oj();
                            ei("show");
                            qo();
                            Uc = a.axZm.zoomMapSetting = !1
                        }
                    }),
                Me)
                bc[da]({
                    width: b,
                    height: c,
                    opacity: a.axZm.zoomMapSelOpacity
                }, {
                        duration: 150,
                        queue: !1,
                        easing: "swing"
                    });
            else
                bc.fadeTo(150, a.axZm.zoomMapSelOpacity);
        else if (b = ea(I * g) - ra,
            c = ea(W * g) - ra,
            a.axZm.mapW = b,
            a.axZm.mapH = c,
            a.axZm.mapL = 0,
            a.axZm.mapT = 0,
            g = fb && 0 <= a.axZm.zoomMapSwitchSpeed ? a.axZm.zoomMapSwitchSpeed : a.axZm.restoreSpeed,
            0 > g - 150 && (g = 0),
            fe || (g = 0,
                de && qo()),
            va[da]({
                width: b,
                height: c,
                left: 0,
                top: 0,
                opacity: 0
            }, {
                    duration: g,
                    easing: "swing",
                    queue: !1,
                    complete: function () {
                        if (!U())
                            return !1;
                        a.axZm.zoomMapSetting = !1;
                        jc || (Ul = !1,
                            ei("hide"));
                        de && va.css("display", E);
                        Oe && Oj()
                    }
                }),
            Me)
            bc[da]({
                width: b,
                height: c,
                opacity: 0
            }, {
                    duration: g,
                    queue: !1,
                    easing: "swing"
                });
        else
            bc[da]({
                opacity: 0
            }, {
                    duration: g,
                    queue: !1,
                    easing: "swing"
                });
        Ib && (a.axZm.zoomWIDTH || jc) && Rl()
    }
    function Vq(b, c) {
        if (!(ha || Qa || t(a.axZm.zmData)))
            if (ga.cancel(),
                ge(),
                qb = null,
                Qb(),
                Hd(),
                Ub(),
                xc(),
                Za(!1, !1, a.axZm.zoomWIDTH ? !0 : !1),
                a.axZm.zoomWIDTH) {
                md(0, 0);
                var d = a.axZm.mapFract
                    , f = a.axZm.zoomWIDTH
                    , g = a.axZm.zoomHEIGHT
                    , h = 1 / d * b * a.axZm.ratioX - f / 2
                    , k = 1 / d * c * a.axZm.ratioY - g / 2
                    , l = a.axZm.zoomMapSelBorder;
                h + f > H && (h = H - f);
                k + g > F && (k = F - g);
                0 > h && (h = 0);
                0 > k && (k = 0);
                var m = b - a.axZm.mapW / 2 - l
                    , l = c - a.axZm.mapH / 2 - l
                    , n = I * d
                    , d = W * d;
                m + a.axZm.mapW > n - ra && (m = n - ra - a.axZm.mapW);
                l + a.axZm.mapH > d - ra && (l = d - ra - a.axZm.mapH);
                0 > m && (m = 0);
                0 > l && (l = 0);
                tb && z ? (d = z,
                    a.axZm.crpWIDTH && (d = a.axZm.crpWIDTH),
                    f = -(d / f * h),
                    a.axZm.backWidth < z && (f += (z - a.axZm.backWidth) / 2)) : f = -(I / f * h);
                ub && y ? (d = y,
                    a.axZm.crpHEIGHT && (d = a.axZm.crpHEIGHT),
                    g = -(d / g * k),
                    a.axZm.backHeight < y && (g += (y - a.axZm.backHeight) / 2)) : g = -(W / g * k);
                M ? (Q.axZmEmpty(!0),
                    ga.cancel()) : Y.hide();
                de && va.css("display", "");
                va[da]({
                    left: ea(m),
                    top: ea(l),
                    opacity: 1
                }, {
                        duration: a.axZm.traverseSpeed,
                        queue: !1,
                        easing: a.axZm.zoomEaseTraverse
                    });
                Qa = !0;
                G[da]({
                    left: r(f),
                    top: r(g)
                }, {
                        queue: !1,
                        duration: a.axZm.traverseSpeed,
                        easing: a.axZm.zoomEaseTraverse,
                        complete: function () {
                            Qa = !1
                        }
                    });
                if ($)
                    $[da]({
                        left: r(f),
                        top: r(g)
                    }, {
                            queue: !1,
                            duration: a.axZm.traverseSpeed,
                            easing: a.axZm.zoomEaseTraverse
                        });
                m = h + a.axZm.zoomWIDTH;
                g = k + a.axZm.zoomHEIGHT;
                a.axZm.lastZoom = {
                    x1: r(h),
                    y1: r(k),
                    x2: r(m),
                    y2: r(g)
                };
                he(Yd(h, k, m, g), Kd, !1, !1, !0)
            } else
                h = r(b / a.axZm.mapW * a.axZm.ow),
                    k = r(c / a.axZm.mapH * a.axZm.oh),
                    vb({
                        x1: h,
                        y1: k,
                        zoomLevel: "100%",
                        ajxTo: 1
                    })
    }
    function Pf(b) {
        a("#" + ka).data("hiddenByDesc", "");
        var c = function () {
            a("#" + ka).css({
                display: E,
                zIndex: 1
            });
            a("#" + Tc).css({
                display: E
            })
        }
            , d = function () {
                Pj();
                a("#" + ka).css({
                    display: fa,
                    zIndex: 505
                });
                a("#" + Tc).css({
                    display: fa
                })
            };
        "off" == b ? c() : "on" == b ? d() : "toggle" == b && (a("#" + ka).css("display") == E ? d() : c())
    }
    function fi(b) {
        gb && a("#" + Qj).attr("src", Ia("map", "on" == b ? "_switched" : ""));
        if (kc("mMap")) {
            var c = hb + "mMap";
            a("#" + c).attr("src", Ia("mMap", "on" == b ? "_switched" : "")).data("btnSrc", a("#" + c).attr("src"))
        }
    }
    function Vl(b) {
        jc || a.axZm.zoomWIDTH || (jc = !0,
            rb.show(),
            Qg(),
            Of());
        a("#" + ka).css("display") == E ? (Pf("on"),
            nd = "on",
            fi("on")) : (Pf("off"),
                nd = "off",
                fi("off"));
        Oa(Qj, "map", !0)
    }
    function ro(b) {
        a("#" + b).unbind(Ha()).bind(Ha(), function (b) {
            Jb(b, a(this)) && Vl()
        })
    }
    function ei(b) {
        if (!qa)
            return !1;
        r(w(rb.css("left")));
        r(w(rb.css("top")));
        a("#" + ka).data("hiddenByDesc", "");
        var c = function () {
            nd && "on" != nd || (a("#" + ka).css({
                zIndex: 505,
                display: fa
            }),
                a("#" + Tc).css({
                    display: fa
                }),
                rb.show(),
                fi("on"));
            Uc = !0;
            if (U())
                if (a.axZm.zoomMapAnimate)
                    rb[da]({
                        top: 0 + a.axZm.mapHolderHeight
                    }, 300, "swing", function () {
                        a("#" + ka).css("borderColor", "");
                        po();
                        Uc = !1
                    });
                else
                    Pj(),
                        Uc = !1
        }
            , d = function () {
                U() && (a.axZm.zoomMapAnimate ? (Uc = !0,
                    a("#" + ka).css("borderColor", Ge),
                    rb[da]({
                        top: r(-W * a.axZm.mapFract - 20 + a.axZm.mapHolderHeight)
                    }, 300, "swing", function () {
                        a("#" + ka).css({
                            zIndex: 1,
                            display: E
                        });
                        a("#" + Tc).css({
                            display: E
                        });
                        Uc = !1
                    })) : (a("#" + ka).css({
                        zIndex: 1,
                        display: E
                    }),
                        a("#" + Tc).css({
                            display: E
                        })),
                    fi("off"))
            };
        "show" == b ? c() : "hide" == b ? d() : "toggle" == b && (nd && "on" != nd ? d() : c())
    }
    function Oj() {
        delete Ka.imgLeft;
        delete Ka.imgTop;
        var b = function () {
            var b, c;
            if (!1 !== Qf && !1 !== Rf)
                b = Qf,
                    c = Rf;
            else {
                var d = G.position();
                b = r(w(d.left));
                c = r(w(d.top))
            }
            b || (b = 0);
            c || (c = 0);
            var d = a.axZm.zoomWIDTH
                , f = a.axZm.zoomHEIGHT;
            b = R(b) * (H / a.axZm.backWidth);
            c = R(c) * (F / a.axZm.backHeight);
            b + d > H && (b = H - d);
            c + f > F && (c = F - f);
            return {
                X1: b,
                Y1: c,
                X2: b + d,
                Y2: c + f
            }
        }
            , c = function (b) {
                kd(b);
                va.css("cursor", "move");
                Rf = Qf = !1;
                Ka.lastM = !1;
                Ka.backDiag = Rj({
                    x: a.axZm.backWidth,
                    y: a.axZm.backHeight
                }, {
                        x: 0,
                        y: 0
                    });
                void 0 === Ka.imgLeft && (Ka.imgLeft = r(w(Y.css("left"))) || 0,
                    Ka.imgTop = r(w(Y.css("top"))) || 0);
                b = va.position();
                Ka.dragLeft = r(w(b.left));
                Ka.dragTop = r(w(b.top));
                b = G.position();
                Ka.backLeft = r(w(b.left));
                Ka.backTop = r(w(b.top));
                Sf = za() - 1
            }
            , d = function (c, d, f, h, q, u, C, v) {
                function p() {
                    T(gi);
                    gi = setTimeout(function () {
                        T(gi);
                        a.axZm.zoomMapSelReset = !0;
                        Oh({
                            left: hi,
                            top: ii
                        }, {
                                left: hi,
                                top: ii
                            }, {
                                left: Qf,
                                top: Rf
                            });
                        setTimeout(g, 100)
                    }, a.axZm.mapSelZoomSpeed)
                }
                T(gi);
                var s = a.axZm.mapFract;
                C = a.axZm.backWidth;
                v = a.axZm.backHeight;
                q = r(1 / s * (a.axZm.mapL - c) * (C / I) + f);
                u = r(1 / s * (a.axZm.mapT - d) * (v / W) + h);
                M && (C < z && a.axZm.crpWIDTH < z && (q = 0),
                    v < y && a.axZm.crpHEIGHT < y && (u = 0));
                c = -r(1 / s * c * (C / I) + f);
                d = -r(1 / s * d * (v / W) + h);
                C < z ? c + C < z && (c = r((z - C) / 2)) : c + C < z && (c = z - C);
                v < y ? d + v < y && (d = r((y - v) / 2)) : d + v < y && (d = y - v);
                Qf = c;
                Rf = d;
                hi = q;
                ii = u;
                if (Nh())
                    h = {},
                        h[ia("transform")] = Ce(q, u),
                        h[ia("animation-name")] = "move",
                        h[ia("animation-fill-mode")] = "forwards",
                        M ? Q.css(h) : Y.css(h),
                        G.css(h),
                        $ && $.css(h);
                else if (ji) {
                    M || (bb = !0);
                    Qa = !0;
                    h = a.axZm.mapSelSmoothDragSpeed;
                    f = a.axZm.mapSelSmoothDragMotion || "easeOutSine";
                    "auto" == ji && (f = "easeOutCirc",
                        Ka.lastM || (Ka.lastM = {
                            x: Ka.backLeft,
                            y: Ka.backTop
                        }),
                        h = Rj(Ka.lastM, {
                            x: c,
                            y: d
                        }) / Ka.backDiag * 3E3,
                        200 > h && (h = 200,
                            f = "easeOutCirc"),
                        Ka.lastM.x = q,
                        Ka.lastM.y = u);
                    Ka.speed = h;
                    if (M) {
                        if (!ca)
                            Q.stop(!0, !1)[da]({
                                left: q,
                                top: u
                            }, {
                                    duration: h,
                                    easing: f,
                                    queue: !1
                                })
                    } else
                        Y.stop(!0, !1)[da]({
                            left: q,
                            top: u
                        }, {
                                duration: h,
                                easing: f,
                                queue: !1,
                                complete: function () {
                                    bb = !1
                                }
                            });
                    G.stop(!0, !1)[da]({
                        left: c,
                        top: d
                    }, {
                            duration: h,
                            easing: f,
                            queue: !1,
                            complete: function () {
                                Qa = !1;
                                M || p()
                            }
                        });
                    if ($)
                        $.stop(!0, !1)[da]({
                            left: c,
                            top: d
                        }, {
                                duration: h,
                                easing: f,
                                queue: !1
                            });
                    if (ca && M)
                        Q.stop(!0, !1)[da]({
                            left: c,
                            top: d
                        }, {
                                duration: h,
                                easing: f,
                                queue: !1
                            })
                } else
                    M ? ca || Q.css({
                        left: q,
                        top: u
                    }) : Y.css({
                        left: q,
                        top: u
                    }),
                        G.css({
                            left: c,
                            top: d
                        }),
                        $ && $.css({
                            left: c,
                            top: d
                        }),
                        ca && M && Q.css({
                            left: c,
                            top: d
                        }),
                        M || p();
                h = b();
                X.movePar = {
                    X1: h.X1,
                    Y1: h.Y1,
                    W: h.X2 - h.X1,
                    H: h.Y2 - h.Y1
                };
                X.lastMove = {
                    tile: {
                        left: q,
                        top: u
                    },
                    img: {
                        left: q,
                        top: u
                    },
                    back: {
                        left: c,
                        top: d
                    }
                };
                !M || Rb || a.axZm.zmData || (Rb = setTimeout(function () {
                    var a = b();
                    clearTimeout(Rb);
                    Rb = !1;
                    0 <= a.X1 && Sg({
                        X1: a.X1,
                        Y1: a.Y1,
                        W: a.X2 - a.X1,
                        H: a.Y2 - a.Y1
                    })
                }, 200));
                N("onMapDragDrag", {
                    x1: h.X1,
                    y1: h.Y1,
                    x2: h.X2,
                    y2: h.Y2
                })
            }
            , f = function (b, f) {
                if (ha)
                    x && b && b.preventDefault();
                else {
                    var g = ji || x ? 0.04 : 0.02
                        , h = za();
                    !a.axZm.zoomMapSelReset && 0 <= Ka.imgLeft || (a.axZm.zoomMapSelReset = !1,
                        c(b));
                    h - Sf >= g && (Sf = h,
                        0 == f.position.left && 0 == f.position.top || d(f.position.left, f.position.top, Ka.imgLeft, Ka.imgTop, Ka.dragLeft, Ka.dragTop, Ka.backLeft, Ka.backTop))
                }
            }
            , g = function (c, d) {
                if (ha)
                    x && c && c.preventDefault();
                else {
                    va.css("cursor", "default");
                    T(gi);
                    if (ha || !a.axZm.zoomWIDTH || !a.axZm.zoomHEIGHT)
                        return x && c && c.preventDefault(),
                            !1;
                    var f = Ka.speed ? Ka.speed + 1250 : 1250;
                    x && (f = X.wkDragMapT ? X.wkDragMapT + 1250 : 0);
                    N("onMapDragEnd");
                    ga = new Ld(function () {
                        if (U()) {
                            ga.cancel();
                            if (Nh() && (hi || ii || Qf || Rf)) {
                                var c = {};
                                c.left = hi;
                                c.top = ii;
                                c[ia("transform")] = "";
                                c[ia("transition")] = "";
                                var d = {};
                                d.left = Qf;
                                d.top = Rf;
                                d[ia("transform")] = "";
                                d[ia("transition")] = "";
                                M ? ca || Q.css(c) : Y.css(c);
                                G.css(d);
                                $ && $.css(d);
                                ca && M && Q.css(d)
                            }
                            c = b();
                            0 <= c.X1 && (md(0, 0),
                                ki(),
                                a.axZm.lastZoom = {
                                    x1: r(c.X1),
                                    y1: r(c.Y1),
                                    x2: r(c.X2),
                                    y2: r(c.Y2)
                                },
                                he(Yd(c.X1, c.Y1, c.X2, c.Y2), Kd, !1, !1, !0))
                        }
                    }
                        , f)
                }
            };
        try {
            va.is(".ui-draggable") && va.draggable("destroy"),
                va.css({
                    cursor: yc,
                    position: V
                }).unbind().draggable({
                    refreshPositions: !1,
                    delay: 0,
                    cursor: !1,
                    scroll: !1,
                    containment: "parent",
                    distance: 1,
                    start: function (b, d) {
                        if (ha || a.axZm.zmData)
                            return !1;
                        ga.cancel();
                        qb = null;
                        Qb();
                        Hd();
                        Ub();
                        xc();
                        Za(!1, !1, a.axZm.zoomWIDTH ? !0 : !1);
                        Oe || (N("onMapDragStart"),
                            c(b, d))
                    },
                    drag: function (b, c) {
                        if (ha || a.axZm.zmData)
                            return !1;
                        Oe || f(b, c)
                    },
                    stop: function (b, c) {
                        if (ha || a.axZm.zmData)
                            return !1;
                        Oe || g(b, c)
                    }
                }),
                Oe && va.unbind("start").bind("start", function (a, b) {
                    c(a, b)
                }).unbind("drag").bind("drag", function (a, b) {
                    f(a, b)
                }).unbind("stop").bind("stop", function (a, b) { })
        } catch (h) { }
        Oe && Wq()
    }
    function Wq() {
        var b = function (a) {
            var b = Sh(a)
                , c = Md.offset();
            a = b.left - c.left;
            var d = b.top - c.top
                , b = va.outerWidth()
                , c = va.outerHeight()
                , f = Da.width()
                , g = Da.height();
            a -= b / 2;
            d -= c / 2;
            0 > a && (a = 0);
            0 > d && (d = 0);
            a + b > f && (a = f - b);
            d + c > g && (d = g - c);
            va.css({
                left: ea(a),
                top: ea(d)
            }).trigger("drag", [{
                position: {
                    left: a,
                    top: d
                }
            }, "Event"])
        }
            , c = w(rb.css("width")) - 2
            , d = w(rb.css("height")) - 2
            , f = w(rb.css("left")) + 1
            , g = w(rb.css("top")) + 1;
        if (Wl && Md.length)
            Md.css({
                left: f,
                top: g,
                width: c,
                height: d
            });
        else {
            Wl = !0;
            Md && Md.axZmRemove(!0);
            Md = a("<div />").attr("id", "axZm_overMapDiv").addClass("axZm_overMapDiv").css({
                position: V,
                display: fa,
                left: 0,
                top: 0,
                width: "100%",
                height: "100%",
                zIndex: 999,
                backgroundColor: Ge,
                backgroundImage: "url(" + vf() + ")"
            }).appendTo("#" + ka);
            var h = !1
                , k = {};
            Md.unbind(".az").bind(Ga + ".az", function (a) {
                a.stopPropagation();
                return !1
            }).bind("click.az", function (a) {
                a.stopPropagation();
                if (!fd(a) && !k.touch)
                    return N("onMapMouseOverClick"),
                        !1
            }).bind("dblclick.az", function (a) {
                a.stopPropagation();
                if (!fd(a) && !k.touch)
                    return N("onMapMouseOverDbClick"),
                        !1
            }).bind(gd("az"), function (c) {
                c.preventDefault();
                h = !1;
                var d = Sh(c)
                    , f = fd(c);
                k = {
                    x: d.left,
                    y: d.top,
                    t: za(1),
                    touch: f
                };
                a.axZm.zmData || (ga.cancel(),
                    qb = null);
                N("onMapMouseOverEnter", c);
                b(c);
                va.trigger("start", [{
                    position: va.position()
                }, "Event"]);
                f && !a.axZm.zmData && (h = !0,
                    b(c))
            }).bind(uj("az"), function (c) {
                c.stopPropagation();
                if (!a.axZm.zmData) {
                    var d = ji ? 0.05 : 0.02
                        , f = za();
                    Xl || (Xl = f - 1);
                    f - Xl >= d && (h || va.trigger("start", [{
                        position: va.position()
                    }, "Event"]),
                        b(c));
                    N("onMapMouseOverMove", c);
                    c = Sh(c);
                    k.xm = c.left;
                    k.ym = c.top
                }
            }).bind(Be("az"), function (a) {
                h = !1;
                va.trigger("stop", [{
                    position: va.position()
                }, "Event"]);
                N("onMapMouseOverLeave", a);
                if (fd(a) && (!k.xm || 5 > R(k.x - k.xm) && 5 > R(k.y - k.ym) && 300 > za(1) - k.t))
                    return N("onMapMouseOverClick"),
                        !1
            }).bind("contextmenu.az", function (a) {
                a.preventDefault();
                return !1
            });
            Md.data("aZmWL") || Md.data("aZmWL", 1).axZmUnWheel().axZmWheel(function (b, c) {
                if (a.axZm.mapMouseWheel) {
                    var d = Sh(b)
                        , f = Md.offset()
                        , g = d.left - f.left
                        , d = d.top - f.top
                        , f = Da.width()
                        , h = Da.height()
                        , k = a.axZm.scrollAnm ? a.axZm.scrollSpeed : 0
                        , p = k + 50;
                    100 > p && (p = 100);
                    0 < c ? vb({
                        x1: g * H / f,
                        y1: d * F / h,
                        speed: k,
                        speedZoomed: k,
                        noWait: !0,
                        realAction: "onMouseWheelZoomIn",
                        waitNext: 0,
                        ajxTo: p,
                        zoomLevel: a.axZm.zzLevel / 100 * (1 + a.axZm.scrollZoom / 100) * 100 + "%"
                    }) : 0 > c && Hb(z / 2, y / 2, {
                        action: "Wheel",
                        dir: "OUT",
                        realAction: "onMouseWheelZoomOut",
                        ajxTo: p
                    })
                }
                b.preventDefault();
                return !1
            })
        }
    }
    function so() {
        if (a.axZm.pic && ac() && a.axZm.zoomAR) {
            var b = {}
                , c = a.axZm.zoomAR[a.axZm.zoomID];
            if (c) {
                if (a.axZm.zFolder) {
                    var d = kb("/", kb("/", a.axZm.pic)) + "/" + a.axZm.zFolder[aa] + "/";
                    b.zoomPath = d
                } else
                    b.zoomPath = a.axZm.pic;
                b.zoomImage = c
            }
            return b
        }
        return {}
    }
    function Tf() {
        Rb && (clearTimeout(Rb),
            Rb = null)
    }
    function he(b, c, d, f, g) {
        ha = !0;
        Sj++;
        var h = Sj;
        window.axZm_clbZoom = null;
        a.axZm.cropError = !1;
        qb = zc = null;
        X.oTs = null;
        K(d) || (d = function () { }
        );
        K(f) || (f = function () { }
        );
        eo("start");
        lc();
        a.zoomRequest && a.zoomRequest.abort();
        Uf();
        a.loadZoomedPic = function () {
            return !1
        }
            ;
        c = w(a.axZm.zoomTimeOut) || 15E3;
        b += "&zoomID=" + a.axZm.zoomID;
        var k = so();
        k && k.zoomPath && (b += "&zoomPath=" + (xa ? k.zoomPath : encodeURIComponent(k.zoomPath)),
            b += "&zoomImage=" + (xa ? k.zoomImage : encodeURIComponent(k.zoomImage)));
        a.axZm.parToPass && (b += "&" + lj());
        b += "&aZjsVer=" + Tj;
        !a.axZm.useSess && 0 < a.axZm.zoomWIDTH && (b += "&xx=" + a.axZm.zoomX1 + "&yy=" + a.axZm.zoomY1 + "&ww=" + a.axZm.zoomWIDTH + "&hh=" + a.axZm.zoomHEIGHT);
        a.axZm.bandWidth.t && (b += "&kb=" + a.axZm.bandWidth.t);
        b += "&zv=" + H + "|" + F + "|" + I + "|" + W;
        a.axZm.fsi && (b += "&boxW=" + A.boxWfs,
            b += "&boxH=" + A.boxHfs,
            b += "&iw=" + A.iwFs,
            b += "&ih=" + A.ihFs);
        a.zoomRequest && a.zoomRequest.abort();
        ga.cancel();
        Tf();
        x && S.unbind(L("end", O, !0), Tg);
        ge();
        fe = !0;
        X.movePar = {};
        Pq();
        Ca && !to && (Ca = !0);
        var l = function () {
            a.zoomRequest = null;
            Pj();
            Tf();
            d();
            Fj = !1;
            tf && 8 > D.versionNumber && Sc(!0);
            var b = null
                , c = 0
                , k = 20;
            zj("end");
            eo("end");
            Uj && (k = Math.max(ea(Uj / 100), 20));
            nb = !1;
            var l = function () {
                if (!(Qa || bb || Ug && !ca || nb) || c > k) {
                    if (h != Sj)
                        return !1;
                    Uj = null;
                    var d = a.axZm.zoomDmErr;
                    b && clearTimeout(b);
                    M ? (Q.stop(),
                        Ra = null) : Y.stop();
                    G.stop();
                    ca && M && Q.stop();
                    $ && $.stop();
                    Tf();
                    M || (bb = !0);
                    c > k && (nb = !1);
                    if (!0 === Yl() && window[Ac] != window[Zl][Ac])
                        if (Bc || Vf) {
                            var m = Wf(Bc ? Bc : Vf, Dg($l + am))
                                , n = Xf(document[Yf])
                                , q = 0
                                , u = 0;
                            if (n)
                                if (0 === n.indexOf(cc) && (n = n.replace(cc, "")),
                                    Bc) {
                                    if (m != n)
                                        return
                                } else if (n = n.split(":")[0],
                                    -1 != m.indexOf("." + Vg) && (m = m.substr(0, m.length - 2),
                                        u = 1),
                                    0 === m.indexOf(Vg + ".") && (m = m.substr(2),
                                        q = 1),
                                    u && !q) {
                                    if (0 !== n.indexOf(m + "."))
                                        return
                                } else if (q && !u) {
                                    if (n.replace(m, "") + m !== n)
                                        return
                                } else if (q && u) {
                                    if (-1 == n.indexOf(m + "."))
                                        return
                                } else
                                    return
                        } else if (Zf) {
                            if (m = Wf(Zf, Dg(bm + cm)),
                                q = window[Ac][$f],
                                m != q && cc + m != q && (n = Xf(document[Yf]) || "",
                                    !n || !q || n.replace(cc, "") != q.replace(cc, "")))
                                return
                        } else
                            return;
                    if (M && (Ca || g || ie))
                        dm(),
                            od && (Wg++ ,
                                a("#axZm_" + Xg).remove(),
                                a(od).appendTo("#" + gc),
                                em(Wg));
                    else if (!d)
                        if ("function" == typeof window.axZm_clbZoom)
                            window.axZm_clbZoom(),
                                window.axZm_clbZoom = null,
                                window.azWtr && (od = window.azWtr),
                                od && (Wg++ ,
                                    a("#axZm_" + Xg).remove(),
                                    a(od).appendTo("#" + gc),
                                    em(Wg));
                        else
                            return;
                    else if (d) {
                        Qa = bb = !1;
                        Sc();
                        ha = !1;
                        return
                    }
                    Of();
                    bi(!0, !1, !0);
                    if (!M) {
                        var C = Y.parent().attr("id");
                        Y.clone().attr("id", "picLayerTemp").prependTo("#" + C)
                    }
                    var Z = function (b) {
                        M ? ((tb || ub) && Gg(!0),
                            Qa = bb = !1,
                            Sc(),
                            ha = !1) : (Y.axZmRemove(),
                                Y = b,
                                Y.css(Sa()),
                                a("#" + C).append(b),
                                (tb || ub) && Gg(!0),
                                Y.fadeIn(M ? 0 : a.axZm.zoomFade, function () {
                                    Qa = bb = !1;
                                    a("#picLayerTemp").axZmRemove();
                                    ic(Y);
                                    setTimeout(function () {
                                        Sc();
                                        ha = !1
                                    }, M ? 0 : 20);
                                    return !0
                                }))
                    }
                        , w = {
                            position: V,
                            left: 0,
                            top: 0,
                            width: I,
                            height: W,
                            display: E
                        };
                    if (M)
                        Z();
                    else {
                        var t = a("<img>");
                        pa(a.axZm.zoomedImage, null, function (b) {
                            t.attr("src", b || a.axZm.zoomedImage).attr("id", a.axZm.picLayer).attr("unselectable", "on").css(w);
                            Z(t)
                        }, !1, !1, !0)
                    }
                    ga.cancel();
                    Oh();
                    M && (Ca || g || ie) ? ha = !1 : M && !d && a.axZm.zoomWIDTH && a.axZm.zoomHEIGHT && (ie = !0);
                    li = !1;
                    La("onCropEnd") && (d = {},
                        d.crop = {
                            x1: r(a.axZm.zoomX1),
                            y1: r(a.axZm.zoomY1),
                            x2: r(a.axZm.zoomX1 + a.axZm.zoomWIDTH),
                            y2: r(a.axZm.zoomY1 + a.axZm.zoomHEIGHT)
                        },
                        N("onCropEnd", d));
                    Ca || (a.axZm.wtr1 && (fm = a.axZm.wtr1,
                        uo = a.axZm.wtr2,
                        delete a.axZm.wtr1,
                        delete a.axZm.wtr2),
                        fm && a("#" + fm, "#" + uo).css({
                            transform: "",
                            display: "block",
                            visibility: "visible"
                        }));
                    f()
                } else
                    b && (clearTimeout(b),
                        b = null),
                        c++ ,
                        b = setTimeout(function () {
                            l()
                        }, 100)
            };
            Ca || M ? l() : (zj("start"),
                pa(a.axZm.zoomedImage, null, l, !1, !1, !0))
        }
            , m = function () { };
        if (M && (Ca || g || ie)) {
            b = uc(b);
            var n = r(parseFloat(b.x1), 2)
                , q = r(parseFloat(b.y1), 2)
                , u = r(parseFloat(b.x2 - b.x1), 2)
                , C = r(parseFloat(b.y2 - b.y1), 2);
            c = Xq(u, C);
            b = r(c.W);
            c = r(c.H);
            r(u) >= H && r(C) >= F ? (zf(),
                a.axZm.zoomedImage = ac(),
                a.axZm.returnedImage = ac(),
                m = function () {
                    Yg();
                    Vj();
                    a.axZm.cropSwitched ? (S.css("cursor", "crosshair"),
                        Gf()) : je(!0)
                }
                ,
                dm = function () {
                    ld();
                    m()
                }
            ) : (a.axZm.zoomedImage = vf(),
                a.axZm.returnedImage = vf(),
                a.axZm.zoomX1 = n,
                a.axZm.zoomY1 = q,
                a.axZm.zoomWIDTH = u,
                a.axZm.zoomHEIGHT = C,
                a.axZm.crpWIDTH = b,
                a.axZm.crpHEIGHT = c,
                m = function () {
                    u <= I + 2 || C <= W + 2 ? Wj() : (Zg(),
                        je());
                    u > z + 2 || C > y + 2 ? (Yg(),
                        Xj(),
                        Yj()) : (Xj(),
                            Yj(),
                            a.axZm.forceToPan && (gm(),
                                a.axZm.forcedSwitch || a.axZm.panSwitched && void 0 != a.axZm.panSwitched || (a.axZm.forcedSwitch = !0,
                                    a.axZm.spinSwitched ? (a.axZm.forcedSwitchFrom = "spin",
                                        $g(!0)) : a.axZm.forcedSwitchFrom = "crop"),
                                Cc("pan"),
                                ah(!0)));
                    a.axZm.cropSwitched ? Gf() : a.axZm.panSwitched && ah(!0)
                }
                ,
                dm = function () {
                    Sb({
                        X1: n,
                        Y1: q,
                        W: u,
                        H: C
                    });
                    m()
                }
                );
            l()
        } else
            a.zoomRequest = a.ajax({
                url: Mc,
                type: xa ? Vc : Wc,
                data: xa ? uc(b) : b,
                dataType: "script",
                timeout: c,
                cache: !1,
                error: function () {
                    a.zoomRequest = null;
                    ha = !1;
                    ag()
                },
                success: function (a) { },
                complete: function () {
                    l()
                }
            })
    }
    function vo(b) {
        b && a.zoomCache.to[b] && (clearTimeout(a.zoomCache.to[b]),
            delete a.zoomCache.to[b]);
        b && a.zoomCache.obj[b] && (a.zoomCache.obj[b].src = "",
            a.zoomCache.obj[b].removeAttr("src"),
            a.zoomCache.obj[b] = null,
            hm(b))
    }
    function hm(b) {
        b && a.zoomCache.obj[b] && delete a.zoomCache.obj[b]
    }
    function pa(b, c, d, f, g, h, k, l) {
        if (b.substring(0, b.lastIndexOf('&/')))
            b = b.substring(0, b.lastIndexOf('&/'));
        if (k || U()) {
            a.zoomCache || (a.zoomCache || (a.zoomCache = {
                body: {},
                err: {},
                preloading: {},
                obj: {},
                to: {}
            }),
                mi || (mi = a("<div />").attr("id", "axZmCache").css("display", E).appendTo("body")));
            mi || (mi = a("#axZmCache"));
            var m = b + (c ? c : "")
                , n = m
                , q = function () {
                    K(d) && (0 <= l ? setTimeout(function () {
                        d(n)
                    }, l) : d(n))
                };
            if (a.zoomCache.body[m])
                return q();
            a.zoomCache.preloading[m] = !0;
            var u = function () {
                if (rf(m) && "undefined" != m)
                    a.zoomCache.obj[m] = a(new Image).axZmLoad(function () {
                        g || (a.zoomCache[m] = !0);
                        a.zoomCache.err[m] && delete a.zoomCache.err[m];
                        a.zoomCache.body[m] || (a.zoomCache.body[m] = !0,
                            h || a(this).appendTo(mi));
                        delete a.zoomCache.preloading[m];
                        delete a.zoomCache.obj[m];
                        (k || U()) && q();
                        hm(m)
                    }).axZmError(function () {
                        "cur" != Oc(".", m) && (hm(m),
                            a.zoomCache.err[m] = !0,
                            n = hj(),
                            fc(m + " not loaded"),
                            q())
                    }).attr("src", m);
                else
                    return delete a.zoomCache.preloading[m],
                        q()
            };
            t(f) ? (N("onImageProcessStart", f.imgPar),
                a.ajax({
                    url: f.url,
                    type: xa ? Vc : Wc,
                    data: xa ? uc(f.data) : f.data,
                    dataType: f.dataType,
                    timeout: 72E4,
                    cache: !1,
                    success: function (b) {
                        "html" == f.dataType && a("#axZm_zoomOpr").html(b)
                    },
                    complete: function () {
                        if (U()) {
                            var b = a.axZm.imgProcessTimeOut || 0;
                            Ob(b) || (b = 0);
                            setTimeout(function () {
                                N("onImageProcessEnd", f.imgPar);
                                K(f.callback) && f.callback();
                                u()
                            }, b)
                        }
                    }
                })) : u()
        }
    }
    function Oa(b, c, d) {
        if (rj()) {
            var f = a.axZm.icons[c].file
                , g = a.axZm.icons[c].ext || "jpg"
                , h = a.axZm.buttonPath || a.axZm.icon;
            1 < f.match(/\//g) && (f = f.substr(a.axZm.buttonSet.length + 1),
                h = "");
            var k = a("#" + b)
                , l = "map" == c ? !0 : !1;
            b = mc && "navi" != pd;
            d = ["prev", "next", "play"];
            var m = Dc || Kb, n = ["arrowLeft", "arrowRight"], q = [ni, oi, "slideNext", "slidePrev", "spinPlay", "spinPause"], u;
            (!l && gb || b && hc(c, d) || m && hc(c, n)) && k.attr("src", h + f + "." + g);
            a.axZm.zoomShowButtonDescr && (u = a.axZm.mapButTitle[c],
                ta() && ("slideNext" == c ? u = a.axZm.mapButTitle.slideNextSpin : "slidePrev" == c && (u = a.axZm.mapButTitle.slidePrevSpin)));
            if (gb && hc(c, q) || b && hc(c, d) || m && hc(c, n))
                (a.axZm.naviDownState || x && a.axZm.naviOverState) && pa(h, f + "_down." + g),
                    !x && a.axZm.naviOverState && pa(h, f + "_over." + g);
            var C = function () {
                var b = h + f;
                return a("#" + ka).css("display") == E ? b + "." + g : b + "_switched." + g
            };
            c = L("start");
            b = L("end");
            d = function (b) {
                fd(b) || (a.axZm.naviOverState && k.attr("src", h + f + "_over." + g),
                    u && Zj("<div class=" + pi + " id=" + pi + ">" + u + "</div>", !1, b, a.axZm.zoomShowButtonDescr))
            }
                ;
            m = function (a) {
                fd(a) || (l ? k.attr("src", C()) : k.attr("src", h + f + "." + g),
                    u && bg())
            }
                ;
            n = function (b) {
                b.preventDefault();
                b.stopPropagation();
                a.axZm.naviDownState && k.attr("src", h + f + "_down." + g)
            }
                ;
            q = function (b) {
                if (a.axZm.naviDownState) {
                    b = fd(b);
                    var c = h + f + (b ? "." : "_over.") + g;
                    l && b && (c = C());
                    k.attr("src", c)
                }
                u && bg(!0)
            }
                ;
            k.unbind(c, n).bind(c, n).unbind(b, q).bind(b, q).unbind(Ua, d).bind(Ua, d).unbind(oa, m).bind(oa, m).css("cursor", yc);
            u && k.unbind(Ga, bh).bind(Ga, bh)
        }
    }
    function ob(b) {
        a("#" + b).unbind().css("cursor", "default")
    }
    function ke(b, c) {
        if (a.axZm.naviPanBut) {
            var d = {
                W: "ML",
                N: "MT",
                E: "MR",
                S: "MB"
            };
            b && (d = {
                dir: d[b]
            });
            a.each(d, function (b, c) {
                a("#axZm_zoomNavi" + c).fadeTo(200, Xc);
                ob("axZm_zoomNavi" + c)
            });
            void 0 === c && wo()
        }
    }
    function qi(b) {
        if (B && B.alt && B.alt.enabled) {
            var c = B.alt.clas || xo;
            b || !B.alt.anm || B.alt.parentID ? a("." + c).stop(!0, !1).axZmRemove() : a.each(a("." + c), function () {
                var b = a(this)
                    , c = B.alt.posMarginY
                    , g = b.data();
                g.anm || b.data("anm", 1).animate({
                    top: g.nowTop + (g.fT ? c : -c),
                    opacity: 0
                }, {
                        duration: B.alt.fadeIn,
                        complete: function () {
                            b.axZmRemove()
                        }
                    })
            })
        }
    }
    function Yq() {
        var b = Lb;
        a.each(B.order, function (c, d) {
            c = yo(c);
            var f = a("#" + (hb + c)).data("_click", b);
            Pc(f);
            if ("mPan" == c)
                f.bind(b, function (a) {
                    db(a);
                    Cc("pan", null, !0)
                });
            else if ("mCrop" == c)
                f.bind(b, function (a) {
                    db(a);
                    Cc("crop", null, !0)
                });
            else if ("mSpin" == c)
                f.bind(b, function (a) {
                    db(a);
                    Cc("spin", null, !0)
                });
            else if ("m3D" == c)
                f.bind(b, function (a) {
                    db(a);
                    Cc("spin", null, !0)
                });
            else if ("mZoomIn" == c)
                wc = f,
                    wc.bind(b, ak),
                    bk(wc, "IN");
            else if ("mZoomOut" == c)
                Xb = f,
                    Xb.bind(b, ck),
                    bk(Xb, "OUT");
            else if ("mMoveTop" == c)
                f.bind(b, function (a) {
                    db(a);
                    ch("N")
                });
            else if ("mMoveRight" == c)
                f.bind(b, function (a) {
                    db(a);
                    ch("E")
                });
            else if ("mMoveBottom" == c)
                f.bind(b, function (a) {
                    db(a);
                    ch("S")
                });
            else if ("mMoveLeft" == c)
                f.bind(b, function (a) {
                    db(a);
                    ch("W")
                });
            else if ("mReset" == c)
                f.bind(b, function (a) {
                    db(a);
                    ag(!1, !1, !0);
                    return !1
                });
            else if ("mHelp" == c)
                f.bind(b, function (a) {
                    db(a);
                    dk()
                });
            else if ("mMap" == c)
                f.bind(b, function (a) {
                    db(a);
                    Vl()
                });
            else if ("mGallery" == c)
                f.bind(b, function (a) {
                    db(a);
                    ek()
                });
            else if ("mDownload" == c)
                f.bind(b, function (b) {
                    db(b);
                    zo(a.axZm.zoomID)
                });
            else if ("mHotspots" == c)
                f.bind(b, function (a) {
                    db(a);
                    im()
                });
            else if (Wa(c, "mCustomBtn")) {
                var g = w(yb("mCustomBtn", "", c));
                if (0 < g) {
                    var h = B["mCustomBtn" + g];
                    if (!K(h))
                        try {
                            h = eval("(" + h.replace(/(\r\n|\n|\r)/gm, "") + ")")
                        } catch (k) { }
                    K(h) && f.bind(b, function (a) {
                        db(a);
                        h()
                    })
                }
            }
            var g = gd()
                , l = Be();
            "mZoomLevel" != c && (f.data("btn", c).data("btnSrc", Ia(c)),
                B.hover && (f.bind(g, {
                    btn: c
                }, Zq),
                    f.bind(l, $q),
                    pa(Ia(c, x ? "_down" : "_over"))),
                B.down && (f.bind(L("start"), ar).bind(L("end") + (B.hover ? "" : " " + oa), br),
                    pa(Ia(c, "_down"))));
            if (!U())
                return !1;
            g = a.axZm.mapButTitle[c.substring(1).charAt(0).toLowerCase() + c.slice(2)];
            f.data("bAlt", g);
            if (g && B.alt && (B.alt.enabled || B.buttonDescr) && (B.buttonDescr && f.bind(nc, function (b) {
                Zj("<div class=" + pi + " id=" + pi + ">" + f.data("bAlt") + "</div>", !1, b, a.axZm.zoomShowButtonDescr)
            }).bind(fk, bg).bind(Ga, bh).bind(Ja, function () {
                bg(!0)
            }),
                B.alt.enabled)) {
                var m = a("<div />");
                f.bind(Ua, function (a) {
                    T(jm);
                    qi();
                    if (f.data("bAlt") && !f.data("dis") && !f.data("touch")) {
                        m.addClass(xo).html(f.data("bAlt"));
                        var b = {}
                            , c = f.offset()
                            , d = Dd()
                            , g = dd()
                            , h = cd()
                            , k = ul();
                        m.css({
                            display: fa,
                            opacity: 0,
                            left: 0,
                            top: 0,
                            zIndex: wj,
                            pointerEvents: E
                        }).appendTo(B.alt.parentID ? "#" + B.alt.parentID : B.alt.pos ? na : "body");
                        m.data("width", m.outerWidth());
                        m.data("height", m.outerHeight());
                        var l = function (a) {
                            var l = c.top
                                , n = c.left
                                , J = w(f.width()) / 2
                                , r = w(f.height())
                                , t = 0;
                            a && (l = a.pageY,
                                n = a.pageX,
                                J = 0,
                                r = 22,
                                t = 5);
                            a = l - B.alt.offset - m.data("height");
                            l = l + r + B.alt.offset;
                            b = {
                                left: n + J - m.data("width") / 2 + t,
                                top: "top" == B.alt.gravity ? a : l
                            };
                            b.top + m.data("height") > h + g - 5 ? b.top = a : b.top - 5 < h && (b.top = l);
                            b.left + m.data("width") > k + d - 5 ? b.left = k + d - m.data("width") - 5 : b.left - 5 < k && (b.left = k + 5);
                            m.css(b)
                        };
                        B.alt.parentID || B.alt.pos ? B.alt.pos && m.css(Th(B.alt.pos, m.data("width"), m.data("height"), B.alt.posMarginX, B.alt.posMarginY)) : l();
                        jm = setTimeout(function () {
                            if (B.alt.anm && !B.alt.parentID) {
                                var a = w(m.css("top"))
                                    , b = B.alt.posMarginY - 2
                                    , d = c.top < a ? 1 : 0;
                                m.data("fT", d).data("nowTop", a).css("top", a + (d ? -b : b)).animate({
                                    opacity: B.alt.opacity,
                                    top: a
                                }, {
                                        duration: B.alt.fadeIn
                                    })
                            } else
                                m.fadeTo(B.alt.fadeIn, B.alt.opacity)
                        }, B.alt.timeout);
                        B.alt.parentID || B.alt.pos || B.alt.mouseFollow && f.bind(Ma, function (a) {
                            l(a)
                        })
                    }
                }).bind(oa + " " + Ga + " " + Ja, function () {
                    T(jm);
                    f.data("touch") || (f.unbind(Ma),
                        B.alt.anm && !B.alt.parentID ? qi() : m.axZmRemove())
                })
            }
        })
    }
    function Pe(b, c) {
        c = c || b;
        var d = a.axZm.mapButTitle[c.substring(1).charAt(0).toLowerCase() + c.slice(2)];
        a("#" + hb + b).attr("src", Ia(c)).data("btnSrc", Ia(c)).data("btn", c).data("bAlt", d)
    }
    function kc(a) {
        return t(B) && B.enabled && Ob(B.order[a]) ? !0 : !1
    }
    function cg() {
        T(ri);
        ri = null;
        Ec ? a("#" + Nd).css("visibility", "visible") : Je(a("#" + Nd))
    }
    function gk(b, c) {
        a("#" + Nd).parent().attr("id") != gc ? cg() : Yb || x || (c ? Ec ? a("#" + Nd).css("visibility", "hidden") : Jf(a("#" + Nd)) : (T(ri),
            ri = null,
            ri = setTimeout(function () {
                gk(b, 1)
            }, a.axZm.autoHideEllDelay)))
    }
    function hk() {
        si[0] && (T(ti),
            ti = null,
            a.each(si, function (b, c) {
                Ec ? a("#" + c).css("visibility", "visible") : Je(a("#" + c))
            }))
    }
    function km(b, c) {
        Yb || x || !si[0] || (c ? a.each(si, function (b, c) {
            Ec ? a("#" + c).css("visibility", "hidden") : Jf(a("#" + c))
        }) : (T(ti),
            ti = null,
            ti = setTimeout(function () {
                km(b, 1)
            }, a.axZm.autoHideEllDelay)))
    }
    function yo(b) {
        !ta() || "mSpin" != b && "m3D" != b || (b = a.axZm.zAxis ? "m3D" : "mSpin");
        return b
    }
    function Ao(b) {
        if (!Bo || b) {
            b && a("[id^=" + hb + "]").remove();
            Bo = !0;
            if (!t(B) || !B.enabled)
                return !1;
            if ("auto" == B.enabled && !x)
                return a.axZm.mNavi.enabled = !1;
            tc(B.order) && (B.order = B.orderDefault);
            var c = Fd(B.gravity)
                , d = B.containerFixedWidth
                , f = B.containerFixedHeight
                , g = B.ellementRows
                , h = B.firstEllMargin
                , k = B.rowMargin
                , l = B.parentID
                , m = B.customPos
                , n = 0
                , q = 0
                , u = 0;
            if ("left" == c || "right" == c)
                B.alignment = "vert";
            if ("top" == c || "bottom" == c || 1 < g)
                B.alignment = "horz";
            a("#" + Nd).axZmRemove();
            var C = a("<div />").attr({
                id: Nd
            }).css({
                position: l ? "" : V,
                zIndex: 3,
                pointerEvents: E,
                opacity: Ec || x || l ? "" : B.mouseOver ? 0 : 1,
                visibility: Ec && B.mouseOver && !l ? "hidden" : ""
            }).addClass(B.cssClass);
            if (B.mouseOver && !x)
                na.unbind(Ua, cg).unbind(oa, gk).bind(Ua, cg).bind(oa, gk).one(Ma, cg).unbind(Ua, hk).unbind(oa, km).bind(Ua, hk).bind(oa, km).one(Ma, hk);
            var v = 0
                , p = 0
                , s = 0;
            a.each(B.order, function (b, c) {
                ta() || "mSpin" != b && "m3D" != b ? M || "mFullScreen" != b && "mFullScreenExit" != b ? ta() || "mSpinPlay" != b && "mSpinPause" != b ? "mFullScreenExit" == b ? delete B.order.mFullScreenExit : "mPause" == b ? delete B.order.mPause : "mSpinPause" == b ? delete B.order.mSpinPause : t(m) && t(m[b]) && t(m[b].css) || t(a.axZm.icons[b]) && s++ : ("mSpinPlay" == b && delete B.order.mSpinPlay,
                    "mSpinPause" == b && delete B.order.mSpinPause) : ("mFullScreen" == b && delete B.order.mFullScreen,
                        "mFullScreenExit" == b && delete B.order.mFullScreenExit) : ("mSpin" == b && delete B.order.mSpin,
                            "m3D" == b && delete B.order.m3D)
            });
            var J = Ba(s / g)
                , w = {}
                , z = {}
                , y = 1
                , ja = !0;
            a.each(B.order, function (b, c) {
                b = yo(b);
                if (t(a.axZm.icons[b])) {
                    var d = !1;
                    if ("mEmpty1" == b || "mEmpty1" == b || "mZoomLevel" == b)
                        d = !0;
                    var f = hb + b
                        , l = !1;
                    t(m) && t(m[b]) && (l = !m[b].parentID && !x && m[b].mouseOver,
                        si.push(hb + b));
                    var s = "mZoomLevel" == b ? a("<div />").attr("id", hb + "mZoomLevel").addClass(Nd + "ZoomLevel axZm_mNaviButtons").css({
                        "float": "left",
                        pointerEvents: E,
                        width: a.axZm.icons.mZoomLevel.w,
                        height: a.axZm.icons.mZoomLevel.h
                    }) : Co(b, !1, f).addClass("axZm_mNaviButtons").css({
                        "float": "left",
                        pointerEvents: d ? E : "auto",
                        cursor: d ? "auto" : yc,
                        opacity: Ec || l ? "" : 0
                    });
                    Ec || d || pa(Ia(b), null, function () {
                        Ec || l || s.fadeTo(150, 1, function () {
                            a(this).css({
                                opacity: ""
                            })
                        })
                    });
                    t(m) && t(m[b]) && t(m[b].css) ? (d = m[b].css,
                        f = m[b]["class"],
                        Wa(d.left, "%") && (d.marginLeft = "-" + r(a.axZm.icons[b].w / 2) + "px"),
                        Wa(d.top, "%") && (d.marginTop = "-" + r(a.axZm.icons[b].h / 2) + "px"),
                        f && s.addClass(f),
                        s.css(d).appendTo(m[b].parentID ? "#" + m[b].parentID : na),
                        l && (a("#" + hb + b).css({
                            display: E
                        }),
                            na.bind(Ua, function () {
                                Je(a("#" + hb + b))
                            }).bind(oa, function () {
                                Jf(a("#" + hb + b))
                            }).one(Ma, function () {
                                Je(a("#" + hb + b))
                            }))) : (v++ ,
                                p++ ,
                                d = {},
                                "horz" == B.alignment ? (n += a.axZm.icons[b].w + c,
                                    u = Math.max(u, a.axZm.icons[b].h),
                                    ja && (w[y] = 0,
                                        z[y] = 0),
                                    w[y] += a.axZm.icons[b].w + c,
                                    z[y] = Math.max(z[y], a.axZm.icons[b].h + (y < g ? k : 0)),
                                    d.marginRight = c,
                                    ja && (d.marginLeft = h,
                                        n += h,
                                        w[y] += h),
                                    y < g && (d.marginBottom = k)) : (n += a.axZm.icons[b].h + c,
                                        q = Math.max(q, a.axZm.icons[b].w),
                                        d.marginBottom = c,
                                        ja && (d.marginTop = h,
                                            n += h)),
                                s.css(d).appendTo(C),
                                ja = !1,
                                p == J && (y += 1,
                                    p = 0,
                                    ja = !0))
                }
            });
            if (0 != v) {
                if ("horz" == B.alignment) {
                    var A = 0
                        , P = 0;
                    1 < g ? (a.each(w, function (a, b) {
                        A = Math.max(b, A)
                    }),
                        a.each(z, function (a, b) {
                            P += b
                        })) : (A = n,
                            P = u);
                    C.css({
                        width: d || A,
                        height: f || P
                    })
                } else
                    C.css({
                        width: d || q,
                        height: f || n
                    });
                C.css({
                    position: V
                }).appendTo(l ? "#" + l : na);
                lm(a.axZm.fsi);
                dg(Nd);
                N("onMobileNaviBuild", b)
            }
            setTimeout(Yq, 10)
        }
    }
    function lm(b) {
        if (!t(B) || !B.enabled)
            return !1;
        var c = Fd(B.gravity)
            , d = B.parentID
            , f = {}
            , g = a("#" + Nd)
            , f = g.attr("class") && -1 != g.attr("class").indexOf("axZm_displayNone");
        g.removeAttr("class");
        f && g.addClass("axZm_displayNone");
        !d || b && "window" == a.axZm.fullScreenRel ? (b || !B.mouseOver || x || (gk(),
            na.one(Ma, cg)),
            b ? g.addClass(B.cssClassFS) : g.addClass(B.cssClass),
            f = Th(c, g.outerWidth(), g.outerHeight(), b ? B.offsetHorzFS : B.offsetHorz, b ? B.offsetVertFS : B.offsetVert),
            f.position = V,
            g.appendTo(na).css(f),
            !1 == B.fullScreenShow && b && "window" == a.axZm.fullScreenRel ? g.css("display", E) : g.css("display", fa),
            !0 != B.onlyFullScreen || b && "window" == a.axZm.fullScreenRel || g.css("display", E)) : (g.css({
                position: "",
                left: "",
                top: "",
                right: "",
                bottom: "",
                marginLeft: "",
                marginTop: "",
                display: fa
            }).addClass(B.cssClassParentID).appendTo("#" + d),
                B.setParentWidth && a("#" + d).css("width", g.outerWidth()),
                B.setParentHeight && a("#" + d).css("height", g.outerHeight()))
    }
    function ch(b) {
        if (Fb(G).w != I) {
            var c = {
                dir: b,
                pMove: a.axZm.pMove / 100
            };
            Vb();
            Hb(z / 2, y / 2, {
                action: "Wheel",
                move: c,
                pZoom: 0,
                motion: a.axZm.zoomEaseMove,
                speed: a.axZm.moveSpeed,
                realAction: "onButtonClickMove_" + b,
                ovr: !0,
                deaktBut: !1,
                ajxTo: a.axZm.buttonAjax,
                waitNext: 100
            })
        }
    }
    function Xj(b, c) {
        if (a.axZm.naviPanBut && gb) {
            var d = {
                W: "ML",
                N: "MT",
                E: "MR",
                S: "MB"
            }
                , f = {
                    W: "moveLeft",
                    N: "moveTop",
                    E: "moveRight",
                    S: "moveBottom"
                };
            b && (d = {
                dir: d[b]
            });
            a.each(d, function (b, c) {
                cr(b) || a("#axZm_zoomNavi" + c).fadeTo(200, 1);
                Oa("axZm_zoomNavi" + c, f[b], !1);
                a("#axZm_zoomNavi" + c).unbind(Ha()).bind(Ha(), function (c) {
                    Jb(c, a(this)) && ch(b)
                })
            });
            void 0 === c && wo()
        }
    }
    function wo() {
        a.axZm.zoomWIDTH && (1 >= a.axZm.zoomX1 && ke("W", !0),
            1 >= a.axZm.zoomY1 && ke("N", !0),
            a.axZm.zoomX1 + a.axZm.zoomWIDTH >= H && ke("E", !0),
            a.axZm.zoomY1 + a.axZm.zoomHEIGHT >= F && ke("S", !0))
    }
    function cr(b) {
        if (a.axZm.zoomWIDTH) {
            if ("W" == b)
                return 1 >= a.axZm.zoomX1 ? !0 : !1;
            if ("N" == b)
                return 1 >= a.axZm.zoomY1 ? !0 : !1;
            if ("E" == b)
                return a.axZm.zoomX1 + a.axZm.zoomWIDTH >= H ? !0 : !1;
            if ("S" == b)
                return a.axZm.zoomY1 + a.axZm.zoomHEIGHT >= F ? !0 : !1
        } else
            return !1
    }
    function dr() {
        a.axZm.naviRestoreBut && gb && (Oa("axZm_zoomNavi100", "reset", !1),
            a("#axZm_zoomNavi100").fadeTo(200, 1).unbind(Ha()).bind(Ha(), function (b) {
                Jb(b, a(this)) && (Uf(),
                    ag(!1, !1, !0))
            }))
    }
    function ui() {
        a.axZm.naviZoomBut && gb && (a("#" + dh).attr("src", Ia("zoomOut")).fadeTo(200, Xc),
            ob(dh))
    }
    function er(b) {
        b instanceof jQuery || (b = a(b));
        b.data("lock", !0);
        setTimeout(function () {
            b.data("lock", !1)
        }, 100)
    }
    function Jb(b, c) {
        b && db(b);
        var d = c;
        d instanceof jQuery || (d = a(d));
        if (d.data("lock"))
            return !1;
        er(c);
        return !0
    }
    function Yj() {
        if (a.axZm.naviZoomBut && gb) {
            ob(dh);
            Od();
            var b = L("end");
            a("#" + dh).fadeTo(200, 1).bind(b, ck);
            bk("#" + dh, "OUT", !0);
            Oa(dh, "zoomOut", !1)
        }
    }
    function Wj() {
        a.axZm.naviZoomBut && gb && (Oa(eg, "zoomIn", !1),
            a("#" + eg).fadeTo(200, Xc),
            ob(eg))
    }
    function Zg() {
        if (a.axZm.naviZoomBut && gb) {
            ob(eg);
            Od();
            var b = L("end");
            a("#" + eg).fadeTo(200, 1).bind(b, ak);
            bk("#" + eg, "IN", !0);
            Oa(eg, "zoomIn", !1)
        }
    }
    function mm(b) {
        b = b || {};
        var c = {
            action: "Wheel",
            realAction: b.realAction || "onZoomInButton",
            dir: "IN",
            ovr: !0,
            deaktBut: !1,
            motion: b.motion || a.axZm.zoomEaseIn,
            speed: 0 <= b.speed ? b.speed : a.axZm.zoomSpeed,
            pZoom: b.pZoom || a.axZm.pZoom,
            waitNext: b.waitNext || 100,
            ajxTo: b.ajxTo || 1,
            stepZoom: b.stepZoom || !1,
            noWait: !0
        };
        Vb();
        return b.stepZoom ? vb(c) : Hb(z / 2, y / 2, c)
    }
    function Do(b) {
        b = b || {};
        var c = {
            action: "Wheel",
            realAction: b.realAction || "onZoomOutButton",
            dir: "OUT",
            ovr: !0,
            deaktBut: !1,
            motion: b.motion || a.axZm.zoomEaseOut,
            speed: b.speed || a.axZm.zoomOutSpeed,
            pZoom: b.pZoom || a.axZm.pZoomOut,
            waitNext: b.waitNext || 100,
            ajxTo: b.ajxTo || 1,
            stepZoom: b.stepZoom || !1,
            noWait: !0
        };
        Vb();
        return b.stepZoom ? vb(c) : Hb(z / 2, y / 2, c)
    }
    function Od(a, c) {
        ik && (clearTimeout(ik),
            ik = null);
        jk && (clearInterval(jk),
            jk = null,
            a && Eo(a, !0));
        if (c) {
            var d = c.data("_click") || L("end");
            "IN" == a ? c.unbind(d, ak).bind(d, ak) : c.unbind(d, ck).bind(d, ck)
        }
    }
    function bk(b, c, d) {
        b instanceof jQuery || (b = a(b));
        var f = b.data("_click") || L("end");
        d = L("start", "press");
        var g = function (d) {
            d.preventDefault();
            ga.cancel();
            Od();
            ik = setTimeout(function () {
                Od();
                qi(1);
                var d = null;
                b.unbind(f).unbind(oa + ".press").bind(f + " " + oa + ".press", function () {
                    d || (Od(c, a(this)),
                        qi(1))
                }).bind(f, function (b) {
                    var f = a(this).data("btn");
                    b = fd(b);
                    d = !0;
                    B.down && f && qi(1);
                    f || (f = Ia("IN" == c ? "zoomIn" : "zoomOut", b ? "" : "_over"),
                        a(this).attr("src", f))
                });
                Vb();
                jk = setInterval(function () {
                    Eo(c)
                }, 30)
            }, 300)
        };
        b.unbind(d, g).bind(d, g)
    }
    function Eo(b, c) {
        c && (Na = !1);
        c && a.axZm.zmData && 1 == a.axZm.zmData.zoomRatio || Hb(r(z / 2), r(y / 2), {
            dir: b,
            action: "Wheel",
            realAction: "IN" == b ? "onZoomInButton" : "onZoomOutButton",
            deaktBut: !1,
            pZoom: c ? 30 : 6,
            anm: c ? !0 : !1,
            ajxTo: c ? 550 : 250,
            motion: c ? a.axZm.zoomEaseIn : "linear",
            brdIn: 1.025,
            brdOut: 1.025,
            speed: c ? 500 : 30,
            ovrLock: c ? !0 : !1,
            lock: c ? !1 : !0,
            waitNext: 0,
            ovr: !0
        })
    }
    function nm() {
        Wj();
        ui();
        ke()
    }
    function ki() {
        S.unbind(L("start", O), Pd).unbind(L("move", O), Qe).unbind(L("end", O), Re).unbind(L("start", O, !0), le).unbind(L("move", O, !0), eh);
        a(document).unbind(Ma + ".az " + Ga + ".az", Qe).unbind(Ja + ".az", Re)
    }
    function ah(a) {
        if (a)
            return Fo();
        a = null;
        if (Qa || bb)
            a && clearTimeout(a),
                a = setTimeout(function () {
                    return ah()
                }, 50);
        else
            return a && clearTimeout(a),
                Fo()
    }
    function Fo() {
        Pc(S);
        Y.css("position", V);
        G.css("position", V);
        S.unbind(".azStp").unbind("." + O);
        a(document).unbind(Ga + ".az " + Ja + ".az " + Ma + ".az " + oa + ".az");
        S.css({
            cursor: a.axZm.cursor.grab
        });
        Ie("enable");
        Sf = 0;
        Ea = {};
        Fc = {};
        Pa = {};
        S.bind(L("start", O), Pd);
        L("start", null, !0) && S.bind(L("start", null, !0), le)
    }
    function Fb(a) {
        if (!a)
            return {
                l: 0,
                t: 0,
                h: 0,
                w: 0
            };
        var c = 0, d = 0, f;
        if (f = co(a.css(ia("transform"))))
            c = w(f[4]),
                d = w(f[5]);
        c = parseInt(a[0].style.left) + c;
        d = parseInt(a[0].style.top) + d;
        f = parseInt(a[0].style.width);
        a = parseInt(a[0].style.height);
        return {
            l: c,
            t: d,
            h: a,
            w: f
        }
    }
    function Go(a, c, d, f, g) {
        a -= c;
        d = f - d;
        ea(Math.sqrt(Math.pow(a, 2) + Math.pow(d, 2)));
        kk = d = Math.atan2(d, a);
        g ? (vi = ea(180 * d / Math.PI),
            0 > vi && (vi = 360 - R(vi))) : (Gc = ea(180 * d / Math.PI),
                0 > Gc && (Gc = 360 - R(Gc)))
    }
    function fr() {
        if (t(la.ev) && la.pX && la.pY) {
            var a = Gl(Xa(la.ev, 0));
            la.accX = la.accX && a.pageX == la.pX ? la.accX / 2 : 3 * (la.pX - a.pageX) / 100;
            la.accY = la.accY && a.pageY == la.pY ? la.accY / 2 : 3 * (la.pY - a.pageY) / 100;
            la.pX = a.pageX;
            la.pY = a.pageY
        }
    }
    function Ho(a) {
        a = Gl(Xa(a, 0));
        la.pX = a.pageX;
        la.pY = a.pageY;
        la.accX = 0;
        la.accY = 0;
        clearInterval(la.intrv);
        la.intrv = setInterval(fr, 20)
    }
    function Tg(b, c) {
        T(om);
        om = null;
        var d = fg = !1;
        x || a(document).unbind(Ja + ".azd").unbind(oa + ".azd");
        b && b.type == oa && !c && (d = !0);
        !0 !== d || c ? (c && (d = !0),
            K(qb) && qb(d)) : om = setTimeout(function () {
                Tg(null, !0)
            }, 1)
    }
    function gg(b, c, d, f, g, h, k, l, m) {
        if (ha || Na && !k)
            return x && d && d.preventDefault(),
                !1;
        pm = a.axZm.zoomDragAnm;
        D.msie && 9 > D.versionNumber && (pm = !1);
        var n;
        k = !1;
        var q = h ? !0 : pm, u = g ? g : a.axZm.zoomDragSpeed, C = h ? h : a.axZm.zoomDragMotion, v = a.axZm.zoomDragAjax, p, s, J, w, Lf, A;
        h = {};
        var ja, B, P, Z, K, E, Ke, ua;
        m && t(m) && (n = m);
        !1 !== b && !1 !== c || !d || (n || (n = Va(Xa(d, 0))),
            b = Ea.x - n.x,
            c = Ea.y - n.y);
        h = ca && M && Nh() ? D.win ? 20 : 1 : Io ? 20 : 50;
        g || (x && t(n) && t(Ea) && (Go(Ea.x, n.x, Ea.y, n.y),
            qm = 45 >= Gc && 0 <= Gc ? "left" : 360 >= Gc && 315 <= Gc ? "left" : 135 <= Gc && 225 >= Gc ? "right" : 45 < Gc && 135 > Gc ? "down" : "up"),
            a.axZm.zoomDragPhysics && t(n) && t(Ea) && (Go(wi ? wi : Ea.x, n.x, xi ? xi : Ea.y, n.y, !0),
                wi = n.x,
                xi = n.y));
        if (Pa.w <= z && Pa.h <= y && (0 == b && 0 == c || !f || (a.axZm.dragDrag = !0),
            k = !0,
            ta()))
            return;
        ga.cancel();
        if (k && !ta() && a.axZm.gallerySwipe)
            f = -b,
                !ba && R(f) > (x ? 5 : 3) && (g = Jo(),
                    ba = {},
                    ba.oLen = g,
                    hd(),
                    Q.empty(),
                    Ra = null,
                    Pb.css("overflow", "visible"),
                    lk(),
                    1 < g && (ba.p = rm("prev", 0, 0, 1),
                        ba.n = rm("next", 0, 0, 1),
                        t(ba.p) ? (ba.p = ba.p.b,
                            ba.pc = {},
                            ba.pi = !0) : (ba.pc = Ko("prev"),
                                ba.pd = sm("prev")),
                        t(ba.n) ? (ba.n = ba.n.b,
                            ba.nc = {},
                            ba.ni = !0) : (ba.nc = Ko("next"),
                                ba.nd = sm("next")),
                        g = ba.pd && !ba.pd.iw ? a("<div />").addClass("axZm_loading") : a("<img>").attr("src", ba.p).css(ba.pc),
                        ba.pi && g.addClass("axZm_prevNextIcon"),
                        g = a("<div />").addClass("axZm_prevNext").append(g),
                        k = ba.nd && !ba.nd.iw ? a("<div />").addClass("axZm_loading") : a("<img>").attr("src", ba.n).css(ba.nc),
                        ba.ni && k.addClass("axZm_prevNextIcon"),
                        k = a("<div />").css({
                            transform: Ce("100%", 0)
                        }).addClass("axZm_prevNext").append(k),
                        fh ? (g.css({
                            transform: Ce("-100%", 0)
                        }),
                            k.css({
                                transform: Ce("100%", 0)
                            })) : (g.css({
                                marginLeft: "-100%"
                            }),
                                k.css({
                                    marginLeft: "100%"
                                })),
                        g.appendTo(Pb),
                        k.appendTo(Pb)),
                    gr("slidingAnm", function () {
                        if (t(ba) && U()) {
                            ba.lP || (ba.lP = 0);
                            ba.lP += (ba.l - ba.lP) / 3;
                            var a = {};
                            fh ? a[ia("transform")] = Ce(ba.lP + "px", 0) : a.left = ba.lP + "px";
                            Pb.css(a)
                        } else
                            Lo("slidingAnm")
                    })),
                ba && (1 >= ba.oLen ? f = f / 2 - f / 3 : R(f) >= z && (f = 0 < f ? z + 1 / (f / z) * (f - z) : -z - (R(f) - z) * (1 / (R(f) / z))),
                    ba.l = f);
        else {
            Na = !0;
            me = setTimeout(function () {
                Na = !1
            }, h);
            0 == b && 0 == c || !f || (a.axZm.dragDrag = !0);
            a.axZm.zmData && (v = q && !x ? g ? g + 10 : 2E3 < u ? 2E3 : u : x ? 500 : 750);
            E = a.axZm.zoomWIDTH && a.axZm.zoomHEIGHT ? {
                x1: a.axZm.zoomX1,
                y1: a.axZm.zoomY1,
                w: a.axZm.zoomWIDTH,
                h: a.axZm.zoomHEIGHT
            } : {
                    x1: 0,
                    y1: 0,
                    w: H,
                    h: F
                };
            h = Fc.w ? Fc : E;
            d = Pa.l - b;
            m = Pa.t - c;
            Lf = Pa.w;
            A = Pa.h;
            Ke = Lf / H;
            ua = A / F;
            0 >= Pa.l ? (0 < d && (d = 0),
                R(d) + h.w * Ke > Lf && (d = h.w * Ke - Lf)) : 0 < Pa.l && (d = Pa.l);
            0 >= Pa.t ? (0 < m && (m = 0),
                R(m) + h.h * ua > A && (m = h.h * ua - A)) : 0 < Pa.t && (m = Pa.t);
            J = {};
            J.left = r(d);
            J.top = r(m);
            p = {};
            p.left = r(d + E.x1 * Ke);
            p.top = r(m + E.y1 * ua);
            M && (ja = {},
                ja.left = Yc.left - b,
                ja.top = Yc.top - c,
                0 >= Pa.l && Lf > z ? (b = R(Pa.l - b) + h.w * Ke,
                    0 == d ? ja.left -= b - z : b > Lf && (ja.left += b - Lf)) : ja.left = Yc.left,
                0 >= Pa.t && A > y ? (c = R(Pa.t - c) + h.h * ua,
                    0 == m ? ja.top -= c - y : c > A && (ja.top += c - A)) : ja.top = Yc.top,
                ja.left = r(ja.left),
                ja.top = r(ja.top));
            s = {
                queue: !1,
                duration: u,
                easing: C,
                complete: function () {
                    bb = !1
                }
            };
            w = {
                queue: !1,
                duration: u,
                easing: C,
                complete: function () {
                    Qa = !1
                }
            };
            if (qa) {
                c = I * a.axZm.mapFract;
                b = W * a.axZm.mapFract;
                var T = h.w / H * c - ra, V = h.h / F * b - ra, gh, aa;
                gh = 0 > d ? R(d) / Ke / H * c : 0;
                aa = 0 > m ? R(m) / ua / F * b : 0;
                0 > gh && (gh = 0);
                0 > aa && (aa = 0);
                T > c - ra && (T = c - ra);
                V > b - ra && (V = b - ra);
                T + gh > c - ra && (gh = c - ra - T);
                V + aa > b - ra && (aa = b - ra - V)
            }
            B = 0 > d ? R(d) / Ke : 0;
            P = 0 > m ? R(m) / ua : 0;
            Z = B + h.w;
            K = P + h.h;
            X.movePar = {
                X1: B,
                Y1: P,
                W: h.w,
                H: h.h
            };
            Rb || a.axZm.zmData || k || (!ca && (x && a.axZm.fsi || Mo) ? X.byLoadTouch = function () {
                Sg(X.movePar)
            }
                : Rb = setTimeout(function () {
                    Rb = null;
                    Sg(X.movePar)
                }, x ? 1E3 : g ? 100 : 500));
            x && (X.lastMove = {
                tile: ja,
                img: p,
                back: J
            },
                X.lastMove.img = {},
                X.lastMove.img.width = E.w * Ke,
                X.lastMove.img.height = E.h * ua);
            var ea = function (b, c, d, f, g, h) {
                ga.cancel();
                zc = null;
                Od();
                if (ha)
                    return !1;
                ge();
                b = r(b);
                c = r(c);
                d = r(d);
                f = r(f);
                a.axZm.panSwitched && (Ie("disable"),
                    ki(),
                    Ig(!1, !1, a.axZm.cursor.grab, n));
                g || (md(),
                    Lg());
                a.axZm.lastZoom = {
                    x1: b,
                    y1: c,
                    x2: d,
                    y2: f
                };
                (l || h) && N("onDragEndAcc", a.axZm.lastZoom);
                Na = !1;
                he(Yd(b, c, d, f), Kd, function () {
                    try {
                        delete a.axZm.zmData
                    } catch (b) { }
                }, !1, !0)
            };
            qb = function (a, b) {
                x && Oh();
                ga.cancel();
                ga = null;
                ga = new Ld(function () {
                    U() && (ga.cancel(),
                        ea(B, P, Z, K, a, b))
                }
                    , a ? 1 : v)
            }
                ;
            fg || (x ? S.unbind(L("end", O, !0), Tg).bind(L("end", O, !0), Tg) : a(document).unbind(Ja + ".azd", Tg).bind(Ja + ".azd", Tg));
            fg = !0;
            if (!k) {
                q && !x && (M ? Ug = !0 : bb = !0,
                    Qa = !0);
                var fa = function () {
                    qa && oo(r(T), r(V), r(gh), r(aa), u, C, a.axZm.zoomMapSelOpacity, !1, q)
                };
                q ? Mn(function () {
                    G.stop(!0, !1)[da](J, w);
                    if (ca && M)
                        Q.stop(!0, !1)[da](J, w);
                    else if (M)
                        Q.stop(!0, !1)[da](ja, {
                            queue: !1,
                            duration: u,
                            easing: C,
                            complete: function () {
                                Ug = !1
                            }
                        });
                    else if (!M)
                        Y.stop(!0, !1)[da](p, s);
                    if ($)
                        $.stop(!0, !1)[da](J, w);
                    fa()
                }) : Mn(function () {
                    G.stop(!0, !1).css(J);
                    ca && M ? Q.stop(!0, !1).css(J) : M ? Q.stop(!0, !1).css(ja) : M || Y.stop(!0, !1).css(p);
                    $ && $.stop(!0, !1).css(J);
                    fa()
                });
                f && N("onDragDrag", {
                    x1: B,
                    y1: P,
                    x2: Z,
                    y2: K
                })
            }
        }
    }
    function Rj(a, c) {
        var d = a.x - c.x
            , f = a.y - c.y;
        return Math.sqrt(d * d + f * f)
    }
    function No(a, c) {
        var d = (a.x + c.x) / 2
            , f = (a.y + c.y) / 2;
        return {
            x: R(d),
            y: R(f),
            orgX: d,
            orgY: f
        }
    }
    function le(b) {
        if (3 === Fe(b))
            return !1;
        if (Gd(b)) {
            b.preventDefault();
            if (ha)
                return !1;
            ga.cancel();
            qb = null;
            var c = 1;
            a.axZm.zmData && (c = a.axZm.zmData.pZoom,
                a.axZm.zmData.p_xClick = 0,
                a.axZm.zmData.p_yClick = 0);
            X.oTs = {};
            X.oTs.lastScale = c;
            if ("pointer" == ed(b)) {
                if (!t(Ya[0]))
                    return;
                c = Va(Ya[0]);
                b = Va(Ya[1])
            } else
                c = Va(Xa(b, 0)),
                    b = Va(Xa(b, 1));
            X.oTs.startDist = Rj(c, b);
            X.oTs.startCenter = No(c, b);
            S.unbind(L("start", O, !0), le).unbind(L("move", O, !0), eh).bind(L("move", O, !0), eh).unbind(L("end", O, !0), tm).bind(L("end", O, !0), tm)
        } else
            S.unbind(L("move", O, !0), eh)
    }
    function eh(b) {
        if (b)
            if (b.preventDefault(),
                !X || !X.oTs)
                le(b);
            else if (3 !== Fe(b))
                if (Gd(b) && X) {
                    if (ha || Na)
                        return !1;
                    qb = null;
                    ga.cancel();
                    X.oTs.moved = !0;
                    var c, d;
                    "pointer" == ed(b) ? (c = Va(Ya[0]),
                        d = Va(Ya[1])) : (c = Va(Xa(b, 0)),
                            d = Va(Xa(b, 1)));
                    b = No(c, d);
                    c = Rj(c, d) / X.oTs.startDist * X.oTs.lastScale;
                    X.oTs.scale = c;
                    a.axZm.pinchZoomOnlyDrag && (c = 1,
                        X.oTs.scale = c);
                    Hb(b.x, b.y, {
                        action: "Wheel",
                        realAction: "",
                        dir: 1 <= c ? "IN" : "OUT",
                        scale: c,
                        orgX: b.orgX,
                        orgY: b.orgY,
                        anm: !1,
                        lock: !0,
                        waitNext: 0,
                        brdIn: 1,
                        ajxTo: M && (Ca || ie) ? 750 : 1E3,
                        brdOut: 1,
                        ovr: !0
                    })
                } else
                    S.unbind(L("move", O, !0), eh)
    }
    function tm(a) {
        a.preventDefault();
        S.unbind(L("start", O, !0), le).unbind(L("move", O, !0), eh).unbind(L("end", O, !0), tm).bind(L("start", O, !0), le);
        Ig();
        M && (Ca || ie) && ga.run()
    }
    function Il() {
        He = null;
        T(Cj);
        T(Ef);
        T(Oo);
        um && 0 < cb && za(1) - um <= cb && (He = za(1));
        um = za(1)
    }
    function Pd(b) {
        if (ba || ha || hh(b))
            return !1;
        kd(b);
        Fe(b, 1);
        x && Ed() && S.unbind(Ed("cancel", O)).bind(Ed("cancel", O), Po);
        var c = cd();
        yi = Tn();
        var d = a.axZm.cursor.grabbing;
        S.css({
            cursor: d
        });
        a("body").css("cursor", d);
        a(window).unbind("contextmenu.azTemp").bind("contextmenu.azTemp", function (a) {
            a.preventDefault();
            return !1
        });
        yf = mk();
        x ? Yh(wf(), c) : yf || D.msie ? (D.msie || b.stopPropagation(),
            S.css({
                "-moz-user-select": "all",
                zIndex: wf() + 10
            })) : Yh(wf(), c);
        ge();
        Fc = {};
        ga.cancel();
        ne = null;
        Qb();
        Ub();
        Hd();
        Xh(1);
        Za(!1, !1, a.axZm.zoomWIDTH ? !0 : !1);
        Yb = !0;
        X.lastX = !1;
        X.lastY = !1;
        qb = null;
        fg = !1;
        a.axZm.dragDrag = !1;
        vm = !0;
        Se = 0;
        wb = !1;
        Ie("disable");
        Pc(S);
        Na = !1;
        Sf = za();
        Il();
        yf && b.target && b.originalEvent && (b.target.setPointerCapture && b.originalEvent.pointerId ? b.target.setPointerCapture(b.originalEvent.pointerId) : b.target.setCapture && b.target.setCapture());
        x ? S.unbind(L("start", O), Pd).unbind(L("move", O), Qe).unbind(L("end", O), Re).bind(L("move", O), Qe).bind(L("end", O), Re) : (a(document).unbind(Ma + ".az", Qe).bind(Ma + ".az", Qe),
            a(document).unbind(Ja + ".az", Re).bind(Ja + ".az", Re),
            S.unbind(L("start", O), Pd));
        c = Va(Xa(b, 0));
        Ea.x = c.x;
        Ea.y = c.y;
        Pa = Fb(G);
        M && Q && (Yc = {
            left: ca ? 0 : Q[0].style.left,
            top: ca ? 0 : Q[0].style.top
        });
        a.axZm.zmData && (xc(),
            Fc = pb(),
            Pa = Fb(G),
            M || x || gg(0, 0, b));
        x && (Vb(),
            Nh() && (X.matrix = co(G.css(ia("transform"))),
                void 0 === X.matrix[4] && (X.prevTransL = 0),
                void 0 === X.matrix[5] && (X.prevTransT = 0)),
            Gd(b) && (a.axZm.dragDrag = !0));
        Ho(b);
        La("onDragStart") && N("onDragStart")
    }
    function Qe(b) {
        if (ha || Na)
            return b.preventDefault(),
                !1;
        if (3 !== Fe(b) && !hh(b)) {
            var c = Va(Xa(b, 0));
            !x && 0 == Se && ca && a.axZm.zmData && (1 <= R(c.x - Ea.x) || 1 <= R(c.y - Ea.y)) && (xc(1),
                Fc = pb(),
                Pa = Fb(G));
            if (!wb && x && !a.axZm.touchPageScollDisable && 0 === Se && !Gd(b)) {
                var d = c.x - Ea.x
                    , f = c.y - Ea.y
                    , g = a.axZm.touchDragPageScroll
                    , h = a.axZm.touchPageScrollExcl;
                x && g && (!Lc() || zg()) && 0.5 * R(f) > R(d) && (a.axZm.touchDragPageScrollZoomed || !a.axZm.zmData && !a.axZm.zoomWIDTH ? (d = a("#" + (a.axZm.fsi ? "zFsO" : oc)).parent().attr("id"),
                    "axZm_zoomCornerRadius" == d && (d = a("#axZm_zoomCornerRadius").parent().attr("id")),
                    h && d && -1 != d.toLowerCase().indexOf(h.toLowerCase()) ? wb = !1 : kj(g) ? (a.axZm.fsi ? a("#zFsO").width() : a("#" + oc).width()) / a(window).width() > g && (wb = !0) : wb = !0) : wb = !1)
            }
            if (!wb || yi)
                b.preventDefault(),
                    zi = 1;
            else
                return b.stopPropagation(),
                    !0;
            if (!a.axZm.dragDrag && (!x || x && ed(b) == yc) && (c || (c = Va(Xa(b, 0))),
                c.x == Ea.x && c.y == Ea.y)) {
                b.stopPropagation();
                return
            }
            b.stopPropagation();
            if (Gd(b))
                wb = !1,
                    a.axZm.dragDrag = !0,
                    ga.cancel();
            else {
                g = za();
                la.ev = b;
                if (x)
                    a.axZm.dragDrag = !0,
                        h = Xa(b, 0),
                        X.lastX = h.pageX,
                        X.lastY = h.pageY;
                else {
                    if (!a.axZm.dragDrag && (c || (c = Va(Xa(b, 0))),
                        1 > R(c.x - Ea.x) && 1 > R(c.y - Ea.y)))
                        return;
                    a.axZm.dragDrag || (a.axZm.dragDrag = !0,
                        c || (c = Va(Xa(b, 0))),
                        Ea.x = c.x,
                        Ea.y = c.y,
                        Pa = Fb(G),
                        M && (Yc = {},
                            h = Q.position(),
                            Yc.left = w(h.left),
                            Yc.top = w(h.top)));
                    X.lastX = b.pageX;
                    X.lastY = b.pageY
                }
                Se++;
                gg(!1, !1, b, !0, null, null, null, null, c);
                Sf = g
            }
        }
    }
    function Re(b) {
        x && b.preventDefault();
        if (hh(b))
            return Qo(),
                !1;
        zi = 0;
        clearInterval(la.intrv);
        la.intrv = null;
        var c = wb;
        Yb = wb = !1;
        var d = Ig(b, !1, a.axZm.cursor.grab);
        d || (d = Va(Xa(b)));
        var f = He ? !0 : !1;
        He = null;
        if (!1 === a.axZm.dragDrag && !c && b)
            if (ga.cancel(),
                qb = null,
                fg = !1,
                ge(),
                0 < cb && !f && (Ef = setTimeout(Ej, cb),
                    a.axZm.tapHideAll && (Cj = setTimeout(Dj, cb))),
                a.axZm.disableClickZoom)
                b.preventDefault(),
                    Bj();
            else {
                if (f || !cb)
                    c = Kl(b),
                        x ? d = {
                            x: Ea.x,
                            y: Ea.y
                        } : d || (d = Va(Xa(b))),
                        3 == b.which || 2 == b.button || 1 == b.shiftKey || 1 == b.altKey || c ? (b.preventDefault(),
                            f = c ? 999999 : a.axZm.pZoomOut,
                            c && z < H && y < F && ld(!0),
                            Hb(d.x, d.y, {
                                action: "Wheel",
                                realAction: "zoomOutClick",
                                dir: "OUT",
                                ovrLock: 1,
                                pZoom: f,
                                motion: a.axZm.zoomEaseOut,
                                speed: a.axZm.zoomOutSpeed,
                                ovr: !0
                            }),
                            Pc(S)) : Hb(d.x, d.y, {
                                action: "Wheel",
                                realAction: "zoomInClick",
                                pZoom: a.axZm.pZoom,
                                ovrLock: 1,
                                ovr: !0
                            })
            }
        else
            !x || ta() || !qm || a.axZm.zoomWIDTH || t(a.axZm.zmData) || (d = {
                x: X.lastX,
                y: X.lastY
            },
                r(Math.sqrt(Math.pow(d.x - Ea.x, 2) + Math.pow(d.y - Ea.y, 2))));
        K(X.byLoadTouch) && (X.byLoadTouch(),
            X.byLoadTouch = !1);
        x ? S.unbind(L("start", O), Pd).unbind(L("move", O), Qe).unbind(L("end", O), Re).bind(L("start", O), Pd) : (a(document).unbind(Ga + ".az " + Ma + ".az", Qe),
            a(document).unbind(Ja + ".az", Re),
            Ai ? S.unbind(L("start", O), Te).bind(L("start", O), Te) : S.unbind(L("start", O), Pd).bind(L("start", O), Pd));
        wm();
        Ai = !1;
        Ie("enable");
        Pc(S);
        a.axZm && !ba && N("onDragEnd");
        if (a.axZm && !ba) {
            var g = a.axZm.zoomDragPhysics;
            if (a.axZm.dragDrag && g && !x) {
                var h;
                h = -r(Math.cos(kk), 2);
                var c = r(Math.sin(kk), 2)
                    , f = r(Math.max(R(la.accX), R(la.accY)), 3)
                    , k = 200
                    , d = 1E3
                    , l = parseFloat(g);
                x && (k = 600,
                    d = 1200);
                l == g && (g = Math.min(1.5, g),
                    k *= l,
                    d *= l);
                0.1 < f && 1 < k && (g = r(Ea.x - wi - h * k * f),
                    c = r(Ea.y - xi - c * k * f),
                    gg(g, c, !1, !0, d, "easeOutCubic", !0, !0))
            }
        }
        x && Ed() && S.unbind(Ed("cancel", O));
        setTimeout(function () {
            a(window).unbind("contextmenu.azTemp");
            Jl(b)
        }, 1);
        Qo();
        (function () {
            if (ba) {
                Lo("slidingAnm");
                var b = !0
                    , c = null
                    , d = 0
                    , f = Math.min(800, a.axZm.gallerySlideSwipeSpeed)
                    , g = 0 > ba.l ? "left" : "right"
                    , h = N("onSwipe", {
                        dir: g,
                        accX: la.accX,
                        accY: la.accY
                    });
                100 < R(ba.l) && (b = !1);
                if (!1 === h || 1 >= Jo())
                    b = !0;
                if (b)
                    var f = 200
                        , k = function () {
                            c = 1;
                            ba = 0;
                            fh && Pb.css(yl());
                            a(".axZm_prevNext", Pb).remove();
                            Sb();
                            Ue();
                            !1 === h && N("onSwipeAbort", {
                                dir: g,
                                accX: la.accX,
                                accY: la.accY
                            })
                        };
                else {
                    f = Math.max((1 - R(ba.l) % z / z) * f, 200);
                    ba.pn = 0 < ba.l ? "prev" : "next";
                    if (!U())
                        return;
                    ba.exit = K(a.axZm.userFunc.onSwipeEnd) && ("next" == ba.pn && ba.ni || "prev" == ba.pn && ba.pi);
                    var l = function () {
                        c = 1;
                        ba.exit ? (ba = 0,
                            N("onSwipeEnd", {
                                dir: g,
                                accX: la.accX,
                                accY: la.accY,
                                exit: !0
                            })) : (fh ? Pb.css(yl()) : Pb.css({
                                left: ""
                            }),
                                a(".axZm_prevNext", Pb).remove(),
                                ba = 0,
                                N("onSwipeEnd", {
                                    dir: g,
                                    accX: la.accX,
                                    accY: la.accY,
                                    exit: !1
                                }));
                        Ue()
                    }
                        , k = function () {
                            c = 1;
                            rd(hr(ba.pn), "none", !1, function () { }, function () {
                                setTimeout(l, 0)
                            }, 1)
                        };
                    ba.exit && (k = l);
                    d = 0 < ba.l ? z + "px" : -z + "px"
                }
                fh ? (b = {},
                    b[ia("transform")] = Ce(d, 0),
                    b[ia("transition")] = ia("transform") + " " + f / 1E3 + "s ease-in-out",
                    Pb.css(b)) : Pb.stop(!0, !1).animate({
                        left: d
                    }, {
                            queue: !1,
                            easing: b ? "easeOutBack" : "swing",
                            duration: f,
                            callback: function () {
                                k()
                            }
                        });
                nk ? (Pb.one(nk, function () {
                    c || k()
                }),
                    setTimeout(function () {
                        c || k()
                    }, f + 10)) : setTimeout(function () {
                        k()
                    }, f)
            }
        }
        )();
        if (x)
            return !1
    }
    function Qo() {
        kk = vi = xi = wi = qm = Gc = null
    }
    function Yh(a, c, d) {
        x || yg() ? S.css({
            position: V,
            zIndex: a + 10,
            pointerEvents: "auto"
        }) : S.css({
            position: V,
            zIndex: a + 10,
            top: c,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "auto"
        }).appendTo("body")
    }
    function Ig(b, c, d, f) {
        vm = !1;
        c = c || {};
        c.p || (c.p = gc);
        c.w || (c.w = z);
        c.h || (c.h = y);
        c.l || (c.l = 0);
        c.t || (c.t = 0);
        c.z || (c.z = 1);
        var g = !1;
        x ? S.css({
            zIndex: c.z,
            pointerEvents: "auto",
            display: "block"
        }) : S.css({
            width: c.w,
            height: c.h,
            left: c.l,
            top: c.t,
            zIndex: c.z,
            pointerEvents: "auto",
            visibility: "visible",
            display: "block",
            "-moz-user-select": "none"
        }).appendTo(na);
        !x && t(b) && (f && t(f) || (f = Va(Xa(b))),
            0 > f.x || 0 > f.y || f.x > z || f.y > y) && (g = 1);
        a("body").css({
            cursor: ""
        });
        d && S.css({
            cursor: d
        });
        g && na.trigger(oa);
        return f
    }
    function xm(b, c) {
        if (b || !hg)
            gb && a.axZm.naviPanButSwitch && (a("#" + oe).attr("src", Ia("pan")),
                c || a("#" + oe).fadeTo(200, Xc),
                ob(oe)),
                hg = !0,
                a.axZm.panSwitched = !1
    }
    function gm(b, c) {
        if (b || !sd)
            gb && a.axZm.naviCropButSwitch && (a("#" + pe).attr("src", Ia("crop")),
                c || a("#" + pe).fadeTo(200, Xc),
                ob(pe)),
                sd = !0,
                a.axZm.cropSwitched = !1
    }
    function ih(b) {
        if (b || !a.axZm.panSwitched || void 0 === a.axZm.panSwitched)
            hg = !1,
                a.axZm.panSwitched = !1,
                gb && a.axZm.naviPanButSwitch && (ob(oe),
                    Oa(oe, "pan", !1),
                    a("#" + oe).bind(Ha(), function (b) {
                        !ga.getStatus() && Jb(b, a(this)) && (a.axZm.forcedSwitch = !1,
                            ob(oe),
                            Ro(),
                            sd || je(!0),
                            Bi || $g(!0))
                    }).fadeTo(200, 1))
    }
    function je(b) {
        if (b || !a.axZm.cropSwitched || void 0 === a.axZm.cropSwitched)
            sd = !1,
                a.axZm.cropSwitched = !1,
                gb && a.axZm.naviCropButSwitch && (ob(pe),
                    Oa(pe, "crop", !1),
                    a("#" + pe).bind(Ha(), function (b) {
                        !ga.getStatus() && Jb(b, a(this)) && (ob(pe),
                            ym(!0),
                            a.axZm.forcedSwitch = !1,
                            hg || ih(!0),
                            Bi || $g(!0),
                            Kg("enable"))
                    }).fadeTo(200, 1))
    }
    function $g(b) {
        !b && a.axZm.spinSwitched && void 0 !== a.axZm.spinSwitched || !ta() || (Bi = !1,
            a.axZm.spinSwitched = !1,
            gb && a.axZm.naviSpinButSwitch && (ob(jh),
                Oa(jh, "spin", !1),
                a("#" + jh).bind(Ha(), function (b) {
                    !ga.getStatus() && Jb(b, a(this)) && (ob(jh),
                        zm(!0),
                        a.axZm.forcedSwitch = !1,
                        hg || ih(!0),
                        sd || je(!0))
                }).fadeTo(200, 1)))
    }
    function Ro(b) {
        return !a.axZm.panSwitched || void 0 === a.axZm.panSwitched || b ? (Kg("disable"),
            Za(!0),
            ah(),
            gb && a.axZm.naviPanButSwitch && (ob(oe),
                a("#" + oe).attr("src", Ia("pan", "_switched")).fadeTo(200, 1)),
            kh("pan"),
            a.axZm.panSwitched = !0,
            hg = !1,
            ig = "pan",
            !0) : !1
    }
    function ym(b) {
        Am(b);
        if (a.axZm.cropSwitched && void 0 !== a.axZm.cropSwitched)
            return !1;
        Za(!0);
        ki();
        gb && a.axZm.naviCropButSwitch && (ob(pe),
            a("#" + pe).attr("src", Ia("crop", "_switched")).fadeTo(200, 1));
        kh("crop");
        a.axZm.cropSwitched = !0;
        sd = !1;
        ig = "crop";
        return !0
    }
    function zm(b, c) {
        Am(b);
        if (a.axZm.spinSwitched && void 0 !== a.axZm.spinSwitched && !c || !ta())
            return !1;
        Kg("disable");
        Za();
        ok();
        ki();
        Kg("disable");
        a.axZm.spinOnSwitch && !a.axZm.zoomWIDTH && a.axZm.spinObjDyn && pc(a.axZm.spinDemoRounds, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop);
        Pc(S);
        S.unbind(".azStp").unbind("." + O);
        a(document).unbind(Ga + ".az " + Ja + ".az " + Ma + ".az " + oa + ".az");
        qf = pf = void 0;
        Fc = {};
        Pa = {};
        a.axZm.spinAreaDisable ? S.css({
            cursor: "default"
        }) : (S.css({
            cursor: a.axZm.zAxis ? a.axZm.cursor.spin3Dgrab : a.axZm.spinFlip ? a.axZm.cursor.spin360grabN : a.axZm.cursor.spin360grabW
        }),
            S.unbind(".azStp").unbind("." + O).bind(L("start", O), Te).bind(L("start", O, !0), le));
        Ie("enable");
        gb && a.axZm.naviSpinButSwitch && (ob(jh),
            a("#" + jh).attr("src", Ia("spin", "_switched")).fadeTo(200, 1));
        kh("spin");
        a.axZm.spinSwitched = !0;
        Bi = !1;
        ig = "spin";
        return !0
    }
    function Am(b) {
        b && a.axZm.forcedSwitch && a.axZm.forceToPanClickDisable && (a.axZm.forcedSwitch = !1,
            a.axZm.forceToPan = !1,
            a.axZm.forcedSwitchFrom = !1)
    }
    function wm() {
        a.axZm.cropSwitched ? S.css({
            cursor: a.axZm.cursor.crop
        }) : a.axZm.panSwitched ? S.css({
            cursor: a.axZm.cursor.grab
        }) : a.axZm.spinSwitched && S.css({
            cursor: a.axZm.zAxis ? a.axZm.cursor.spin3Dgrab : a.axZm.spinFlip ? a.axZm.cursor.spin360grabN : a.axZm.cursor.spin360grabW
        })
    }
    function So(b) {
        if (!lh && !Yb && U()) {
            var c = b.keyCode || b.which
                , d = a.axZm.cropSwitched ? "crop" : a.axZm.panSwitched ? "pan" : a.axZm.spinSwitched ? "spin" : !1;
            a.each(a.axZm.keyPressMod, function (b, g) {
                !Ob(g) || g != c || b == d || "crop" == b && sd || (a.axZm.keyPressMod.permanent || (lh = d),
                    Cc(b, a.axZm.keyPressMod.permanent ? !1 : !0))
            })
        }
    }
    function To(b) {
        if (lh && U()) {
            var c = b.keyCode || b.which;
            a.each(a.axZm.keyPressMod, function (a, b) {
                b == c && (Cc(lh, !0),
                    lh = !1,
                    wm())
            })
        }
    }
    function Yg() {
        a.axZm.forcedSwitch && void 0 != a.axZm.forcedSwitch && (a.axZm.forcedSwitch && (xm(!1, !0),
            "crop" == a.axZm.forcedSwitchFrom ? (ym(),
                kh("crop")) : (zm(),
                    kh("spin")),
            ih()),
            a.axZm.forcedSwitch = !1,
            a.axZm.forcedSwitchFrom = !1);
        wm()
    }
    function Jl(a) {
        if (a && a.originalEvent) {
            var c = a.originalEvent;
            "pointer" == ed(a) && (a = c.pointerId,
                Ya[0] && Ya[0].pointerId == a ? delete Ya[0] : Ya[1] && Ya[1].pointerId == a && delete Ya[1])
        }
    }
    function hh(b) {
        var c;
        if (c = a.axZm.disableMultitouch)
            c = "pointer" == ed(b) ? b.originalEvent.isPrimary ? !1 : !0 : !1;
        return c ? !0 : !1
    }
    function Fe(a, c) {
        var d = a.originalEvent;
        if ("pointer" == ed(a)) {
            var f = d.pointerId
                , d = {
                    pointerId: f,
                    isPrimary: d.isPrimary,
                    pageX: d.pageX,
                    pageY: d.pageY,
                    pointerType: d.pointerType,
                    clientX: d.clientX,
                    clientY: d.clientY,
                    layerX: d.layerX,
                    layerY: d.layerY,
                    type: d.type
                };
            d["pId_" + f] = !0;
            if (d.pageX || d.pageY) {
                c && d.isPrimary && (Ya = []);
                var g;
                if (g = !c)
                    g = Ya[0] && Ya[0].pointerId == f ? !0 : Ya[1] && Ya[1].pointerId == f ? !0 : !1,
                        g = !g && 2 == Ya.length;
                if (g)
                    return 3;
                a.target && a.target.setPointerCapture && f && !(Ya[0] && Ya[0]["pId_" + f] || Ya[1] && Ya[1]["pId_" + f]) && (a.target.setPointerCapture(f),
                    ir.push(f));
                d.isPrimary ? Ya[0] = d : Ya[1] = d
            }
        }
    }
    function Po(a) {
        wb = !0;
        S.trigger("pointerup")
    }
    function Te(b) {
        if (ha || a.axZm.spinAreaDisable || hh(b))
            return a.axZm.spinAreaDisable && S.css({
                cursor: "default"
            }),
                !1;
        kd(b);
        Fe(b, 1);
        Na = !1;
        Se = 0;
        var c = cd();
        yi = Tn();
        x && Ed() && S.unbind(Ed("cancel", O)).bind(Ed("cancel", O), Po);
        a(window).unbind("contextmenu.azTemp").bind("contextmenu.azTemp", function (a) {
            a.preventDefault();
            return !1
        });
        mh = wb = !1;
        Ci = b.button;
        if (3 == b.which || 1 == b.shiftKey || 1 == b.altKey)
            Ci = 2;
        if (a.axZm.spinPanRightMouseBtn && 2 == Ci)
            S.unbind(L("start", O), Te),
                a(document).unbind(Ma + ".az " + Ga + ".az", Ve).unbind(Ja + ".az " + oa + ".az", We),
                Ai = !0,
                Pd(b);
        else {
            yf = mk();
            var d = a.axZm.zAxis ? a.axZm.cursor.spin3Dgrabbing : a.axZm.spinFlip ? a.axZm.cursor.spin360grabbingN : a.axZm.cursor.spin360grabbingW;
            S.css({
                cursor: d
            });
            a("body").css("cursor", d);
            x ? Yh(wf() + 10, c) : yf || D.msie ? (D.msie || b.stopPropagation(),
                S.css({
                    "-moz-user-select": "all",
                    zIndex: wf() + 10
                })) : Yh(wf() + 10, c);
            c = Va(Xa(b, 0));
            Fc = {};
            ge();
            a.axZm.zmData && (xc(),
                Fc = pb(),
                Pa = Fb(G),
                M || x || gg(0, 0, b));
            ga.cancel();
            Xh(1);
            ne = null;
            Yb = !0;
            Qb();
            Hd();
            Ub();
            Za(!1, !1, !0);
            Ie("disable");
            Gb = !1;
            Il();
            pf = c.x;
            qf = c.y;
            Ea.x = c.x;
            Ea.y = c.y;
            Pa = Fb(G);
            yf && b.target && b.originalEvent && (b.target.setPointerCapture && b.originalEvent.pointerId ? b.target.setPointerCapture(b.originalEvent.pointerId) : b.target.setCapture && b.target.setCapture());
            x ? (S.unbind(L("start", O), Te).unbind(L("move", O), Ve).unbind(L("end", O), We).bind(L("move", O), Ve).bind(L("end", O), We),
                a(document).unbind(Ma + ".az " + Ga + ".az", Ve).unbind(Ja + ".az " + oa + ".az", We)) : (S.unbind(L("start", O), Te).unbind(L("start", O), Pd),
                    a(document).unbind(Ma + ".az " + Ga + ".az", Ve).unbind(Ja + ".az " + oa + ".az", We).bind(Ma + ".az " + Ga + ".az", Ve).bind(Ja + ".az " + oa + ".az", We));
            Uo = a.axZm.zoomID;
            Vo = aa;
            nh = !1;
            M && (Yc = {},
                c = Q.position(),
                Yc.left = w(c.left),
                Yc.top = w(c.top));
            Sf = za();
            Wo = za(1);
            a.axZm.sSprv = a.axZm.zoomID;
            oh = !1;
            Vb();
            Gd(b) && (oh = Gb = !0);
            Ho(b);
            N("onSpinStart")
        }
    }
    function Ve(b, c) {
        if (ha || Na || x && "mouse" == ed(b) || 3 === Fe(b) || hh(b))
            return !1;
        var d;
        !x && 0 == Se && ca && a.axZm.zmData && (d = Va(Xa(b, 0)),
            1 <= R(d.x - pf) || 1 <= R(d.y - qf)) && (xc(1),
                Fc = pb(),
                Pa = Fb(G));
        if (!a.axZm.touchPageScollDisable && x && !(wb || 0 !== Se || c || Gd(b) || D.msie)) {
            d || (d = Va(Xa(b, 0)));
            var f = d.x - pf
                , g = d.y - qf
                , h = a.axZm.touchSpinPageScroll
                , k = a.axZm.touchPageScrollExcl;
            x && h && (!Lc() || zg()) && 0.6 * R(g) > R(f) && (f = a("#" + (a.axZm.fsi ? "zFsO" : oc)).parent().attr("id"),
                "axZm_zoomCornerRadius" == f && (f = a("#axZm_zoomCornerRadius").parent().attr("id")),
                k && f && -1 != f.toLowerCase().indexOf(k.toLowerCase()) ? wb = !1 : kj(h) ? (a("#zFsO").length ? a("#zFsO").width() : a("#" + oc).width()) / a(window).width() > h && (wb = !0) : wb = !0)
        }
        !yi && x && wb || (b.preventDefault(),
            zi = 1);
        b && b.stopPropagation();
        if (!x || yi || !a.axZm.spinAndDragTouch || !wb)
            if (Gd(b))
                ga.cancel(),
                    oh = Gb = !0;
            else if (la.ev = b,
                d || (d = Va(Xa(b, 0))),
                f = d.x - pf,
                g = d.y - qf,
                Gb || !(1 > R(f) && 1 > R(g))) {
                if (2 != Ci) {
                    if (!Gb)
                        if (Bm(f, g, !0, !1))
                            M ? (nb = !1,
                                Q.axZmEmpty(!0),
                                Ra = null,
                                hd()) : Y.hide(),
                                a.axZm.zmData && (xc(),
                                    Fc = pb(),
                                    Pa = Fb(G),
                                    x || gg(0, 0, b)),
                                Gb = !0,
                                mh = !1;
                        else if (M ? hd() : Y.hide(),
                            2 < R(f) || 2 < R(g))
                            mh = !0;
                    Se++;
                    Gb && (mh = !1,
                        Bm(f, g, !1, !0))
                }
                N("onSpinMove")
            }
    }
    function We(b) {
        if (b.type == oa || x && "mouse" == ed(b) || Cm || hh(b))
            return !1;
        Cm = 1;
        setTimeout(function () {
            Cm = null
        }, 1);
        clearInterval(la.intrv);
        la.intrv = null;
        var c = wb
            , d = !1
            , f = !1
            , g = pk;
        pk = za(1);
        wb = Ai = Yb = !1;
        zi = 0;
        Ig(b, !1, a.axZm.zAxis ? a.axZm.cursor.spin3Dgrab : a.axZm.spinFlip ? a.axZm.cursor.spin360grabN : a.axZm.cursor.spin360grabW);
        var h = nh || a.axZm.zoomID;
        a.axZm.zoomID = h;
        Xo(h);
        a("body").unbind("touchmove");
        a.axZm.smallImg = Tb(aa, a.axZm.zoomID);
        jg();
        h = He ? !0 : !1;
        He = null;
        ne = function () {
            ga = new Ld(function () {
                U() && K(qb) && qb(!0, 1)
            }
                , 500)
        }
            ;
        var k = a.axZm.spinSmoothing
            , l = a.axZm.spinKeepRotate || {}
            , m = l.enabled
            , n = l.swipeTime
            , q = l.dbSwipeDelay
            , u = 0
            , l = a.axZm.zAxis
            , C = a.axZm.spinFlip;
        Gb && !Yo && (m && n && pk - Wo <= n && (d = 1),
            m && d && q && g && pk - g <= q && (f = 1));
        Gb && m && (!q || q && f) && (u = 1);
        var v = {
            x: la.accX,
            y: la.accY,
            duration: k.glide,
            speed: k.speed,
            easing: k.easing,
            accLimit: k.accLimit,
            fSpin: 1,
            contSpn: u,
            snapKeys: u ? null : a.axZm.spinSnapKeys,
            nRc: !1,
            clb1: function () {
                K(ne) && ne()
            }
        }
            , d = function () {
                var b;
                La("onSpinEndRotate") && (b = N("onSpinEndRotate", {
                    dbSwipe: u ? !0 : !1,
                    xAcc: la.accX,
                    yAcc: la.accY,
                    zoomID: a.axZm.zoomID,
                    touch: x
                }));
                !0 !== b && Zo(v)
            }
            , f = t(k) && !a.axZm.spinDragOnly && k.enabled && !c && !mh && (R(la.accX) > k.accMin && l || R(la.accX) > k.accMin && !C && !l || R(la.accY) > k.accMin && C && !l);
        K(X.byLoadTouch) && (X.byLoadTouch(),
            X.byLoadTouch = !1);
        if (!1 !== Gb || c || mh || !b)
            oh ? S.unbind(L("start", O, !0), le).bind(L("start", O, !0), le) : K(zc) && !K(qb) ? ga = new Ld(function () {
                U() && zc()
            }
                , 500) : K(qb) && a.axZm.zmData ? f ? (setTimeout(function () {
                    ga.cancel()
                }, 0),
                    v.nRc = !0,
                    d()) : ne() : qk || (fg = !1,
                        f ? d() : !x && a.axZm.spinAndDrag || x && a.axZm.spinAndDragTouch ? Dm(!0) : !x && (x || a.axZm.spinAndDrag && !l) || Dm(!0));
        else if (0 < cb && !h && (Ef = setTimeout(Ej, cb),
            a.axZm.tapHideAll && (Cj = setTimeout(Dj, cb)),
            a.axZm.spinOnClick && (Oo = setTimeout(function () {
                pc(Ob(a.axZm.spinOnClick) ? a.axZm.spinOnClick : 1, a.axZm.spinDemoTime, !1)
            }, cb))),
            a.axZm.disableClickZoom)
            b.preventDefault(),
                Bj();
        else if (h || !cb) {
            c = Kl(b);
            d = x ? {
                x: pf,
                y: qf
            } : Va(Xa(b));
            if (h || x)
                b.preventDefault(),
                    b.stopPropagation();
            2 == Ci || c ? (b.preventDefault(),
                c && z < H && y < F && ld(!0),
                Hb(d.x, d.y, {
                    action: "Wheel",
                    realAction: "zoomOutClick",
                    dir: "OUT",
                    ovrLock: 1,
                    pZoom: c ? 999999 : a.axZm.pZoomOut,
                    motion: a.axZm.zoomEaseOut,
                    speed: a.axZm.zoomOutSpeed,
                    ovr: !0
                }),
                Pc(S)) : Hb(d.x, d.y, {
                    action: "Wheel",
                    realAction: "zoomInClick",
                    pZoom: a.axZm.pZoom,
                    ovrLock: 1,
                    ovr: !0
                })
        }
        x && Ed() && S.unbind(Ed("cancel", O));
        S.unbind(L("start", O), Te).unbind(L("move", O), Ve).unbind(L("end", O), We).bind(L("start", O), Te);
        a(document).unbind(Ma + ".az " + Ga + ".az", Ve).unbind(Ja + ".az " + oa + ".az", We);
        Ie("enable");
        Gb = !1;
        setTimeout(function () {
            a(window).unbind("contextmenu.azTemp");
            Jl(b)
        }, 1);
        Yo = oh;
        N("onSpinEnd", {
            spinSmoothing: f,
            accX: la.accX,
            accY: la.accY
        });
        od && (Wg++ ,
            a("#axZm_" + Xg).remove(),
            a(od).appendTo("#" + gc),
            em(Wg));
        if (x)
            return !1
    }
    function Xe(b, c, d, f, g) {
        if (0 == d)
            return b;
        $o && (d = -d);
        f && (d = -d);
        "stop" == a.axZm.spinBounce ? (f = b + d,
            1 > f ? (f = 1,
                g && (Gb = !0)) : f > c && (f = c,
                    g && (Gb = !0))) : (f = Aa((b + R(d)) / c) * c,
                        f = R(d) - f,
                        f = 0 < d ? b + f : b - f,
                        0 == f && (f = c),
                        f > c && (f -= c),
                        0 > f && (f = c + f),
                        "bounce" == a.axZm.spinBounce && (b = Aa(((0 < d ? b : c - b) + R(d)) / c),
                            0 != b ? 0 != b % 2 ? (f = c + 1 - f,
                                0 < d && 1 == f && (f = c),
                                g && (Di = !0)) : 0 < d && 0 == b % 2 && (f == c && (f = 1),
                                    g && (Di = !1)) : g && (Di = !1)));
        return f
    }
    function Bm(b, c, d, f, g, h, k, l, m) {
        if (ha || Na || !t(a.axZm.spinObjDyn))
            return !1;
        Na = !0;
        setTimeout(function () {
            Na = !1
        }, 20);
        var n = a.axZm.spinFlip
            , q = b
            , u = c
            , C = a.axZm.sSprv;
        h = h ? Ob(h) ? h : aa : w(Vo);
        g = g ? Ob(g) ? g : a.axZm.zoomID : w(Uo);
        g -= (h - 1) * a.axZm.spinCount;
        k ? (b = k,
            a.axZm.spinReverse && (b = -k)) : (n && (b = u,
                c = q),
                a.axZm.spinReverse && 0 != b && (b = -b),
                b = Aa(b / (Math.min(z, a.axZm.backWidth) / a.axZm.spinCount / a.axZm.spinSensitivity)));
        a.axZm.zAxis && (c = l ? l : Aa(c / (Math.min(y, a.axZm.backHeight) / a.axZm.numAxis / a.axZm.spinSensitivityZ)),
            k = h + c,
            a.axZm.spinReverseZ && (k = h - c),
            1 > k && (k = 1),
            k > a.axZm.numAxis && (k = a.axZm.numAxis),
            aa = k);
        h = Xe(g, a.axZm.spinCount, b, null, 1);
        h += (aa - 1) * a.axZm.spinCount;
        if (Tb(aa, h)) {
            var v = (a.axZm.spinAndDrag && !x || a.axZm.spinAndDragTouch && x) && !a.axZm.zAxis && Yb;
            if (v) {
                fg = !0;
                if (n) {
                    if (0 != q && (Gb = !0),
                        rk != q || C != h)
                        rk = q,
                            gg(-q, 0, !1, !1, !1, !1, !0)
                } else if (0 != u && (Gb = !0),
                    rk != u || C != h)
                    rk = u,
                        gg(0, -u, !1, !1, !1, !1, !0);
                if (!d && a.axZm.spinDragOnly)
                    return
            }
            if (C != h) {
                if (d)
                    return !0;
                f && (Gb = !0);
                a.axZm.sSprv = h;
                nh && sk(nh);
                nh = h;
                Ub();
                Le(Tb(aa, h));
                Ye(h);
                qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][h]) : Da.attr("src", Tb(aa, h)));
                Ei(h);
                if (M) {
                    T(Qd);
                    if (Ra || qk || v)
                        Q.empty(),
                            Ra = null;
                    qk = !1;
                    Qd = setTimeout(function () {
                        if (Gb && Yb && !a.axZm.zmData) {
                            Q.empty();
                            Ra = null;
                            qk = !0;
                            var b = Ta(a.axZm.lastZoom);
                            !b.x2 && a.axZm.fsi ? Sb() : v || Sg({
                                X1: b.x1,
                                Y1: b.y1,
                                W: b.x2 - b.x1,
                                H: b.y2 - b.y1
                            }, !1, !0, !0)
                        }
                    }, 300)
                }
            } else if (d)
                return !1
        }
        K(m) && m()
    }
    function sk(b) {
        x || !a.axZm.spinEffect.enabled || !b || !a.axZm.spinEffect.zoomed && a.axZm.zoomWIDTH || G.clone().attr("id", "").attr("src", Tb(aa, b)).css({
            opacity: a.axZm.spinEffect.opacity,
            zIndex: 2
        }).appendTo(Pb).fadeOut(a.axZm.spinEffect.time, function () {
            a(this).axZmRemove()
        })
    }
    function ap(b) {
        function c(c, d, k) {
            var l = kb(".", c)
                , m = "";
            !0 === b ? (m = a.axZm.mapPath + Db(c) + l + "_" + $a + "." + Eb(c),
                f[d][k] = m) : (a.axZm.spinObj[d] || (a.axZm.spinObj[d] = {}),
                    a.axZm.spinObj[d][k] = Zd(c, !0, !0),
                    f[d][k] = function () {
                        return Zd(c, !0, !0)
                    }
                );
            a.axZm.spinObjAll[k] = Zd(c, !0, !0);
            a.axZm.spinObjAllMap[k] = m
        }
        if (a.axZm.zoomGA) {
            var d = 0
                , f = {};
            b || (a.axZm.spinObj = {});
            a.axZm.spinObjAll = {};
            a.axZm.spinObjAllMap = {};
            aa = 1;
            a.axZm.zAxis ? a.each(a.axZm.zAxis, function (b, d) {
                f[b] || (f[b] = {});
                a.each(d, function (a, d) {
                    c(d, b, a)
                })
            }) : (f[aa] = {},
                a.each(a.axZm.zoomGA, function (a, b) {
                    d++;
                    c(b.img, aa, d)
                }));
            return f
        }
    }
    function bp() {
        a.axZm.spinSliderPlayButton && (Oa(qe, "spinPlay", !1),
            ob(qe),
            a("#" + qe).fadeTo(200, Xc));
        kc("mSpinPlay") && (a("#" + hb + "mSpinPlay").unbind(Lb),
            Pe("mSpinPlay"))
    }
    function ph() {
        U() && (a.axZm.spinSliderPlayButton && (Oa(qe, "spinPlay", !1),
            a("#" + qe).fadeTo(200, 1).unbind(Ha()).bind(Ha(), function (b) {
                Jb(b, a(this)) && pc(999, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop)
            })),
            kc("mSpinPlay") && (a("#" + hb + "mSpinPlay").unbind(Lb).bind(Lb, function (b) {
                db(b);
                pc(999, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop)
            }),
                Pe("mSpinPlay")))
    }
    function jr() {
        a.axZm.spinSliderPlayButton && (Oa(qe, "spinPause", !1),
            a("#" + qe).unbind(Ha()).bind(Ha(), function (b) {
                Jb(b, a(this)) && Za(!0, !0)
            }));
        kc("mSpinPlay") && (a("#" + hb + "mSpinPlay").unbind(Lb).bind(Lb, function (a) {
            db(a);
            Za(!0, !0)
        }),
            Pe("mSpinPlay", "mSpinPause"))
    }
    function kr() {
        var b = a("#" + tk);
        0 < b.length && (b.css({
            width: z,
            height: y
        }),
            a("#" + uk).css(cp()));
        dp(!0);
        Hc && 0 < Hc.length && Hc.css({
            width: z,
            height: y
        })
    }
    function cp() {
        var b = a.axZm.spinPreloaderSettings
            , c = b.gravityMargin || 0;
        return Th(b.gravity, qh(b.width, "width"), qh(b.height, "height"), c, c)
    }
    function qh(a, c) {
        c = c || "width";
        Wa(a, "%") ? (a = w(a),
            a = "width" == c ? a / 100 * z : a / 100 * y) : a = w(a);
        return a
    }
    function lr(b) {
        t(b) && b.str && Mc && a.ajax({
            url: Mc,
            type: xa ? Vc : Wc,
            data: xa ? uc(b.str + "&getFiles=1") : b.str + "&getFiles=1",
            dataType: "JSON",
            cache: !1,
            success: function (c, d, f) {
                if (!t(c)) {
                    if (K(b.clb))
                        return b.clb({
                            numImages: 0,
                            data: c,
                            preload: {}
                        })
                } else if (t(c)) {
                    var g = {}
                        , h = function (b, c) {
                            var d = kb(".", b);
                            if (c)
                                return a.axZm.mapPath + Db(b) + d + "_" + $a + "." + Eb(b);
                            d = a.axZm.fsi ? d + "_" + A.boxW + "x" + A.boxH + "." + Eb(b) : d + "_" + z + "x" + y + "." + Eb(b);
                            return a.axZm.thumbs + Db(b) + d
                        }
                        , k = 0;
                    a.each(c, function (a, b) {
                        b.iw && (k++ ,
                            g[k] = h(b.img),
                            $a && qa && (k++ ,
                                g[k] = h(b.img, 1)))
                    });
                    var l = mj(g)
                        , m = 0
                        , n = function (a, d) {
                            if (!U())
                                return !1;
                            -18 < m - a ? pa(d, !1, function () {
                                m++;
                                K(b.step) && b.step({
                                    file: d,
                                    number: a,
                                    count: l
                                });
                                if (l == m && K(b.clb))
                                    return b.clb({
                                        numImages: l,
                                        data: c,
                                        preload: g
                                    })
                            }, !1, !0) : setTimeout(function () {
                                n(a, d)
                            }, 10)
                        };
                    a.each(g, function (a, b) {
                        setTimeout(function () {
                            n(a, b)
                        }, a * (Wb ? 200 : 10))
                    });
                    if (0 == l && K(b.clb))
                        return b.clb({
                            numImages: l,
                            data: c,
                            preload: {}
                        })
                }
            }
        })
    }
    function dp(b, c) {
        var d = a.axZm.spinCirclePreloader;
        if (d) {
            var f = z > y ? "height" : "width"
                , g = ea(qh(d.diameter, f))
                , h = ea(qh(d.stroke, f))
                , k = d.imgCover
                , l = d.prc
                , m = d.prcFontSize
                , n = d.rotate - 90
                , f = d.countMsg
                , q = d.statusMsg
                , u = a.axZm.spinPreloaderSettings;
            if (!b || g != d.diameter) {
                0 != g % 2 && (g += 1);
                !1 === c && d.autoStatus && (q = f = !0);
                var C = g / 2
                    , v = C - h / 2
                    , p = 2 * Math.PI * v
                    , s = g - 2 * h
                    , J = a.axZm.iw / a.axZm.ih
                    , w = {
                        width: g,
                        height: g,
                        marginLeft: -C,
                        marginTop: -C
                    }
                    , r = {
                        height: s,
                        width: s,
                        lineHeight: s + "px",
                        marginTop: -s / 2,
                        marginLeft: -s / 2
                    }
                    , t = {
                        width: 1 <= J ? s * J : s,
                        height: 1 <= J ? s : s / J,
                        left: 1 < J ? -(s * J - s) / 2 : 0,
                        top: 1 < J ? 0 : -(s / J - s) / 2
                    }
                    , J = {
                        width: 1 <= J ? s : s * J,
                        height: 1 <= J ? s / J : g - 2 * h,
                        left: 1 <= J ? 0 : (s - s * J) / 2,
                        top: 1 <= J ? (s - s / J) / 2 : 0
                    }
                    , s = {
                        lineHeight: s + "px",
                        height: s,
                        width: s,
                        fontSize: kj(m) ? s * m + "px" : m
                    }
                    , m = {
                        left: -z / 2 + C,
                        width: z
                    };
                if (b)
                    xb && xb.length && (xb.css(w),
                        a("." + ab + "_svg", xb).attr({
                            width: g,
                            height: g,
                            viewPort: "0 0 " + C + " " + C
                        }),
                        a("." + ab + "_backCircle,." + ab + "_barCircle", xb).attr({
                            r: v,
                            "stroke-dasharray": p,
                            cx: C,
                            cy: C,
                            transform: "rotate(" + n + ", " + C + ", " + C + ")"
                        }).css({
                            strokeWidth: h
                        }),
                        a("." + ab + "_contInner", xb).css(r),
                        a("." + ab + "_contImg", xb).css(k ? t : J),
                        a("." + ab + "_prc", xb).css(s),
                        a("." + ab + "_contOuter", xb).css(m),
                        (f = a("." + ab + "_barCircle", xb)) && ep(f, 1));
                else {
                    var w = a("<div />").addClass(ab).css(w)
                        , g = a('<svg class="' + ab + '_svg" width="' + g + '" height="' + g + '" viewPort="0 0 ' + C + " " + C + '" version="1.1" xmlns="http://www.w3.org/2000/svg">')
                        , x = a('<circle class="' + ab + '_backCircle" r="' + v + '" cx="' + C + '" cy="' + C + '" fill="transparent" stroke-dasharray="' + p + '" stroke-dashoffset="0"></circle>').css({
                            strokeWidth: h
                        })
                        , h = a('<circle class="' + ab + '_barCircle" r="' + v + '" cx="' + C + '" cy="' + C + '" fill="transparent" stroke-dasharray="' + p + '" stroke-dashoffset="0" transform="rotate(' + n + ", " + C + ", " + C + ')" style="stroke-dashoffset: ' + p + '"></circle>').css({
                            strokeWidth: h
                        })
                        , r = a("<div />").addClass(ab + "_contInner").css(r)
                        , d = a("<img>").addClass(ab + "_contImg").attr("src", d.img ? Tb(aa, a.axZm.zoomID) : vj).css(k ? t : J)
                        , l = a("<div />").addClass(ab + "_prc").css(s).css("display", l ? "block" : "none")
                        , f = a("<div />").addClass(ab + "_contOuter").css(m).append(a("<div />").css("display", f ? "block" : "none").append(a("<span />").html(u.text + " ")).append(a("<span />").html("1").addClass(ab + "_statusDone")).append(a("<span />").html(" / " + a.axZm.numGA))).append(a("<div />").addClass(ab + "_statusMsg").css("display", q ? "block" : "none"));
                    w.append(g.append(x).append(h)).append(r.append(d).append(l)).append(f);
                    return w
                }
            }
        }
    }
    function ep(b, c) {
        if (xb) {
            isNaN(b) && (b = 0);
            var d = a("." + ab + "_barCircle", xb)
                , f = {};
            c || 100 > za(1) - fp ? f[ia("transition")] = "stroke-dashoffset 0s linear" : f[ia("transition")] = "stroke-dashoffset 0.2s linear";
            fp = za(1);
            f[ia("animation-fill-mode")] = "forwards";
            var g = d.attr("r")
                , g = 2 * Math.PI * g;
            0 > b && (b = 0);
            100 < b && (b = 100);
            g *= (100 - b) / 100;
            d.css(f).css({
                strokeDashoffset: g
            }).data("prc", b);
            a("." + ab + "_prc", xb).html(ea(b) + "%")
        }
    }
    function gp(b) {
        function c(b) {
            a.axZm.zoomGA[b] && void 0 !== a.axZm.zoomGA[b] ? isNaN(parseInt(a.axZm.zoomGA[b].iw)) || a.axZm.zoomGA[b].mk || a.axZm.zoomGA[b].mf ? (Z = {
                imgPar: []
            },
                Z.url = Mc,
                Z.dataType = Ca ? "json" : "html",
                Z.callback = function () { }
                ,
                Z.data = "setHW=1&zoomID=" + b,
                Ca && (Z.data += "&img=" + a.axZm.zoomGA[b].img,
                    Z.data += "&mf=" + a.axZm.zoomGA[b].mf,
                    Z.data += "&mk=" + a.axZm.zoomGA[b].mk,
                    Z.data += "&ma=" + a.axZm.zoomGA[b].ma),
                a.axZm.parToPass && (Z.data += "&" + a.axZm.parToPass),
                a.axZm.zoomGA[b].mk && Z.imgPar.push("tiles"),
                isNaN(parseInt(a.axZm.zoomGA[b].iw)) && Z.imgPar.push("initial"),
                a.axZm.zoomGA[b].mf && Z.imgPar.push("map")) : Z = !1 : Z = !1;
            if (!1 === Z)
                p.statusMsg && !v && s.html(p.L1 || "Preloading image");
            else {
                var c = !1;
                if (isNaN(parseInt(a.axZm.zoomGA[b].iw)) || a.axZm.zoomGA[b].ma)
                    c = !0;
                p.statusMsg && !v && ("gP" == a.axZm.zoomGA[b].mk ? (c = (p.L2 || "Making pyramid") + " " + (c ? p.L5 || "and first image" : ""),
                    s.html(c)) : "tL" == a.axZm.zoomGA[b].mk ? (c = (p.L3 || "Making tiles") + " " + (c ? p.L5 || "and first image" : ""),
                        s.html(c)) : s.html(p.L4 || "Making first image"));
                Z.callback = function () {
                    p.statusMsg && !v && s.html(p.L1 || "Preloading image");
                    $a && qa && pa(a.axZm.spinObjTmpMap[b], !1, !1, !1, !0)
                }
            }
            return Z
        }
        function d(c, d) {
            a.axZm.sFSM && (M ? d || (Q.axZmEmpty(!0),
                hd()) : Y.hide());
            a.axZm.sFSM || b || Y.attr("src", c);
            b || (Le(c),
                qa && Da.attr("src", c))
        }
        function f(a) {
            qa && $a && Ne() && Da.attr("src", a)
        }
        if (a.axZm && a.axZm.spinObjDyn) {
            a.axZm.spinPreloaded = !1;
            Ze = null;
            rh = !1;
            vk();
            var g = 0;
            a.axZm.numAxis = 0;
            a.each(a.axZm.spinObjDyn, function (b, c) {
                a.axZm.numAxis++;
                a.each(c, function () {
                    g++
                })
            });
            a.axZm.countDone = 0;
            a.axZm.spinCount = g / a.axZm.numAxis;
            var h = a.axZm.zoomID, k = h, l = a.axZm.spinCirclePreloader || {}, m = l.enabled || !1, n;
            Wb && (m = !1);
            a.axZm.spinObjTmp = {};
            a.axZm.spinObjTmpMap = {};
            a.axZm.spinObjNext = {};
            a.axZm.spinObjTmp[h] = a.axZm.spinObjAll[h];
            a.axZm.spinObjTmpMap[h] = a.axZm.spinObjAllMap[h];
            a.axZm.spinObjNext[1] = h;
            for (var q = 1; q < g; q++)
                h = Xe(h, g, 1),
                    a.axZm.spinObjTmp[h] = a.axZm.spinObjAll[h],
                    a.axZm.spinObjTmpMap[h] = a.axZm.spinObjAllMap[h],
                    a.axZm.spinObjNext[q + 1] = h;
            Hd(!1, !0);
            var u = a.axZm.dragToSpin;
            u && u.enabled && !b && (Rd = u.txt ? a("<div />").attr("id", "axZm_dragToSpin").addClass("axZm_dragToSpinTxt").css("opacity", 0).html('<div class="axZm_dragToSpinTxtInner">' + u.txt + "</div>").appendTo(na) : a("<img>").attr("src", -1 != u.file.indexOf("/") ? u.file : a.axZm.icon + u.file).attr("id", "axZm_dragToSpin").addClass("axZm_dragToSpin").css("opacity", 0).appendTo(na));
            var C = !0
                , v = !0;
            a.each(a.axZm.zoomGA, function (b, c) {
                if (isNaN(parseInt(c.iw)) || c.mk || c.mf)
                    C = !1;
                !Wb && a.zoomCache && a.zoomCache.body && a.zoomCache.body[a.axZm.spinObjTmp[b]] || (v = !1)
            });
            var p = a.axZm.spinPreloaderSettings
                , q = "text L1 L2 L3 L4 L5".split(" ");
            m && (a.each(q, function (a, b) {
                void 0 !== l[b] && (p[b] = l[b])
            }),
                !1 === C && l.autoStatus && (p.countMsg = !0,
                    p.statusMsg = !0));
            Mb && Mb.length && Mb.axZmRemove(!0);
            if (!v)
                if (Mb = a("<div />").attr("id", tk).css({
                    position: V,
                    zIndex: 555,
                    width: na.width(),
                    height: na.height()
                }).addClass("axZm_spinPreloadContainer"),
                    m) {
                    Mb.appendTo("#" + lb);
                    q = dp(null, C);
                    Mb.html(q);
                    Mb.html(Mb.html());
                    xb = a("." + ab, Mb);
                    hp = a("." + ab + "_contInner", xb);
                    var s = a("." + ab + "_statusMsg", xb)
                        , J = a("." + ab + "_statusDone", xb)
                } else {
                    var r = a("<div />").addClass("axZm_spinPreloaderBar").css({
                        height: p.barH,
                        width: 0,
                        opacity: p.barOpacity,
                        top: p.height - p.barH,
                        zIndex: 1
                    })
                        , q = a("<div />").attr("id", "axZm_countMsg").css({
                            position: V,
                            top: p.margin,
                            height: p.statusMsg ? p.height / 2 - p.margin : p.height - 2 * p.margin,
                            width: "100%",
                            textAlign: "center",
                            zIndex: 5
                        })
                        , J = a("<span />").html("1")
                        , h = a("<span />").html(" / " + g)
                        , t = a("<span />").html(p.text + " ");
                    q.append(t).append(J).append(h);
                    s = a("<div />").attr("id", "axZm_statusMsg").css({
                        position: V,
                        bottom: p.margin,
                        height: p.countMsg ? p.height / 2 - p.margin : p.height - 2 * p.margin,
                        width: "100%",
                        textAlign: "center",
                        fontSize: "80%",
                        zIndex: 5
                    }).html("&nbsp;");
                    n = a("<div />").addClass(uk).css({
                        width: p.width,
                        height: p.height,
                        borderWidth: p.borderW
                    }).css(cp()).attr("id", uk).append(p.countMsg ? q : "").append(r).append(p.statusMsg ? s : "").appendTo(Mb);
                    Mb.appendTo("#" + lb)
                }
            Hc && Hc.length && Hc.axZmRemove(!0);
            za(1);
            var z = 0
                , y = function (b, c) {
                    if (!U())
                        return !1;
                    var d = $a && qa;
                    b > a.axZm.countDone && z - b > -(Wb ? d ? 18 : 36 : d ? 36 : 72) ? (pa(c, !1, function () {
                        z++
                    }, !1, !0),
                        d && pa(a.axZm.spinObjTmpMap[b], !1, !1, !1, !0)) : b < a.axZm.countDone || setTimeout(function () {
                            y(b, c)
                        }, 10)
                }
                , A = function () {
                    setTimeout(function () {
                        U() && a.each(a.axZm.spinObjTmp, function (a, b) {
                            1 < a && setTimeout(function () {
                                y(a, b)
                            }, a * (Wb ? 200 : 1))
                        })
                    }, 20)
                }
                , P = 0
                , Z = {}
                , B = function () {
                    if (rj() && a.axZm.spinObjNext) {
                        P++;
                        var h = !!b;
                        h && q && (h = !1);
                        1 == P && (h || Q.axZmEmpty(!0),
                            hd());
                        Z = c(a.axZm.spinObjNext[P + 1]);
                        if (!v)
                            if (m)
                                ep(P / g * 100);
                            else if (x)
                                r.css({
                                    width: qh(p.width) / g * P
                                });
                            else
                                r.stop(!0, !1)[da]({
                                    width: qh(p.width) / g * P
                                }, {
                                        queue: !1,
                                        duration: 100,
                                        easing: "linear"
                                    });
                        if (a.axZm.spinObjNext[P + 1] && void 0 !== a.axZm.spinObjNext[P + 1]) {
                            v || J.html(P + 1);
                            a.axZm.countDone = P;
                            var q = a.axZm.spinObjNext[P]
                                , h = a.axZm.spinObjTmp[q]
                                , s = a.axZm.spinObjTmpMap[q]
                                , q = a.axZm.spinWhilePreload;
                            N("onSpinPreload", {
                                m: P,
                                n: a.axZm.numGA,
                                img: h,
                                map: $a ? s : null
                            });
                            if (b || v || m && l.img)
                                q = !1;
                            m && l.img && a("." + ab + "_contImg", hp).attr("src", h);
                            q && (d(h),
                                $a && qa && f(s));
                            Ye(P, q ? 0 : 1);
                            v ? pa(a.axZm.spinObjTmp[a.axZm.spinObjNext[P + 1]], !1, B, null) : setTimeout(function () {
                                if (!U())
                                    return !1;
                                pa(a.axZm.spinObjTmp[a.axZm.spinObjNext[P + 1]], !1, B, Z)
                            }, Wb ? 100 : 1)
                        } else
                            a.axZm.countDone = 0,
                                a.axZm.zAxis && (h = a.axZm.firstAxis,
                                    q = Oq(a.axZm.zFolder),
                                    "auto" != h && h ? q[h] ? aa = q[h] : a.axZm.zAxis[h] && (aa = h) : aa = Ba(a.axZm.numAxis / 2)),
                                h = "bounce" == a.axZm.spinBounce && a.axZm.spinWhilePreload && !v && !1 === a.axZm.pZoomID ? a.axZm.spinCount + (aa - 1) * a.axZm.spinCount : k + (aa - 1) * a.axZm.spinCount,
                                d(a.axZm.spinObjTmp[h], b ? 1 : 0),
                                $a && qa && f(a.axZm.spinObjTmpMap[h]),
                                Ye(h),
                                Bb && Bb.length && Bb.slider("enable"),
                                ph(),
                                a.axZm.sFSM = !1,
                                setTimeout(function () {
                                    if (!U())
                                        return !1;
                                    if (!0 === Yl() && window[Ac] != window[Zl][Ac])
                                        if (Bc || Vf) {
                                            var c = Wf(Bc ? Bc : Vf, Dg($l + am))
                                                , d = Xf(document[Yf])
                                                , f = 0
                                                , g = 0;
                                            if (d)
                                                if (0 === d.indexOf(cc) && (d = d.replace(cc, "")),
                                                    Bc) {
                                                    if (c != d)
                                                        return
                                                } else if (d = d.split(":")[0],
                                                    -1 != c.indexOf("." + Vg) && (c = c.substr(0, c.length - 2),
                                                        g = 1),
                                                    0 === c.indexOf(Vg + ".") && (c = c.substr(2),
                                                        f = 1),
                                                    g && !f) {
                                                    if (0 !== d.indexOf(c + "."))
                                                        return
                                                } else if (f && !g) {
                                                    if (d.replace(c, "") + c !== d)
                                                        return
                                                } else if (f && g) {
                                                    if (-1 == d.indexOf(c + "."))
                                                        return
                                                } else
                                                    return
                                        } else if (Zf) {
                                            if (c = Wf(Zf, Dg(bm + cm)),
                                                f = window[Ac][$f],
                                                c != f && cc + c != f && (d = Xf(document[Yf]) || "",
                                                    !d || !f || d.replace(cc, "") != f.replace(cc, "")))
                                                return
                                        } else
                                            return;
                                    v ? Mb = null : (n && n.axZmRemove(!0),
                                        xb && xb.length && xb.remove(),
                                        setTimeout(function () {
                                            a("#" + tk).fadeTo(200, 0, function () {
                                                a(this).axZmRemove(!0);
                                                Mb = null
                                            })
                                        }, 30));
                                    a.axZm.spinPreloaded = !0;
                                    c = function () {
                                        a.axZm.spinDemo && pc(a.axZm.spinDemoRounds, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop)
                                    }
                                        ;
                                    a.axZm.spinPreloading = !1;
                                    Rd && u && (0 < u.showAfter ? ip = setTimeout(function () {
                                        Em("In")
                                    }, u.showAfter) : Em("In"),
                                        0 < u.removeAfter && (jp = setTimeout(function () {
                                            Hd(1)
                                        }, w(u.showAfter) + w(u.removeAfter))));
                                    b ? b() : (N("onSpinPreloadEnd"),
                                        sh() ? th(c) : c());
                                    a.axZm.fsi && !a.axZm.spinDemo && Sb();
                                    a.axZm.spinSliderPlayButton && a("#" + qe).removeClass("axZm_displayNone");
                                    c = function (b) {
                                        if (a.axZm && a.axZm.spinKeys && ij) {
                                            var c = b.keyCode || b.which
                                                , d = a.axZm.spinKeys
                                                , f = d.preventDefault;
                                            if (a.axZm.spinPreloaded)
                                                switch (c) {
                                                    case d.left:
                                                        uh = 1;
                                                        kg(1, !1, !1, !0);
                                                        break;
                                                    case d.up:
                                                        f && b.preventDefault();
                                                        uh = 1;
                                                        kg(!1, -1, !1, !0);
                                                        break;
                                                    case d.right:
                                                        uh = 1;
                                                        kg(-1, !1, !1, !0);
                                                        break;
                                                    case d.down:
                                                        f && b.preventDefault(),
                                                            uh = 1,
                                                            kg(!1, 1, !1, !0)
                                                }
                                        }
                                    }
                                        ;
                                    d = function (b) {
                                        if (U()) {
                                            b = b.keyCode || b.which;
                                            var c = a.axZm.spinKeys;
                                            a.axZm.spinPreloaded && c && uh && (b == c.left || b == c.up || b == c.right || b == c.down) && (uh = !1,
                                                re())
                                        }
                                    }
                                        ;
                                    a.axZm.spinKeys && a.axZm.spinKeys.enable && (a(document).unbind("keydown.az", c).bind("keydown.az", c),
                                        a(document).unbind("keyup.az", d).bind("keyup.az", d));
                                    if (kp && ya && ya.wFS) {
                                        var h = []
                                            , k = ya.wFS + "x" + ya.hFS;
                                        a.each(a.axZm.zoomAR, function (b, c) {
                                            h.push(a.axZm.thumbs + Db(c) + kb(".", c) + "_" + k + "." + Eb(c))
                                        });
                                        wk(h)
                                    }
                                }, 500)
                    } else
                        vk()
                }
                , K = function () {
                    a.axZm && (a.axZm.spinPreloading = !0,
                        Ze = null,
                        rh = !1,
                        mr(),
                        Mb && Mb.css("display", "block"),
                        Hc && Hc.axZmRemove(!0),
                        !0 === C && A(),
                        pa(a.axZm.spinObjAll[1], !1, B, c(1)))
                }
                , q = a.axZm.spinNoInit || {};
            !v && q.enabled && q.event ? (Mb && Mb.css("display", "none"),
                rh = !0,
                a(".axZm_spinPreloadInit", a("#" + lb)).axZmRemove(!0),
                Hc = a("<div />").attr("id", "axZm_spinPreloadInit").css({
                    position: V,
                    zIndex: 556,
                    width: na.width(),
                    height: na.height()
                }).addClass("axZm_spinPreloadInit"),
                (q.txt ? a("<div />").addClass("axZm_clickToSpinTxt").html('<div class="axZm_clickToSpinTxtInner">' + q.txt + "</div>").appendTo(Hc) : q.file ? a("<img>").attr("src", -1 != q.file.indexOf("/") ? q.file : a.axZm.icon + q.file).addClass("axZm_clickToSpin").appendTo(Hc) : Hc.css("cursor", "pointer")).one(q.event == Ua ? gd() : "click", function (a) {
                    a.stopPropagation();
                    K()
                }),
                Ze = K,
                Hc.appendTo("#" + lb)) : K()
        }
    }
    function lo() {
        var b = {};
        a.axZm.zmData ? (b.x1 = a.axZm.zmData.x1,
            b.y1 = a.axZm.zmData.y1,
            b.x2 = a.axZm.zmData.x2,
            b.y2 = a.axZm.zmData.y2) : a.axZm.zoomWIDTH ? (b.x1 = a.axZm.zoomX1,
                b.y1 = a.axZm.zoomY1,
                b.x2 = a.axZm.zoomX1 + a.axZm.zoomWIDTH,
                b.y2 = a.axZm.zoomY1 + a.axZm.zoomHEIGHT) : b = {
                    x1: 0,
                    y1: 0,
                    x2: H,
                    y2: F
                };
        return b
    }
    function Xo(b) {
        U() && a.axZm.zoomAR && a.axZm.zoomAR[parseInt(b)] && (a.axZm.fileBase = a.axZm.zoomAR[parseInt(b)].replace("." + a.axZm.fileType, ""))
    }
    function Ye(b, c) {
        c || (a.axZm.zoomID = b,
            a.axZm.smallImg = Tb(aa, b),
            Xo(b),
            jg());
        La("onSpinChange") && N("onSpinChange", {
            crop: lo(),
            zoomID: b
        })
    }
    function td() {
        return (aa - 1) * a.axZm.spinCount
    }
    function kg(b, c, d, f) {
        if (ha || x && a.axZm.zmData)
            return !1;
        clearTimeout(Ic);
        Ic = null;
        ga.cancel();
        T(me);
        T(Qd);
        ud || pc(!1, !1, !1, !0);
        f || (Na = !1);
        Bm(!1, !1, !1, !0, !0, !0, b, c, function () {
            f || re();
            K(d) && setTimeout(d, 50)
        })
    }
    function Fi(a) {
        T(lp);
        dc && (dc.stop(!0, !1),
            dc = null,
            a = a || !1,
            se = !1,
            Za(a, !0, !1 == a ? !0 : !1),
            ph())
    }
    function vh(b) {
        a.axZm.zoomReverse || Fm();
        if (b && "string" == typeof b) {
            var c = w(a.axZm.zoomReverse[b]);
            0 < c ? b = c : "string" == typeof a.axZm.zoomAR[w(b)] && (b = w(b))
        } else
            b = w(b);
        return "number" != typeof b || 1 > b ? 0 > b && a.axZm.zoomGA[a.axZm.numGA + b] ? a.axZm.numGA + b : "" : b
    }
    function xk(a) {
        a || (Fi(!1),
            bp(),
            pc(!1, !1, !1, !0));
        clearTimeout(Ic);
        Ic = null;
        Tf();
        T(Gi);
        ga.cancel();
        T(me);
        T(Qd);
        Qd = null
    }
    function Zo(b) {
        if (!t(b) || !U() || sc())
            return !1;
        var c = b.x || 0
            , d = b.y || 0
            , f = b.clb || null
            , g = b.clb1 || null
            , h = b.contSpn ? 1 : 0
            , k = b.snapKeys
            , l = b.duration || 1
            , m = b.speed || 1
            , n = !a.isArray(b.rounds) && 0 <= b.rounds - parseFloat(b.rounds) + 1 ? parseFloat(b.rounds) : "smooth" == b.rounds ? "smooth" : null
            , q = b.easing || (n ? "easeInOutQuad" : "easeOutQuad")
            , u = b.mouseOverStop || null
            , C = 800 * a.axZm.spinSensitivity / Math.min(z, a.axZm.backWidth)
            , v = 800 * a.axZm.spinSensitivityZ / Math.min(y, a.axZm.backHeight);
        if (0 == c && 0 == d && !n)
            return !1;
        k && a.isArray(k) && k[0] ? h = 0 : k = null;
        Sd = !0;
        b.fSpin ? (M && Q.empty(),
            xk(1)) : xk();
        var p = a.axZm.spinCount, s = a.axZm.numAxis, J = a.axZm.spinReverse, w = a.axZm.spinBounce, x = a.axZm.zoomID - td(), A = aa, ja, B = 1, P = 0, Z = x, E, H, D, ua, F = 1;
        n ? (F = 0,
            "smooth" == n ? (n = c / p,
                d && 1 < s && (A += d,
                    1 > A && (A = 1),
                    A > s && (A = s),
                    P = A - aa,
                    ja = Math.abs(1 / P))) : n = parseFloat(n),
            5 > l && (l *= 1E3),
            0 > n && (n = R(n),
                F = 1),
            d = n * l,
            ua = p * n) : (c = r(c * C, 2),
                d = r(d * v, 2),
                n = (!a.isArray(b.accLimit) && 0 <= b.accLimit - parseFloat(b.accLimit) + 1 ? parseFloat(b.accLimit) : 10) / C,
                R(c) > n && (c = 0 > c ? -n : n),
                R(d) > n && (d = 0 > d ? -n : n),
                a.axZm.spinFlip && (c = d),
                d = 200 * R(c) * l,
                ua = R(c) * p * 0.4 * m * l,
                J && (c *= -1),
                0 > c && (F = 0),
                Di && (F = 0 == F ? 1 : 0));
        var L = function () {
            se = Sd = !1;
            b.nRc || re(1, 1);
            ph();
            dc = null;
            K(g) && g();
            K(f) && setTimeout(f, 100)
        };
        if (u)
            S.one(nc + ".azStp", function () {
                a(this).unbind(nc + ".azStp");
                L()
            });
        var T = za(1)
            , O = function () {
                xk(1);
                pc(999, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop, null, F, null, 1)
            }
            , V = null
            , I = ea(ua)
            , G = function () {
                h ? O() : setTimeout(function () {
                    L()
                }, 0);
                N("onSpinAnmEnd", {
                    zoomID: E
                })
            };
        if (k)
            if (k.sort(function (a, b) {
                return a - b
            }),
                a.axZm.spinSnapNextKey) {
                var k = nr(k, x, p), qd;
                if (!0 === k) {
                    Fi(!1);
                    L();
                    return
                }
                qd = 0 < c ? k[0] : k[1];
                I = ua = wh(x, qd, p);
                d = ua / p * a.axZm.spinDemoTime * l / (1 > R(c) ? 1 : R(c))
            } else {
                ua = ea(ua);
                qd = Xe(x, p, ua, F, !1);
                var W = 0
                    , Y = null;
                a.each(k, function (a, b) {
                    var c = wh(b, qd, p);
                    null === Y ? Y = c : c < Y && (W = a,
                        Y = c)
                });
                D = k[W];
                c = wh(D, qd, p);
                l = c / ua * d;
                F ? qd + c == D ? (ua -= c,
                    d -= l) : qd - c == D ? (ua += c,
                        d += l) : qd + c - p == D ? (ua -= c,
                            d -= l) : (ua += c,
                                d += l) : qd + c == D ? (ua += c,
                                    d += l) : qd - c == D ? (ua -= c,
                                        d -= l) : qd + c - p == D ? (ua += c,
                                            d += l) : (ua -= c,
                                                d -= l);
                I = ea(ua)
            }
        La("onSpinAnmStart") && N("onSpinAnmStart", {
            zoomID: a.axZm.zoomID,
            duration: d,
            target: D || Xe(x, p, ua, F, !1)
        });
        dc = a({
            percent: 0
        }).animate({
            percent: ua
        }, {
                queue: !1,
                duration: d,
                easing: q,
                step: function (b, c) {
                    b = ea(b);
                    if (H == b || !U() || V)
                        H == I && U() && !V && (dc && (dc.stop(!0, !1),
                            dc = null),
                            G());
                    else {
                        H = b;
                        if ("stop" == w) {
                            if (E = F ? x - b : x + b,
                                0 > E || E > p)
                                Fi(!1),
                                    L()
                        } else
                            E = Xe(x, p, b, F, !1);
                        1 < s && A != aa && b / ua > ja * B && (aa < A ? aa++ : aa-- ,
                            B++);
                        var d = E + (aa - 1) * p;
                        if (d && Z != d) {
                            if (h) {
                                var f = wh(d, Z, p)
                                    , g = za(1)
                                    , f = p / f * (g - T);
                                T = g
                            }
                            Z = d;
                            if (g = Tb(aa, d))
                                Le(g),
                                    Ye(d),
                                    qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][d]) : Da.attr("src", g)),
                                    Ei(d),
                                    sk(d),
                                    !V && h && (f + 500 > a.axZm.spinDemoTime || H == I) && (V = 1,
                                        H == I && (dc.stop(!0, !1),
                                            dc = null),
                                        O())
                        }
                    }
                },
                complete: function () {
                    G()
                }
            })
    }
    function xh(b, c, d, f, g) {
        if (!U() || ha || !a.axZm.spinPreloaded)
            return !1;
        ze();
        if (b) {
            var h = a.axZm.spinCount
                , k = a.axZm.numAxis
                , l = b
                , m = c
                , n = {}
                , q = a.axZm.numGA
                , u = null
                , C = null
                , v = null
                , p = 0
                , s = void 0;
            if (Ln(c) && -1 != c.indexOf("|")) {
                var J = c.split("|");
                c = J[0];
                s = w(J[1])
            }
            g && (n = g.settings || {},
                n.effect && (p = n.effect));
            n && void 0 != a.axZm.spinToZoomEffect && (n.effect = a.axZm.spinToZoomEffect,
                p = n.effect);
            window.axZmSpinToZoomEffect && (n.effect = window.axZmSpinToZoomEffect,
                p = n.effect);
            "rand" == p && (n.effect = Math.floor(9 * Math.random()) + 0,
                p = n.effect);
            p && (p = w(p));
            8 < p && (p = n.effect = 0);
            if (b = vh(b)) {
                b > q ? b = q : 1 > b && (b = 1);
                var r = a.axZm.zoomID
                    , t = function () {
                        return 2 == p || 4 == p || 7 == p || 8 == p
                    }
                    , x = Hi = za();
                T(Gm);
                var z = function (a) {
                    x == Hi && (a && t() || K(f) && (lp = setTimeout(function () {
                        x == Hi && f()
                    }, 100)))
                }
                    , y = function () {
                        x == Hi && (y = null,
                            se = !1,
                            t() || re(1, 1),
                            ph(),
                            dc = null)
                    };
                d = d || a.axZm.spinToMotion || "swing";
                q = a.axZm.spinDemoTime;
                l = a.axZm.zoomSpeed;
                if (g) {
                    var J = vb(a.extend({}, g, {
                        requestData: 1
                    }))
                        , P = J.crop;
                    J.crop && (g.x1 = P.x1,
                        g.x2 = P.x2,
                        g.y1 = P.y1,
                        g.y2 = P.y2,
                        delete g.zoomLevel);
                    !p && P && or(Hm(), P, 1) && (g = null)
                }
                var Z = Ba(b / h), A, B = !1, E = R(aa - Z);
                if (r == b && !rf(s) && !E && !p)
                    return g ? (k = $e(pb(!0)),
                        q = $e(g),
                        k = R(ye(1 / k) - ye(1 / q)),
                        m = Math.max(k * Math.max(w(n.zoomSpeed) || a.axZm.zoomSpeed, 350), l),
                        g.motion = n.easing || void 0,
                        g.ajxTo = g.ajxTo || m,
                        g.speed = g.speed || m,
                        g.speedZoomed = g.speedZoomed || m,
                        g.callback = z,
                        "panTo" == g.action ? yk(g) : vb(g)) : z();
                xk();
                r = r - Math.floor(r / h) * h || h;
                b = b - Math.floor(b / h) * h || h;
                var J = R(r - b), P = h - J, D, M;
                a.axZm.spinBounce ? (M = "inner",
                    D = J) : s || 0 === s ? D = R(s) : (M = J <= P ? "inner" : "outer",
                        D = Math.min(J, P));
                "string" == typeof c && w(c) == c && (q = w(c),
                    c = "auto");
                c && "auto" != c || (c = ea(D / h * q),
                    m = q,
                    E && (k = ea(E / k * (q / 2)),
                        b != r || R(s) >= h || (c = k,
                            B = r,
                            D = E),
                        E && !B && E >= D && (c = k)),
                    g && c < l && (c = l));
                var N = 1 / (E + 1)
                    , L = 1
                    , O = null
                    , V = aa
                    , I = ea(D)
                    , Q = function () {
                        var f = I
                            , k = !1;
                        if (B || !I || 0 == c)
                            D = I = h,
                                0 != f || B || (k = !0),
                                0 == c && (c = 500);
                        Ub();
                        var l = za(1);
                        dc = a({
                            percent: 0
                        }).animate({
                            percent: I
                        }, {
                                queue: !1,
                                duration: c,
                                easing: d,
                                step: function (d, f) {
                                    if (U() && x == Hi)
                                        if (d = ea(d),
                                            B || g || d != I || A != d) {
                                            A = d;
                                            var m;
                                            s ? (m = 0 > s ? 1 : 0,
                                                a.axZm.spinReverse && (m = 0 == m ? 1 : 0)) : "inner" == M ? m = r < b ? 0 : 1 : (M = "outer",
                                                    m = r < b ? 1 : 0);
                                            m = k ? r : Xe(r, h, d, m, !1);
                                            E && d / I > N * L && aa != Z && (aa < Z ? aa++ : aa-- ,
                                                L++);
                                            !B || p && 4 <= p && 6 >= p || (m = B);
                                            m += (aa - 1) * h;
                                            !v && u && C && (za(1) - l) / c >= C && (v = 1,
                                                u());
                                            if (m != O || V != aa) {
                                                Ra && ld(!0);
                                                O = m;
                                                V = aa;
                                                var n = Tb(aa, m);
                                                n && (Le(n),
                                                    Ye(m),
                                                    qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][m]) : Da.attr("src", n)),
                                                    Ei(m),
                                                    sk(m))
                                            }
                                        } else
                                            dc && dc.stop(!0, !1),
                                                dc = null,
                                                K(y) && y(),
                                                z(1)
                                },
                                complete: function () {
                                    K(y) && y();
                                    z(1)
                                }
                            })
                    }
                    , l = function () {
                        "panTo" == g.action ? (Ub(),
                            yk(g)) : (Ub(),
                                vb(g))
                    };
                if (g)
                    if (k = {
                        0: 500,
                        1: 1E3,
                        2: 1E3,
                        3: 750,
                        4: 750,
                        5: 750,
                        6: 750,
                        7: 750,
                        8: 750
                    },
                        c = n.speedMin ? Math.max(c, n.speedMin) : Math.max(c, k[p]),
                        p || (k = $e(pb(!0)),
                            q = $e(g),
                            k = R(ye(1 / k) - ye(1 / q)),
                            c = Math.max(c, k * Math.max(w(n.zoomSpeed) || a.axZm.zoomSpeed, 350))),
                        g.speed = c,
                        g.speedZoomed = c,
                        g.ajxTo = c,
                        g.motion = n.easing || void 0,
                        g.motionZoomed = n.easing || void 0,
                        g.noTileLoad = !0,
                        g.noWait = !0,
                        t() && (g.callback = z),
                        p) {
                        Fj = 1;
                        var G = Ta(g);
                        g.x1 = 0;
                        g.y1 = 0;
                        g.x2 = H;
                        g.y2 = F;
                        k = $e(pb(!0));
                        q = $e();
                        k = R(ye(1 / k) - ye(1 / q));
                        q = $e(G);
                        J = $e();
                        q = R(ye(1 / q) - ye(1 / J));
                        J = w(n.zoomSpeed) || a.axZm.zoomOutSpeed;
                        P = w(n.zoomSpeed) || a.axZm.zoomSpeed;
                        n = Math.max(k * Math.max(J, 350), J);
                        k = Math.max(q * Math.max(P, 350), P);
                        q = k + n;
                        5 <= p && 8 >= p && (c = ea(m + D / h * m));
                        1 == p ? c = Math.max(c, q) : 2 == p ? c = Math.max(c, n) : 3 == p ? k = c = Math.max(c, k) : 5 == p ? c = Math.max(c, q) : 6 == p ? c = Math.max(c, q + c / 3) : 7 == p && (c = Math.max(c, n));
                        m = c / 2;
                        if (4 >= p)
                            d = "swing",
                                g.speed = m,
                                g.speedZoomed = m,
                                g.ajxTo = m,
                                g.motion = "easeOutQuad",
                                g.motionZoomed = "easeOutQuad",
                                g.anmClb = function () {
                                    vb(G)
                                }
                                ,
                                G.speed = m,
                                G.speedZoomed = m,
                                G.ajxTo = m,
                                G.motion = "easeInQuad",
                                G.motionZoomed = "easeInQuad",
                                G.noSpinStp = !0,
                                2 == p && (g.speed = c,
                                    g.speedZoomed = c,
                                    g.ajxTo = c,
                                    G.speed = k,
                                    G.speedZoomed = k,
                                    G.ajxTo = k),
                                1 == p || 2 == p ? (2 == p && (G.noTileLoad = !1),
                                    l(),
                                    Q()) : 3 == p ? (G.speed = k,
                                        G.speedZoomed = k,
                                        G.ajxTo = k,
                                        tl() ? (g.speed = n,
                                            g.speedZoomed = n,
                                            g.ajxTo = n,
                                            g.anmClb = function () {
                                                vb(G);
                                                Q()
                                            }
                                            ,
                                            l()) : (g = G,
                                                g.anmClb = null,
                                                l(),
                                                Q())) : 4 == p && (g.speed = n,
                                                    g.speedZoomed = n,
                                                    g.ajxTo = n,
                                                    G.noTileLoad = !1,
                                                    G.speed = k,
                                                    G.speedZoomed = k,
                                                    G.ajxTo = k,
                                                    g.anmClb = null,
                                                    C = 0.99,
                                                    u = function () {
                                                        vb(G)
                                                    }
                                                    ,
                                                    tl() ? (g.anmClb = function () {
                                                        Q()
                                                    }
                                                        ,
                                                        l()) : Q());
                        else if (5 <= p && 8 >= p) {
                            d = "swing";
                            D = I += h;
                            m = c;
                            5 == p ? (m = c / 2,
                                C = 0.5) : 6 == p ? (m = c / 3,
                                    C = 0.66) : 7 == p ? (m = c - 0.1 * c,
                                        C = 0.9) : 8 == p && (m = c - 0.1 * c,
                                            C = 0.99);
                            g.speed = m;
                            g.speedZoomed = m;
                            g.ajxTo = m;
                            g.motion = "easeOutQuad";
                            g.motionZoomed = "easeOutQuad";
                            G.noSpinStp = !0;
                            G.speed = m;
                            G.speedZoomed = m;
                            G.ajxTo = m;
                            G.motion = "easeInQuad";
                            G.motionZoomed = "easeInQuad";
                            u = function () {
                                vb(G)
                            }
                                ;
                            if (7 == p || 8 == p)
                                G.noTileLoad = !1,
                                    G.speed = k,
                                    G.speedZoomed = k,
                                    G.ajxTo = k;
                            8 == p ? (g.speed = n,
                                g.speedZoomed = n,
                                g.ajxTo = n,
                                tl() ? (g.anmClb = function () {
                                    Q()
                                }
                                    ,
                                    l()) : Q()) : (l(),
                                        Q())
                        }
                    } else
                        g.motion = n.easing || d,
                            g.motionZoomed = n.easing || d,
                            l(),
                            Q();
                else
                    Q()
            } else
                fc("AJAX-ZOOM: " + l + " not found")
        }
    }
    function wh(a, c, d) {
        a = w(a);
        c = w(c);
        d = w(d);
        return a > c ? Math.min(a - c, d + c - a) : c > a ? Math.min(c - a, d + a - c) : 0
    }
    function nr(b, c, d) {
        if (1 == b.count && c != b[0])
            return [b[0], b[0]];
        if (1 == b.count && c == b[0])
            return !0;
        var f, g = null, h = [];
        a.each(b, function (a, l) {
            if (l == c)
                return f = 1,
                    !1;
            var m = wh(l, c, d)
                , n = wh(b[a + 1] || b[0], c, d)
                , m = m + n;
            null === g ? (g = m,
                h[0] = l,
                h[1] = b[a + 1] || b[0]) : m < g && (g = m,
                    h[0] = l,
                    h[1] = b[a + 1] || b[0])
        });
        return f ? !0 : h
    }
    function re(b, c) {
        if (ha || x && !c && a.axZm.zmData)
            return !1;
        if (b) {
            if (K(qb) && a.axZm.zmData && !x)
                qb(!0);
            else if (K(zc) && (!K(qb) || x))
                zc();
            else if (!zk || x)
                se = !1,
                    Za(!0, !0);
            zk = null
        } else
            T(Gi),
                Gi = setTimeout(function () {
                    re(1)
                }, 30)
    }
    function Im(b, c) {
        if (Yb || x || !af || !a.axZm.fsi)
            return !1;
        c ? Jf(af) : (T(Ii),
            Ii = null,
            Ii = setTimeout(function () {
                Im(b, 1)
            }, a.axZm.autoHideEllDelay))
    }
    function Ak() {
        Bb && (T(Ii),
            Ii = null,
            Je(af))
    }
    function pr() {
        if (a.axZm.spinSlider && ta()) {
            var b = a("<div />").addClass(Jm).css({
                width: a.axZm.spinSliderWidth
            }).attr("id", Jm);
            a.axZm.spinSliderClass && b.addClass(a.axZm.spinSliderClass);
            var c = a("<div />").addClass("axZm_zoomSliderSpinWrap").appendTo(b);
            if (a.axZm.spinSliderPlayButton) {
                var d = a.axZm.icons.spinPlay;
                d && a("<img>").attr({
                    id: qe,
                    src: Rh(d.file + "." + d.ext)
                }).css({
                    width: d.w,
                    height: d.h
                }).appendTo(c)
            }
            a("<div />").css({
                height: a.axZm.spinSliderHeight,
                fontSize: a.axZm.spinSliderHandleSize
            }).attr("id", Ji).addClass(Ji).appendTo(c);
            return b
        }
    }
    function Km(b) {
        a.axZm.spinSliderParent && a.axZm.spinSlider && ta() && ("window" == a.axZm.fullScreenRel || b ? af.appendTo(na) : af.appendTo("#" + a.axZm.spinSliderParent))
    }
    function mr() {
        if (a.axZm.spinSlider && ta()) {
            var b = !1;
            Bb = a("#" + Ji);
            Bb.length || (na.append(pr()),
                Bb = a("#" + Ji));
            af = a("#" + Jm);
            Km();
            Bb.length && K(a.prop) && Bb.prop("slide", null);
            Bb.length && Bb.is(".ui-slider") && Bb.slider("destroy");
            Bb.unbind().removeAttr("slide").slider({
                min: 1,
                max: a.axZm.spinCount,
                step: 0.2,
                animate: !1,
                disabled: !0,
                value: 1,
                start: function (b, c) {
                    if (ha || x && a.axZm.zmData)
                        return x && b.preventDefault(),
                            !1;
                    clearTimeout(Ic);
                    Ic = null;
                    ga.cancel();
                    T(me);
                    pc(!1, !1, !1, !0);
                    zk = null;
                    se || (zk = Ba(c.value));
                    a.axZm.sSprv = c.value;
                    a.axZm.spinSliderReverse && (a.axZm.sSprv = a.axZm.spinCount - c.value + 1)
                },
                slide: function (c, d) {
                    if (ha || x && a.axZm.zmData)
                        return x && c.preventDefault(),
                            !1;
                    if (se || x) {
                        if (ha || Na)
                            return x && c.preventDefault(),
                                !1;
                        Na = !0;
                        setTimeout(function () {
                            Na = !1
                        }, 20);
                        var f = Ba(d.value);
                        a.axZm.spinSliderReverse && (f = a.axZm.spinCount - f + 1);
                        if (a.axZm.sSprv != f) {
                            if (x && (1 == f && 3 < a.axZm.sSprv || f == a.axZm.spinCount && a.axZm.sSprv < a.axZm.spinCount - 3))
                                return !1;
                            a.axZm.sSprv = f;
                            Le(Tb(aa, f + td()));
                            Ye(f + td());
                            qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][f + td()]) : Da.attr("src", Tb(aa, f + td())))
                        }
                    } else
                        return b || (b = !0,
                            f = Ba(d.value),
                            a.axZm.spinSliderReverse && (f = a.axZm.spinCount - f + 1),
                            xh(f + td())),
                            !1
                },
                stop: function (a, c) {
                    b = !1;
                    re()
                }
            });
            var c = function (a) {
                se = !0;
                a.preventDefault()
            }
                , d = function (b) {
                    a(this).css("cursor", yc);
                    se = !1;
                    b.preventDefault()
                }
                , f = Bb.find("a, span").first().removeAttr("href").attr("id", "axZm_zoomSliderSpin_a");
            if (void 0 !== f) {
                f.css({
                    cursor: yc
                });
                f.unbind(Ga, c).bind(Ga, c);
                f.unbind(Ja, d).bind(Ja, d);
                af.addClass("axZm_noSelect").unbind().bind(x ? yh : Ga, function (a) {
                    a.stopPropagation()
                });
                Pg(Ji);
                Pc(af);
                var g = function () {
                    var a = parseInt(f.css("borderLeftWidth"))
                        , b = f.outerHeight();
                    b ? f.css({
                        top: (Bb.outerHeight() - b) / 2 - a,
                        marginTop: 0
                    }) : setTimeout(g, 50)
                };
                (c = Nn(f.css("backgroundImage"))) ? pa(c, !1, function () {
                    g()
                }) : g();
                if (a.axZm.spinSliderMouseOver && !x)
                    na.unbind(Ua, Ak).unbind(oa, Im).bind(Ua, Ak).bind(oa, Im).one(Ma, Ak)
            }
        }
    }
    function vk() {
        if (!U())
            return !1;
        vd && (clearInterval(vd),
            vd = null);
        ph();
        a.axZm.spinTurning = !1;
        Ki = Sd = a.axZm.demoRounds = !1
    }
    function Za(b, c, d) {
        a.axZm && a.axZm.spinObjDyn && (Fi(!1),
            vd || c) && (ga.cancel(),
                vk(),
                lg(),
                jg(),
                c || N("onStopSpin"),
                Dm(b, d))
    }
    function Dm(b, c) {
        T(Qd);
        if (M && a.axZm.zoomWIDTH && !0 === b) {
            Ra = null;
            var d = {
                X1: a.axZm.zoomX1,
                Y1: a.axZm.zoomY1,
                W: a.axZm.zoomWIDTH,
                H: a.axZm.zoomHEIGHT
            };
            t(X.movePar) && X.movePar.W && (d = Ta(X.movePar));
            Sg(d, !0)
        } else
            M && a.axZm.fsi && !c && (Ra = null,
                Sb());
        !M && a.axZm.zoomWIDTH && b && (md(0, 0),
            Lg(),
            nm(),
            he(Yd(a.axZm.zoomX1, a.axZm.zoomY1, a.axZm.zoomX1 + a.axZm.zoomWIDTH, a.axZm.zoomY1 + a.axZm.zoomHEIGHT), Kd, function () {
                a.axZm.zmData && delete a.axZm.zmData;
                Na = !1
            }));
        a.axZm.zoomWIDTH || M || Y.attr("src", ac())
    }
    function pc(b, c, d, f, g, h, k) {
        if (!a.axZm.spinPreloaded || !rj())
            return !1;
        Za(!1, !0, !0);
        jr();
        Qb();
        Ub();
        N("onStartSpin");
        c || (c = a.axZm.spinDemoTime);
        M ? (Q.axZmEmpty(!0),
            hd()) : Y.hide();
        f || setTimeout(function () {
            qr(b || 1, c, d, g, h)
        }, k ? 0 : 100)
    }
    function qr(b, c, d, f, g) {
        if (rj()) {
            c = ea(c / a.axZm.spinCount);
            if (d)
                S.one(nc + ".azStp", function () {
                    a(this).unbind(nc + ".azStp");
                    Za(!0)
                });
            vd = setInterval(function () {
                if (a.axZm && a.axZm.spinObjDyn) {
                    Sd = !0;
                    var c = a.axZm.spinCount;
                    Ki || (Bk = !1,
                        Ki = a.axZm.zoomID,
                        Ck = 1);
                    var d = Xe(Ki - td(), c, Ck, f) + td();
                    Ck++;
                    a.axZm.spinTurning && Aa((Ck - 1) / c) == b && (d = !1);
                    Tb(aa, d) ? (a.axZm.spinTurning = !0,
                        Bk && sk(Bk),
                        Bk = d,
                        Ye(d),
                        Le(Tb(aa, d)),
                        qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][d]) : Da.attr("src", Tb(aa, d))),
                        Ei(d)) : (Sd = !1,
                            Za(!0),
                            K(g) && g())
                }
            }, c)
        }
    }
    function Ei(b) {
        a.axZm.spinSlider && (b -= td(),
            a.axZm.spinSliderReverse && (b = a.axZm.spinCount - b + 1),
            Bb && Bb.length && Bb.slider("option", "values", [b]))
    }
    function Tb(b, c) {
        return a.axZm && a.axZm.spinObjDyn && a.axZm.spinObjDyn[b][c] ? a.axZm.spinObjDyn[b][c]() : null
    }
    function wk(b) {
        if (a.axZm && Jc && (ya.w != ya.wFS || ya.h != ya.hFS)) {
            "string" == typeof b && (b = [b]);
            var c = function (a) {
                pa(a, !1, function () {
                    Lm--
                })
            }
                , d = function (b) {
                    if (!U())
                        return !1;
                    Lm < (Wb ? 1 : 3) && !nb && !ha ? (a.zoomCache.preloading[b] = !0,
                        Lm++ ,
                        c(b)) : setTimeout(function () {
                            d(b)
                        }, Wb ? 200 : 100)
                };
            a.each(b, function (b, c) {
                a.zoomCache[c] || a.zoomCache.preloading[c] || (a.zoomCache.preloading[c] = !0,
                    d(c))
            })
        }
    }
    function Zd(b, c, d, f, g) {
        var h = b;
        c && (b = kb(".", b));
        if (Jc && ya.w) {
            var k = ya.w + "x" + ya.h;
            c = ya.wFS + "x" + ya.hFS;
            k = a.axZm.thumbs + Db(h) + b + "_" + k + "." + Eb(h);
            b = a.axZm.thumbs + Db(h) + b + "_" + c + "." + Eb(h);
            d = mp(k, b, d, !1, !1, g);
            f && !g && pa(d);
            return d
        }
        g = a.axZm.fsi ? a.axZm.thumbs + Db(h) + b + "_" + A.boxW + "x" + A.boxH + "." + Eb(h) : a.axZm.thumbs + Db(h) + b + "_" + z + "x" + y + "." + Eb(h);
        f && pa(g);
        return g
    }
    function mp(b, c, d, f, g, h) {
        h && !a.zoomCache.preloading[b] && (wk(b),
            b != c && wk(c));
        if (b != c && (Lc() || a.axZm.stepPicOnZoom && Fg / 100 * H > ya.wFS || a.axZm.backWidth > ya.w || a.axZm.backHeight > ya.h))
            if (g || a.zoomCache && a.zoomCache[c]) {
                if (b = c,
                    f)
                    return [ya.wFS, ya.hFS]
            } else
                d || a.zoomCache.preloading[c] || wk(c);
        return f ? [ya.w, ya.h] : b
    }
    function ac(b, c, d, f) {
        var g = a.axZm.fileBase
            , h = a.axZm.fileType;
        f && f != a.axZm.zoomID && a.axZm.zoomAR[f] && (h = a.axZm.zoomAR[f],
            g = kb(".", h),
            h = Oc(".", h));
        if (void 0 == g)
            return hj();
        if (Jc && ya.w) {
            var k = ya.w + "x" + ya.h;
            f = ya.wFS + "x" + ya.hFS;
            //k = a.axZm.thumbs + Db(g + "." + h) + g + "_" + k + "." + Eb("", h);
            //g = a.axZm.thumbs + Db(g + "." + h) + g + "_" + f + "." + Eb("", h);
            k = a.axZm.thumbs + g + "." + Eb("", h);
            g = a.axZm.thumbs + g + "." + Eb("", h);
            b = mp(k, g, d ? !0 : !1, b, c)
        } else {
            if (b)
                return f && f != a.axZm.zoomID && a.axZm.zoomGA[f] ? (b = a.axZm.zoomGA[f],
                    c = a.axZm.picDim.split("x"),
                    b = wd(b.ow, b.oh, c[0], c[1], !1),
                    [b.w, b.h]) : [A && A.iw ? A.iw : a.axZm.iw, A && A.ih ? A.ih : a.axZm.ih];
            b = f && f != a.axZm.zoomID && a.axZm.zoomGA[f] ? a.axZm.thumbs + Db(g + "." + h) + g + "_" + a.axZm.picDim + "." + Eb("", h) : a.axZm.smallImg
        }
        return rl(b)
    }
    function Jo() {
        if (a.axZm && t(a.axZm.zoomOrder))
            return a.axZm.zoomOrder.o.length;
        if (a.axZm && a.axZm.numGA)
            return a.axZm.numGA
    }
    function rm(b, c, d, f) {
        if (a.axZm && a.axZm.zoomPN) {
            var g = a.axZm.zoomOrder;
            if (t(g)) {
                var h;
                h = a.axZm.zoomID;
                h = "prev" == b ? g.o[(a.inArray(h + "", g.o) - 1 + g.o.length) % g.o.length] : g.o[(a.inArray(h + "", g.o) + 1) % g.o.length];
                if (!Ob(h) && g.i && g.i[h])
                    return t(g.i[h]) ? {
                        b: g.i[h].b
                    } : {
                            b: g.i[h]
                        }
            }
            if (g = a.axZm.zoomPN[a.axZm.zoomID])
                return ac(c, d, f, g[b])
        }
    }
    function sm(b) {
        return a.axZm && a.axZm.zoomPN && a.axZm.zoomGA && a.axZm.zoomPN[a.axZm.zoomID] ? (b = a.axZm.zoomPN[a.axZm.zoomID][b]) ? a.axZm.zoomGA[b] : {} : {}
    }
    function hr(b) {
        if (a.axZm && a.axZm.zoomPN) {
            var c = a.axZm.zoomPN[a.axZm.zoomID];
            return c && c[b] ? c[b] : a.axZm.zoomID
        }
    }
    function Ko(a) {
        a = sm(a);
        if (t(a)) {
            a = wd(a.ow, a.oh, z, y, !1);
            var c = Uh(a.w, a.h, z, y);
            return {
                width: ea(a.w),
                height: ea(a.h),
                left: c[0],
                top: c[1]
            }
        }
        return {}
    }
    function np() {
        if (!U() || !a.axZm.zoomGA)
            return !1;
        ze();
        var b = a.axZm.zoomID
            , c = a.axZm.numGA
            , d = b + 1
            , b = b - 1;
        d > c && (d = 1);
        0 == b && (b = c);
        t(a.axZm.zoomGA[d]) && a.axZm.zoomGA[d].iw && Zd(a.axZm.zoomGA[d].img, !0, !1, !0);
        t(a.axZm.zoomGA[b]) && a.axZm.zoomGA[b].iw && Zd(a.axZm.zoomGA[b].img, !0, !1, !0)
    }
    function ao(b, c) {
        if (b && c) {
            var d = {};
            d.full = "_" + a.axZm.galFullPicX + "x" + a.axZm.galFullPicY;
            d.vert = "_" + a.axZm.galPicX + "x" + a.axZm.galPicY;
            d.horz = "_" + a.axZm.galHorPicX + "x" + a.axZm.galHorPicY;
            //return kb(".", b) + d[c] + "." + Eb(b)
            return kb(".", b) + "." + Eb(b)
        }
    }
    function rr(b) {
        if (Jc && a.axZm.picDim) {
            if (!Jc[0]) {
                var c = a.axZm.picDim.split("x");
                Jc[0] = {
                    w: w(c[0]),
                    h: w(c[1])
                }
            }
            var d = a(window).width()
                , f = a(window).height()
                , g = screen.width
                , h = screen.height
                , c = b.woFS;
            b = b.relCont;
            var k = "yes" == c || Fa && a.axZm.fullScreenApi
                , l = mj(Jc);
            if (c) {
                var m = d
                    , n = f;
                b && "window" != b ? (b = a("#" + b),
                    b.length && (m = b.width(),
                        n = b.height())) : k && (m = g,
                            n = h);
                a.each(Jc, function (b, c) {
                    var d = wd(a.axZm.ow, a.axZm.oh, c.w, c.h);
                    if (d.w >= m || d.h >= n || w(b) + 1 == l)
                        return ya.w = c.w,
                            ya.h = c.h,
                            !1
                })
            } else
                ya.w = Jc[0].w,
                    ya.h = Jc[0].h;
            a.each(Jc, function (b, c) {
                var m = wd(a.axZm.ow, a.axZm.oh, c.w, c.h);
                if (m.w >= (k ? g : d) || m.h >= (k ? h : f) || w(b) + 1 == l)
                    return ya.wFS = c.w,
                        ya.hFS = c.h,
                        !1
            })
        }
    }
    function ok(b, c) {
        if (c || (ta() || b) && !a.axZm.spinObjDyn) {
            var d = ap()
                , f = $a ? ap(!0) : {};
            d[1] && d[1][1] && (a.axZm.spinObjDyn = d,
                a.axZm.spinObjMap = f,
                b || gp())
        }
    }
    function op(b, c, d, f, g) {
        if (!a.axZm.zoomGA || !a.axZm.zoomID || !b)
            return !1;
        if (pp()) {
            var h = a.axZm.zoomPN[a.axZm.zoomID][b]
                , k = N("onBeforePrevNext", [b, h]);
            vh(k) && (h = k);
            h && (lc(),
                rd(h, {
                    beh: c,
                    dir: b,
                    acc: g
                }, d, f))
        }
    }
    function pp(b) {
        if (!a.axZm.zoomGA)
            return !1;
        a.axZm.zoomPN = {};
        var c = !1
            , d = !1
            , f = !1
            , g = 0;
        a.each(a.axZm.zoomGA, function (b) {
            g++;
            b = parseInt(b);
            1 == g && (d = b);
            a.axZm.zoomPN[b] = {};
            c && (a.axZm.zoomPN[c] && (a.axZm.zoomPN[c].next = b),
                a.axZm.zoomPN[b].prev = c);
            c = b
        });
        f = c;
        (a.axZm.galleryNaviCirc || b) && 1 < g && (a.axZm.zoomPN[d].prev = f,
            a.axZm.zoomPN[f].next = d);
        return 1 < g ? a.axZm.zoomPN : !1
    }
    function qp(b, c) {
        var d = sf(c)
            , f = "axZm_zoomNavi" + d
            , g = mc ? a("#" + f) : "";
        mc && g.length && (a("#" + f).fadeTo(200, 1),
            Oa(f, c, !1));
        if (b) {
            var h = function () {
                ta() ? lg() : (lc(),
                    rd(b))
            };
            mc && g.length && (setTimeout(function () {
                g.css("opacity", 1)
            }, 300),
                ta() && (Li(f, c),
                    Dk(f, c)),
                g.unbind(Ha()).bind(Ha(), function (b) {
                    Jb(b, a(this)) && h()
                }));
            kc("m" + d) && (ta() && (Li(Ek + d, c),
                Dk(Ek + d, c)),
                a("#" + Ek + d).unbind(Lb).bind(Lb, function (a) {
                    db(a);
                    h()
                }))
        } else
            "prev" == c ? rp() : sp()
    }
    function rp() {
        a.axZm.galleryNavi && mc && (a("#axZm_zoomNaviPrev").fadeTo(200, Xc),
            ob("axZm_zoomNaviPrev"));
        kc("mPrev") && a("#" + hb + "mPrev").unbind(Lb)
    }
    function sp() {
        a.axZm.galleryNavi && mc && (a("#axZm_zoomNaviNext").fadeTo(200, Xc),
            ob("axZm_zoomNaviNext"));
        kc("mNext") && a("#" + hb + "mNext").unbind(Lb)
    }
    function lg() {
        if (!U())
            return !1;
        var b = function () {
            ta() ? pc(9999, a.axZm.spinDemoTime, a.axZm.spinMouseOverStop) : Fk(!0);
            Mm()
        };
        mc && a.axZm.galleryPlayButton && (Oa(bf, "play", !1),
            a("#" + bf).fadeTo(200, 1).unbind(Ha()).bind(Ha(), function (c) {
                Jb(c, a(this)) && b()
            }));
        kc("mPlay") && (a("#" + Ek + "Play").unbind(Lb).bind(Lb, function (a) {
            db(a);
            b()
        }),
            Pe("mPlay"))
    }
    function Mm() {
        if (!U())
            return !1;
        mc && a.axZm.galleryPlayButton && (Oa(bf, "pause", !1),
            a("#" + bf).unbind(Ha()).bind(Ha(), function (b) {
                Jb(b, a(this)) && (ta() ? Za(!0) : lc(),
                    lg())
            }));
        kc("mPlay") && (a("#" + hb + "mPlay").unbind(Lb).bind(Lb, function (a) {
            db(a);
            ta() ? Za(!0) : lc();
            lg()
        }),
            Pe("mPlay", "mPause"))
    }
    function Fk(b) {
        U() && (T(a.axZm.startPlay),
            b = b ? 500 : a.axZm.galleryPlayInterval,
            a.axZm.autoPlayStatus || N("onStartPlay"),
            a.axZm.autoPlayStatus = !0,
            a.axZm.startPlay = setTimeout(function () {
                if (!a.axZm.zoomPN)
                    return !1;
                var b = a.axZm.zoomPN[a.axZm.zoomID].next;
                if (b && void 0 !== b) {
                    rd(b, !1, !0);
                    var d = function () {
                        T(a.axZm.startPlayWait);
                        fb ? a.axZm.startPlayWait = setTimeout(function () {
                            d()
                        }, 100) : Fk(!1)
                    };
                    setTimeout(function () {
                        d()
                    }, 50);
                    (b = a.axZm.zoomPN[b].next) && void 0 !== b && (Mi(b),
                        !a.axZm.saveDim[b].iw && 0 < parseInt(a.axZm.zoomGA[b].iw) && pa(Zd(a.axZm.zoomGA[b].img, !0)))
                } else
                    lc(!0)
            }, b))
    }
    function lc(b) {
        U() && (T(a.axZm.startPlay),
            T(a.axZm.startPlayWait),
            !0 == a.axZm.autoPlayStatus && N("onStopPlay"),
            a.axZm.autoPlayStatus = !1,
            b ? U() && (a.axZm.galleryPlayButton && mc && (Oa(bf, "play", !1),
                ob(bf),
                a("#" + bf).fadeTo(200, Xc)),
                kc("mPlay") && (a("#" + hb + "mPlay").unbind(Lb),
                    Pe("mPlay"))) : lg())
    }
    function tp() {
        if (!a.axZm.zoomPN || !a.axZm.zoomPN[a.axZm.zoomID])
            return !1;
        var b = a.axZm.zoomPN[a.axZm.zoomID].prev
            , c = a.axZm.zoomPN[a.axZm.zoomID].next;
        0 < b ? qp(b, "prev") : rp();
        0 < c ? qp(c, "next") : (sp(),
            lc(!0))
    }
    function up(a) {
        var c = new Image;
        c.src = a;
        return {
            w: c.width,
            h: c.height
        }
    }
    function vp(b) {
        var c = a.axZm.spinReverseBtn;
        rf(c) && (!0 === c ? b = -b : Ob(c) && 0 != c && (b *= c));
        return b
    }
    function Nm(a, c) {
        Gk && (clearTimeout(Gk),
            Gk = null);
        T(Om);
        ud && (clearInterval(ud),
            ud = null,
            c && (Li(a, c),
                re()))
    }
    function Li(b, c) {
        var d = L("end", "spn")
            , f = L("start", "spn");
        if (ta())
            a("#" + b).unbind(d).bind(d, function () {
                T(Om);
                if (!(ha || x && a.axZm.zmData)) {
                    Nm(b);
                    var d = "prev" == c ? 1 : -1
                        , d = vp(d);
                    kg(d, !1, !1, !0);
                    Om = setTimeout(function () {
                        re()
                    }, 50)
                }
            });
        else {
            var g = a.axZm.gallerySlideNaviAnm;
            a("#" + b).unbind(d).bind(d, function (a) {
                a.stopPropagation();
                op(c, g ? g : !1)
            }).unbind(f).bind(f, function (a) {
                a.preventDefault()
            })
        }
    }
    function Dk(b, c) {
        if (ta()) {
            var d = L("end", "spn")
                , f = L("start", "spn");
            a("#" + b).unbind(f).bind(f, function (f) {
                f.preventDefault();
                if (!(ha || x && a.axZm.zmData))
                    return Gk = setTimeout(function () {
                        Nm(b);
                        if (!(ha || x && a.axZm.zmData)) {
                            a("#" + b).unbind(d + " " + oa + ".spn").bind(d + " " + oa + ".spn", function (a) {
                                Nm(b, c)
                            });
                            pc(!1, !1, !1, !0);
                            var f = ea(a.axZm.spinDemoTime / a.axZm.spinCount);
                            ud = setInterval(function () {
                                var a = "prev" == c ? 1 : -1
                                    , a = vp(a);
                                kg(a, !1, !1, !0)
                            }, f)
                        }
                    }, 300),
                        !1
            })
        }
    }
    function Hk() {
        T(Ni);
        Ni = null;
        Je(a("#" + cf + ", #" + df))
    }
    function Pm(b, c) {
        if (Yb || x)
            return !1;
        c ? Jf(a("#" + cf + ", #" + df)) : (T(Ni),
            Ni = null,
            Ni = setTimeout(function () {
                Pm(b, 1)
            }, a.axZm.autoHideEllDelay))
    }
    function Qm() {
        ze();
        if (1 < a.axZm.numGA && a.axZm.gallerySlideNavi) {
            var b = Ia("slidePrev")
                , c = Ia("slideNext")
                , d = a.axZm.gallerySlideNaviMouseOver
                , f = a.axZm.gallerySlideNaviMargin
                , f = a.axZm.gallerySlideNaviMargin;
            a("#" + df, na).axZmRemove();
            a("#" + cf, na).axZmRemove();
            na.unbind(Ua, Hk).unbind(oa, Pm);
            a.axZm.gallerySlideNaviOnlyFullScreen && (!a.axZm.fsi || a.axZm.fsi && "window" != a.axZm.fullScreenRel) || pa(b, !1, function () {
                pa(c, !1, function () {
                    a("#" + cf, na).axZmRemove();
                    up(c);
                    a("<img>").attr("src", c).attr("id", cf).css({
                        position: V,
                        top: "50%",
                        marginTop: -(a.axZm.icons.slidePrev.h / 2),
                        width: a.axZm.icons.slideNext.w,
                        height: a.axZm.icons.slideNext.h,
                        right: 0,
                        zIndex: 6,
                        right: f,
                        cursor: yc,
                        display: d && !x ? E : fa
                    }).css(Kj()).appendTo(na);
                    Oa(cf, "slideNext", !1);
                    Li(cf, "next");
                    Dk(cf, "next");
                    a("#" + df, na).axZmRemove();
                    up(b);
                    a("<img>").attr("src", b).attr("id", df).css({
                        position: V,
                        top: "50%",
                        marginTop: -(a.axZm.icons.slidePrev.h / 2),
                        width: a.axZm.icons.slidePrev.w,
                        height: a.axZm.icons.slidePrev.h,
                        zIndex: 6,
                        left: f,
                        cursor: yc,
                        display: d && !x ? E : fa
                    }).css(Kj()).appendTo(na);
                    Oa(df, "slidePrev", !1);
                    Li(df, "prev");
                    Dk(df, "prev");
                    if (d && !x)
                        na.bind(Ua, Hk).bind(oa, Pm).one(Ma, Hk)
                }, !1, !0)
            }, !1, !0)
        }
    }
    function Ia(b, c) {
        return "mEmpty1" != b && "mEmpty2" != b && a.axZm.icons[b] ? (a.axZm.buttonPath || a.axZm.icon) + a.axZm.icons[b].file + (c || "") + "." + a.axZm.icons[b].ext : vj
    }
    function Co(b, c, d) {
        var f = a.axZm.zoomShowButtonDescr ? a.axZm.mapButTitle[b] || "" : "";
        return a("<img>").attr({
            src: Ia(b, c),
            width: a.axZm.icons[b].w,
            height: a.axZm.icons[b].h,
            id: d,
            alt: f,
            title: "",
            unselectable: "on"
        }).css({
            width: a.axZm.icons[b].w,
            height: a.axZm.icons[b].h
        })
    }
    function sr() {
        var b = a.axZm.galHorPadding;
        return a("<div />").addClass("axZm_zoomGalleryHorizontalContainer").attr("id", mg).css({
            paddingTop: b.top,
            paddingRight: b.right,
            paddingBottom: b.bottom,
            paddingLeft: b.left,
            height: a.axZm.galHorHeight - b.top - b.bottom
        }).append('<div id="' + Rm + '" class="axZm_zoomGalleryHorizontal"></div>')
    }
    function tr(b) {
        var c = Ik(!0);
        b = a("<div />").addClass(ng).attr("id", ng).css({
            display: fa,
            "float": a.axZm.galleryPos,
            height: b ? Kc() : a.axZm.boxW,
            width: c.extPixGal - c.extPix
        });
        a("<div />").addClass("axZm_zoomGalleryVertical").attr("id", zh).css({
            width: c.zoomGalWidth,
            display: fa
        }).appendTo(b);
        !mc || "bottom" != pd && "top" != pd || ("bottom" == pd ? b.append(wp()) : b.prepend(wp()));
        return b
    }
    function wp() {
        function b(b, c) {
            f += a.axZm.galleryButtonSpace + a.axZm.icons[b].w;
            return a("<td />").css({
                width: a.axZm.galleryButtonSpace + a.axZm.icons[b].w,
                textAlign: "left",
                verticalAlign: "middle"
            }).append(Co(b, !1, c))
        }
        var c = a("<div />").attr("id", Sm).css({
            "float": "right"
        })
            , d = a("<table />").attr({
                cellspacing: 0,
                cellpadding: 0
            }).css("height", a.axZm.galleryNaviHeight).appendTo(c)
            , d = a("<tr />").appendTo(d)
            , f = 0;
        d.append(b("prev", "axZm_zoomNaviPrev"));
        a.axZm.galleryPlayButton && d.append(b("play", bf));
        d.append(b("next", "axZm_zoomNaviNext"));
        var d = Ik(!0)
            , g = a.axZm.galleryNaviMargin;
        d.zoomGalWidth - g[1] - g[3] < f && (g[1] = 2,
            g[3] = 2);
        var h = "";
        return "top" == pd || "bottom" == pd ? (h = a("<div />").addClass("axZm_zoomGalleryVerticalNavi").attr("id", Zc).css({
            padding: 0,
            textAlign: "left",
            width: d.zoomGalWidth,
            height: a.axZm.galleryNaviHeight
        }),
            a("<div />").css({
                display: "inline",
                padding: 0,
                "float": "right",
                marginTop: g[0],
                marginRight: g[1],
                marginBottom: g[2],
                marginLeft: g[3]
            }).append(c).appendTo(h),
            h) : c
    }
    function Ik(b, c, d, f) {
        var g = a.axZm.innerMargin;
        f = a.axZm.iw;
        var h = a.axZm.ih;
        a.axZm.keepBoxW && (f = a.axZm.boxW);
        a.axZm.keepBoxH && (h = a.axZm.boxH);
        var g = parseInt(2 * g)
            , k = 0
            , l = 0
            , m = 0
            , n = 0;
        b ? (b = a.axZm.galleryWidth,
            k = b + g,
            l = b) : k = g;
        d && (n += a.axZm.naviHeight);
        a.axZm.zoomStat && a.axZm.zoomStatHeight && (n += a.axZm.zoomStatHeight);
        c && (n += a.axZm.galHorHeight);
        m = h + g + n;
        return {
            zoomW: f,
            zoomH: h,
            extPix: g,
            extPixBoth: 0,
            extPixGal: k,
            zoomGalWidth: l,
            zoomGalHeight: m,
            moreHeight: n
        }
    }
    function xp() {
        pp() ? (tp(),
            a.axZm.galleryAutoPlay && !a.axZm.zoomGalVisible && Fk(),
            mc && ("top" != pd && "bottom" != pd || a("#" + Zc).fadeIn(200)),
            a.axZm.galleryAutoPlay ? Mm() : lg(),
            Qm(),
            a("#" + Sm).css("opacity", "")) : (a("#" + Zc).css("display", fa),
                a("#" + Sm).fadeTo(200, Xc))
    }
    function Oi(b) {
        if (M || b) {
            Td[a.axZm.zoomID] = [];
            var c = H
                , d = F
                , f = {
                    0: {}
                };
            f[0].x = c;
            f[0].y = d;
            f[0].prc = 100;
            Td[a.axZm.zoomID].unshift(100);
            for (var g = 1, h = 100; Ba(c / 2) >= xd || Ba(d / 2) >= xd;)
                c /= 2,
                    d /= 2,
                    h /= 2,
                    f[g] = {},
                    f[g].x = c,
                    f[g].y = d,
                    f[g].prc = h,
                    Td[a.axZm.zoomID].unshift(h),
                    g++;
            var k = {}
                , l = 0;
            a.each(f, function (a, b) {
                k[l] = {};
                k[l].x = f[g - l - 1].x;
                k[l].y = f[g - l - 1].y;
                k[l].prc = f[g - l - 1].prc;
                l++
            });
            if (b)
                return k;
            Ah = k
        }
    }
    function ur() {
        if (M) {
            var b = xd
                , c = {}
                , d = {}
                , f = 0;
            Wb && (f = 0.01);
            a.each(Ah, function (a, h) {
                var k = Ba(h.x / b)
                    , l = Ba(h.y / b);
                c[a] = {};
                d[a] = {};
                for (var m = 0; m < k; m++)
                    for (var n = 0; n < l; n++) {
                        var q = a + "-" + m + "-" + n
                            , u = m * b
                            , C = n * b
                            , v = h.x - u >= b ? b : h.x - u
                            , p = h.y - C >= b ? b : h.y - C;
                        c[a][q] = {};
                        c[a][q].w = v;
                        c[a][q].h = p;
                        c[a][q].l = u;
                        c[a][q].t = C;
                        d[a][q] = {};
                        f ? (d[a][q].w = r(v / h.x * 100, 4) + f + "%",
                            d[a][q].h = r(p / h.y * 100, 4) + f + "%",
                            d[a][q].l = r(u / h.x * 100, 4) - f + "%",
                            d[a][q].t = r(C / h.y * 100, 4) - f + "%") : (d[a][q].w = v / h.x * 100 + "%",
                                d[a][q].h = p / h.y * 100 + "%",
                                d[a][q].l = u / h.x * 100 + "%",
                                d[a][q].t = C / h.y * 100 + "%")
                    }
            });
            qc = c;
            $c = d
        }
    }
    function Jk(b) {
        if (!M)
            return !1;
        Oi();
        ur();
        if (!b) {
            a("#" + Tm).axZmRemove(!0);
            b = {
                position: V,
                width: z,
                height: y
            };
            var c = a("<div />").attr("id", Tm).css(b).css({
                zIndex: 9,
                overflow: "hidden"
            });
            Q = a("<div />").attr("id", "axZm_tilesLayer").css(b).css({
                overflow: "visible",
                left: 0,
                top: 0,
                zIndex: 1
            }).css(Sa()).appendTo(c);
            c.appendTo("#axZm_zoomedBack")
        }
    }
    function Um(b, c) {
        if (M && a.axZm.zoomGA) {
            hd();
            var d = Pi(b.X1, b.Y1, b.W, b.H), f = xd, g, h, k, l, m, n = {}, q = "", u = "", C = Eb(a.axZm.zoomGA[a.axZm.zoomID].img);
            if (c)
                a.each(c, function (a, c) {
                    var p = H / Ah[c[0]].x;
                    g = Aa(b.X1 / p);
                    h = Aa(b.Y1 / p);
                    k = Aa(b.W / p);
                    l = Aa(b.H / p);
                    m = c[0];
                    var p = d.cW / k
                        , s = 0 < d.x ? d.x : 0
                        , v = 0 < d.y ? d.y : 0;
                    u = c[0] + "-" + c[1] + "-" + c[2];
                    q = u + "." + C;
                    n[q] = {};
                    n[q].id = u;
                    if (ca)
                        try {
                            n[q].x = $c[c[0]][u].l,
                                n[q].y = $c[c[0]][u].t,
                                n[q].w = $c[c[0]][u].w,
                                n[q].h = $c[c[0]][u].h,
                                n[q].tw = qc[c[0]][u].w,
                                n[q].th = qc[c[0]][u].h
                        } catch (r) { }
                    else {
                        n[q].x = (c[1] * f - g) * p + s;
                        n[q].y = (c[2] * f - h) * p + v;
                        try {
                            n[q].w = qc[c[0]][u].w * p,
                                n[q].h = qc[c[0]][u].h * p,
                                n[q].tw = qc[c[0]][u].w,
                                n[q].th = qc[c[0]][u].h,
                                n[q].scale = p
                        } catch (J) { }
                    }
                });
            else {
                var v = 0, p, s, r = xg();
                a.each(Ah, function (c, f) {
                    p = H / f.x;
                    s = b.W / p / d.cW;
                    v = c;
                    if (b.W / p >= d.cW)
                        return ca && 1.1 < r && 1.33 >= s && (2 > w(c) || !a.axZm.zoomWIDTH) && Ah[w(c) + 1 + ""] && (v = c = w(c) + 1 + "",
                            p = H / Ah[c].x,
                            a.axZm.tilesPxRatio = s),
                            g = Aa(b.X1 / p),
                            h = Aa(b.Y1 / p),
                            k = Aa(b.W / p),
                            l = Aa(b.H / p),
                            m = c,
                            !1
                });
                if (a.axZm.fsi && !k) {
                    g = b.X1;
                    h = b.Y1;
                    k = b.W;
                    l = b.H;
                    m = v;
                    var t = 1
                        , x = Fb(G)
                        , z = parseInt(x.l)
                        , x = parseInt(x.t);
                    a.axZm.backLeft > z && (z = a.axZm.backLeft);
                    a.axZm.backTop > x && (x = a.axZm.backTop)
                } else
                    t = d.cW / k,
                        z = 0 < d.x ? d.x : 0,
                        x = 0 < d.y ? d.y : 0;
                var y = Aa(g / f)
                    , A = Aa(h / f);
                0 > y && (y = 0);
                0 > A && (A = 0);
                var P = y * f - g
                    , Z = A * f - h
                    , B = Ba(k / f)
                    , D = Ba(l / f);
                0 != P && P + f + f * (B - 1) < k && (B += 1);
                0 != Z && Z + f + f * (D - 1) < l && (D += 1);
                for (var E = 0; E < B; E++)
                    for (var F = 0; F < D && !(P + E * f > k || Z + F * f > l); F++)
                        if (u = m + "-" + (y + E) + "-" + (A + F),
                            q = u + "." + C,
                            n[q] = {},
                            n[q].id = u,
                            ca)
                            try {
                                n[q].x = $c[m][u].l,
                                    n[q].y = $c[m][u].t,
                                    n[q].w = $c[m][u].w,
                                    n[q].h = $c[m][u].h,
                                    n[q].tw = qc[m][u].w,
                                    n[q].th = qc[m][u].h
                            } catch (K) { }
                        else {
                            n[q].x = (P + E * f) * t + z;
                            n[q].y = (Z + F * f) * t + x;
                            n[q].scale = t;
                            try {
                                qc[m] && (n[q].w = qc[m][u].w * t,
                                    n[q].h = qc[m][u].h * t,
                                    n[q].tw = qc[m][u].w,
                                    n[q].th = qc[m][u].h,
                                    n[q].scale = t)
                            } catch (N) { }
                        }
            }
            return n
        }
    }
    function og(b, c) {
        if (M) {
            var d = {
                tiles: {}
            };
            a("img", Q).each(function () {
                var a = this.id
                    , c = a.replace(/tile_/g, "").split("-");
                !b && 0 <= !d.level && (d.level = c[0]);
                d.tiles[a] = c
            });
            return d
        }
    }
    function Kk(b, c, d) {
        if (U() && t(c)) {
            b || (b = og());
            var f = Eb(a.axZm.zoomGA[a.axZm.zoomID].img), g;
            a.each(b.tiles, function (b, d) {
                c[yb("tile_", "", b) + "." + f] || (g = a("#" + b, Q),
                    Ra && delete Ra.tiles[b],
                    g.stop(!0, !1).remove())
            })
        }
    }
    function yp(b, c, d) {
        if (c.substring(0, c.lastIndexOf('&/')))
            c = c.substring(0, c.lastIndexOf('&/'));
        b.attr("src", c).removeAttr("data-src").fadeTo(d, 1, function () {
            D.msie && a(this).css("opacity", "");
            b = null
        });
        D.msie && setTimeout(function () {
            b && b.css("opacity", "")
        }, d + 3)
    }
    function Sg(b, c, d, f) {
        if (a.axZm && M && (a.axZm.tilesLoaded || c || d) && !(a.axZm.zmData && !ca || Sd))
            if (T(Qd),
                c)
                qj = !0,
                    Q.empty(),
                    Ra = null,
                    Qd = setTimeout(function () {
                        Sg(b, !1, !0, !0)
                    }, 1);
            else if (zp()) {
                Qi++;
                var g = Bh
                    , h = Qi;
                b.X1 = r(b.X1);
                b.Y1 = r(b.Y1);
                b.W = r(b.W);
                b.H = r(b.H);
                var k = a.axZm.zoomID, l = !1, m;
                if (Ra)
                    n = Ra;
                else {
                    var n = og();
                    Ra = n
                }
                var q = Um(b);
                c = Pi(b.X1, b.Y1, b.W, b.H);
                var u = Pi(a.axZm.zoomX1, a.axZm.zoomY1, a.axZm.zoomWIDTH, a.axZm.zoomHEIGHT)
                    , C = c.x - u.x
                    , v = c.y - u.y
                    , p = 0
                    , s = 0
                    , J = 0
                    , w = 0
                    , t = {}
                    , z = [];
                a.each(q, function (a, b) {
                    p++;
                    n.tiles["tile_" + b.id] || (Ra.tiles["tile_" + b.id] = b.id.split("-"),
                        t[a] = b,
                        z[J++] = a,
                        w++)
                });
                if (0 < p && 0 < w)
                    clearTimeout(Ic),
                        Ic = null,
                        nb = !0;
                else
                    return !1;
                var y = a.axZm.pyrTilesFadeLoad
                    , A = Eb(a.axZm.zoomGA[a.axZm.zoomID].img);
                c = function () {
                    a.each(z, function (b, c) {
                        if (k != a.axZm.zoomID || l || Sd || !nb)
                            return nb = !1;
                        var d = a.axZm.pyrTilesPath + Db(a.axZm.fileBase + "." + a.axZm.fileType) + a.axZm.fileBase + "/" + c;
                        a.zoomCache.to[d] = setTimeout(function () {
                            pa(d, null, function (b) {
                                if (k != a.axZm.zoomID || l || Sd || !nb && !f)
                                    return nb = !1;
                                s++;
                                var h = a("#tile_" + yb("." + A, "", c), Q);
                                if (!h.length)
                                    return h = null,
                                        !1;
                                yp(h, b || d, y);
                                s == w && (Ic = setTimeout(function () {
                                    U() ? (a.axZm.zmData && !ca || ha || f || g != Bh || Kk(ca && a.axZm.zmData ? null : n, q, "byLoadTiles"),
                                        m == Vm && (nb = !1)) : nb = !1
                                }, y + 100))
                            }, !1, !1, !0)
                        }, 0)
                    })
                }
                    ;
                var P = a("<div />")
                    , l = !1
                    , Z = {}
                    , B = Lk;
                d && Bg && (B = Ta(Lk),
                    B.backgroundColor = "rgba(255,255,255,0)");
                a.each(t, function (b, c) {
                    if (k != a.axZm.zoomID)
                        return l = !0,
                            !1;
                    Z = ca ? {
                        left: c.x,
                        top: c.y,
                        width: c.w,
                        height: c.h
                    } : {
                            left: Ba(c.x - C),
                            top: Ba(c.y - v),
                            width: Ba(c.w),
                            height: Ba(c.h)
                        };
                    x || (pj || Wm || (Z["-ms-interpolation-mode"] = "bicubic"),
                        Z.zoom = 1);
                    Z.zIndex = h + g;
                    Z.display = E;
                    var d = a.axZm.pyrTilesPath + Db(a.axZm.fileBase + "." + a.axZm.fileType) + a.axZm.fileBase + "/" + b;
                    a("<img>").attr({
                        id: "tile_" + c.id,
                        "data-id": a.axZm.zoomID,
                        "data-src": d,
                        width: c.tw,
                        height: c.th
                    }).css(a.extend({}, B, Z, Xn())).prependTo(P)
                });
                l || Q.append(P.children());
                z[0] ? (Vm++ ,
                    m = Vm,
                    c()) : nb = !1
            }
    }
    function Mk(b) {
        if (M && $c && !tc($c)) {
            b || (b = Fb(G));
            var c = og(), d = R(b.x), f = R(b.y), g, h, k = [], l = 0;
            g = d + b.cW;
            h = f + b.cH;
            a.each(c.tiles, function (a, c) {
                var q = $c[c[0]][c[0] + "-" + c[1] + "-" + c[2]], u = parseFloat(q.l) / 100 * b.w, C = parseFloat(q.t) / 100 * b.h, v;
                v = u + parseFloat(q.w) / 100 * b.w;
                var q = C + parseFloat(q.h) / 100 * b.h
                    , p = Math.max(0, Math.min(g, v) - Math.max(d, u))
                    , s = Math.max(0, Math.min(h, q) - Math.max(f, C));
                p * s || u >= d && v <= g && C >= f && q <= h || (k[l] = a,
                    l++)
            });
            if (k.length)
                for (c = 0; c < k.length; c++)
                    a("#" + k[c], Q).remove();
            return l
        }
    }
    function Ap(b, c, d, f) {
        var g = a.axZm.zmData
            , h = g.pZoom
            , k = 1 > h ? 1 / h : h;
        if (M && ca && d && !Nk) {
            if (1 > h && 3 < k) {
                a("img", Q).css({
                    display: "none"
                });
                return
            }
            1.5 < h && !Ok && (Ok = 1,
                Mk(f),
                setTimeout(function () {
                    Ok = null
                }, 200))
        }
        g && (0 !== g.n && g.b || (g.b = {
            p: h,
            u: h
        }),
            g.zoomRatio && (g.b.p = "IN" == g.dir ? g.b.p * g.zoomRatio : g.b.p / g.zoomRatio,
                g.b.u = "IN" == g.dir ? g.b.u * g.zoomRatio : g.b.u / g.zoomRatio));
        if (M && ca && Bp && (!d || !g.zoomRatio && 1.99 <= h) && !Nk && g) {
            if (1.3 <= g.b.p || 0.85 >= g.b.p)
                g.b.p = 1,
                    1.7 <= g.b.u || 0.7 >= g.b.u || Mk(f);
            if (1.7 <= g.b.u || 0.7 >= g.b.u)
                !x && 1.7 <= g.b.u && Mk(f),
                    g.b.u = 1,
                    Sb(b, 1)
        }
        if (M && !ca || Nk)
            if (d = x || Nk || ca,
                D.win && !D.mobile && (d = !1),
                d)
                Q.stop(!0, !0),
                    a("img", Q).css({
                        display: "none"
                    });
            else {
                Ra ? d = Ra : Ra = d = og();
                b = Um(b, d.tiles);
                var l = 0;
                a.each(b, function (a, b) {
                    l++
                });
                var m = function () { };
                c && 0 < l && (Ug = !0);
                Q.stop(!0, !0);
                d = Q.position();
                var n = parseInt(d.left) || 0
                    , q = parseInt(d.top) || 0
                    , u = 0
                    , C = {};
                a.each(b, function (b, d) {
                    u++;
                    C = {
                        width: Ba(d.w),
                        height: Ba(d.h),
                        left: Ba(d.x - n),
                        top: Ba(d.y - q)
                    };
                    c ? (u == l && (m = function () {
                        Ug = !1
                    }
                    ),
                        a("#tile_" + d.id, Q)[da](C, {
                            queue: !1,
                            duration: c.duration,
                            easing: c.easing,
                            complete: m
                        })) : a("#tile_" + d.id, Q).css(C)
                })
            }
    }
    function zp() {
        if (a.axZm.pyrTilesForce)
            return !0;
        var b = xg();
        if (b) {
            var c = ac(1)
                , d = Fb(G);
            if (c[0] / b >= d.w * b && c[1] / b >= d.h * b)
                return a.axZm.tilesLoaded = !0,
                    Q.empty(),
                    Ra = null,
                    Ch && clearInterval(Ch),
                    Ch = null,
                    !1
        }
        return !0
    }
    function Sb(b, c) {
        a.axZm.overReset = !0;
        Ch && clearInterval(Ch);
        Ch = null;
        if (M && !Sd && a.axZm.zoomGA) {
            var d = a.axZm.zoomID;
            r(Fg, 2);
            if (!b)
                b = {
                    X1: 0,
                    Y1: 0,
                    W: H,
                    H: F
                };
            else if ("auto" == b) {
                var f = pb(1);
                b = {
                    X1: f.x1,
                    Y1: f.y1,
                    W: f.x2 - f.x1,
                    H: f.y2 - f.y1
                }
            }
            if (a.axZm.smallImg) {
                Bh++;
                var g = Bh
                    , h = Qi
                    , k = Um(b)
                    , l = og();
                Ra = l;
                var m = 0
                    , n = 0
                    , q = {}
                    , u = {}
                    , C = 0
                    , v = 0
                    , p = Eb(a.axZm.zoomGA[a.axZm.zoomID].img);
                a.axZm.tilesLoaded = !1;
                ca || (m = parseInt(Q.css("left")) || 0,
                    n = parseInt(Q.css("top")) || 0,
                    Q.css({
                        position: V,
                        width: z,
                        height: y,
                        left: 0,
                        top: 0
                    }));
                a.each(l.tiles, function (b, c) {
                    var d = yb("tile_", "", b);
                    if (k[d + "." + p]) {
                        if (u[d] = a("#" + b, Q),
                            u[d].attr("data-id") != a.axZm.zoomID) {
                            (s = u[d].attr("data-src")) && vo(s);
                            u[d].remove();
                            try {
                                delete l.tiles[b],
                                    delete Ra.tiles[b],
                                    delete u[d]
                            } catch (f) {
                                delete u[d]
                            }
                        }
                    } else {
                        s = {};
                        u[d] = a("#" + b, Q);
                        0 == C && (v = w(u[d].css("width")));
                        C++;
                        var s = u[d].attr("data-src");
                        if (s) {
                            vo(s);
                            u[d].remove();
                            try {
                                delete l.tiles[b],
                                    delete Ra.tiles[b],
                                    delete u[d]
                            } catch (r) {
                                delete u[d]
                            }
                        }
                        if (!ca) {
                            var J = u[d].position()
                                , s = parseInt(J.left)
                                , J = parseInt(J.top)
                                , s = 0 < m ? s + R(m) : s - R(m)
                                , J = 0 < n ? J + R(n) : J - R(n)
                                , s = {
                                    left: Ba(s),
                                    top: Ba(J),
                                    zIndex: h + g
                                };
                            q[d] = s
                        }
                    }
                });
                ca || a.each(q, function (a, b) {
                    u[a].css(b)
                });
                delete u;
                var u = {}
                    , s = {}
                    , J = 0
                    , t = 0;
                qj = !0;
                if (H < xd && F < xd || !c && !zp())
                    return a.axZm.tilesLoaded = !0,
                        !1;
                a.each(k, function (b, c) {
                    s = {
                        display: "block"
                    };
                    ca ? (s.width = c.w,
                        s.height = c.h,
                        s.left = c.x,
                        s.top = c.y) : (s.width = Ba(c.w),
                            s.height = Ba(c.h),
                            s.left = Ba(c.x),
                            s.top = Ba(c.y));
                    x || (pj || Wm || (s["-ms-interpolation-mode"] = "bicubic"),
                        s.zoom = 1);
                    s.zIndex = h + g;
                    if (l.tiles["tile_" + c.id])
                        u[c.id] = a("#tile_" + c.id, Q),
                            u[c.id].css(s),
                            Bg && u[c.id].css("backgroundColor", "rgba(255,255,255,0)");
                    else {
                        t++;
                        var f = a.axZm.pyrTilesPath + Db(a.axZm.fileBase + "." + a.axZm.fileType) + a.axZm.fileBase + "/" + b;
                        Bg && (s.backgroundColor = "rgba(255,255,255,0)");
                        s.display = E;
                        u[c.id] = a("<img>").attr({
                            id: "tile_" + c.id,
                            "data-id": d,
                            "data-src": f,
                            width: c.tw,
                            height: c.th
                        }).css(a.extend({}, Lk, s, Xn())).prependTo(Q)
                    }
                    J++
                });
                var A = 0
                    , B = a.axZm.pyrTilesFadeInSpeed
                    , D = function (b, c) {
                        if (U()) {
                            if (d != a.axZm.zoomID || a.axZm.breakTilesLoad)
                                return a.axZm.tilesLoaded = !0,
                                    !1;
                            var f = a("#tile_" + c.id, Q);
                            f.length && f.attr("data-id") == a.axZm.zoomID && (16 < C && 1 == A && 0 < v && 0.3 > v / xd && Kk(null, k, "resetTiles1"),
                                yp(f, b, B))
                        }
                    };
                a.each(k, function (b, c) {
                    if (d != a.axZm.zoomID || a.axZm.breakTilesLoad)
                        return a.axZm.tilesLoaded = !0,
                            !1;
                    var f = a.axZm.pyrTilesPath + Db(a.axZm.fileBase + "." + a.axZm.fileType) + a.axZm.fileBase + "/" + b;
                    a.zoomCache.to[f] = setTimeout(function () {
                        pa(f, null, function (b) {
                            A++;
                            D(b || f, c);
                            U() && A == t && setTimeout(function () {
                                U() && (a.axZm.tilesLoaded = !0,
                                    u = null,
                                    Bh != g || nb || h != Qi || Kk(null, k, "resetTiles2"))
                            }, B + 100)
                        }, !1, !1, !0)
                    }, 1)
                });
                0 == t && (setTimeout(function () {
                    U() && Bh == g && a.axZm.tilesLoaded && !nb && h == Qi && c && Kk(null, k, "resetTiles3")
                }, B + 100),
                    a.axZm.tilesLoaded = !0);
                return {
                    n: J,
                    m: t
                }
            }
        } else
            a.axZm.tilesLoaded = !0
    }
    function ld(b) {
        M && U() && Q && (a.axZm.fsi && !b ? Sb() : (Q.axZmEmpty(!0),
            ca || Q.css({
                width: z,
                height: y,
                left: 0,
                top: 0
            }),
            Ra = null,
            b || (a.axZm.breakTilesLoad = !0,
                setTimeout(function () {
                    U() && (a.axZm.breakTilesLoad = !1)
                }, 100))))
    }
    function Pi(b, c, d, f, g) {
        g = a.extend({
            setPar: !1,
            setPic: !1
        }, g);
        if (tb || ub)
            var h = d / f
                , k = f / d
                , l = z / y;
        var m = z
            , n = y;
        if (tb) {
            h < l && (m = 1 / l * m * h);
            var q = H / d * m;
            b = -(m / d * b);
            q < z && (b += (z - q) / 2)
        } else
            q = H / d * I,
                b = -(I / d * b);
        ub ? (h > l && (n = n * l * k),
            h = F / f * n,
            c = -(n / f * c),
            h < y && (c += (y - h) / 2)) : (h = F / f * W,
                c = -(W / f * c));
        g.setPar && (a.axZm.backWidth = q,
            a.axZm.backLeft = b,
            a.axZm.backHeight = h,
            a.axZm.backTop = c);
        g.setPic && (G.css({
            position: V,
            zIndex: 1,
            width: q,
            height: h,
            left: b,
            top: c
        }),
            $ && $.css({
                position: V,
                width: q,
                height: h,
                left: b,
                top: c
            }),
            ca && M && Q.css({
                position: V,
                width: q,
                height: h,
                left: b,
                top: c
            }));
        H < z && (b = (z - q) / 2);
        F < y && (c = (y - h) / 2);
        return {
            x: r(b),
            y: r(c),
            w: r(q),
            h: r(h),
            cW: r(m),
            cH: r(n)
        }
    }
    function Xq(a, c) {
        var d = z / y
            , f = a / c
            , g = c / a
            , h = I
            , k = W;
        tb && (h = z,
            f < d && (h = 1 / d * h * f));
        ub && (k = y,
            f > d && (k = k * d * g));
        d = (z - h) / 2;
        f = (y - k) / 2;
        return {
            W: r(h),
            H: r(k),
            L: d,
            T: f
        }
    }
    function Og(a, c, d, f) {
        var g = a
            , h = c;
        if (d) {
            d = I;
            var k = W
        } else
            d = H,
                k = F;
        if (tb || ub) {
            var l = g / h
                , m = z / y
                , n = z * c / (y * a)
                , q = y * a / (z * c);
            "min" == (f || "max") ? (tb && l > m && (g = a * n),
                ub && l < m && (h = c * q)) : (tb && l < m && (g = a * n),
                    ub && l > m && (h = c * q));
            h > k && (h = k);
            g > d && (g = d)
        }
        return {
            w: g,
            h: h
        }
    }
    function Dh(a, c) {
        var d = 1.01
            , f = 0.99;
        c && (d = 1.05,
            f = 0.95);
        return a <= d && a >= f ? !0 : !1
    }
    function vr(b, c, d, f, g, h) {
        var k = a.axZm.zoomWIDTH
            , l = a.axZm.zoomHEIGHT;
        0 < k ? (k /= c,
            l /= d) : (k = a.axZm.ratioX,
                l = a.axZm.ratioY);
        b.sel.width && ((1 < a.axZm.zmData.imgLeft || 1 < a.axZm.zmData.imgTop) && b.rst ? (b.sel.x1 -= a.axZm.zmData.imgLeft,
            b.sel.y1 -= a.axZm.zmData.imgTop) : (b.grav = "center",
                g = b.sel.x1 + b.sel.width / 2,
                h = b.sel.y1 + b.sel.height / 2),
            b.sel.width > c && (b.sel.width = c),
            b.sel.height > d && (b.sel.height = d),
            f = "min" != a.axZm.zoomSelectionMod || b.rst ? Hg(Math.max(c / b.sel.width, d / b.sel.height), "max") : Hg(Math.min(c / b.sel.width, d / b.sel.height), "max"));
        d = Og(c * k / f, d * l / f);
        c = d.w;
        d = d.h;
        c > H && (c = H);
        d > F && (d = F);
        var m = tb ? z : I
            , n = ub ? y : W;
        c < m && (c = m);
        d < n && (d = n);
        var q = "center" == b.grav || Dh(f, b.scale) || Dh(a.axZm.zmData.zoomRatio) ? !0 : !1;
        "Wheel" == b.action && "zoomInClick" != b.realAction && "zoomOutClick" != b.realAction && (q = !1);
        "Wheel" != b.action || !q || b.ovr && !b.scale || b.scale || (!1 === a.axZm.scrollPanR ? (g = m / 2,
            h = n / 2) : (f = 1 <= a.axZm.scrollPanR ? a.axZm.scrollPanR : 1,
                g = m / 2 - (m / 2 - g) / f,
                h = n / 2 - (n / 2 - h) / f));
        var u = Cp(g, h);
        f = q ? 0.5 : g / m;
        var C = q ? 0.5 : h / n;
        "Click" == b.action && "onAreaSelect" != b.realAction && q && "adverse" == a.axZm.traveseGravity && (f = 1 - g / m,
            C = 1 - h / n);
        h = g = 0;
        b.move.dir && b.move.pMove ? (C = f = 0.5,
            "W" == b.move.dir ? g = -(c * b.move.pMove) : "E" == b.move.dir ? g = c * b.move.pMove : "N" == b.move.dir ? h = -(d * b.move.pMove) : "S" == b.move.dir && (h = d * b.move.pMove)) : x && "Wheel" == b.action && (g = a.axZm.zmData.p_xClick ? (a.axZm.zmData.p_xClick - a.axZm.zmData.xClick) / z * c : 0,
                h = a.axZm.zmData.p_yClick ? (a.axZm.zmData.p_yClick - a.axZm.zmData.yClick) / y * d : 0,
                a.axZm.zmData.p_xClick = a.axZm.zmData.xClick,
                a.axZm.zmData.p_yClick = a.axZm.zmData.yClick);
        if (u)
            return g = u.x - c * f + g,
                h = u.y - d * C + h,
                b.sel.width && b.rst && (g = c / d,
                    h = b.sel.width / b.sel.height,
                    h > g ? b.sel.x1 += b.sel.width / 2 - b.sel.height * g / 2 : h < g && (b.sel.y1 += b.sel.height / 2 - b.sel.width / g / 2),
                    g = b.sel.x1 * k,
                    h = b.sel.y1 * l),
                0 > g && (g = 0),
                0 > h && (h = 0),
                g + c > H && (g = H - c),
                h + d > F && (h = F - d),
                0 > g && (g = 0),
                0 > h && (h = 0),
                c > H && (c = H),
                d > F && (d = F),
                b = g + c,
                u = h + d,
                g = r(g, 2),
                b = r(b, 2),
                h = r(h, 2),
                u = r(u, 2),
                c = r(c, 2),
                d = r(d, 2),
                {
                    zoomX1: g,
                    zoomY1: h,
                    zoomX2: b,
                    zoomY2: u,
                    zoomWidth: c,
                    zoomHeight: d,
                    smSizeW: m,
                    smSizeH: n,
                    ratioX: k,
                    ratioY: l,
                    pointX: f,
                    pointY: C
                }
    }
    function Cp(a, c) {
        if (G) {
            var d = parseInt(G.css("width"))
                , f = parseInt(G.css("height"))
                , g = parseInt(G[0].style.left)
                , h = parseInt(G[0].style.top)
                , d = H / d
                , f = F / f;
            if (0 >= g)
                var k = (R(g) + a) * d;
            else
                0 < g && (k = (a - g) * d);
            if (0 >= h)
                var l = (R(h) + c) * f;
            else
                0 < h && (l = (c - h) * f);
            0 > k && (k = 0);
            k > H && (k = H);
            0 > l && (l = 0);
            l > F && (l = F);
            return {
                x: k,
                y: l,
                xx: H / k,
                yy: F / l
            }
        }
    }
    function Dp(b, c) {
        if (G) {
            if (M)
                ca || (d = og(),
                    a.each(d.tiles, function (b, d) {
                        var h = a("#" + b, Q)
                            , k = h.position();
                        k.left && h.css({
                            left: k.left + c
                        })
                    }));
            else {
                var d = Y.position();
                d.left && Y.css({
                    left: d.left + c
                })
            }
            G.css({
                left: b
            });
            $ && $.css({
                left: b
            });
            ca && M && Q.css({
                left: b
            })
        }
    }
    function Ep(b, c) {
        if (M)
            ca || (d = og(),
                a.each(d.tiles, function (b, d) {
                    var h = a("#" + b, Q)
                        , k = h.position();
                    k.top && h.css({
                        top: k.top + c
                    })
                }));
        else {
            var d = Y.position();
            d.top && Y.css({
                top: d.top + c
            })
        }
        G.css({
            top: b
        });
        $ && $.css({
            top: b
        });
        ca && M && Q.css({
            top: b
        })
    }
    function xc(b) {
        Na = !1;
        Za(!1, !1, !0);
        ga.cancel();
        ne = null;
        T(me);
        M ? M && !ca && (Q.stop(!0, !1),
            ca || a("img", Q).stop(!0, !1),
            nb = Ug = !1) : (Y.stop(!0, !1),
                bb = !1);
        if (!ca || b)
            G.stop(!0, !1),
                M && Q.stop(!0, !1),
                $ && $.stop(!0, !1);
        var c = Fb(G);
        if (c.w <= z) {
            var d = r((z - c.w) / 2)
                , f = d - c.l;
            (1 < f || 1 > f) && Dp(d, f)
        } else
            c.h <= y ? (d = r((y - c.h) / 2),
                f = d - c.t,
                (1 < f || 1 > f) && Ep(d, f)) : c.w > z && (0 < c.l || c.l + c.w < z) ? (0 < c.l ? (d = 0,
                    f = d - c.l) : (f = z - (c.l + c.w),
                        d = c.l + f),
                    Dp(d, f)) : c.h > y && (0 < c.t || c.t + c.h < y) && (0 < c.t ? (d = 0,
                        f = -c.t) : (f = y - (c.t + c.h),
                            d = c.t + f),
                        Ep(d, f));
        Qa = !1;
        ca && !b || !qa || (bc.stop(!0, !1),
            va.stop(!0, !1))
    }
    function Fp(a) {
        var c = w(a.x1)
            , d = w(a.x2)
            , f = w(a.y1)
            , g = w(a.y2)
            , h = H
            , k = F;
        if (0 > c || c > h)
            c = 0;
        if (0 > f || f > k)
            f = 0;
        if (d > h || 0 > d)
            d = h;
        if (g > k || 0 > g)
            g = k;
        var c = Math.min(c, d)
            , d = Math.max(c, d)
            , f = Math.min(f, g)
            , g = Math.max(f, g)
            , l = d - c
            , m = g - f
            , n = d - c
            , q = g - f
            , m = Og(n, q, !1, a.selectionMod)
            , l = m.w
            , m = m.h;
        l > h && (l = h);
        m > k && (m = k);
        a = tb ? z : I;
        var u = ub ? y : W;
        l < a && (l = a);
        m < u && (m = u);
        l != n && (c -= (l - n) / 2,
            d = c + l);
        m != q && (f -= (m - q) / 2,
            g = f + m);
        0 > c && (c = 0,
            d = l);
        0 > f && (f = 0,
            g = m);
        d > h && (c = h - l);
        g > k && (f = k - m);
        c + l > h && (c = h - l);
        f + m > k && (f = k - m);
        0 > c && (c = 0);
        0 > f && (f = 0);
        l > h && (l = h);
        m > k && (m = k);
        d = c + l;
        g = f + m;
        return {
            zoomX1: r(c, 2),
            zoomY1: r(f, 2),
            zoomX2: r(d, 2),
            zoomY2: r(g, 2),
            zoomWidth: r(l, 2),
            zoomHeight: r(m, 2)
        }
    }
    function Hb(b, c, d) {
        function f(b, c, d, f) {
            zc = null;
            he(Yd(b, c, d, f), Kd, function () {
                a.axZm.zmData && delete a.axZm.zmData;
                Na = !1
            }, function () {
                K(k.callback) && k.callback()
            })
        }
        function g(b, c, d, f) {
            ga.cancel();
            zc = null;
            Od();
            if (ha || !a.axZm.zmData)
                return !1;
            md(0, 0);
            Lg();
            k.deaktBut && nm();
            he(Yd(b, c, d, f), Kd, function () {
                a.axZm.zmData && delete a.axZm.zmData;
                Na = !1
            }, function () {
                K(k.callback) && k.callback()
            })
        }
        if (ba)
            return !1;
        d.noSpinStp || Za(!1, !1, !0);
        if (sc())
            return !1;
        var h = z >= H && y >= F
            , k = a.extend({
                action: "Click",
                realAction: !1,
                sel: {},
                crp: !1,
                rst: !1,
                move: {},
                dir: "IN",
                orgX: 0,
                orgY: 0,
                pZoom: a.axZm.pZoom,
                grav: a.axZm.gravity,
                motion: a.axZm.zoomEaseIn,
                anm: !0,
                brdIn: a.axZm.fullZoomBorder,
                brdOut: a.axZm.fullZoomOutBorder,
                speed: a.axZm.zoomSpeed,
                ovr: !1,
                deaktBut: !1,
                waitNext: a.axZm.scrollPause,
                lock: !0,
                ovrLock: !1,
                ajxTo: a.axZm.scrollAjax,
                translZoom: !1,
                noTileLoad: !1,
                callback: function () { },
                anmClb: function () { }
            }, d);
        "Wheel" == k.action ? (k.ovr || (k.pZoom = a.axZm.scrollZoom,
            k.speed = a.axZm.scrollSpeed,
            k.motion = a.axZm.scrollMotion,
            k.grav = "viewPoint",
            k.anm = a.axZm.scrollAnm,
            k.anm || (k.lock = !1)),
            d = 0 <= b && 0 <= c && !ha && !fb ? !0 : !1) : d = 0 <= b && 0 <= c && !(Qa || bb || ha || fb) ? !0 : !1;
        k.anm && k.ajxTo < k.speed && (k.ajxTo = k.speed + 100);
        Ca || ie || "onZoomTo" == k.realAction || (k.ajxTo = k.speed + 300,
            k.ajxTo = k.anm ? Math.max(k.ajxTo, 500) : Math.max(k.ajxTo, 350));
        if ((!d || Na) && !k.ovrLock || "OUT" == k.dir && !h && void 0 === a.axZm.zmData && !a.axZm.zoomWIDTH)
            return !1;
        var l = !1;
        if (a.axZm.traveseGravity == E && !t(k.crp) && "OUT" != k.dir && (d = !1,
            t(a.axZm.zmData) && "OUT" == a.axZm.zmData.dir && (d = !0),
            !d && (void 0 === a.axZm.crpWIDTH || a.axZm.crpWIDTH != a.axZm.zoomWIDTH && a.axZm.crpHEIGHT != a.axZm.zoomHEIGHT || (k.deaktBut = !1,
                l = !0),
                t(a.axZm.zmData) && Dh(a.axZm.zmData.zoomRatio))))
            return K(zc) && zc(),
                !1;
        k.lock && !k.ovrLock && (Na = !0);
        T(me);
        ga.cancel();
        T(Ef);
        k.lock && !k.ovrLock && (me = setTimeout(function () {
            Na = !1
        }, k.waitNext));
        qb = null;
        "Click" != k.action || l || (md(0, 0),
            Lg());
        ge();
        var m;
        d = !1;
        if (a.axZm.zmData) {
            a.axZm.zmData.n++;
            var n = {};
            n.x1 = a.axZm.zmData.x1;
            n.y1 = a.axZm.zmData.y1;
            n.w = a.axZm.zmData.x2 - a.axZm.zmData.x1;
            n.h = a.axZm.zmData.y2 - a.axZm.zmData.y1;
            a.axZm.zmData.prevZoom = n;
            a.axZm.zmData.prevRatio = a.axZm.zmData.zoomRatio;
            a.axZm.zmData.xClick = k.orgX;
            a.axZm.zmData.yClick = k.orgY;
            k.scale && (k.scale > a.axZm.zmData.pZoom ? (k.dir = "IN",
                k.pZoom = 100 * (k.scale / a.axZm.zmData.pZoom - 1)) : (k.dir = "OUT",
                    k.pZoom = 100 * (a.axZm.zmData.pZoom / k.scale - 1)));
            "IN" == k.dir ? m = Hg((100 + k.pZoom) / 100, "max", n.w, n.h, k.brdIn) : "OUT" == k.dir && (m = Hg((100 + k.pZoom) / 100, "min", n.w, n.h, k.brdOut));
            a.axZm.zmData.zoomRatio = m;
            "IN" == k.dir ? a.axZm.zmData.pZoom *= m : "OUT" == k.dir && (a.axZm.zmData.pZoom /= m);
            a.axZm.zmData.dir = k.dir
        } else {
            d = !0;
            k.deaktBut && nm();
            a.axZm.zmData = {};
            a.axZm.zmData.iZoom = {};
            a.axZm.zmData.xClick = k.orgX;
            a.axZm.zmData.yClick = k.orgY;
            n = {
                x1: a.axZm.zoomX1,
                y1: a.axZm.zoomY1,
                w: a.axZm.zoomWIDTH,
                h: a.axZm.zoomHEIGHT
            };
            a.axZm.zmData.iZoom = a.axZm.zoomWIDTH ? n : {
                x1: 0,
                y1: 0,
                w: H,
                h: F
            };
            a.axZm.zmData.prevZoom = n;
            k.scale && (1 < k.scale ? (k.pZoom = 100 * (k.scale - 1),
                k.dir = "IN") : (k.pZoom = 100 * (1 / k.scale - 1),
                    k.dir = "OUT"));
            "IN" == k.dir ? m = Hg((100 + k.pZoom) / 100, "max", !1, !1, k.brdIn) : "OUT" == k.dir && (m = Hg((100 + k.pZoom) / 100, "min", !1, !1, k.brdOut),
                m = 1 / m);
            if (k.rst)
                var q = Uh(I, W, z, y)
                    , n = I
                    , u = W
                    , C = q[0]
                    , q = q[1];
            else
                q = document.getElementById(a.axZm.picLayer),
                    n = w(q.style.width),
                    u = w(q.style.height),
                    C = w(q.style.left),
                    q = w(q.style.top);
            a.axZm.zmData.n = 0;
            a.axZm.zmData.dir = k.dir;
            a.axZm.zmData.imgWidth = n;
            a.axZm.zmData.imgHeight = u;
            a.axZm.zmData.imgLeft = C;
            a.axZm.zmData.imgTop = q;
            a.axZm.zmData.pZoom = m;
            Qb()
        }
        var v = t(k.crp) ? Fp(k.crp) : vr(k, a.axZm.zmData.imgWidth, a.axZm.zmData.imgHeight, a.axZm.zmData.pZoom, b, c);
        if (v) {
            a.axZm.zmData.x1 = v.zoomX1;
            a.axZm.zmData.y1 = v.zoomY1;
            a.axZm.zmData.x2 = v.zoomX2;
            a.axZm.zmData.y2 = v.zoomY2;
            var n = k.realAction
                , p = {};
            !qa || jc || nd || Ul || v.zoomX2 == H && v.zoomY2 == F || (Ul = !0,
                ei("show"));
            k.translZoom || Ub();
            var s = function () {
                var d = Cp(b, c), d = {
                    x: r(d.x),
                    y: r(d.y)
                }, f = {
                    x1: r(v.zoomX1),
                    y1: r(v.zoomY1),
                    x2: r(v.zoomX2),
                    y2: r(v.zoomY2)
                }, g = {
                    x: r(b),
                    y: r(c)
                }, h;
                h = {};
                a.axZm.lastZoom ? h = a.axZm.lastZoom : (h.x1 = 0,
                    h.y1 = 0,
                    h.x2 = H,
                    h.y2 = F);
                h.zoomWidth = h.x2 - h.x1;
                h.zoomHeight = h.y2 - h.y1;
                h = Math.max(h.zoomWidth / v.zoomWidth, h.zoomHeight / v.zoomHeight);
                return {
                    viewport: d,
                    crop: f,
                    click: g,
                    zoomRatio: h,
                    zoomLevel: id(v.zoomWidth, v.zoomHeight, 1, 1) / 100
                }
            };
            if (wr()) {
                p = s();
                if (La("onZoom")) {
                    var J = Ta(p);
                    J.realAction = k.realAction;
                    N("onZoom", J)
                }
                La("onZoomStart") && (J = Ta(p),
                    J.realAction = k.realAction,
                    li = !0,
                    N("onZoomStart", J));
                "zoomInClick" == n && La("onZoomInClickStart") ? !1 === a.axZm.userFunc.onZoomInClickStart(p) && (l = !0) : "zoomOutClick" == n && La("onZoomOutClickStart") ? N("onZoomOutClickStart", p) : "onZoomTo" == n && La("onZoomTo") ? N("onZoomTo", p) : "onAreaSelect" == n && La("onSelectionEnd") ? (J = Ta(p),
                    J.selector = {},
                    a.each(k.sel, function (a, b) {
                        J.selector[a] = r(b)
                    }),
                    N("onSelectionEnd", J)) : "onSliderZoom" == n && La("onSliderZoom") ? N("onSliderZoom", p) : "onZoomInButton" == n && La("onZoomInButtonStart") ? N("onZoomInButtonStart", p) : "onZoomOutButton" == n && La("onZoomOutButtonStart") ? N("onZoomOutButtonStart", p) : "onButtonClickMove_N" == n && La("onButtonClickMove_N") ? N("onButtonClickMove_N", p) : "onButtonClickMove_E" == n && La("onButtonClickMove_E") ? N("onButtonClickMove_E", p) : "onButtonClickMove_S" == n && La("onButtonClickMove_S") ? N("onButtonClickMove_S", p) : "onButtonClickMove_W" == n && La("onButtonClickMove_W") ? N("onButtonClickMove_W", p) : "onMouseWheelZoomIn" == n && La("onMouseWheelZoomIn") ? N("onMouseWheelZoomIn", p) : "onMouseWheelZoomOut" == n && La("onMouseWheelZoomOut") && N("onMouseWheelZoomOut", p)
            }
            a.axZm.disableZoom && "onZoomTo" != n && (hc(n, a.axZm.disableZoomExcept) || (l = !0));
            if (l)
                Na = !1,
                    T(X.cbexitCB),
                    X.cbexitCB = setTimeout(function () {
                        a.axZm.crpWIDTH ? (p = s(),
                            Xj(),
                            Yj(),
                            1 != r(p.zoomRatio, 2) && Zg()) : Zg()
                    }, 300),
                    a.axZm.zmData && delete a.axZm.zmData,
                    Of(),
                    "onAreaSelect" == n && (Sc(),
                        Gf());
            else {
                xr(v.zoomWidth, v.zoomHeight);
                Gp();
                t(k.crp) || Nl(v.zoomWidth, v.zoomHeight);
                a.axZm.lastZoom = {
                    x1: a.axZm.zmData.x1,
                    y1: a.axZm.zmData.y1,
                    x2: a.axZm.zmData.x2,
                    y2: a.axZm.zmData.y2
                };
                l = r(a.axZm.zmLeftOffset + a.axZm.zmData.x1 / a.axZm.ratioX);
                n = r(a.axZm.zmTopOffset + a.axZm.zmData.y1 / a.axZm.ratioY);
                u = r(a.axZm.zmLeftOffset + a.axZm.zmData.x2 / a.axZm.ratioX);
                C = r(a.axZm.zmTopOffset + a.axZm.zmData.y2 / a.axZm.ratioY);
                a.axZm.lastSel = {
                    x1: l,
                    y1: n,
                    x2: u,
                    y2: C
                };
                Dh(m) && "Click" == k.action && (k.motion = a.axZm.zoomEaseTraverse,
                    k.speed = a.axZm.traverseSpeed,
                    Uj = k.speed);
                var l = Pi(v.zoomX1, v.zoomY1, v.zoomWidth, v.zoomHeight)
                    , q = a.axZm.zmData.iZoom
                    , C = l.w / H
                    , x = l.h / F
                    , n = l.x + q.x1 * C
                    , u = l.y + q.y1 * x
                    , C = q.w * C
                    , q = q.h * x
                    , A = 0;
                M || (bb = !0);
                Y.css("position", V);
                n = {
                    width: r(C),
                    height: r(q),
                    left: r(n),
                    top: r(u)
                };
                u = {
                    queue: !1,
                    duration: k.speed,
                    easing: k.motion,
                    complete: function () {
                        bb = !1;
                        a.axZm.zoomStat && a("#" + Xm).append(" Pic: " + ea(A / k.speed * 1E3) + " FPS");
                        tf && Y.css(Qh())
                    }
                };
                a.axZm.zoomStat && (u.step = function () {
                    A++
                }
                    ,
                    a("#" + Xm).axZmEmpty(!0));
                C = "IN" == k.dir ? !0 : !1;
                q = "OUT" == k.dir ? !0 : !1;
                if (C || q) {
                    C && (Dh(a.axZm.zmData.prevRatio) || Dh(m)) && "Wheel" == k.action && (k.motion = a.axZm.zoomEaseTraverse,
                        u.easing = a.axZm.zoomEaseTraverse);
                    Qa = !0;
                    var B = 0
                        , D = {
                            width: r(l.w),
                            height: r(l.h),
                            left: r(l.x),
                            top: r(l.y)
                        }
                        , L = {
                            queue: !1,
                            duration: k.speed,
                            easing: k.motion,
                            complete: function () {
                                U() && ("zoomInClick" == k.realAction && La("onZoomInClickEnd") ? N("onZoomInClickEnd", p) : "zoomOutClick" == k.realAction && La("onZoomOutClickEnd") ? N("onZoomOutClickEnd", p) : "onZoomInButton" == k.realAction && La("onZoomInButtonEnd") ? N("onZoomInButtonEnd", p) : "onZoomOutButton" == k.realAction && La("onZoomOutButtonEnd") && N("onZoomOutButtonEnd", p),
                                    Qa = !1,
                                    K(k.anmClb) && k.anmClb(),
                                    a.axZm.zoomStat && a("#" + Xm).append(" Back: " + ea(B / k.speed * 1E3) + " FPS"),
                                    tf && G.css(Qh()))
                            }
                        };
                    a.axZm.zoomStat && (L.step = function () {
                        B++
                    }
                    )
                }
                if (h)
                    bb = Qa = !1;
                else {
                    if (qa) {
                        var P = a.axZm.mapFract
                            , Z = (v.zoomX2 - v.zoomX1) / H * I * P - ra
                            , O = (v.zoomY2 - v.zoomY1) / F * W * P - ra
                            , R = v.zoomX1 / H * I * P
                            , S = v.zoomY1 / F * W * P;
                        0 > R && (R = 0);
                        0 > S && (S = 0);
                        Z > I * P - ra && (Z = I * P - ra);
                        O > W * P - ra && (O = W * P - ra);
                        Z + R > I * P - ra && (R = I * P - ra - Z);
                        O + S > W * P - ra && (S = W * P - ra - O);
                        de && va.css("display", "");
                        va.css({
                            opacity: ""
                        });
                        P = function () {
                            va.css("position", V)
                        }
                    }
                    k.rst && (Y.hide(),
                        bb = !1);
                    h = {
                        X1: a.axZm.zmData.x1,
                        Y1: a.axZm.zmData.y1,
                        W: a.axZm.zmData.x2 - a.axZm.zmData.x1,
                        H: a.axZm.zmData.y2 - a.axZm.zmData.y1
                    };
                    if (k.anm) {
                        if (M)
                            d && hd(),
                                k.noTileLoad || Ap(h, L, k.scale, l);
                        else if (!k.rst)
                            Y.stop()[da](n, u);
                        G.stop()[da](D, L);
                        if (ca && M)
                            Q.stop()[da](D, L);
                        if ($)
                            $.stop()[da](D, L)
                    } else
                        bb = Qa = !1,
                            M ? (d && hd(),
                                k.noTileLoad || Ap(h, !1, k.scale, l)) : k.rst || Y.stop().css(n),
                            G.stop().css(D),
                            ca && M && Q.stop().css(D),
                            $ && $.stop().css(D);
                    qa && oo(r(Z), r(O), r(R), r(S), k.speed, k.motion, a.axZm.zoomMapSelOpacity, P, k.anm)
                }
                "Click" == k.action ? k.noTileLoad || f(a.axZm.zmData.x1, a.axZm.zmData.y1, a.axZm.zmData.x2, a.axZm.zmData.y2) : "Wheel" == k.action && (ga.cancel(),
                    k.noTileLoad || (ga = new Ld(function () {
                        U() && t(a.axZm.zmData) && g(a.axZm.zmData.x1, a.axZm.zmData.y1, a.axZm.zmData.x2, a.axZm.zmData.y2)
                    }
                        , k.ajxTo)),
                    zc = function () {
                        t(a.axZm.zmData) && g(a.axZm.zmData.x1, a.axZm.zmData.y1, a.axZm.zmData.x2, a.axZm.zmData.y2)
                    }
                )
            }
        }
    }
    function Vj(b) {
        zf();
        try {
            delete a.axZm.zoomLog
        } catch (c) { }
        ui();
        ke();
        Zg();
        a.axZm.zoomLoaderEnable && a("#" + Hf).fadeTo(200, 0);
        var d = id();
        a.axZm.zoomLogInfo && Zb ? (a("#axZm_zoomTime").html(a.axZm.zoomLogTime + " 0.00 " + a.axZm.zoomLogSeconds).fadeTo(200, 1, function () {
            ic("axZm_zoomTime")
        }),
            Zb.html(a.axZm.zoomLogLevel + " " + d + "%").fadeTo(200, 1, function () {
                ic(Zb)
            })) : a.axZm.zoomLogJustLevel && Zb && Zb.html(d + "%").fadeTo(200, 1, function () {
                ic(Zb)
            });
        kc("mZoomLevel") && a("#" + hb + "mZoomLevel").html(d + "%");
        fe && (li = !1);
        !b && fe && N("onRestoreEnd");
        fe = !1;
        Nl(H, F);
        Gp();
        a.axZm.panSwitched && x && (ki(),
            ah())
    }
    function xr(b, c) {
        ic(Zb);
        var d = id(b, c);
        a.axZm.zzLevel = d;
        a.axZm.zoomLogInfo ? Zb.html(a.axZm.zoomLogLevel + " " + d + "%") : a.axZm.zoomLogJustLevel && Zb.html(d + "%");
        kc("mZoomLevel") && a("#" + hb + "mZoomLevel").html(d + "%")
    }
    function yr(b, c) {
        var d = null
            , f = a.axZm.zoomID;
        ef[f] || (ef[f] = Oi(!0));
        if ("IN" == c) {
            if (100 <= b)
                return 100;
            if (b < Td[f][0])
                return Td[f][0]
        }
        if ("OUT" == c && b <= Td[f][0])
            return 0.1;
        a.each(Td[f], function (a, h) {
            "IN" == c ? h <= b + 0.051 && Td[f][a + 1] > b && (d = Td[f][a + 1]) : "OUT" == c && h < b && Td[f][a + 1] >= b && (d = h)
        });
        return d
    }
    function yk(a) {
        t(a) || (a = {});
        var c = pb(!0);
        if (0 == c.x1 && 0 == c.y1 && c.x2 == H && c.y2 == F)
            return !1;
        c = id(c.w, c.h, !0);
        a.zoomLevel = c;
        a.x2 = void 0;
        a.y2 = void 0;
        Vb();
        return vb(a)
    }
    function Hp(a) {
        t(a) || (a = {});
        var c = 0
            , d = 0
            , f = 0
            , g = 0
            , f = a.deviation || 2;
        if (I < z - f)
            var h = Og(H, 1, !1, "max")
                , c = 0
                , f = h.w
                , d = a.top || 0 === a.top ? 0 < a.top ? a.top : 0 : a.bottom || 0 === a.bottom ? F - r(h.h) - (0 < a.bottom ? a.bottom : 0) : (F - r(h.h)) / 2
                , g = d + r(h.h);
        else
            W < y - f ? (h = Og(1, F, !1, "max"),
                d = 0,
                g = h.h,
                c = a.left || 0 === a.left ? 0 < a.left ? a.left : 0 : a.right || 0 === a.right ? H - r(h.w) - (0 < a.right ? a.right : 0) : (H - r(h.w)) / 2,
                f = c + r(h.w)) : (f = H,
                    g = F);
        Vb();
        return vb({
            x1: c,
            y1: d,
            x2: f,
            y2: g,
            ajxTo: 1,
            waitNext: 1,
            noWait: a.noWait ? 1 : !1,
            speed: a.speed ? a.speed : 0,
            speedZoomed: a.speedZoomed ? a.speedZoomed : 0,
            callback: K(a.callback) ? a.callback : function () { }
        })
    }
    function sh() {
        var b = a.axZm.autoZoom;
        return !b.enabled || a.axZm.zoomWIDTH || sc() || b.onlyFirst && a.axZm.zoomPrevID && a.axZm.zoomID != a.axZm.zoomPrevID || !b.fullscreen && Lc() ? !1 : !0
    }
    function th(b) {
        if (sh()) {
            var c = a.axZm.autoZoom
                , d = c.pZoom;
            z >= H && y >= F ? d = null : 50 > c.speed ? ld(!0) : Vb();
            if ("max" == d)
                return vb({
                    motion: c.motion,
                    speed: c.speed,
                    ajxTo: 1,
                    waitNext: 1,
                    noWait: 1,
                    callback: b
                });
            if ("fill" == d)
                return Hp({
                    motion: c.motion,
                    speed: c.speed,
                    ajxTo: 1,
                    waitNext: 1,
                    noWait: 1,
                    callback: b,
                    deviation: 2
                });
            if (Ob(d) || null == d) {
                if (Ob(d))
                    return mm({
                        pZoom: d,
                        motion: c.motion,
                        speed: c.speed,
                        callback: b
                    });
                if (K(b))
                    return b()
            } else
                return d = w(d),
                    vb({
                        zoomLevel: d,
                        motion: c.motion,
                        speed: c.speed,
                        ajxTo: 1,
                        waitNext: 1,
                        callback: b,
                        noWait: 1
                    })
        }
    }
    function or(b, c, d) {
        if (t(b) && t(c)) {
            var f = !1;
            a.each(b, function (a, b) {
                if (d) {
                    if (r(b) != r(c[a]))
                        return f = !0,
                            !1
                } else if (b != c[a])
                    return f = !0,
                        !1
            });
            return f ? !1 : !0
        }
        return !1
    }
    function vb(b) {
        T(Gm);
        if (ha || fb)
            return b.noWait || (Gm = setTimeout(function () {
                vb(b)
            }, 50)),
                !1;
        b.realAction || (Fj = 1);
        Vb();
        ga.cancel();
        clearTimeout(Ic);
        Ic = null;
        T(Gi);
        T(me);
        T(Qd);
        a.axZm.zmData && (b.noSpinStp || xc(),
            Fc = pb(),
            Pa = Fb(G));
        t(b) || (b = {});
        var c = {
            realAction: "onZoomTo",
            x1: void 0,
            y1: void 0,
            x2: void 0,
            y2: void 0,
            width: !1,
            height: !1,
            selectionMod: !1,
            stepZoom: !1,
            deaktBut: !1,
            dir: "IN",
            motion: a.axZm.zoomEaseIn,
            motionZoomed: a.axZm.zoomEaseIn,
            speed: a.axZm.zoomSpeed,
            speedZoomed: a.axZm.zoomSpeed,
            zoomLevel: !1,
            requestData: !1,
            setBg: !1,
            waitNext: 100,
            translZoom: !1,
            noTileLoad: !1,
            noSpinStp: !1,
            callback: function () { },
            anmClb: function () { }
        };
        c.ajxTo = Math.max(b.speed ? b.speed + 100 : 0, b.speedZoomed && a.axZm.zoomWIDTH ? b.speedZoomed + 100 : 0, 100);
        var d = a.extend({}, c, b);
        Wa(d.x1, "%") && (d.x1 = a.axZm.ow * parseFloat(d.x1) / 100);
        Wa(d.y1, "%") && (d.y1 = a.axZm.oh * parseFloat(d.y1) / 100);
        Wa(d.x2, "%") && (d.x2 = a.axZm.ow * parseFloat(d.x2) / 100);
        Wa(d.y2, "%") && (d.y2 = a.axZm.oh * parseFloat(d.y2) / 100);
        0 <= d.x1 || 0 <= d.y1 || (d.initial = !1,
            c = pb(),
            d.x1 = (2 * c.x1 + c.w) / 2,
            d.y1 = (2 * c.y1 + c.h) / 2,
            d.stepZoom && d.dir && (ef[a.axZm.zoomID] || (ef[a.axZm.zoomID] = Oi(!0)),
                t(a.axZm.lastZoom) ? (c = Ta(a.axZm.lastZoom),
                    c = id(c.x2 - c.x1, c.y2 - c.y1, !0, d.requestData)) : c = id(c.w, c.h, !0, d.requestData),
                d.zoomLevel = yr(ea(c, 3), d.dir)));
        var f = function () {
            Tf();
            xf();
            var c = a.axZm.zmLeftOffset
                , f = a.axZm.zmTopOffset
                , k = a.axZm.ratioX
                , l = a.axZm.ratioY
                , m = H
                , n = F
                , q = I
                , u = W
                , C = d.motion
                , v = d.speed;
            d.zoomLevel = parseFloat(d.zoomLevel);
            100 < d.zoomLevel && (d.zoomLevel = 100);
            if (d.initial)
                d.x1 > q && (d.x1 = q),
                    d.y1 > u && (d.y1 = u),
                    d.x2 || (d.x2 = d.x1 + 0.1),
                    d.y2 || (d.y2 = d.y1 + 0.1),
                    d.x2 > q && (d.x1 = q),
                    d.y2 > u && (d.y1 = u);
            else {
                var p = 0 != d.x2 && (!d.x2 || void 0 == d.x2)
                    , s = 0 != d.y2 && (!d.y2 || void 0 == d.y2);
                0 > d.x1 && (d.x1 = 0);
                0 > d.y1 && (d.y1 = 0);
                d.x1 > m && (d.x1 = m);
                d.y1 > n && (d.y1 = n);
                p && (d.x2 = d.x1);
                s && (d.y2 = d.y1);
                d.x2 > m && (d.x2 = m);
                d.y2 > n && (d.y2 = n);
                p = Fp({
                    x1: d.x1,
                    y1: d.y1,
                    x2: d.x2,
                    y2: d.y2
                });
                d.x1 = p.zoomX1;
                d.y1 = p.zoomY1;
                d.x2 = p.zoomX2;
                d.y2 = p.zoomY2;
                d.width = d.x2 - d.x1;
                d.height = d.y2 - d.y1
            }
            if (!d.initial && d.zoomLevel && !(0 <= b.x2 || 0 <= b.y2)) {
                var s = 100 / d.zoomLevel
                    , r = d.width
                    , w = d.height;
                d.width *= s;
                d.height *= s;
                d.width > m && (d.width = m);
                d.height > n && (d.height = n);
                d.x1 -= (d.width - r) / 2;
                d.y1 -= (d.height - w) / 2;
                0 > d.x1 && (d.x1 = 0);
                0 > d.y1 && (d.y1 = 0);
                d.x2 = d.x1 + d.width;
                d.y2 = d.y1 + d.height;
                d.x2 > m && (d.x2 = m);
                d.y2 > n && (d.y2 = n)
            }
            p = {};
            d.requestData && !d.initial && (p.zoomLevel = id(d.width, d.height, !0, !0),
                p.crop = {
                    x1: d.x1,
                    y1: d.y1,
                    x2: d.x2,
                    y2: d.y2,
                    width: d.width,
                    height: d.height
                });
            d.setBg && !d.initial && Pi(d.x1, d.y1, d.width, d.height, {
                setPic: !0
            });
            d.initial || (d.x1 /= k,
                d.y1 /= l,
                d.x2 /= k,
                d.y2 /= l);
            d.width = d.x2 - d.x1;
            d.height = d.y2 - d.y1;
            d.initial && (k = q / (m / q),
                n = u / (n / u),
                l = d.width,
                m = d.height,
                d.width < k && (d.width = k,
                    d.x1 -= (k - l) / 2,
                    0 > d.x1 && (d.x1 = 0)),
                d.height < n && (d.height = n,
                    d.y1 -= (n - m) / 2,
                    0 > d.y1 && (d.y1 = 0)),
                d.x2 = d.x1 + d.width,
                d.y2 = d.y1 + d.height);
            n = Og(d.width, d.height, !0, d.selectionMod);
            n.w != d.width && (d.x1 -= (n.w - d.width) / 2,
                d.width = n.w,
                0 > d.x1 || d.x1 > q) && (d.x1 = 0);
            n.h != d.height && (d.y1 -= (n.h - d.height) / 2,
                d.height = n.h,
                0 > d.y1 || d.y1 > u) && (d.y1 = 0);
            !d.initial || !d.zoomLevel || 0 <= b.x2 || 0 <= b.y2 || (s = 100 / d.zoomLevel,
                r = d.width,
                w = d.height,
                d.width *= s,
                d.height *= s,
                d.width > q && (d.width = q),
                d.height > u && (d.height = u),
                d.x1 -= (d.width - r) / 2,
                d.y1 -= (d.height - w) / 2,
                0 > d.x1 && (d.x1 = 0),
                0 > d.y1 && (d.y1 = 0),
                d.x2 = d.x1 + d.width,
                d.y2 = d.y1 + d.height);
            d.x2 = d.x1 + d.width;
            d.y2 = d.y1 + d.height;
            d.x2 > q && (d.x2 = q,
                d.x1 = q - d.width);
            d.y2 > u && (d.y2 = u,
                d.y1 = u - d.height);
            p.sel = {
                x1: d.x1,
                y1: d.y1,
                x2: d.x2,
                y2: d.y2,
                width: d.width,
                height: d.height
            };
            p.sel.leftOffset = c;
            p.sel.topOffset = c;
            d.x1 = c + d.x1;
            d.y1 = f + d.y1;
            d.x2 = c + d.x2;
            d.y2 = f + d.y2;
            if (d.requestData && !d.debug)
                return p;
            if (d.debug) {
                if (a("<div />").attr("id", "axZm_zoomToDebug").css({
                    position: V,
                    zIndex: 50,
                    left: d.x1,
                    top: d.y1,
                    backgroundColor: "red",
                    opacity: 0.4,
                    width: d.width,
                    height: d.height
                }).appendTo(na).bind("click", function () {
                    a(this).remove()
                }),
                    d.requestData)
                    return p
            } else
                return a.axZm.zmData = null,
                    zf(),
                    Hb(d.x1, d.y1, {
                        realAction: d.realAction,
                        action: "Wheel",
                        ovr: !0,
                        deaktBut: d.deaktBut,
                        sel: d,
                        rst: !0,
                        motion: C,
                        translZoom: d.translZoom,
                        noTileLoad: d.noTileLoad,
                        ajxTo: d.ajxTo,
                        waitNext: d.waitNext,
                        speed: v,
                        noSpinStp: d.noSpinStp,
                        callback: d.callback,
                        anmClb: d.anmClb
                    })
        };
        return d.debug ? (a("#axZm_zoomToDebug").remove(),
            a.axZm.zoomWIDTH ? ag({}, function () {
                return f()
            }) : f()) : f()
    }
    function Bj(b) {
        xc();
        zc = null;
        Od();
        if (ha)
            return !1;
        ge();
        var c = pb(!0);
        a.axZm.lastZoom = c;
        Na = !1;
        he(Yd(c), Kd, function () {
            try {
                delete a.axZm.zmData
            } catch (c) { }
            K(b) && b()
        }, !1, !1);
        return c
    }
    function Hm() {
        return t(a.axZm.lastZoom) ? a.axZm.lastZoom : {
            x1: 0,
            y1: 0,
            x2: H,
            y2: F
        }
    }
    function $e(a, c) {
        a || (a = {
            x1: 0,
            x2: H,
            y1: 0,
            y2: F
        });
        var d = H / (a.x2 - a.x1)
            , f = F / (a.y2 - a.y1);
        return 1 / ("max" == c ? Math.max(d, f) : Math.min(d, f))
    }
    function pb(a) {
        var c;
        if (G) {
            var d = Fb(G), f, g, h, k;
            f = H / d.w;
            g = F / d.h;
            0 < d.l ? (c = H,
                f = 0) : (c = z * f,
                    f *= R(d.l));
            0 < d.t ? (k = F,
                g = 0) : (k = y * g,
                    g *= R(d.t));
            d = f + c;
            h = g + k;
            d > H && (f = 0,
                c = d = H);
            h > F && (g = 0,
                k = h = F);
            c = {
                x1: f,
                y1: g,
                x2: d,
                y2: h,
                h: k,
                w: c
            }
        } else
            c = {};
        a && (c = Kq(c));
        return c
    }
    function Ej(b) {
        T(Ef);
        if (a.axZm.zmData || ta())
            Qa ? b || (Ef = setTimeout(Ej, 50)) : (b = pb(!0),
                (0 != b.x1 || 0 != b.y1 || b.x2 != H || b.y2 != F || a.axZm.fsi) && he(Yd(b.x1, b.y1, b.x2, b.y2), Kd, function () {
                    a.axZm.zmData && delete a.axZm.zmData;
                    Na = !1
                }))
    }
    function ge() {
        X.lastMove && (Oh(X.lastMove.tile, X.lastMove.img, X.lastMove.back),
            X.lastMove = null)
    }
    function ag(b, c, d, f) {
        t(b) || (b = {});
        b.enforce && (d = !0);
        if (d)
            ga.cancel(),
                Sj++ ,
                nb = !1,
                b.override = !0,
                xc(),
                ge(),
                a.axZm.zmData = null,
                ha = !1;
        else if (ga.getStatus() || Qa || bb || ha || nb || Rb || sc())
            return !1;
        var g = a.extend({}, {
            override: !1,
            getImg: !1
        }, b)
            , h = !1;
        K(c) || (c = function () { }
            ,
            h = !0);
        var k = g.override || bi() ? !0 : !1;
        zf();
        ld(!0);
        Za(!1, !0, !0);
        fe && N("onRestoreStart");
        Ub();
        var l = function () {
            a.zoomRequest && (a.zoomRequest.abort(),
                a.zoomRequest = null,
                ha = !1);
            var b = fe;
            Vj(!0);
            Of();
            if (k)
                Lg(),
                    md(!0, 0),
                    Y.fadeTo(M ? 0 : 200, 0, function () {
                        Qa = !0;
                        var d = fb && 0 <= a.axZm.zoomMapSwitchSpeed ? a.axZm.zoomMapSwitchSpeed : a.axZm.restoreSpeed;
                        0 <= g.speed && (d = g.speed);
                        if ($)
                            $[da]({
                                width: I,
                                height: W,
                                left: a.axZm.zmLeftOffset,
                                top: a.axZm.zmTopOffset
                            }, d, a.axZm.zoomEaseRestore);
                        if (ca && M)
                            Q[da]({
                                width: I,
                                height: W,
                                left: a.axZm.zmLeftOffset,
                                top: a.axZm.zmTopOffset
                            }, d, a.axZm.zoomEaseRestore);
                        G[da]({
                            width: I,
                            height: W,
                            left: a.axZm.zmLeftOffset,
                            top: a.axZm.zmTopOffset
                        }, d, a.axZm.zoomEaseRestore, function () {
                            Y.attr("style", "").attr("src", ac()).css({
                                position: V,
                                left: a.axZm.zmLeftOffset,
                                top: a.axZm.zmTopOffset,
                                width: I,
                                height: W
                            }).fadeTo(M ? 0 : 200, 1, function () {
                                (h || f) && Sc();
                                Yg();
                                a.axZm.cropSwitched ? Gf() : je(!0);
                                bb = Qa = !1;
                                a.axZm.zmData = null;
                                ic(Y);
                                (a.axZm.fsi || a.axZm.pyrTilesForce || 1.1 < xg()) && Sb();
                                b && N("onRestoreEnd");
                                return h ? !0 : c()
                            })
                        })
                    });
            else if (h)
                Y && Y.fadeTo(M ? 0 : 200, 0.5, function () {
                    Y.attr("style", "").attr("src", ac()).css({
                        position: V,
                        left: a.axZm.zmLeftOffset,
                        top: a.axZm.zmTopOffset,
                        width: I,
                        height: W
                    }).fadeTo(M ? 0 : 200, 1, function () {
                        Yg();
                        a.axZm.cropSwitched ? Gf() : je(!0);
                        Y.css("ZOOM", "");
                        Ql();
                        (a.axZm.fsi || a.axZm.pyrTilesForce || 1.1 < xg()) && Sb();
                        return !0
                    })
                });
            else
                return "none" == !g.beh && (Y.attr("src", ac()),
                    Lg(),
                    f || md(1, 0),
                    (a.axZm.fsi || a.axZm.pyrTilesForce || 1.1 < xg()) && Sb()),
                    c()
        };
        Ca || !a.axZm.useSess ? l() : a.ajax({
            url: Ri,
            type: xa ? Vc : Wc,
            data: xa ? uc("resetSess=1&" + a.axZm.parToPass) : "resetSess=1&" + a.axZm.parToPass,
            dataType: "script",
            cache: !1,
            complete: function () {
                l()
            }
        })
    }
    function Pk(b, c) {
        var d = a("#" + b), f;
        d.css("display") == E ? (f = d.css("display", fa).css(c),
            d.css("display", E)) : f = d.css(c);
        return f
    }
    function Qk() {
        a("#" + te).css("display") != E && a("#" + ue).fadeTo(a.axZm.helpTime, 0, function () {
            a("#" + ue).css({
                display: E
            });
            a("#" + te).css({
                zIndex: 1,
                display: E
            });
            Eh && (a("#" + te).css("display", fa),
                Eh = !1)
        })
    }
    function Ip(b) {
        ae() && qa && Ib && a("#" + te).css("display") != E && (a("#" + te).css("display", E),
            Eh = !0);
        var c = {
            display: fa,
            opacity: 0,
            filter: "alpha(opacity=0)"
        };
        (b = "string" == a.type(b) ? b : a.axZm.helpTxt) && a("#" + ue).html(b);
        a("#" + te).css({
            zIndex: 1E3,
            display: fa
        });
        b = w(Pk(ue, "left"));
        var d = w(Pk(ue, "top"));
        c.width = z - 2 * b - 2 * w(Pk(ue, "borderTopWidth"));
        c.height = y - 2 * d - 2 * w(Pk(ue, "borderTopWidth"));
        a("#" + ue).css(c).fadeTo(a.axZm.helpTime, a.axZm.helpTransp)
    }
    function dk(b) {
        a("#" + te).css("display") != E ? Qk() : Ip(b)
    }
    function zr() {
        gb && a.axZm.help && (Oa("axZm_zoomHelp", "help", !1),
            a("#axZm_zoomHelp").unbind(Ha()).bind(Ha(), function (b) {
            var imgValue = a("#axZm_zoomedBackImg").attr("src").split("?")[1];
            var imageHelps = a.map(a.axZm.zoomGA, function (obj) {
                if (obj.img == imgValue)
                return obj.imageHelp;
            });
            var imageHelp = imageHelps[0].toString();
            Jb(b, a(this)) && dk(imageHelp)
            }));
        a("#" + te).unbind("click").bind("click", Qk);
        a("#" + ue).addClass("axZm_selectable").unbind(Ga + " click").bind(Ga + " click", function (a) {
            a.stopPropagation()
        })
    }
    function bh() {
        bg(!1, !0)
    }
    function bg(b, c) {
        T(Ym);
        T(Zm);
        var d = function () {
            U() && qa && Wa(a.axZm.mapPos, "bottom") && !0 === a("#" + ka).data("hiddenByDesc") && a("#" + ka).css("display", fa).data("hiddenByDesc", "")
        }
            , f = function () {
                U() && a("#" + ff).css("display") != E && (Si ? a("#" + gf).axZmRemove(!0) : a("#" + gf).fadeTo(a.axZm.descrAreaHideTime, 0, function () {
                    a(this).axZmRemove(!0)
                }),
                    a("#" + Fh).fadeTo(a.axZm.descrAreaHideTime, 0, function () {
                        a(this).css("top", y - hf);
                        a("#" + ff).css({
                            zIndex: 1,
                            display: E
                        });
                        d()
                    }))
            };
        c ? (a("#" + Fh).css("opacity", 0).css("top", y - hf),
            a("#" + gf).axZmRemove(!0),
            a("#" + ff).css({
                zIndex: 1,
                display: E
            }).unbind(nc),
            d()) : b ? f() : Ym = setTimeout(function () {
                f()
            }, a.axZm.descrAreaHideTimeOut)
    }
    function Zj(b, c, d, f) {
        !b && c ? (t(a.axZm.zoomGA) && t(a.axZm.zoomGA[c]) && (b = a.axZm.zoomGA[c].fD),
            b && (b = a("<div />").addClass("axZm_zoomDescrPic").html(b))) : b = a(b);
        if (b && !a.axZm.zoomGalVisible) {
            na.unbind(Ua, bh).bind(Ua, bh);
            T(Ym);
            T(Zm);
            c = a("#" + ff).css("display") != E ? 1 : a.axZm.descrAreaShowTimeOut;
            var g = function () {
                var c = a("#" + Fh)
                    , d = a("#" + ff);
                f ? c.removeClass("axZm_zoomDescrBackPic") : c.addClass("axZm_zoomDescrBackPic");
                d.css({
                    zIndex: 500,
                    display: fa
                });
                c.css({
                    height: "auto",
                    width: z
                }).append(b);
                0 == c.css("opacity") && c.css("top", y - hf);
                var g = w(c.first().outerHeight())
                    , m = c.position();
                c.axZmEmpty(!0);
                a("#" + gf).axZmRemove();
                g < hf && (g = hf);
                m = {
                    position: V,
                    opacity: Si ? "" : 0,
                    width: z,
                    height: g,
                    left: 0,
                    top: t(m) ? m.top : ""
                };
                f ? (m.whiteSpace = "nowrap",
                    m.left = "",
                    m.right = "",
                    "right" == f || !0 === f ? (m["float"] = "right",
                        c.css({
                            left: "",
                            right: 0
                        })) : c.css({
                            left: 0,
                            right: ""
                        })) : (m.whiteSpace = "",
                            m.left = 0,
                            m.right = "",
                            c.css({
                                left: 0,
                                right: ""
                            }));
                f && (m.position = "relative",
                    b.css("position", V));
                a("<div />").attr("id", gf).css(m).append(b).appendTo(d);
                Si && b.clone().addClass("shadow").insertAfter(b);
                0 > y - g && (g = y);
                var d = a("#" + pi)
                    , m = a.axZm.descrAreaShowTime
                    , n = a.axZm.descrAreaMotion;
                d.outerWidth();
                var q = {
                    opacity: a.axZm.descrAreaTransp,
                    top: y - g
                }
                    , g = {
                        top: y - g
                    };
                Si || (g.opacity = 1);
                0 < d.length && (c.css("width", d.outerWidth()),
                    a("#" + gf).css("width", d.outerWidth()));
                qa && Wa(a.axZm.mapPos, "bottom") && a("#" + ka).css("display") != E && a("#" + ka).css("display", E).data("hiddenByDesc", !0);
                c.stop().css("height", y)[da](q, {
                    queue: !1,
                    duration: m,
                    easing: n
                });
                a("#" + gf).stop()[da](g, {
                    queue: !1,
                    duration: m,
                    easing: n,
                    complete: function () {
                        ic(gf)
                    }
                })
            };
            Zm = setTimeout(function () {
                g()
            }, c)
        }
    }
    function Uf(b) {
        if (!Ud)
            return !1;
        if (a("#" + Gh).css("display") != E) {
            a.axZm.zoomGalVisible = !1;
            var c = function () {
                a("#" + pg).css({
                    display: E
                });
                a("#" + Gh).css({
                    display: E,
                    zIndex: 1
                });
                Eh && (a("#" + ka).css("display", fa),
                    Eh = !1)
            };
            b ? a("#" + pg).fadeTo(200, 0, function () {
                c()
            }) : c();
            N("onFullGalHide")
        }
    }
    function Hh(b) {
        if (!Ud)
            return !1;
        lc();
        a.axZm.zoomGalFullLoaded || (Ar(),
            N("onFullGalLoaded"));
        ae() && qa && Ib && a("#" + ka).css("display") != E && (a("#" + ka).css("display", E),
            Eh = !0);
        b = {
            zIndex: 999,
            display: fa,
            width: z,
            height: y
        };
        a("#" + Gh).css(b);
        a.axZm.zoomGalVisible ? (b.opacity = 1,
            a("#" + pg).css(b),
            Jp(a.axZm.zoomID)) : (b.opacity = 0,
                a("#" + pg).css(b).fadeTo(200, 1, function () {
                    Jp(a.axZm.zoomID)
                }));
        a.axZm.zoomGalVisible = !0;
        N("onFullGalShow")
    }
    function ek() {
        a("#" + Gh).css("display") != E ? (Uf(!0),
            a.axZm.zoomGalVisible = !1) : (Hh(),
                a.axZm.zoomGalVisible = !0)
    }
    function Br(b) {
        a("#" + b).unbind(Ha()).bind(Ha(), function (b) {
            Jb(b, a(this)) && ek()
        })
    }
    function Kp(a, c, d) {
        ze();
        d && "next" != d && "prev" != d && (d = null);
        return d ? d : a < c ? "next" : "prev"
    }
    function Rg(b) {
        if ($a && Ne()) {
            if (ta() && t(a.axZm.spinObjMap) && t(a.axZm.spinObjMap[1]) && (1 != aa || 1 != a.axZm.zoomID))
                return a.axZm.spinObjMap[aa][a.axZm.zoomID];
            var c = a.axZm.fileBase
                , d = a.axZm.fileType;
            b && (c = kb(".", b),
                d = Oc(".", b));
            if (void 0 == c)
                return hj();
            //b = a.axZm.mapPath + Db(c + "." + d) + c + "_" + $a + "." + Eb("", d);
            b = a.axZm.mapPath + c + "." + Eb("", d);
            return rl(b)
        }
        return ta() && t(a.axZm.spinObjDyn) && t(a.axZm.spinObjDyn[1]) && (1 != aa || 1 != a.axZm.zoomID) ? (b = Tb(aa, a.axZm.zoomID),
            rl(b)) : ac()
    }
    function Lp(b, c) {
        var d = ac(), f, g = !1;
        t(c) && (f = c.dir,
            g = c.acc,
            c = c.beh);
        $m = !1;
        Rk && clearTimeout(Rk);
        a.axZm.zoomPrevID != a.axZm.zoomID && Y.hide();
        "msie" == D.name && hd();
        ce();
        var h = function () {
            zj("end");
            Y.attr("src", d);
            a.axZm.autoBackColor && Mp(1);
            var h = null;
            if (qa) {
                ci();
                var l = function () {
                    Uc && jc ? (T(h),
                        h = setTimeout(function () {
                            l()
                        }, 50)) : (T(h),
                            Da.attr("src", Rg()).css(Qh()),
                            a("#" + ka).css("opacity", a.axZm.zoomMapOpacity),
                            a.axZm.zoomMapAnimate || po(),
                            jc ? (Of(),
                                ei("show")) : fi("off"))
                };
                l()
            }
            Gg(!0);
            var m = null
                , n = function () {
                    if (qg)
                        m && clearTimeout(m),
                            m = setTimeout(function () {
                                n()
                            }, 20);
                    else {
                        var d = a.axZm.zoomFadeIn;
                        fb && (d = a.axZm.galleryFadeInSpeed);
                        a.axZm.galleryInnerFade && a.axZm.zoomPrevID && (d = a.axZm.galleryInnerFade);
                        "none" == c && (d = 0);
                        var h = function () {
                            if (!U())
                                return !1;
                            ic(Y);
                            a.axZm.fImgLoaded = !0;
                            tp();
                            "none" == c || !a.axZm.galleryInnerFade && "SwipeHorz" != c && "SwipeVert" != c || Sl(!1, !0, c);
                            mo();
                            bi(!0);
                            ld(!0);
                            (a.axZm.fsi || a.axZm.pyrTilesForce || 1.1 < xg()) && Sb();
                            setTimeout(np, 1E3);
                            return b()
                        };
                        if (a.axZm.zoomPrevID == a.axZm.zoomID)
                            return h();
                        var k = {
                            0: 0,
                            1: 0
                        }
                            , l = w(Y.css("width"))
                            , p = w(Y.css("height"));
                        if (tb || ub)
                            k = Uh(l, p, z, y);
                        var s = c ? c : a.axZm.galleryFadeInAnm
                            , J = a.axZm.galleryFadeInOpacity
                            , A = a.axZm.gallerySlideSwipeSpeedAutoPlay
                            , B = a.axZm.galleryFadeInSize
                            , E = a.axZm.zoomPrevID
                            , F = a.axZm.zoomID;
                        if ("none" == c || a.axZm.ajaxSetLoading && a.axZm.fsi || 0 < a("#" + rg).length && !E)
                            B = 1,
                                d = 0;
                        var K = !1;
                        if (("SwipeHorz" == s || "SwipeVert" == s) && E)
                            J = B = 1,
                                d = a.axZm.gallerySlideSwipeSpeed || a.axZm.galleryFadeInSpeed,
                                a.axZm.autoPlayStatus && 0 <= A && (d = A),
                                A = a.axZm.gallerySlideTouchSwipe,
                                g && t(A) && 0 <= A.basisSpeed && (d = A.basisSpeed / g,
                                    d > A.maxSpeed && (d = A.maxSpeed),
                                    d < A.minSpeed && (d = A.minSpeed)),
                                K = s = "next" == Kp(E, F, f) ? "SwipeHorz" == s ? "Right" : "Bottom" : "SwipeHorz" == s ? "Left" : "Top";
                        else if ("SwipeHorz" == s || "SwipeVert" == s)
                            s = "Center";
                        var A = l * B
                            , B = p * B
                            , P = 0
                            , Z = 0;
                        if ("Horz" == s || "Vert" == s)
                            s = "next" == Kp(E, F, f) ? "Horz" == s ? "Right" : "Bottom" : "Horz" == s ? "Left" : "Top";
                        "Center" != s && s ? "Top" == s ? (P = k[0] - (A - l) / 2,
                            Z = K ? -y + k[1] : k[1] - B) : "Left" == s ? (P = K ? -z + k[0] : k[0] - A,
                                Z = k[1] - (B - p) / 2) : "Right" == s ? (P = K ? z + k[0] : k[0] + l,
                                    Z = k[1] - (B - p) / 2) : "Bottom" == s ? (P = k[0] - (A - l) / 2,
                                        Z = K ? y + k[1] : k[1] + p) : "StretchVert" == s ? (P = (k[0] + l) / 2,
                                            Z = k[1] - (B - p) / 2,
                                            A = 1) : "StretchHorz" == s && (P = k[0] - (A - l) / 2,
                                                Z = (k[1] + p) / 2,
                                                B = 1) : (P = k[0] - (A - l) / 2,
                                                    Z = k[1] - (B - p) / 2);
                        var H = function () { }
                            , E = a("#axZm_zoomInnerFade");
                        if (K && 0 < E.length)
                            var N = w(E.css("left"))
                                , L = w(E.css("top"))
                                , O = "Left" == s ? z + N : N - z
                                , I = "Top" == s ? y + L : L - y;
                        bi(!0);
                        G.css({
                            opacity: 0
                        });
                        $ && $.css({
                            opacity: 0
                        });
                        ca && M && Q.css({
                            opacity: 0
                        });
                        H = function () {
                            G.css({
                                opacity: ""
                            });
                            Ph();
                            $ && $.css({
                                opacity: ""
                            });
                            ca && M && Q.css({
                                opacity: ""
                            })
                        }
                            ;
                        x && K && !D.msie && 0 < E.length ? (J = {},
                            "Left" == s || "Right" == s ? (J.left = O - N,
                                J.top = 0) : (J.top = I - L,
                                    J.left = 0),
                            s = {},
                            s[ia("transform")] = Ce(J.left, J.top),
                            s[ia("transition")] = ia("transform") + " " + d / 1E3 + "s ease-in-out",
                            Y.css({
                                display: "",
                                position: V,
                                opacity: 1,
                                zIndex: 1,
                                width: r(A),
                                height: r(B),
                                left: r(P),
                                top: r(Z)
                            }),
                            function (a) {
                                var b = w(a.css("left"))
                                    , c = w(a.css("top"))
                                    , d = {};
                                d[ia("transform")] = Ce(b, c);
                                d[ia("transition")] = ia("transform");
                                a.css(d);
                                return {
                                    left: b,
                                    top: c
                                }
                            }(Y),
                            Y.css(s),
                            E.css(s),
                            setTimeout(function () {
                                Oh(!1, {
                                    left: k[0],
                                    top: k[1]
                                }, !1, !0);
                                h();
                                H()
                            }, d + 10)) : (N = a.axZm.galleryFadeInMotion,
                                l = {
                                    opacity: 1,
                                    width: l,
                                    height: p,
                                    left: k[0],
                                    top: k[1]
                                },
                                Y.css(Sa()).css({
                                    display: "",
                                    position: V,
                                    zIndex: 1,
                                    opacity: J,
                                    width: r(A),
                                    height: r(B),
                                    left: r(P),
                                    top: r(Z)
                                })[da](l, {
                                    queue: !1,
                                    duration: d,
                                    easing: N,
                                    complete: function () {
                                        setTimeout(function () {
                                            h();
                                            H()
                                        }, 1)
                                    }
                                }),
                                K && 0 < E.length && (J = {},
                                    J = "Left" == s || "Right" == s ? {
                                        left: O
                                    } : {
                                            top: I
                                        },
                                    E[da](J, {
                                        duration: d,
                                        easing: N
                                    })))
                    }
                };
            N("onImageLoad");
            n()
        };
        qa && $a && pa(Rg());
        zj("start");
        Rk = setTimeout(function () {
            $m = !0;
            return h()
        }, 3E3);
        pa(d, null, function (a) {
            clearTimeout(Rk);
            d = a || d;
            $m || h()
        })
    }
    function kh(b) {
        if (!t(B) || !B.enabled)
            return !1;
        var c = {
            spin: "mSpin",
            pan: "mPan",
            crop: "mCrop"
        };
        a.axZm.zAxis && (c.spin = "m3D");
        a.each(c, function (c, f) {
            var g = a("#" + hb + f);
            if (g.length) {
                var h = Ia(f, b == c ? "_switched" : "");
                g.attr("src", h);
                b == c && g.data("btnSrc", h)
            }
        })
    }
    function Cc(b, c, d, f) {
        Am(d);
        b = b || (a.axZm.forceToPan || !ig ? a.axZm.firstMod : ig);
        if ("crop" == b) {
            if (!c)
                a.axZm.forcedSwitch = !1;
            else if (sd)
                return;
            ym();
            S.css("cursor", a.axZm.cursor.crop);
            Gf();
            ih(!0);
            $g(!0)
        } else
            "pan" == b ? (Ro(!0),
                sd || je(!0),
                $g(!0)) : "spin" == b && (c || (a.axZm.forcedSwitch = !1),
                    zm(!0, f),
                    sd || je(!0),
                    ih(!0));
        kh(b)
    }
    function zo(b) {
        var c;
        if (c = Ca ? a.axZm.downloadPath : yb("Load.php", "Download.php", Mc))
            c = c + "?str=1&zoomID=" + b,
                a.axZm.parToPass && (c += "&" + a.axZm.parToPass),
                a.axZm.downloadRes && (c += "&downloadRes=" + a.axZm.downloadRes),
                Ca && (c += "&file=" + a.axZm.zoomGA[b].img),
                window.location.href = c
    }
    function Cr() {
        a.axZm.downloadButton && gb && (Oa("axZm_zoomDownload", "download", !1),
            a("#axZm_zoomDownload").unbind(Ha()).bind(Ha(), function (b) {
                Jb(b, a(this)) && zo(a.axZm.zoomID)
            }))
    }
    function Dr() {
        a.axZm.naviHotspotsBut && gb && (Oa("axZm_zoomHotspots", "hotspots", !1),
            a("#axZm_zoomHotspots").unbind(Ha()).bind(Ha(), function () {
                Jb(e, a(this)) && im()
            }))
    }
    function Np(b, c, d) {
        zf();
        fe = !1;
        a.axZm.zoomLog && delete a.axZm.zoomLog;
        ui();
        ke();
        Zg();
        Cr();
        ta() || "skipHotspots" == N("onZoomFirstLoad") || (Ue(),
            Sk());
        Dr();
        var f = id();
        a.axZm.zzLevel = f;
        a.axZm.zoomLogInfo ? (a("#axZm_zoomTime").html(a.axZm.zoomLogTime + " 0.00 " + a.axZm.zoomLogSeconds).fadeTo(200, 1, function () {
            ic("axZm_zoomTime")
        }),
            Zb.html(a.axZm.zoomLogLevel + " " + f + "%").fadeTo(200, 1, function () {
                ic(Zb)
            })) : a.axZm.zoomLogJustLevel && Zb.html(f + "%").fadeTo(200, 1, function () {
                ic(Zb)
            });
        kc("mZoomLevel") && a("#" + hb + "mZoomLevel").html(f + "%");
        Sc();
        Cc();
        a.axZm.keyPressMod && a.axZm.keyPressMod.enable && (a(document).unbind("keydown.az", So).bind("keydown.az", So),
            a(document).unbind("keyup.az", To).bind("keyup.az", To));
        yd();
        dr();
        zr();
        a.axZm.mapButton && qa && (Oa(Qj, "map", !0),
            ro(Qj),
            Ib && (Oa("axZm_zoomMapClose", "close", !1),
                ro("axZm_zoomMapClose")));
        Ud && a.axZm.galFullButton && (Oa("axZm_zoomGalButton", "gallery", !1),
            Br("axZm_zoomGalButton"));
        a.axZm.backRemoved || (a("#" + lb).css("backgroundImage", E).removeClass("axZm_loading"),
            a.axZm.backRemoved = !0);
        setTimeout(function () {
            if (U() && (an(!0),
                sg = fb = !1,
                a.axZm.zoomPrevID == a.axZm.zoomID || c || th(),
                K(c) && c(),
                d ? N("onLoad") : a.axZm.zoomPrevID || N("onLoadAjaxSet"),
                K(b)))
                return b()
        }, 1)
    }
    function Er(b, c) {
        c || (c = Y.parent().attr("id"));
        a("<img>").attr("src", Eg(a.axZm.zoomPrevID, "init")).attr("id", b).css({
            position: V,
            zIndex: -1,
            opacity: 1,
            left: w(G.css("left")),
            top: w(G.css("top")),
            width: w(G.css("width")),
            height: w(G.css("height"))
        }).css(Sa()).appendTo("#" + c)
    }
    function Sl(b, c, d) {
        var f = !1;
        if (c)
            return a("#axZm_zoomInnerFade").axZmRemove(),
                a("#axZm_zoomInnerFadeHelp").axZmRemove(),
                !1;
        var g = a.axZm.zoomPrevID;
        if (g) {
            Mi(g);
            if (a.axZm.fsi) {
                var g = wd(a.axZm.zoomGA[g].ow, a.axZm.zoomGA[g].oh, z, y, !1)
                    , h = wd(H, F, z, y, !1);
                c = h.w - g.w;
                g = h.h - g.h
            } else
                c = I - w(a.axZm.zoomGA[g].iw ? a.axZm.zoomGA[g].iw : a.axZm.saveDim[g].iw),
                    g = W - w(a.axZm.zoomGA[g].ih ? a.axZm.zoomGA[g].ih : a.axZm.saveDim[g].ih);
            0 == c && 0 == g && (f = !0);
            if (b && f)
                return !0;
            if (b)
                return !1
        } else
            return !1;
        b = Y.parent().attr("id");
        Er("axZm_zoomInnerFade", b);
        d = d ? d : a.axZm.galleryFadeInAnm;
        if ((0 > c || 0 > g) && "SwipeHorz" != d && "SwipeVert" != d) {
            (f = a("#" + lb).css("backgroundColor")) && f != E && f != Ge || (f = "#FFF");
            h = 1;
            if (d = w(a.axZm.galleryInnerFadeCut))
                qg = !0,
                    h = 0.1;
            var k, l, m, n, f = {
                opacity: h,
                position: V,
                backgroundColor: f,
                zIndex: 1
            };
            if (0 > c) {
                var q = Ba((z - I) / 2);
                k = 0;
                l = z - q;
                d && (k = -q,
                    l = z + q);
                k = a("<div />").attr("id", "axZm_zoomInnFadeLft").css(f).css({
                    width: q,
                    height: y,
                    left: k
                });
                l = a("<div />").attr("id", "axZm_zoomInnFadeRgt").css(f).css({
                    width: q,
                    height: y,
                    left: l
                })
            }
            if (0 > g) {
                var u = Ba((y - W) / 2);
                m = 0;
                n = y - u;
                d && (m = -u,
                    n = y + u);
                m = a("<div />").attr("id", "axZm_zoomInnFadeTop").css(f).css({
                    width: z,
                    height: u,
                    top: m
                });
                n = a("<div />").attr("id", "axZm_zoomInnFadeBtm").css(f).css({
                    width: z,
                    height: u,
                    top: n
                })
            }
            a("<div />").attr("id", "axZm_zoomInnerFadeHelp").css({
                position: V,
                width: z,
                height: y,
                zIndex: 1
            }).append(k).append(l).append(m).append(n).appendTo("#" + b);
            d && (b = function () {
                qg = !1
            }
                ,
                f = a.axZm.galleryInnerFadeMotion || "swing",
                0 > c && (k[da]({
                    left: 0,
                    opacity: 1
                }, d, f),
                    l[da]({
                        left: z - q,
                        opacity: 1
                    }, d, f, b)),
                0 > g && (m[da]({
                    top: 0,
                    opacity: 1
                }, d, f),
                    n[da]({
                        top: y - u,
                        opacity: 1
                    }, d, f, b)))
        } else
            qg = !0,
                a("<div />").attr("id", "axZm_zoomInnerFadeHelp").css({
                    position: V,
                    width: z,
                    height: y
                }).appendTo("#" + b),
                x && !D.msie ? qg = !1 : setTimeout(function () {
                    qg = !1
                }, 30)
    }
    function Op(a, c) {
        Ae("Loading a new dataset over " + a + ' failed with the following query string:<br><b>"' + c + '"</b><br><br>No images were found.', "Error: " + a, !1, !1)
    }
    function Fr(b, c, d, f) {
        if (!a.axZm || !ta() || ha || sc())
            return !1;
        xc();
        K(f) || (f = function () { }
        );
        lc();
        Za(!1, !1, !0);
        a.axZm.breakTilesLoad = !0;
        var g = b;
        t(b) || (b += "&load360AjaxSet=1&zoomID=" + a.axZm.zoomID);
        var h = function () {
            a.axZm.fileBase = kb(".", a.axZm.zoomGA[a.axZm.zoomID].img);
            a.axZm.fileType = Oc(".", a.axZm.zoomGA[a.axZm.zoomID].img);
            K(c) && c();
            Ti();
            vd && (clearInterval(vd),
                vd = null);
            ud && (clearInterval(ud),
                ud = null);
            a.each("fImgLoaded zoomGalLoaded zoomGalHorLoaded zoomGalFullLoaded zoomInMoveLock zoomAR maxZ spinObjDyn spinObj spinObjAll spinObjAllMap spinPreloading spinPreloaded zoomOrder".split(" "), function (b, c) {
                a.axZm[c] = !1
            });
            Tf();
            ne = null;
            Fm();
            jf = {};
            Ze = Ra = null;
            ef = {};
            ef[a.axZm.zoomID] = Oi(!0);
            Jk();
            a.axZm.fsi && (a.axZm.sFSM = !0);
            ok(!0, !0);
            var b = ac(null, !0);
            pa(b, null, function () {
                Q.axZmEmpty(!0);
                a.axZm.breakTilesLoad = !1;
                Ra = null;
                Le(b);
                var c = function () {
                    var b = pb(1);
                    he(Yd(b.x1, b.y1, b.x2, b.y2), Kd, function () {
                        try {
                            delete a.axZm.zmData
                        } catch (b) { }
                        Sb("auto");
                        var c = setInterval(function () {
                            a.axZm.tilesLoaded && (clearInterval(c),
                                K(d) && d(),
                                gp(f))
                        }, 100)
                    }, !1, !0)
                };
                if (qa) {
                    var g = Rg();
                    pa(g, null, function (a) {
                        Da.attr("src", a || g);
                        c()
                    })
                } else
                    c()
            })
        };
        Ca && t(b) ? (a.extend(a.axZm, b),
            h()) : a.ajax({
                url: Mc,
                type: xa ? Vc : Wc,
                data: xa ? uc(b) : b,
                dataType: "json",
                cache: !1,
                success: function (b) {
                    b.noImages ? Op("loadAjax360Type", g) : b.ow != H || b.oh != F || mj(b.zoomGA) != a.axZm.numGA ? (fc("To use loadAjax360Type the 360s images have to be the same size"),
                        Pp(g, c, f)) : (a.extend(!0, a.axZm, b),
                            h())
                }
            })
    }
    function Pp(b, c, d) {
        var f;
        f = !a.axZm || !a.axZm.zoomGA || ga.getStatus() || fb || Qa || bb || ha || nb || Rb || sc() ? !1 : !0;
        if (!f)
            return !1;
        a.axZm.ajaxSetLoading = !0;
        K(c) || (c = function () { }
        );
        K(d) || (d = function () { }
        );
        lc();
        Za(!1, !0);
        var g = "window";
        a.axZm.fullScreenRel && (g = a.axZm.fullScreenRel);
        var h = !1;
        a.axZm.fsi && (h = !0);
        try {
            delete a.axZm.saveDim,
                delete a.axZm.zmData
        } catch (k) { }
        var l = b;
        t(b) || (b += "&loadZoomAjaxSet=1");
        X.userFunc = Ta(a.axZm.userFunc);
        X.ajaxSet = !0;
        Qp();
        var m = function () {
            Ti();
            a.axZm.zoomPrevID = !1;
            h && (a.axZm.fsi = !0);
            ta() && (a.axZm.spinPreloading = !0);
            a.axZm.zoomID && (xf(),
                Jk(!0),
                h ? Tl() : Qg(),
                ce(),
                Gg());
            a.fn.axZm({
                relCont: a.axZm.fullScreenRel,
                byBeforeStartPrivate: function () {
                    h && (a.axZm.sFSM = !0,
                        Ti(),
                        a.axZm.fullScreenRel = g,
                        tg(!0, !1, !0, !0));
                    c();
                    setTimeout(function () {
                        c = null
                    }, 100)
                },
                byLoadPrivate: function () {
                    d();
                    setTimeout(function () {
                        d = null
                    }, 100)
                },
                woFS: Fa && a.axZm.fsi ? "yes" : a.axZm.fsi ? !0 : !1,
                noOnLoad: !0
            })
        };
        a("#" + lb).addClass("axZm_loading");
        a.axZm.backRemoved = !1;
        ag({
            override: !1,
            getImg: !1
        }, function () {
            h && ld(!0);
            ce();
            mo();
            if (Ca && t(b))
                a.extend(a.axZm, b),
                    m();
            else {
                var c = null;
                a.axZm.zoomLoaderOnlyAjax && a.axZm.zoomLoaderEnable && (c = setTimeout(function () {
                    md(1, 1)
                }, 1E3));
                a.ajax({
                    url: Mc,
                    type: xa ? Vc : Wc,
                    data: xa ? uc(b) : b,
                    dataType: "script",
                    cache: !1,
                    complete: function () {
                        c && (clearTimeout(c),
                            c = null);
                        a.axZm.noImages ? (delete a.axZm.noImages,
                            Sc(!0),
                            bi(!0),
                            h && (Sb(),
                                a.axZm.fsi = !0),
                            Op("loadAjaxSet", l)) : m()
                    }
                })
            }
        })
    }
    function Tk(b) {
        if (a.axZm.zoomPrevID != a.axZm.zoomID && K(b)) {
            var c = {};
            c.zoomID = a.axZm.zoomID;
            c.smallImage = ac();
            a.axZm.pic && (c.path = a.axZm.pic);
            c.fileName = a.axZm.zoomAR[a.axZm.zoomID];
            b(c)
        }
    }
    function Rp(b, c, d) {
        var f;
        f = t(b) ? b.beh : b;
        var g = function () {
            ci();
            xf();
            Jk();
            a.axZm.zoomPrevID != a.axZm.zoomID && Qg();
            ce();
            Gg();
            var f = function () {
                K(d) && d();
                Tk(a.axZm.userFunc.onImageChangeEnd)
            };
            Lp(function () {
                Np(f, !1)
            }, b);
            K(c) && c();
            Tk(a.axZm.userFunc.onImageChange)
        }
            , h = a.axZm.galleryFadeOutSpeed;
        "none" == f && (h = 0);
        if (a.axZm.zoomPrevID == a.axZm.zoomID)
            return g();
        if ("none" != f && (a.axZm.galleryInnerFade || "SwipeHorz" == f || "SwipeVert" == f))
            return Sl(!1, !1, f),
                g();
        Y.fadeOut(h, function () {
            return g()
        })
    }
    function Mi(b) {
        a.axZm || (a.axZm = {});
        a.axZm.saveDim || (a.axZm.saveDim = []);
        a.axZm.saveDim[b] || (a.axZm.saveDim[b] = {})
    }
    function Fm() {
        a.axZm.zoomGA && (a.axZm.zoomAR = {},
            a.axZm.zoomReverse = {},
            a.each(a.axZm.zoomGA, function (b, c) {
                a.axZm.zoomAR[b] = c.img
            }),
            a.axZm.zoomReverse = Zn(a.axZm.zoomAR))
    }
    function an(b) {
        if (H > z || F > y) {
            if (b) {
                a("#axZm_zoomNaviTable").fadeTo(200, 1);
                if (!U())
                    return !1;
                a.axZm.mapForcedOff && Pf("on")
            }
            a.axZm.zoomSlider && a("#" + Kf).css({
                display: fa
            });
            return !0
        }
        b && (gm(),
            ke(),
            xm(),
            Wj(),
            ui(),
            a.axZm.naviRestoreBut && gb && (a("#axZm_zoomNavi100").attr("src", Ia("reset")).fadeTo(200, Xc),
                ob("axZm_zoomNavi100")),
            a.axZm.zoomSlider && a("#" + Kf).css({
                display: E
            }),
            qa && jc && a("#" + ka).css("display") != E && !$b && (a.axZm.mapForcedOff = !0,
                Pf("off")));
        return !1
    }
    function bn(b, c) {
        a.axZm.galleryScrollToCurrent && zd && zd.axZmThumbSlider("scrollTo", {
            noAnm: c ? !1 : !0,
            thumb: b,
            triggerClick: !1,
            highlight: !0,
            thumbPos: a.axZm.galleryOpt.posOnClick
        })
    }
    function cn(b, c) {
        Ad && Ad.axZmThumbSlider("scrollTo", {
            noAnm: c ? !1 : !0,
            thumb: b,
            triggerClick: !1,
            highlight: !0,
            thumbPos: a.axZm.galHorOpt.posOnClick
        })
    }
    function Jp(b, c) {
        a.axZm.galFullScrollCurrent && Bd && Bd.axZmThumbSlider("scrollTo", {
            noAnm: c ? !1 : !0,
            thumb: b,
            triggerClick: !1,
            highlight: !0,
            thumbPos: a.axZm.galFullOpt.posOnClick
        })
    }
    function Sp(b, c) {
        (Nb || ad && a.axZm.fsi) && bn(b, c);
        (Kb || Dc && a.axZm.fsi) && cn(b, c)
    }
    function Uk(b, c, d) {
        if (!a.axZm || ha || fb)
            return !1;
        var f = null
            , g = b
            , h = 0;
        T(f);
        ze();
        if (b)
            if ((b = vh(b)) || (h = 1),
                !a.axZm.zoomGA[b] || h)
                fc(g + " not found");
            else if (g = a.axZm.zoomGA[a.axZm.zoomID],
                h = a.axZm.zoomGA[b]) {
                clearTimeout(Ic);
                Ic = null;
                T(Gi);
                ga.cancel();
                T(me);
                T(Qd);
                var k = h.mk
                    , l = h.mf
                    , m = h.ma;
                if (!Ca && (k || l || m || !h.iw || !h.ih || g.ow != h.ow || g.oh != h.oh))
                    return rd(b, !1, !1, c, d);
                if (ta()) {
                    if (!a.axZm.spinPreloaded)
                        return !1;
                    Fi(!1);
                    bp();
                    pc(!1, !1, !1, !0)
                } else
                    lc(),
                        ok(!0),
                        M ? (Q.axZmEmpty(!0),
                            hd()) : Y.hide();
                Ui();
                Qb();
                dn();
                Ub();
                g = Tb(aa, b);
                Tk(a.axZm.userFunc.onImageChange);
                pa(g, null, function (g) {
                    Le(g);
                    Ye(b);
                    qa && ($a && Ne() ? Da.attr("src", a.axZm.spinObjMap[aa][b]) : Da.attr("src", g));
                    a.axZm.fileBase = kb(".", a.axZm.zoomGA[b].img);
                    a.axZm.fileType = Oc(".", a.axZm.zoomGA[b].img);
                    ta() && (se = !1,
                        ph(),
                        Ei(b));
                    f = setTimeout(function () {
                        re();
                        Sk();
                        jg();
                        Sp(b, 1);
                        K(c) && c();
                        K(d) && d();
                        Tk(a.axZm.userFunc.onImageChangeEnd)
                    }, ta() ? 1 : 30)
                })
            }
    }
    function rd(b, c, d, f, g, h) {
        if (U() && (!ba || h)) {
            if (!b || !a.axZm.zoomGA || ga.getStatus() || fb || Qa || bb || ha || nb || Rb || sc())
                return !d && b && a.axZm.zoomGA && !sc() && (T(en),
                    en = setTimeout(function () {
                        rd(b, c, d, f, g)
                    }, 100)),
                    !1;
            T(en);
            h = b;
            var k = !1;
            (b = vh(b)) || (k = 1);
            if (!a.axZm.zoomGA[b] || k)
                fc(h + " not found");
            else {
                fb = !0;
                var l = !1
                    , m = []
                    , n = parseInt(b);
                if (!a.axZm.zoomGA[n])
                    if (h = Zn(a.axZm.zoomAR),
                        0 < h[b])
                        n = h[b];
                    else
                        return fb = !1;
                var k = a.axZm.zoomGA[n]
                    , q = k.ow
                    , u = k.oh;
                h = k.iw;
                var r = k.ih
                    , v = k.mk
                    , p = k.ts
                    , s = k.mf
                    , J = k.ma;
                xd = 128 <= p ? p : a.axZm.tileSize;
                Wl = !1;
                k.ph && a.axZm.pic && (a.axZm.pic = k.ph);
                Uf();
                Sp(n, 1);
                Mi(n);
                a.axZm.lZmID = n;
                a.axZm.saveDim[n].zoomID = n;
                a.axZm.saveDim[n].smallImg = Zd(k.img, !0, !0);
                a.axZm.saveDim[n].ow = parseInt(q);
                a.axZm.saveDim[n].oh = parseInt(u);
                a.axZm.saveDim[n].fileType = Oc(".", a.axZm.zoomGA[n].img);
                a.axZm.saveDim[n].fileBase = kb(".", a.axZm.zoomGA[n].img);
                a.axZm.saveDim[n].iw || (a.axZm.saveDim[n].iw = parseInt(h));
                a.axZm.saveDim[n].ih || (a.axZm.saveDim[n].ih = parseInt(r));
                void 0 === a.axZm.saveDim[n].mf && (a.axZm.saveDim[n].mf = s);
                void 0 === a.axZm.saveDim[n].ma && (a.axZm.saveDim[n].ma = J);
                a.axZm.saveDim[n].iw && a.axZm.saveDim[n].ih || (m.push("initial"),
                    l = !0);
                !0 === a.axZm.saveDim[n].mf && (m.push("map"),
                    l = !0);
                !Ca || a.axZm.saveDim[n].iw && a.axZm.saveDim[n].ih || (k = wd(w(q), w(u), t(A) ? A.boxW : z, t(A) ? A.boxH : y),
                    h = k.w,
                    r = k.h,
                    a.axZm.saveDim[n].iw = h,
                    a.axZm.saveDim[n].ih = r,
                    l = !1);
                Ca && Mc && (a.axZm.saveDim[n].mf || a.axZm.saveDim[n].ma) && (l = !0);
                ie = !1;
                v && !a.axZm.saveDim[n].pyr && (l = !0,
                    a.axZm.saveDim[n].pyrError = !1,
                    m.push("tiles"),
                    Ca || (a.axZm.pyrDialog && "tL" == v ? a.fn.axZm.zoomAlert("Image tiles will be generated for the first time. Depending on image size, server performance and load this can last a while.", "Please wait...", "Note: please refer to instruction on how to switch off this dialog...", !0) : a.axZm.gPyramidDialog && "gP" == v && a.fn.axZm.zoomAlert("Pyramid images will be generated for the first time. This can last a couple seconds.", "Please wait...", "Note: please refer to instruction on how to switch off this dialog...", !0)));
                var x = function () {
                    a.axZm.zoomPrevID = a.axZm.zoomID;
                    a.axZm.zoomID = a.axZm.lZmID;
                    var b = a.axZm.saveDim[a.axZm.lZmID];
                    a.axZm.smallImg = b.smallImg;
                    a.axZm.ow = b.ow;
                    a.axZm.oh = b.oh;
                    H = a.axZm.ow;
                    F = a.axZm.oh;
                    a.axZm.iw = b.iw;
                    a.axZm.ih = b.ih;
                    I = a.axZm.iw;
                    W = a.axZm.ih;
                    a.axZm.fsi && (Vk(!1, !1, I, W, !0),
                        wd(H, F, z, y, !0),
                        xf());
                    a.axZm.fileType = b.fileType;
                    a.axZm.fileBase = b.fileBase;
                    Ui();
                    dn();
                    Qb();
                    Ub();
                    Rp(c, f, g);
                    ai()
                };
                if (typeof on_image_galery_change === 'function') {
                    on_image_galery_change(b);
                }
                ag({
                    override: !1,
                    getImg: l,
                    beh: c
                }, function () {
                    ce();
                    if (l) {
                        var b = "setHW=1&zoomID=" + a.axZm.lZmID;
                        Ca && (b += "&img=" + a.axZm.zoomGA[n].img,
                            b += "&mf=" + a.axZm.saveDim[n].mf,
                            b += "&mk=" + v,
                            b += "&ma=" + a.axZm.saveDim[n].ma,
                            a.axZm.saveDim[n].mf = !1,
                            a.axZm.saveDim[n].ma = !1);
                        a.axZm.parToPass && (b += "&" + a.axZm.parToPass);
                        N("onImageProcessStart", m);
                        "none" != c && md(1, 1);
                        a.ajax({
                            url: Mc,
                            type: xa ? Vc : Wc,
                            data: xa ? uc(b) : b,
                            dataType: Ca ? "json" : "html",
                            timeout: 72E4,
                            cache: !1,
                            success: function (b) {
                                Ca || (a("#axZm_zoomOpr").html(b),
                                    a.axZm.zoomGA[n].iw = a.axZm.iw,
                                    a.axZm.zoomGA[n].ih = a.axZm.ih,
                                    a.axZm.zoomGA[n].mk = !1,
                                    a.axZm.zoomGA[n].mf = !1)
                            },
                            complete: function () {
                                a: {
                                    var b = a.axZm.lZmID;
                                    if (Ca)
                                        a.axZm.iw = a.axZm.saveDim[b].iw,
                                            a.axZm.ih = a.axZm.saveDim[b].ih;
                                    else {
                                        if (!a.axZm.iw || !a.axZm.ih) {
                                            Sc(!0);
                                            fb = !1;
                                            fn || (fn = !0,
                                                rd(a.axZm.zoomID));
                                            break a
                                        }
                                        fn = !1
                                    }
                                    I = a.axZm.iw;
                                    W = a.axZm.ih;
                                    a.axZm.zoomPrevID = a.axZm.zoomID;
                                    a.axZm.zoomID = a.axZm.lZmID;
                                    a.axZm.smallImg = a.axZm.saveDim[b].smallImg;
                                    a.axZm.ow = a.axZm.saveDim[b].ow;
                                    a.axZm.oh = a.axZm.saveDim[b].oh;
                                    H = a.axZm.ow;
                                    F = a.axZm.oh;
                                    a.axZm.fileType = a.axZm.saveDim[b].fileType;
                                    a.axZm.fileBase = a.axZm.saveDim[b].fileBase;
                                    a.axZm.saveDim[b].iw = I;
                                    a.axZm.saveDim[b].ih = W;
                                    a.axZm.saveDim[b].pyrError || (a.axZm.saveDim[b].pyr = "done");
                                    a.axZm.saveDim[b].mf = !1;
                                    a.axZm.fsi && (Vk(!1, !1, I, W, !0),
                                        wd(H, F, z, y, !0),
                                        xf());
                                    Ui();
                                    dn();
                                    Qb();
                                    Ub();
                                    Rp(c, f, g);
                                    ai()
                                }
                                N("onImageProcessEnd", m)
                            }
                        })
                    } else
                        x()
                })
            }
        }
    }
    function Tp(b, c) {
        if (!a.axZm.zoomGA)
            return !1;
        var d = {}
            , f = 1;
        a.each(a.axZm.zoomGA, function (g) {
            var k = !0;
            "init" != b || a.axZm.zoomGA[g].iw || (k = !1);
            k && ("init" == b ? (g = a.axZm.zoomGA[g].img,
                k = Zd(g, !0, !1, !1, !1),
                c ? (d[f] = k,
                    f++) : pa(k),
                $a && qa && (c ? (d[f] = Rg(g),
                    f++) : pa(Rg(g)))) : Gr(!1, g, b, !0))
        });
        if (!tc(d)) {
            var g = function (a) {
                d[a] && pa(d[a], !1, function () {
                    setTimeout(function () {
                        g(a + 1)
                    }, 0)
                })
            };
            g(1)
        }
    }
    function Wk(b, c) {
        var d = b.data("mt");
        if (d && 100 > za(1) - d)
            return !1;
        b.data("mt", za(1));
        ta() ? (lc(),
            xh(w(c))) : (lc(),
                a.axZm.gallerySwitchQuick ? Uk(w(c)) : rd(w(c)))
    }
    function Gr(b, c, d, f) {
        var g = null;
        b && (g = a("#" + b + c));
        if (!a.axZm.galleryNoThumbs) {
            if ("horz" == d && a.axZm.galleryHor)
                b = a.axZm.galleryHor;
            else if ("full" == d && a.axZm.galleryFull)
                b = a.axZm.galleryFull;
            else if ("vert" == d)
                b = a.axZm.gallery;
            else
                return;
            b += Db(a.axZm.zoomGA[c].img);
            var h = On(b + ao(a.axZm.zoomGA[c].img, d));
            pa(h, null, function (a) {
                f || g.css("backgroundImage", "url(" + (a || h) + ")")
            })
        }
        f || g && g.unbind("click.az").bind("click.az", function () {
            Wk(a(this), c)
        })
    }
    function gn(b, c, d) {
        if (!a.axZm.zoomGA || !Nb && !d || a.axZm.zoomGalLoaded && !b)
            return !1;
        a.axZm.zoomGalLoaded = !0;
        ze();
        var f = a.axZm.galleryNoThumbs
            , g = a("<ul />");
        c = !1;
        var h = null
            , k = Ta(a.axZm.zoomGA);
        a.axZm.cueFrames && (c = a.axZm.cueFrames.split(",")) && (k = $n(k, c));
        var l = function () {
            if (a.axZm.fImgLoaded || b) {
                T(h);
                h = null;
                zd && zd.axZmThumbSlider("kill");
                a("#" + zh).axZmEmpty(!0);
                zd = a("<div />").attr("id", "axZm_zoomInnerGal").css({
                    height: "100%",
                    width: "100%",
                    position: "relative"
                });
                a.each(k, function (b, c) {
                    var d;
                    d = a("<li />").attr("id", "axZm_zoomGalImg_" + b).addClass("axZm_loadingThumb").bind("click.az", function () {
                        Wk(a(this), b)
                    }).bind(gd("az"), function () {
                        Zj(!1, b)
                    }).bind(Be("az"), function () {
                        bg()
                    });
                    var h = a("<img>").appendTo(d);
                    a("<div />").addClass("axZmThumbSlider_description").css("display", a.axZm.galleryThumbDescr ? "block" : "none").attr("id", "axZm_zoomGalDescr_" + b).html(c.tD || " ").appendTo(d);
                    d.appendTo(g);
                    d = f ? wl(c.ph, c.img, a.axZm.galPicX, a.axZm.galPicY) : Eg(b, "vert");
                    vl(h, d)
                });
                var c = a.extend(!0, {}, a.axZm.galleryOpt, {
                    orientation: "vertical",
                    firstThumb: a.axZm.zoomID
                });
                zd.append(g).appendTo("#" + zh).axZmThumbSlider(c);
                !mc || "top" != pd && "bottom" != pd || a("#" + Zc).css({
                    visibility: "visible"
                });
                xp();
                setTimeout(function () {
                    N("onVertGalLoaded")
                }, 50)
            } else
                T(h),
                    h = setTimeout(function () {
                        l()
                    }, 100)
        };
        l()
    }
    function hn(b, c, d) {
        if (!a.axZm.zoomGA || !Kb && !d || a.axZm.zoomGalHorLoaded && !b)
            return !1;
        a.axZm.zoomGalHorLoaded = !0;
        ze();
        var f = Ta(a.axZm.zoomGA)
            , g = a("<ul />")
            , h = null
            , k = a.axZm.galleryNoThumbs;
        Ad && Ad.axZmThumbSlider("kill");
        Ad = a("#" + Rm);
        a.axZm.cueFrames && (c = a.axZm.cueFrames.split(",")) && (f = $n(f, c));
        var l = function () {
            if (a.axZm.fImgLoaded || b) {
                T(h);
                h = null;
                a.each(f, function (b, c) {
                    var d;
                    d = a("<li />").addClass("axZm_loadingThumb").attr("id", "axZm_zoomHorGalImg_" + b).bind("click.az", function () {
                        Wk(a(this), b)
                    }).bind(gd("az"), function () {
                        Zj(!1, b)
                    }).bind(Be("az"), function () {
                        bg()
                    });
                    var f = a("<img>").appendTo(d);
                    a("<div />").addClass("axZmThumbSlider_description").css("display", a.axZm.galHorThumbDescr ? "block" : "none").attr("id", "axZm_zoomHorGalDescr_" + b).html(c.tD || " ").appendTo(d);
                    d.appendTo(g);
                    d = k ? wl(c.ph, c.img, a.axZm.galHorPicX, a.axZm.galHorPicY) : Eg(b, "horz");
                    vl(f, d)
                });
                var c = a.extend(!0, {}, a.axZm.galHorOpt, {
                    orientation: "horizontal",
                    firstThumb: a.axZm.zoomID
                });
                Ad.append(g).axZmThumbSlider(c);
                setTimeout(function () {
                    N("onHorGalLoaded")
                }, 50)
            } else
                T(h),
                    h = setTimeout(function () {
                        l()
                    }, 100)
        };
        l()
    }
    function Ar(b) {
        if (!a.axZm.zoomGA)
            return !1;
        if (!Ud || a.axZm.zoomGalFullLoaded && !b)
            return !0;
        a.axZm.zoomGalFullLoaded = !0;
        ze();
        Bd && Bd.axZmThumbSlider("kill");
        a("#" + pg).axZmEmpty(!0);
        Bd = a("<div />").attr("id", Up).addClass(Up);
        b = a.extend(!0, {}, a.axZm.galFullOpt);
        var c = a("<ul />");
        a.each(a.axZm.zoomGA, function (b, f) {
            var g, h = w(b), k = a("<li />").addClass("axZm_loadingThumb").attr("id", "axZm_zoomFullGalImg_" + b).bind("click.az", function () {
                Wk(a(this), b)
            }), l = a("<img>").appendTo(k);
            a.axZm.galFullTooltip && k.bind(gd("az"), function () {
                var b = a.axZm.zoomGA[h].fD;
                if (b) {
                    var c = a("#" + Gh)
                        , d = a.axZm.galFullTooltipOffset
                        , f = a.axZm.galFullTooltipTransp
                        , g = a.axZm.galFullTooltipSpeed
                        , l = w(c.css("width"))
                        , p = w(c.css("height"));
                    w(c.css("zIndex"));
                    var c = w(a("#" + pg).css("top"))
                        , s = k.position()
                        , r = w(k.css("marginLeft"))
                        , t = w(k.css("marginTop"))
                        , x = w(k.css("height"))
                        , z = w(k.css("width"))
                        , y = w(k.css("borderLeftWidth")) + w(k.css("borderRightWidth"))
                        , r = s.left + r
                        , t = s.top + t + x + 2 * y + d - (ae() ? 2 * y : 0)
                        , b = a("<div id='axZm_tooltip_" + h + "' class='axZm_zoomFullGalleryTooltip' style='left: +" + r + "px; top: +" + t + "px'><div class='axZm_zoomFullGalleryTooltipText'>" + b + "</div></div>").appendTo(Bd)
                        , x = w(b.css("height"))
                        , A = w(b.css("width"));
                    r + A > l - 30 && (r = s.left + z - A + 2 * y - (ae() ? 2 * y : 0),
                        b.css({
                            left: r
                        }));
                    t + c + x > p && (t = s.top - x - d,
                        b.css({
                            top: t
                        }));
                    "msie" != D.name ? b.css({
                        display: fa,
                        opacity: 0
                    }).fadeTo(g, f) : b.css({
                        display: fa
                    })
                }
            }).bind(Be("az"), function () {
                a.axZm.zoomGA[h].fD && a("#axZm_tooltip_" + h).axZmRemove()
            });
            a("<div />").addClass("axZmThumbSlider_description").css("display", a.axZm.galFullThumbDescr ? "block" : "none").attr("id", "axZm_zoomFullGalDescr_" + b).html(f.tD || " ").appendTo(k);
            k.appendTo(c);
            g = a.axZm.galleryNoThumbs ? wl(f.ph, f.img, a.axZm.galFullPicX, a.axZm.galFullPicY) : Eg(b, "full");
            vl(l, g)
        });
        a("#" + pg).append(Bd.append(c));
        Bd.axZmThumbSlider(b)
    }
    function Kj() {
        var a = {};
        a[ia("user-select")] = E;
        return a
    }
    function Bf(b, c) {
        b instanceof jQuery || (b = a("#" + b));
        b.data("aZmNs") || (zg() && b.attr("id") == Vh && (c = !0),
            b.data("aZmNs", 1).unbind(Ga + " selectstart").bind((c ? "" : Ga + " ") + "selectstart", function (a) {
                return !1
            }).attr("unselectable", "on").css(Kj()))
    }
    function Pc(b) {
        b instanceof jQuery || (b = a(b));
        b.data("aZmNcM") || (zg() && b.attr("id") == a.axZm.overLayer ? b.data("aZmNcM", 1) : b.data("aZmNcM", 1).unbind("contextmenu").bind("contextmenu", function (a) {
            return !1
        }))
    }
    function Vp() {
        qa && Bf(Nf);
        mc && Bf(Zc);
        Bf(lb);
        Bf(Xk);
        Bf(sb);
        Pc("#" + sb);
        Pc("#" + lb);
        Bf(S);
        if (!a.axZm.visualConf) {
            var b = a("#" + oc);
            b.data("aZmWL") || b.data("aZmWL", 1).axZmWheel(function (b, d) {
                if (!a.axZm.mouseScrollEnable && !rh)
                    return b.preventDefault(),
                        !1
            })
        }
    }
    function Hr() {
        if (!0 === a.axZm.layVertCenter) {
            var b = parseInt(a("#" + oc).css("height"))
                , c = parseInt(Kc(!0));
            c > b && (b = Aa((c - b) / 2),
                a("#axZm_zoomTopMargin").css("height", b))
        }
    }
    function Yl() {
        var a = !1;
        try {
            a = window[Wp][Ac][$f]
        } catch (c) {
            a = !0
        }
        return a
    }
    function Yk(a, c) {
        for (var d = 0, f = a.split("."), g = c.split("."), h = Math.max(f.length, g.length), k = 0; k < h; k++) {
            var l = k < f.length ? parseInt(f[k], 10) : 0
                , m = k < g.length ? parseInt(g[k], 10) : 0;
            isNaN(l) && (l = 0);
            isNaN(m) && (m = 0);
            if (l != m) {
                d = l > m ? 1 : -1;
                break
            }
        }
        return d
    }
    function mk() {
        return window != window[Wp] ? !0 : !1
    }
    function jn(b, c) {
        var d = document.createElement("link");
        d.setAttribute("type", "text/css");
        d.setAttribute("rel", "stylesheet");
        d.setAttribute("href", b);
        c && d.setAttribute("name", c);
        a("head").get(0).appendChild(d)
    }
    function kn(b, c) {
        var d = b || (a.axZm && a.axZm.themeCss ? a.axZm.themeCss : null)
            , f = c || (a.axZm && a.axZm.js ? a.axZm.js : null);
        f && "/" != f.slice(-1) && (f += "/");
        return b && -1 != b.indexOf("/") ? b : f && d ? f + "themes/" + d + "/axZm_" + d + ".css" : !1
    }
    function Zk(b, c) {
        a.axZmJsL || (a.axZmJsL = {});
        if (b && a.axZmJsL.theme && a.axZmJsL.theme != b) {
            a("link[name=AJAX-ZOOM-THEME-" + kb(".", Oc("/", a.axZmJsL.theme)) + "]").prop("disabled", !0);
            var d = a("link[name=AJAX-ZOOM-THEME-" + kb(".", Oc("/", b)) + "]");
            if (0 < d.length) {
                d.prop("disabled", !1);
                a.axZmJsL.theme = b;
                return
            }
            c = 1
        }
        if (c || !a.axZmJsL.theme) {
            if (!b || b && -1 == b.indexOf("/"))
                b = kn(b || !1);
            if (b) {
                a.axZmJsL.theme = b;
                if (!(d = c)) {
                    for (var d = document.styleSheets, f = !1, g = 0; g < d.length; g++) {
                        var h = d[g].href;
                        if (h && -1 != h.indexOf("axZm/themes/")) {
                            f = !0;
                            break
                        }
                    }
                    d = !f
                }
                d && jn(b, "AJAX-ZOOM-THEME-" + kb(".", Oc("/", b)))
            }
        }
    }
    function em(b) {
        setTimeout(function () {
            if (od && 0 == b / 5 % 1) {
                var c = a("#" + gc + " > #axZm_" + Xg)
                    , d = a(od).prop(Xp);
                if (U() && !c.length || U() && d != c.prop(Xp))
                    Vi(1),
                        a("#" + lb + ", #zFsO, #" + Xk).axZmRemove()
            }
        }, 1001)
    }
    function ln(a, c, d) {
        c = c || function () { }
            ;
        var f = document.createElement("script");
        f.setAttribute("type", "text/javascript");
        f.setAttribute("src", a);
        a = document.getElementsByTagName("head")[0];
        f.readyState ? f.onreadystatechange = function () {
            if ("complete" == f.readyState || "loaded" == f.readyState)
                f.onreadystatechange = null,
                    c()
        }
            : f.onload = function () {
                c()
            }
            ;
        K(d) && (f.onerror = d);
        a && a.appendChild(f)
    }
    function Ir() {
        if (a.axZm.jsDone || !1 === a.axZm.jsDynLoad)
            a.axZm.jsDone = !0;
        else {
            var b = a.axZm.js
                , c = ("https:" == window.location.protocol ? "https" : "http") + "://ajax.googleapis.com/ajax/libs/jqueryui/"
                , d = !1
                , f = !1
                , g = !1
                , h = {}
                , k = {}
                , l = {}
                , m = a.axZm.jsMin
                , n = a.axZm.jsUiVer || "1.8.24"
                , q = a.axZm.jsUiTheme || "smoothness"
                , u = Ta(a.axZm.pluginsJsMap)
                , r = Ta(a.axZm.pluginsCssMap)
                , v = a().jquery
                , p = function () {
                    if (K(a.widget) && a.ui && K(a.ui.mouse) && a.ui.position && K(a.ui.draggable) && K(a.ui.slider) && a.effects && K(a.effects.save))
                        return !0
                };
            if (void 0 == b)
                a.axZm.errLic = 1;
            else {
                a.axZmJsL || (a.axZmJsL = {});
                a.axZm.themeCss && Zk(vc(r.themeCss) || kn());
                if (a.ui && t(a.ui)) {
                    var s = Yk(a.ui.version, n);
                    -1 == s ? d = !0 : 1 == s && (f = !0,
                        n = a.ui.version,
                        g = 1 == w(n) && !p())
                }
                a.axZm.polyfill && !window.axZmPolyfill && 0 <= Yk(v, "1.8") && 3 > w(v) && (window.axZmPolyfill = !0,
                    h.polyfill = vc(u.polyfill) || b + "plugins/jquery.requestAnimationFrame.js",
                    l.polyfill = function () {
                        return !1
                    }
                );
                l.uiCore = function () {
                    return !0
                }
                    ;
                a.axZm.jsUiSuppressJS || (f ? g && (h.uiCore = c + n + "/jquery-ui.js",
                    l.uiCore = function () {
                        return !1
                    }
                ) : d || a.axZm.jsUiAll ? (h.uiCore = vc(u.uiAll) || b + "plugins/jquery.ui/js/jquery-ui-" + n + ".custom.js",
                    l.uiCore = function () {
                        return !1
                    }
                ) : (h.uiCore = vc(u.uiAxZm) || b + "plugins/jquery.ui/js/jquery-ui-" + n + ".axZm.js",
                    l.uiCore = p));
                if (Dc || Kb || Nb || ad || Ud)
                    h.axZmThumbSlider = vc(u.axZmThumbSlider) || b + "extensions/axZmThumbSlider/lib/jquery.axZm.thumbSlider.js",
                        l.axZmThumbSlider = function () {
                            return K(a.fn.axZmThumbSlider)
                        }
                        ,
                        k.axZmThumbSlider = vc(r.axZmThumbSlider) || b + "extensions/axZmThumbSlider/skins/" + (a.axZm.thumbSliderTheme || "default") + "/jquery.axZm.thumbSlider.css";
                a.migrateVersion || (0 <= Yk(v, "1.9") && 3 > w(a.fn.jquery) ? (h.migrate = vc(u.migrate) || b + "plugins/jquery-migrate-1.4.1.js",
                    l.migrate = function () {
                        return !1
                    }
                ) : !a.migrateVersion && 3 <= w(v) && (h.migrate = vc(u.migrate) || b + "plugins/jquery-migrate-3.js",
                    l.migrate = function () {
                        return !1
                    }
                ),
                    a.migrateMute = !0);
                u = "plugins/jquery.ui/themes/" + q + "/jquery.ui.";
                a.axZm.jsUiSuppressCSS || (f ? g && (k.uiAll = c + n + "/themes/smoothness/jquery-ui.css") : d || a.axZm.jsUiAll ? k.uiAll = vc(r.uiAll) || b + "plugins/jquery.ui/themes/" + q + "/jquery-ui.css" : (k.uiCore = vc(r.uiCore) || b + u + "core.css",
                    k.uiSlider = vc(r.uiSlider) || b + u + "slider.css",
                    k.uiTheme = vc(r.uiTheme) || b + u + "theme.css"));
                for (var J, x = {}, c = "", f = document.styleSheets, n = 0; n < f.length; n++)
                    f[n].href && (J = f[n].href.split("/").reverse(),
                        c = J[0],
                        c = c.split("?"),
                        x[c[0]] = f[n].href);
                a.each(k, function (b, c) {
                    a.axZmJsL[b] || (J = k[b].split("/").reverse(),
                        x[J[0]] || jn(k[b]))
                });
                b = vc(r.customCss) || (a.axZm[Yp] || b) + "styles/" + a.axZm.buttonSet + "/style.css";
                a.axZmJsL.customCss || (a.axZmJsL.customCss = !0,
                    jn(b));
                var y = 0
                    , z = 0;
                a.each(h, function (b, c) {
                    l[b]() || a.axZmJsL[b] || y++
                });
                var A = function () {
                    z++;
                    z == y && U() && (a.axZm.jsDone = !0)
                }
                    , B = function () {
                        a.each(h, function (b, c) {
                            if (!l[b]() && !a.axZmJsL[b]) {
                                var d = c;
                                !0 === m && "axZmThumbSlider" != b && (d = kb(".", d) + ".min.js");
                                ln(d, A)
                            }
                            a.axZmJsL[b] = !0
                        })
                    };
                d || a.axZm.jsUiAll || g || l.uiCore() ? B() : (d = h.uiCore,
                    !0 === m && (d = kb(".", d) + ".min.js"),
                    a.axZmJsL.uiCore = !0,
                    ln(d, function () {
                        A();
                        setTimeout(function () {
                            B()
                        }, 50)
                    }));
                0 == y && (a.axZm.jsDone = !0)
            }
        }
    }
    function mn() {
        zd && (zd.axZmThumbSlider("kill"),
            zd = null);
        Ad && (Ad.axZmThumbSlider("kill"),
            Ad = null);
        Bd && (Bd.axZmThumbSlider("kill"),
            Bd = null)
    }
    function Vi(b) {
        if (a.axZm && (kf(!0),
            Ze = null,
            rh = !1,
            mn(),
            a("#" + oc).axZmRemove(!0),
            a("#zFsO").axZmRemove(!0),
            a.axZmL || (a.axZmL = {}),
            fb = sg = !1,
            b)) {
            a("#" + rg).axZmRemove(!0);
            a.axZm = null;
            try {
                delete a.axZm
            } catch (c) {
                return !1
            }
        }
    }
    function Mp(b, c, d) {
        if (!U())
            return !1;
        var f = document.createElement("canvas");
        if (f.getContext && f.getContext("2d")) {
            f.width = I;
            f.height = W;
            var f = f.getContext("2d")
                , g = new Image;
            c = Eg(c ? c : a.axZm.zoomID, "init");
            if (!c)
                return !1;
            g.src = c;
            f.drawImage(g, 0, 0);
            c = f.getImageData(0, 0, 1, 1).data;
            if (c = 255 < c[0] || 255 < c[1] || 255 < c[2] ? !1 : (c[0] << 16 | c[1] << 8 | c[2]).toString(16))
                return c = "#" + c,
                    b && (a("#" + lb).css({
                        backgroundColor: c
                    }),
                        a("div", "#axZm_zoomInnerFadeHelp").css({
                            backgroundColor: c
                        })),
                    K(d) ? d(c) : c
        } else
            c = "getBackColor=1&zoomID=" + (c ? c : a.axZm.zoomID),
                a.axZm.parToPass && (c += "&" + lj()),
                a.ajax({
                    url: Mc,
                    type: xa ? Vc : Wc,
                    data: xa ? uc(c) : c,
                    dataType: "html",
                    cache: !1,
                    complete: function (c) {
                        c = c.responseText;
                        (c = yb("srgb", "rgb", c)) && b && a("#" + lb).css({
                            backgroundColor: c
                        });
                        return K(d) ? d(c) : c
                    }
                })
    }
    function Zp(b) {
        var c = bo()
            , d = a.extend({
                opt: {},
                path: c ? c : "/lib/axZm/",
                postMode: !1,
                apiFullscreen: null,
                parameter: "",
                divID: ""
            }, b);
        xa = d.postMode ? !0 : !1;
        var f = d.path + "zoomLoad.html"
            , g = "zoomLoadAjax=1&" + d.parameter;
        Vi();
        a.axZmL = a.ajax({
            url: f,
            type: xa ? Vc : Wc,
            data: xa ? uc(g) : g,
            dataType: "html",
            cache: !1,
            success: function (b) {
                b && a("#" + d.divID).html(b);
                d.opt.relCont && (window.aZrelPathError || window.aZ3dError) && a("#" + d.opt.relCont).html(b);
                b && setTimeout(function () {
                    "boolean" == a.type(d.apiFullscreen) && (a.axZm.fullScreenApi = d.apiFullscreen,
                        Fa = null);
                    a.fn.axZm(d.opt)
                }, 1)
            },
            error: function (b) {
                var c = b.status;
                b = b.statusText;
                var l = "An error " + c + " (" + b + ") was returned from the server! ";
                403 == c || 500 == c ? (l = "This means that the file /axZm/zoomLoad.php encountered an error while processing. Possible reasons are: <ul>",
                    -1 != g.indexOf("./") && (l += "<li>.htaccess rule does not allow to pass relative paths (" + g + ") over query string, try with absolute path. </li>"),
                    l += "<li>Ioncube loader is not installed properly or is not running. </li><li>You have chmod /axZm directory and/or php files in it to some high value, so they are not executed because of server security settings. </li>",
                    500 == c && (l += "<li>You have made an error while editing the PHP files. </li>",
                        l += "<li>Your server does not have enough RAM to generate the image tiles. </li>"),
                    l += "</ul>",
                    l += "Found a different reason? Please report it to AJAX-ZOOM support. If nothing else helps please contact the support as well.") : l = 404 == c ? "An error " + c + " (" + b + ") was returned from the server! Please make sure that ajaxZoom.path (" + f + ') the path to "/axZm" directory is set properly!' : l + "Please contact AJAX-ZOOM support!";
                a.axZm && !a.axZm.noErr ? (c = '<div style="min-width: 300px; padding: 10px; font-size: 14px; background-color: #FFFFFF; color: #000000">' + l + "</div>",
                    a("#" + zb).length ? a("#" + zb).append(c) : a("#" + d.divID).html(c)) : fc(a(l).text())
            }
        })
    }
    function Jr() {
        if (!a.axZm.jFixed) {
            a.axZm.jFixed = !0;
            var b = parseInt(yb(".", "", jQuery.fn.jquery));
            142 >= b ? jQuery.fx.prototype.cur = function (a) {
                return null == this.elem[this.prop] || this.elem.style && null != this.elem.style[this.prop] ? (a = parseFloat(jQuery.css(this.elem, this.prop, a))) && -9E5 < a ? a : parseFloat(jQuery.curCSS(this.elem, this.prop)) || 0 : this.elem[this.prop]
            }
                : 160 > b && (jQuery.fx.prototype.cur = function () {
                    if (null != this.elem[this.prop] && (!this.elem.style || null == this.elem.style[this.prop]))
                        return this.elem[this.prop];
                    var a = parseFloat(jQuery.css(this.elem, this.prop));
                    return a && -9E5 < a ? a : 0
                }
                )
        }
    }
    function nn() {
        var b, c, d;
        if (!D) {
            var f;
            b = window.navigator.userAgent;
            b = b.toLowerCase();
            f = /(opr)[\/]([\w.]+)/.exec(b) || /(edge)[ \/]([\w.]+)/.exec(b) || /(chrome)[ \/]([\w.]+)/.exec(b) || /(version)[ \/]([\w.]+).*(safari)[ \/]([\w.]+)/.exec(b) || /(webkit)[ \/]([\w.]+)/.exec(b) || /(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b) || /(msie) ([\w.]+)/.exec(b) || 0 <= b.indexOf("trident") && /(rv)(?::| )([\w.]+)/.exec(b) || 0 > b.indexOf("compatible") && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b) || [];
            d = /(ipad)/.exec(b) || /(iphone)/.exec(b) || /(android)/.exec(b) || /(windows phone)/.exec(b) || /(win)/.exec(b) || /(mac)/.exec(b) || /(linux)/.exec(b) || /(cros)/i.exec(b) || [];
            b = f[3] || f[1] || "";
            c = f[2] || "0";
            d = d[0] || "";
            f = {};
            b && (f[b] = !0,
                f.version = c,
                f.versionNumber = parseInt(c));
            d && (f[d] = !0);
            if (f.android || f.ipad || f.iphone || f["windows phone"])
                f.mobile = !0;
            if (f.cros || f.mac || f.linux || f.win)
                f.desktop = !0;
            if (f.chrome || f.opr || f.safari)
                f.webkit = !0;
            if (f.rv || f.edge)
                b = "msie",
                    f.msie = !0;
            f.edge && (f.edge = !0);
            f.opr && (b = "opera",
                f.opera = !0);
            f.safari && f.android && (b = "android",
                f.android = !0);
            f.name = b;
            f.platform = d;
            f.msie && -1 != navigator.userAgent.indexOf("Trident/5.0") && (f.versionNumber = 9);
            f.mozilla && f.msie && delete f.mozilla;
            f.chrome && f.msie && delete f.chrome;
            a.support || (a.support = {});
            a.support.boxModel = "CSS1Compat" === document.compatMode;
            var g = "transition";
            b = !1;
            c = ["Webkit", "Moz", "ms", "O"];
            d = document.createElement("div");
            var h = null
                , g = g.toLowerCase();
            d.style[g] && (b = !0);
            if (!1 === b)
                for (h = sf(g),
                    g = 0; g < c.length; g++)
                    if (void 0 !== d.style[c[g] + h]) {
                        b = !0;
                        break
                    }
            jj = b;
            a: {
                b = document.createElement("div");
                c = {
                    transition: "transitionend",
                    WebkitTransition: "webkitTransitionEnd",
                    MozTransition: "transitionend",
                    OTransition: "oTransitionEnd otransitionend",
                    MsTransition: "msTransitionEnd"
                };
                for (var k in c)
                    if (void 0 !== b.style[k]) {
                        nk = c[k];
                        break a
                    }
                nk = void 0
            }
            if (f.msie && -1 != navigator.userAgent.toLowerCase().indexOf("windows") && -1 == navigator.userAgent.toLowerCase().indexOf("windows phone") || f.mozilla || "android" == f.name)
                jj = !1;
            ca = !0;
            if (f.msie && 11 > f.versionNumber || "android" == f.name)
                ca = !1;
            "android" == f.name && (Bp = !1);
            D = f;
            D.safari && D.mac && (Dl = !0)
        }
    }
    function Kr() {
        if (t(a.ui) && a.ui.mouse && "ontouchend" in document) {
            var b = a.ui.mouse.prototype, c = b._mouseInit, d, f = function (a, b) {
                if (!(1 < a.originalEvent.touches.length)) {
                    a.preventDefault();
                    var c = a.originalEvent.changedTouches[0]
                        , d = document.createEvent("MouseEvents");
                    d.initMouseEvent(b, !0, !0, window, 1, c.screenX, c.screenY, c.clientX, c.clientY, !1, !1, !1, !1, 0, null);
                    a.target.dispatchEvent(d)
                }
            };
            b._touchStart = function (a) {
                !d && this._mouseCapture(a.originalEvent.changedTouches[0]) && (d = !0,
                    this._touchMoved = !1,
                    f(a, "mouseover"),
                    f(a, "mousemove"),
                    f(a, "mousedown"))
            }
                ;
            b._touchMove = function (a) {
                d && (this._touchMoved = !0,
                    f(a, "mousemove"))
            }
                ;
            b._touchEnd = function (a) {
                d && (f(a, "mouseup"),
                    this._touchMoved || f(a, "click"),
                    d = !1)
            }
                ;
            b._mouseInit = function () {
                this.element.bind("touchstart", a.proxy(this, "_touchStart")).bind("touchmove", a.proxy(this, "_touchMove")).bind("touchend", a.proxy(this, "_touchEnd"));
                c.call(this)
            }
        }
    }
    function Lr(a) {
        var c = a.changedTouches[0]
            , d = "";
        switch (a.type) {
            case yh:
                d = Ga;
                break;
            case Vd:
                d = Ma;
                break;
            case Wi:
                d = Ja;
                break;
            default:
                return
        }
        var f = document.createEvent("MouseEvents");
        f.initMouseEvent(d, !0, !0, window, 1, c.screenX, c.screenY, c.clientX, c.clientY, !1, !1, !1, !1, 0, null);
        c.target.dispatchEvent(f);
        a.preventDefault()
    }
    function Mr(a) {
        var c = a.changedTouches[0]
            , d = "";
        switch (a.type) {
            case yh:
                d = Ga;
                break;
            case Vd:
                d = Ma;
                break;
            case Wi:
                d = "click";
                break;
            default:
                return
        }
        var f = document.createEvent("MouseEvents");
        f.initMouseEvent(d, !0, !0, window, 1, c.screenX, c.screenY, c.clientX, c.clientY, !1, !1, !1, !1, 0, null);
        c.target.dispatchEvent(f);
        a.preventDefault()
    }
    function Pg(a) {
        var c = Lr;
        if (a == sb || a == Zc)
            c = Mr;
        (a = document.getElementById(a)) && document.addEventListener && (a.removeEventListener(yh, c, !0),
            a.removeEventListener(Vd, c, !0),
            a.removeEventListener(Wi, c, !0),
            a.removeEventListener($p, c, !0),
            a.addEventListener(yh, c, !0),
            a.addEventListener(Vd, c, !0),
            a.addEventListener(Wi, c, !0),
            a.addEventListener($p, c, !0))
    }
    function Xi(a) {
        a.preventDefault()
    }
    function dg(b) {
        a("#" + b).bind(Vd, Xi).bind("gesturechange", Xi)
    }
    function aq() {
        return null === Fa ? (nn(),
            !t(a.axZm) || !a.axZm.fullScreenApi || mk() && D.msie || x || D.opera || !bq("FullScreenEnabled") && !bq("FullscreenEnabled") ? Fa = !1 : Fa = !0) : Fa
    }
    function on() {
        if (-1 < navigator.userAgent.toLowerCase().indexOf("android"))
            return !0
    }
    function cq(b) {
        var c = document.createElement("div")
            , d = ["Webkit", "webkit", "Moz", "O", "ms"]
            , f = !1;
        if (b in c.style)
            return !0;
        b = b.replace(/^[a-z]/, function (a) {
            return a.toUpperCase()
        });
        a.each(d, function (a, h) {
            d[a] + b in c.style && (f = !0)
        });
        return f
    }
    function kd(b) {
        if (U()) {
            var c = x;
            (x = !0 === b || !1 === b ? b : fd(b) ? !0 : !1) ? (b = a.axZm.touchSettings) && "undefined" != b.zoomDoubleClickTap && (cb = b.zoomDoubleClickTap) : cb = a.axZm.zoomDoubleClickTap;
            cb && 1 > cb && (cb = 350);
            x != c && (x ? (a.axZm.fullScreenCornerButtonMouseOver && a.axZm.fullScreenCornerButton && $k(),
                a.axZm.zoomSlider && a.axZm.zoomSliderMouseOver && Jj(),
                B && B.enabled && B.mouseOver && cg(),
                hk(),
                1 < a.axZm.numGA && a.axZm.gallerySlideNaviMouseOver && a.axZm.gallerySlideNavi && Hk(),
                a.axZm.spinSliderMouseOver && Bb && Ak(),
                N("onTouchEnable")) : N("onTouchDisable"))
        }
    }
    function dq() {
        fh = cq("transform");
        if (!0 == window.axZm_enforceTouch)
            x = !0;
        else {
            var b = navigator.userAgent.toLowerCase()
                , c = 0;
            U() && t(a.axZm.notTouchUA) && !tc(a.axZm.notTouchUA) && a.each(a.axZm.notTouchUA, function (a, d) {
                -1 < b.indexOf(d) && "onmouseover" in window && (c = 1)
            });
            if (-1 != b.indexOf("windows") && -1 != b.indexOf("windows phone"))
                x = !0;
            else if (-1 != b.indexOf("windows") && (c = 1),
                c)
                x = !1;
            else if ("ontouchstart" in window || "ontouchstart" in document.documentElement)
                x = !0;
            else if (on())
                x = !0;
            else {
                var d = document.createElement("div");
                d.setAttribute && d.removeAttribute && (d.setAttribute("ontouchstart", "return;"),
                    "function" === typeof d.ontouchstart && (x = !0),
                    d.removeAttribute("ontouchstart"),
                    d = null)
            }
        }
    }
    function eq() {
        var a = navigator.userAgent
            , c = a.toLowerCase();
        -1 != a.indexOf("iPhone") || -1 != a.indexOf("iPod") || a.indexOf("iPad");
        if (-1 != a.indexOf("iPhone") || -1 != a.indexOf("iPod"))
            Mo = !0;
        -1 != a.indexOf("OS 10") || -1 != a.indexOf("OS 11") || -1 != a.indexOf("OS 12") ? Cl = !0 : -1 == a.indexOf("OS 9") && -1 == a.indexOf("OS 8") && -1 == a.indexOf("OS 7") && (-1 != a.indexOf("OS 6") ? Bg = !0 : -1 == a.indexOf("OS 5") && a.indexOf("OS 4"));
        -1 != c.indexOf("os") && -1 != c.indexOf("mobile") && (xl = !0);
        Bg || (Lk = {
            position: V,
            zIndex: 1,
            opacity: 0,
            "image-rendering": "optimizeQuality"
        })
    }
    function al() {
        if (D && D.msie) {
            var a = D.versionNumber;
            6 == a ? pj = !0 : 7 == a ? Wm = !0 : 8 == a && (Me = !0);
            5 < a && 9 > a && (Wb = !0);
            5 < a && 10 > a && (Si = !0)
        }
    }
    function bl() {
        Yi = "https:" == document.location.protocol ? !0 : !1
    }
    function wd(b, c, d, f, g) {
        f = d / b > f / c ? f / c : d / b;
        d = r(b * f);
        f = r(c * f);
        d > b && (d = b);
        f > c && (f = c);
        if (g)
            a.axZm.iw = d,
                a.axZm.ih = f,
                I = d,
                W = f,
                t(A) && (A.iwFs = d,
                    A.ihFs = f);
        else
            return {
                w: d,
                h: f
            }
    }
    function fq() {
        a("#zFsO").css({
            width: Aa(Math.max(Cd(), z)),
            height: Aa(Math.max(Kc(), y)),
            top: Nc() ? 1 : 0
        })
    }
    function Cd(b, c) {
        if (b || "window" == a.axZm.fullScreenRel) {
            var d = D.msie && 9 > D.versionNumber ? a("body").height() > document.documentElement.offsetHeight ? Dd() : document.documentElement.offsetWidth : window.innerWidth || a(window).width()
                , f = !0;
            c && (f = document.mozFullScreen || document.webkitCancelFullScreen || yg());
            Fa && f && (d = screen.width ? screen.width : Dd())
        } else
            d = ug.innerWidth();
        return 0 == d ? Cd(!0, !1) : ea(d)
    }
    function Kc(b, c, d) {
        if (b || "window" == a.axZm.fullScreenRel) {
            Nc() && setTimeout(function () {
                window.scrollTo(0, 1)
            }, 1);
            if (x && d) {
                b = function () {
                    0 < a("#" + zb).length && (clearInterval(f),
                        f = null,
                        a("#" + zb).css("top", 1))
                }
                    ;
                var f = setInterval(b, 20);
                b()
            }
            b = !0;
            c && (b = document.mozFullScreen || document.webkitCancelFullScreen || yg());
            c = dd();
            Fa && b && (c = screen.height ? screen.height : dd())
        } else
            c = ug.innerHeight();
        return 0 == c ? Kc(!0, !1) : ea(c)
    }
    function Vk(b, c, d, f, g) {
        var h = 0
            , k = a.axZm.fullScreenRel;
        if (Nb && ("window" != k || ad && "window" == k))
            h = parseInt(a("#" + ng).width());
        else if (!Nb && ad && "window" == a.axZm.fullScreenRel)
            var l = Ik(!0)
                , h = l.extPixGal - l.extPix;
        l = Ik(!0, Dc && "window" == k || Kb && "window" != k, "window" != k && a.axZm.displayNavi || a.axZm.fullScreenNaviBar && "window" == k, !1);
        b = {
            boxW: b ? b : A ? A.boxW : z,
            boxH: c ? c : A ? A.boxH : y,
            iw: d ? d : A ? A.iw : I,
            ih: f ? f : A ? A.ih : W,
            boxWfs: Cd() - h,
            boxHfs: Kc() - l.moreHeight
        };
        k = {
            rel: k
        };
        b.boxHfs -= Wd("top", k);
        b.boxWfs -= Wd("right", k);
        b.boxHfs -= Wd("bottom", k);
        b.boxWfs -= Wd("left", k);
        if (g && A)
            a.extend(A, b);
        else
            return b
    }
    function cl() {
        ug = "window" == a.axZm.fullScreenRel ? a(window) : a("#" + a.axZm.fullScreenRel)
    }
    function Nr(b) {
        T(pn);
        a.axZm.resizeStart = !1;
        "window" != a.axZm.fullScreenRel ? a("#zFsO").css({
            display: fa
        }).parent().removeClass("zFsO_parent") : a("#zFsRes").fadeTo(100, 0, function () {
            a(this).axZmRemove(!0)
        });
        tg(!0, !1, !1, !1, b);
        N("onResizeEnd")
    }
    function dl(a, c, d) {
        var f = {};
        a = 0 <= a ? a : 500;
        f.data = {};
        f.data.ovr = !0;
        f.data.time = a;
        f.data.ovrFs = d;
        ve = a;
        c || (c = function () { }
        );
        return vg(f, c)
    }
    function vg(b, c) {
        if (U() && a("#" + oc).length) {
            var d = b.data || {};
            if (document.location == window.parent.location && ("resize" == b.type && D.mobile && "window" != a.axZm.fullScreenRel || yg() && !d.ovrFs))
                return !1;
            var f = Dd()
                , g = dd();
            if (d.ovr || D.mobile && "window" == a.axZm.fullScreenRel || f != qn || g != rn) {
                qn = f;
                rn = g;
                f = a.axZm.fullScreenRel;
                g = "window" == f ? !1 : a("#" + f).css("position");
                g = "window" == f || g != V && "relative" != g ? !0 : !1;
                if (a.axZm.resizeStart)
                    "window" == f && (g ? a("#zFsRes").css({
                        width: Cd(!0, !0),
                        height: Kc(!0, !0)
                    }) : a("#zFsRes").css({
                        width: a("#" + f).width(),
                        height: a("#" + f).height()
                    }));
                else if (a.axZm.resizeStart = !0,
                    ve = 0 <= d.time ? d.time : D.mobile && "resize" == b.type ? 0 : 500,
                    Qb(),
                    "window" == f || d.time || 0 === d.time || 0 === ve || (ve = 300),
                    !d.ovr && sn && (ve = 1),
                    sn = !1,
                    a.axZm.startResizeDim = {
                        w: z,
                        h: y
                    },
                    a.axZm.fullGalVis = a.axZm.zoomGalVisible ? !0 : !1,
                    "window" != f)
                    10 < ve ? a("#zFsO").css({
                        display: E
                    }).parent().addClass("zFsO_parent") : a("#zFsO").css({
                        display: E
                    });
                else {
                    var d = {
                        left: 0,
                        zIndex: 999999999,
                        opacity: 1
                    }
                        , h = a("<div />").addClass("zFsOResOverlay").attr("id", "zFsRes").css(d);
                    g ? (Nc() && window.scrollTo(0, 1),
                        h.css(d).css({
                            position: Nc() ? V : "fixed",
                            top: Nc() ? 1 : 0,
                            width: Cd(!0, !0),
                            height: Kc(!0, !0)
                        }),
                        0 == a("#zFsRes").length && 10 < ve && h.appendTo("body")) : 10 < ve && h.css(d).css({
                            position: V,
                            top: 0,
                            width: a("#" + f).width(),
                            height: a("#" + f).height()
                        }).appendTo("#" + f)
                }
                (function () {
                    T(pn);
                    pn = setTimeout(function () {
                        gq();
                        Hj(!0);
                        Nr(c)
                    }, ve)
                }
                )()
            }
        }
    }
    function hq(b, c) {
        a("<div />").attr("id", b).css({
            display: E,
            "float": "left"
        }).insertAfter(c instanceof jQuery ? c : "#" + c)
    }
    function el() {
        if (!Zi)
            a(document).unbind("keyup", iq).one("keyup", iq)
    }
    function bq(a) {
        for (var c = ["moz", "webkit", "ms", "o", ""], d = 0, f = !1, g; d < c.length;) {
            g = a;
            "" == c[d] && (g = g.substr(0, 1).toLowerCase() + g.substr(1));
            g = c[d] + g;
            if (document[g]) {
                f = g;
                break
            }
            d++
        }
        return f
    }
    function Xf(a) {
        if (!a || void 0 == a)
            return !1;
        var c = document.createElement("a");
        a.substr(0, 4) != El && (a = El + "://" + a);
        c.href = a;
        return c[$f]
    }
    function tn() {
        if (a("#zFsO").length) {
            var b = eb + " " + eb
                , c = sa.layout
                , d = !1
                , f = {};
            if (0 < sa.right && !a("#" + eb + "Right").length) {
                d = 1;
                f.right = 1;
                var g = 1 == c ? 0 : sa.top
                    , h = 1 == c ? 0 : sa.bottom
                    , g = a("<div />").addClass(eb + "Inner").attr("id", eb + "Right").css({
                        marginTop: g,
                        marginBottom: h
                    }).data("azMrg", {
                        l: "NA",
                        r: "NA",
                        t: g,
                        b: h
                    });
                a("<div />").addClass(b + "Right").css({
                    width: sa.right,
                    top: -sa.top,
                    zIndex: 1 == c ? 2 : 1
                }).append(g).prependTo("#zFsO")
            }
            0 < sa.left && !a("#" + eb + "Left").length && (d = 1,
                f.left = 1,
                g = 1 == c ? 0 : sa.top,
                h = 1 == c ? 0 : sa.bottom,
                g = a("<div />").addClass(eb + "Inner").attr("id", eb + "Left").css({
                    marginTop: g,
                    marginBottom: h
                }).data("azMrg", {
                    l: "NA",
                    r: "NA",
                    t: g,
                    b: h
                }),
                a("<div />").addClass(b + "Left").css({
                    width: sa.left,
                    top: -sa.top,
                    zIndex: 1 == c ? 2 : 1
                }).append(g).prependTo("#zFsO"));
            0 < sa.top && !a("#" + eb + "Top").length && (d = 1,
                f.top = 1,
                g = 1 == c ? sa.left : 0,
                h = 1 == c ? sa.right : 0,
                g = a("<div />").addClass(eb + "Inner").attr("id", eb + "Top").css({
                    marginLeft: g,
                    marginRight: h
                }).data("azMrg", {
                    l: g,
                    r: h,
                    t: "NA",
                    b: "NA"
                }),
                a("<div />").addClass(b + "Top").css({
                    height: sa.top,
                    zIndex: 1 == c ? 1 : 2
                }).append(g).prependTo("#zFsO"));
            0 < sa.bottom && !a("#" + eb + "Bottom").length && (d = 1,
                f.bottom = 1,
                g = 1 == c ? sa.left : 0,
                h = 1 == c ? sa.right : 0,
                g = a("<div />").addClass(eb + "Inner").attr("id", eb + "Bottom").css({
                    marginLeft: g,
                    marginRight: h
                }).data("azMrg", {
                    l: g,
                    r: h,
                    t: "NA",
                    b: "NA"
                }),
                a("<div />").addClass(b + "Bottom").css({
                    height: sa.bottom,
                    zIndex: 1 == c ? 1 : 2
                }).append(g).appendTo("#zFsO"));
            a("." + eb).css("display", "");
            gq();
            if (d) {
                N("onFullScreenSpaceAddedFirst", f);
                var k = sa.config;
                tc(f) || tc(k) || a.each(f, function (a, b) {
                    k[a] && K(k[a].clb) && k[a].clb()
                })
            }
            "window" == a.axZm.fullScreenRel && N("onFullScreenSpaceAdded");
            N("onFullScreenSpaceAdjust")
        }
    }
    function Or() {
        var b = sa.config;
        b && !tc(b) ? a(["top", "left", "right", "bottom"]).each(function (a, d) {
            b[d] ? Wd(d) : sa.always || (N("onFullScreenSpaceRemove", d),
                we(side, "off"))
        }) : sa.always || (N("onFullScreenSpaceRemove"),
            a("." + eb).css("display", "none"))
    }
    function jq(b, c) {
        if ("window" == a.axZm.fullScreenRel || sa.always || c && a.axZm.fsi)
            return we(b, "on"),
                sa[b] || 0;
        we(b, "off");
        return 0
    }
    function gq(b) {
        a(["top", "left", "right", "bottom"]).each(function (a, d) {
            Wd(d, b)
        })
    }
    function kq(b, c) {
        var d = []
            , d = "left" == b || "right" == b ? ["top", "bottom"] : ["left", "right"];
        a(d).each(function (d, g) {
            if (sa[g]) {
                var h = a("#" + eb + sf(g));
                if ("off" == c)
                    h.css("margin-" + b, 0);
                else {
                    var k = h.data("azMrg");
                    t(k) && "NA" != k[b.charAt(0)] && h.css("margin-" + b, k[b.charAt(0)])
                }
            }
        })
    }
    function we(b, c, d) {
        var f = sa.config
            , g = a("#" + eb + sf(b));
        if (g && g.length) {
            var g = g.parent()
                , h = g.css("display");
            if ("on" == c && "block" != h) {
                if (g.css("display", "block"),
                    d && kq(b, c),
                    f && t(f[b]) && f[b].onShow && K(f[b].onShow))
                    f[b].onShow(b, g, sa)
            } else if ("off" == c && "none" != h && (g.css("display", "none"),
                d && kq(b, c),
                f && t(f[b]) && f[b].onHide && K(f[b].onHide)))
                f[b].onHide(b, g, sa)
        }
    }
    function Wd(b, c) {
        c || (c = {});
        if (Ih[b])
            return we(b, "off"),
                0;
        var d = sa.config;
        if (d && t(d[b])) {
            d = d[b];
            if (a.axZm.fsi && "window" != a.axZm.fullScreenRel && void 0 !== d.always) {
                if (d.always)
                    return we(b, "on"),
                        sa[b] || 0;
                we(b, "off");
                return 0
            }
            if (d.notParent && (c.rel || a("#zFsO").length)) {
                if (-1 != d.notParent.indexOf("window") && ("window" == c.rel || a("#zFsO").length && a("#zFsO").parent().is("body")))
                    var f = !0;
                else {
                    var g = d.notParent.split("|")
                        , h = c.rel ? a("#" + c.rel) : a("#zFsO").parent()
                        , k = h.attr("id")
                        , l = h.attr("class")
                        , f = !1;
                    a(g).each(function (b, c) {
                        c = a.trim(c);
                        if (k && -1 != k.indexOf(c) || l && -1 != l.indexOf(c))
                            return f = !0,
                                !1
                    })
                }
                if (f)
                    return we(b, "off", !0),
                        0
            }
            if (0 < d.min) {
                if (("left" == b || "right" == b ? Cd() : Kc()) < d.min)
                    return we(b, "off", !0),
                        0;
                we(b, "on", !0);
                return jq(b, !0)
            }
        }
        return jq(b)
    }
    function lq() {
        var a = document.fullscreenEnabled || document.msFullscreenEnabled && window == window.top || document.mozFullScreenEnabled || document.webkitFullscreenEnabled;
        return (document.documentElement.requestFullscreen || document.documentElement.msRequestFullscreen && window == window.top || document.documentElement.mozRequestFullScreen || document.documentElement.webkitRequestFullscreen) && a
    }
    function mq(b) {
        return window[$i] && window.JSON && fl && gl && !(lq() && Fa && a.axZm.fullScreenApi) && document.location != window.parent.location && a.axZm.fullScreenCornerButton ? (window.parent[$i](window.JSON.stringify({
            act: b,
            trg: fl
        }), document.referrer),
            !0) : !1
    }
    function tg(b, c, d, f, g) {
        if (U())
            if (a("#" + lb).length) {
                if ("window" != a.axZm.fullScreenRel)
                    if (0 < a("#" + a.axZm.fullScreenRel).length)
                        b || 0 == w(a("#" + a.axZm.fullScreenRel).height()) && a("#" + a.axZm.fullScreenRel).css("height", y);
                    else {
                        var h = a.axZm.fullScreenRel;
                        setTimeout(function () {
                            Ae("Container with ID " + h + " was not found, fullScreenRel defaults to window", "Configuration error", !1, !1)
                        }, 2E3);
                        a.axZm.fullScreenRel = "window"
                    }
                if (d && !0 === Yl() && window[Ac] != window[Zl][Ac])
                    if (Bc || Vf) {
                        var k = Wf(Bc ? Bc : Vf, Dg($l + am))
                            , l = Xf(document[Yf])
                            , m = 0
                            , n = 0;
                        if (l)
                            if (0 === l.indexOf(cc) && (l = l.replace(cc, "")),
                                Bc) {
                                if (k != l)
                                    return
                            } else if (l = l.split(":")[0],
                                -1 != k.indexOf("." + Vg) && (k = k.substr(0, k.length - 2),
                                    n = 1),
                                0 === k.indexOf(Vg + ".") && (k = k.substr(2),
                                    m = 1),
                                n && !m) {
                                if (0 !== l.indexOf(k + "."))
                                    return
                            } else if (m && !n) {
                                if (l.replace(k, "") + k !== l)
                                    return
                            } else if (m && n) {
                                if (-1 == l.indexOf(k + "."))
                                    return
                            } else
                                return
                    } else if (Zf) {
                        if (k = Wf(Zf, Dg(bm + cm)),
                            m = window[Ac][$f],
                            k != m && cc + k != m && (l = Xf(document[Yf]) || "",
                                !l || !m || l.replace(cc, "") != m.replace(cc, "")))
                            return
                    } else
                        return;
                b || (Vn(),
                    a("#" + zb).axZmRemove(!0));
                if (!b && Lc())
                    return !1;
                k = pb(!0);
                l = a.axZm.fullScreenKeepZoom || {};
                f && t(A) && (A.iw = I,
                    A.ih = W);
                if (!b) {
                    if (fb || ha || nb || Rb || sc())
                        if (sc() && d)
                            a.axZm.sFSM = !0;
                        else
                            return !1;
                    ga.cancel();
                    Qb();
                    if (!b && a.axZm.fsi && t(A) && "window" != a.axZm.fullScreenRel)
                        return mq("open"),
                            N("onFullScreenStartFromRel"),
                            A.fullScreenRel = a.axZm.fullScreenRel,
                            A.zFsOcss = a("#zFsO").attr("style"),
                            a.axZm.fullScreenRel = "window",
                            aq(),
                            cl(),
                            a("#zFsO").appendTo("body").css({
                                position: Nc() ? V : "fixed",
                                width: Cd(),
                                height: Kc(),
                                left: 0,
                                top: Nc() ? 1 : 0,
                                zIndex: 99999999
                            }),
                            tn(),
                            tg(!0, function () {
                                yd()
                            }, null, null, function () {
                                N("onFullScreenStartEndFromRel")
                            });
                    N("onFullScreenStart");
                    aj || (aj = cd());
                    a.axZm.fullGalVis = a.axZm.zoomGalVisible ? !0 : !1;
                    bh();
                    Uf();
                    cl();
                    A = {
                        fullScreenRel: ""
                    };
                    a.axZm.maxZ = !1
                }
                if (!b || b && A && A.fullScreenRel && "window" == a.axZm.fullScreenRel) {
                    d = "body";
                    a.axZm.emulIE7 && (d = "html");
                    d = a(d);
                    var q = d.css("overflowX")
                        , u = d.css("overflowY");
                    "window" == a.axZm.fullScreenRel && (!D.msie || D.msie && 7 <= D.versionNumber) && (d.hasClass("axZmLock") || d.addClass("axZmLock"))
                } else
                    b && "window" != a.axZm.fullScreenRel && t(A) && A.overflowX && A.overflowY && (!D.msie || D.msie && 7 <= D.versionNumber) && (d = "body",
                        a.axZm.emulIE7 && (d = "html"),
                        d = a(d),
                        d.removeClass("axZmLock"),
                        document.body.removeEventListener && document.body.removeEventListener(Vd, Xi, !1));
                var n = a.axZm.galleryHideMaxWidth
                    , r = a.axZm.galleryHideMaxHeight
                    , v = a.axZm.galleryHorHideMaxWidth;
                d = a.axZm.galleryHorHideMaxHeight;
                if ((n || r || v || d) && t(A) && (lf.uG || lf.fSVG || mf.uhG || mf.fSHG)) {
                    var p = Cd()
                        , m = Kc()
                        , n = !n || n && p >= n
                        , r = !r || r && m >= r
                        , v = !v || v && p >= v;
                    d = !d || d && m >= d;
                    n && r ? (Nb = lf.uG,
                        ad = lf.fSVG) : n && r || (ad = Nb = !1);
                    v && d ? (Kb = mf.uhG,
                        Dc = mf.fSHG) : v && d || (Dc = Kb = !1)
                }
                b || (x && "window" == a.axZm.fullScreenRel && document.body.addEventListener && document.body.addEventListener(Vd, Xi, !1),
                    Km(),
                    A = {
                        overflowX: q,
                        overflowY: u,
                        fullScreenRel: "",
                        naviWidth: parseInt(a("#" + sb).width()),
                        naviHeight: parseInt(a("#" + sb).height()),
                        zoomNaviInner: parseInt(a("#" + rc).width()),
                        zoomLogHolder: parseInt(a("#" + bj).width()),
                        layers: [lb, "axZm_zoomedBack", "axZm_zoomedBackImage", "axZm_zoomedImageContainer", gc, Kd, Vh, te, ff, tk, Tm, "axZm_zoomWtrmrk"],
                        layersW: [ff, Fh]
                    },
                    q = a("#" + lb),
                    A.marginTop = q.css("marginTop"),
                    A.marginRight = q.css("marginRight"),
                    A.marginBottom = q.css("marginBottom"),
                    A.marginLeft = q.css("marginLeft"));
                b ? ("window" != a.axZm.fullScreenRel && (A && A.fromWin ? a("#zFsO").css("display", E) : a("#zFsO").css({
                    width: 50,
                    display: E
                })),
                    Vk(!1, !1, !1, !1, !0),
                    "window" != a.axZm.fullScreenRel && (A && A.fromWin ? (a("#zFsO").css("display", fa),
                        A.fromWin = !1) : a("#zFsO").css({
                            width: "auto",
                            display: fa
                        }))) : Vk(z, y, I, W, !0);
                Ud && (b || A.layers.push(Gh));
                A && (a.each(A.layers, function (b, c) {
                    a("#" + c).css({
                        width: A.boxWfs,
                        height: A.boxHfs
                    })
                }),
                    a.each(A.layersW, function (b, c) {
                        a("#" + c).css({
                            width: A.boxWfs
                        })
                    }),
                    a.axZm.boxW = A.boxWfs,
                    a.axZm.boxH = A.boxHfs);
                z = a.axZm.boxW;
                y = a.axZm.boxH;
                wd(H, F, z, y, !0);
                tj(!0);
                b ? (fq(),
                    "window" == a.axZm.fullScreenRel && Fa && (sl() || (document.documentElement.requestFullscreen ? document.documentElement.requestFullscreen() : document.documentElement.webkitRequestFullScreen ? document.documentElement.webkitRequestFullScreen() : document.documentElement.mozRequestFullScreen ? document.documentElement.mozRequestFullScreen() : document.documentElement.msRequestFullscreen && document.documentElement.msRequestFullscreen())),
                    a.axZm.fullGalVis && Hh()) : (a("#" + lb).css("margin", 0),
                        q = "window" == a.axZm.fullScreenRel ? Nc() ? V : "fixed" : "relative",
                        q = a("<div />").attr("id", "zFsO").addClass("zFsO").css({
                            position: q,
                            width: Cd(),
                            height: Kc(),
                            textAlign: "left",
                            left: 0,
                            top: "relative" == q ? 0 : Nc() ? 1 : 0,
                            zIndex: 99999999
                        }),
                        D.desktop && q.css(D.mozilla || D.msie ? {} : Sa(!0)),
                        "window" == a.axZm.fullScreenRel ? (q.appendTo("body"),
                            tn(),
                            Fa && (sl() || (document.documentElement.requestFullscreen ? document.documentElement.requestFullscreen() : document.documentElement.webkitRequestFullScreen ? document.documentElement.webkitRequestFullScreen() : document.documentElement.mozRequestFullScreen ? document.documentElement.mozRequestFullScreen() : document.documentElement.msRequestFullscreen && document.documentElement.msRequestFullscreen()))) : (ib && ib.css("display", "none").appendTo("body"),
                                a("#" + a.axZm.fullScreenRel).empty().append(q),
                                tn(),
                                ib && (ib.remove(),
                                    ib = a())),
                        a("#" + lb).appendTo("#zFsO"),
                        Ud && (a.axZm.galFullAutoStart || a.axZm.fullGalVis) && Hh());
                a.axZm.fsi = !0;
                K(c) && c();
                nq(b ? "res" : "init", k, f);
                b || (a("#" + sb).css("display") == E && (A.naviHid = !0),
                    A.zoomNaviInnerFloat = a("#" + rc).css("float"),
                    hq("axZm_zoomNavigationPH", sb));
                "window" == a.axZm.fullScreenRel || a.axZm.displayNavi || a("#" + sb).css({
                    display: E
                });
                if (a.axZm.fullScreenNaviBar && "window" == a.axZm.fullScreenRel || "window" != a.axZm.fullScreenRel && a.axZm.displayNavi)
                    a("#" + sb).css({
                        width: z,
                        display: fa
                    }),
                        "zFsO" != a("#" + sb).parent().attr("id") && a("#" + sb).appendTo("#zFsO"),
                        a("#" + rc).css({
                            width: "",
                            position: "",
                            left: "",
                            "float": "left"
                        }),
                        a("#" + rc + " table:first").css({
                            width: "auto"
                        }),
                        c = a("#" + rc + " table:first").outerWidth(),
                        a("#" + rc).css("width", c),
                        c < z ? (a("#" + rc).css({
                            position: "relative",
                            left: w((z - c) / 2)
                        }),
                            a("#" + bj).css({
                                width: A ? A.zoomLogHolder : 0
                            })) : (a("#" + rc).css({
                                position: "",
                                left: ""
                            }),
                                a("#" + bj).css({
                                    width: a("#" + bj + " div:first").width()
                                })),
                        dg(sb),
                        Pg(sb),
                        dg(Zc),
                        Pg(Zc);
                Km();
                lm(!0);
                a("#" + ng).css("display", E);
                a("#" + mg).css("display", E);
                if ((ad || Dc) && "window" == a.axZm.fullScreenRel || (Nb || Kb) && "window" != a.axZm.fullScreenRel)
                    if (ad && "window" == a.axZm.fullScreenRel || Nb && "window" != a.axZm.fullScreenRel)
                        q = a("#" + ng),
                            c = 0 < q.length ? !0 : !1,
                            u = Kc(),
                            u -= Wd("top") + Wd("bottom"),
                            c ? (q.parent().attr("id") == oc && q.prependTo("#zFsO"),
                                q.css({
                                    display: fa
                                }),
                                b || (A.galCH = a("#" + ng).css("height"),
                                    A.galH = a("#" + zh).css("height")),
                                q.css({
                                    height: u
                                })) : q = tr(1).prependTo("#zFsO"),
                            "window" == a.axZm.fullScreenRel && ("right" == a.axZm.galleryPos ? a("." + eb + "Right").length ? q.insertAfter(".axZmFsSpaceRight") : a("." + eb + "Top").length && q.insertAfter(".axZmFsSpaceTop") : a("." + eb + "Left").length ? q.insertAfter(".axZmFsSpaceLeft") : a("." + eb + "Top").length && q.insertAfter("." + eb + "Top")),
                            1 < q.children().size() && (u -= parseInt(a("#" + Zc).height())),
                            a("#" + zh).css({
                                height: u
                            }),
                            c ? setTimeout(function () {
                                bn(a.axZm.zoomID)
                            }, 1) : gn(!0, !1, !0);
                    else if (Dc && "window" == a.axZm.fullScreenRel || Kb && "window" != a.axZm.fullScreenRel)
                        q = a("#" + Rm),
                            c = 0 < q.length ? !0 : !1,
                            q = a.axZm.galHorPadding,
                            !b && c && (hq("axZm_zoomGalPH", mg),
                                A.galHorContW = a("#" + mg).css("width")),
                            u = c ? a("#" + mg) : sr(),
                            b && c || ("top1" == a.axZm.galHorPosition || "top2" == a.axZm.galHorPosition ? a("#zFsO").prepend(u) : "bottom1" == a.axZm.galHorPosition && (a.axZm.fullScreenNaviBar && "window" == a.axZm.fullScreenRel || a.axZm.displayNavi && "window" != a.axZm.fullScreenRel) ? u.insertBefore("#" + sb) : "bottom2" == a.axZm.galHorPosition && (a.axZm.fullScreenNaviBar && "window" == a.axZm.fullScreenRel || a.axZm.displayNavi && "window" != a.axZm.fullScreenRel) ? u.insertAfter("#" + sb) : a("#zFsO").append(u)),
                            u = Cd(),
                            u -= Wd("left") + Wd("right"),
                            u -= q.left + q.right,
                            a("#" + mg).css({
                                display: fa,
                                width: u
                            }),
                            c ? setTimeout(function () {
                                cn(a.axZm.zoomID)
                            }, 1) : hn(!0, !1, !0);
                Qm();
                a("#" + Fh).css("top", y - hf);
                b || Fa || el();
                b && A && A.fullScreenRel && "window" == a.axZm.fullScreenRel && !Fa && el();
                kr();
                if (!Zi && (!b || b && A && A.fullScreenRel && "window" == a.axZm.fullScreenRel && !Fa) && a.axZm.fullScreenExitText && !x && !Fa) {
                    a("#axZm_prextetext, #axZm_prextebox").stop().axZmRemove();
                    var s = a("<span />").attr("id", "axZm_prextetext").css({
                        display: E,
                        padding: 10,
                        color: "white",
                        fontSize: "12pt"
                    }).html(a.axZm.fullScreenExitText).appendTo("body").bind("click", function () {
                        a("#axZm_prextebox, #axZm_prextetext").axZmRemove()
                    });
                    c = s.width();
                    q = s.height();
                    u = (z - c) / 2 - 10;
                    d = (y - q) / 2 - 10;
                    m = {};
                    m[ia("border-radius")] = "8px";
                    m["border-radius"] = 8;
                    ta() && sc() && 0 < a("#" + uk).length && (d /= 2);
                    var J = a("<div />").attr("id", "axZm_prextebox").css({
                        position: V,
                        width: c + 20,
                        height: q + 20,
                        left: u,
                        top: d,
                        backgroundColor: "black",
                        opacity: 0.5,
                        zIndex: 998
                    }).css(m);
                    J.appendTo(na);
                    s.appendTo(na).css({
                        position: V,
                        display: fa,
                        left: u,
                        top: d,
                        zIndex: 999
                    });
                    setTimeout(function () {
                        a(J).fadeTo(500, 0, function () {
                            a(this).axZmRemove()
                        });
                        a(s).fadeTo(500, 0, function () {
                            a(this).axZmRemove()
                        })
                    }, a.axZm.fullScreenExitTimeout)
                }
                if (!b || Fa)
                    if (a(window).unbind(un, vg).bind(un, vg),
                        a(window).unbind("resize", vg),
                        a(document).unbind(vn, kf).unbind("keyup", hl),
                        qn = Dd(),
                        rn = dd(),
                        a("#zFsO").parent().width(),
                        a("#zFsO").parent().height(),
                        "window" == a.axZm.fullScreenRel && Fa)
                        var B = 0
                            , G = setInterval(function () {
                                B++;
                                15 < B && (clearInterval(G),
                                    G = null,
                                    a(document).bind("keyup", hl));
                                yg() && (clearInterval(G),
                                    G = null,
                                    setTimeout(function () {
                                        yg() ? a(document).bind(vn, kf) : a(document).bind("keyup", hl)
                                    }, 500))
                            }, 100);
                    else
                        a(window).bind("resize", vg);
                var L = !1
                    , M = !1
                    , O = !1
                    , P = function () {
                        L || b || (L = !0,
                            N("onFullScreenReady"),
                            jg())
                    };
                c = "max";
                q = a.axZm.startResizeDim;
                t(q) && b && q.w * q.h > z * y && (c = "min");
                b || (yd(),
                    Cc(),
                    sh() ? th(function () {
                        P()
                    }) : !f && l.init && (Jh(k, c, !0) || sh()) || P());
                !1 === Mg && Ij(!0);
                var q = !0
                    , Z = function () {
                        b && !M && (M = !0,
                            N("onFullScreenResizeEnd"));
                        K(g) && !O && (O = !0,
                            g())
                    };
                if (!f && (b && l.resize || !b && l.init)) {
                    if (Jh(k, c, !0) || sh())
                        q = !1;
                    !Jh(k, c, !1, function () {
                        P();
                        Z()
                    }) && sh() && th(function () {
                        P();
                        Z()
                    })
                }
                q && Z();
                b && fq()
            } else
                Vi(!0)
    }
    function nq(b, c, d) {
        var f = a.axZm.fullScreenKeepZoom || {};
        zf();
        xf();
        Qk();
        ci();
        Qg(!0, !0);
        Of();
        ce(!0);
        Ql();
        Gg(!0);
        ld(!0);
        var g = !0;
        "init" == b || "res" == b ? !d && "init" == b && f.init || "res" == b && f.resize ? Jh(c, "min", !0) ? g = !1 : Sb() : Sb() : f.restore && Jh(c, "min", !0) && (g = !1);
        ai(!0, !0);
        Yg();
        a("#" + oc).css("display", E);
        g && (Vj(),
            an(!0),
            Ec && G.css({
                display: E
            }).css({
                display: fa
            }),
            !Ca && a.axZm.useSess && a.ajax({
                url: Ri,
                type: xa ? Vc : Wc,
                data: xa ? uc("resetSess=1&" + a.axZm.parToPass) : "resetSess=1&" + a.axZm.parToPass,
                dataType: "script",
                cache: !1
            }))
    }
    function kf(b) {
        if (!(b && t(b) && b.type && b.type.toLowerCase().indexOf("fullscreenchange") && !0 == document.webkitIsFullScreen) && (B.parentID && cg(),
            Nb = lf.uG,
            ad = lf.fSVG,
            Kb = mf.uhG,
            Dc = mf.fSHG,
            "window" == a.axZm.fullScreenRel)) {
            ga && ga.cancel();
            if (fb || Qa || bb || ha || nb || Rb || sc() || !a.axZm.fsi)
                return !1;
            a(document).unbind(vn, kf).unbind("keyup", hl);
            Qb();
            if ("window" == a.axZm.fullScreenRel && A.fullScreenRel && "window" != A.fullScreenRel)
                return mq("close"),
                    N("onFullScreenCloseFromRel"),
                    sn = !0,
                    Or(),
                    a.axZm.fullScreenRel = A.fullScreenRel,
                    cl(),
                    a("#zFsO").appendTo("#" + a.axZm.fullScreenRel).removeAttr("style").attr("style", A.zFsOcss),
                    A.fullScreenRel = "",
                    A.zFsOcss = "",
                    A.fromWin = !0,
                    Ud && a.axZm.zoomGalVisible && Uf(),
                    Fa && wn(1),
                    tg(!0, function () {
                        yd()
                    }, null, null, function () {
                        N("onFullScreenCloseEndFromRel")
                    });
            b = pb(!0);
            var c = a.axZm.fullScreenKeepZoom || {};
            a("#" + oc).css("display", fa);
            N("onFullScreenClose");
            K(xn) && xn();
            Fa && wn(2);
            a(window).unbind(un, vg).unbind("resize", vg);
            a("#" + lb).appendTo("#" + Xk).css({
                marginTop: A.marginTop,
                marginRight: A.marginRight,
                marginBottom: A.marginBottom,
                marginLeft: A.marginLeft
            });
            a.each(A.layers, function (b, c) {
                a("#" + c).css({
                    width: A.boxW,
                    height: A.boxH
                })
            });
            a.each(A.layersW, function (b, c) {
                a("#" + c).css({
                    width: A.boxW
                })
            });
            a.axZm.boxW = A.boxW;
            a.axZm.boxH = A.boxH;
            z = a.axZm.boxW;
            y = a.axZm.boxH;
            a.axZm.iw = A.iw;
            a.axZm.ih = A.ih;
            I = a.axZm.iw;
            W = a.axZm.ih;
            Ud && (a.axZm.galFullAutoStart || a.axZm.zoomGalVisible) && Hh();
            a.axZm.fullScreenNaviBar && (a("#" + sb).css({
                position: "static",
                width: A.naviWidth,
                zIndex: "",
                left: "",
                top: "",
                display: A.naviHid ? E : fa
            }),
                a("#" + rc + ", #" + rc + " table:first").css({
                    width: A.zoomNaviInner
                }),
                a("#" + sb).insertBefore("#axZm_zoomNavigationPH"),
                a("#" + rc).css({
                    position: "",
                    left: "",
                    "float": A.zoomNaviInnerFloat
                }),
                a("#" + bj).css({
                    width: A.zoomLogHolder
                }),
                dg(sb),
                Pg(sb),
                dg(Zc),
                Pg(Zc));
            lm(!1);
            if (Nb || Kb)
                Nb && (a("#" + zh).css({
                    height: A.galH,
                    top: 0
                }),
                    a("#" + ng).css({
                        height: A.galCH,
                        display: fa
                    }).insertBefore(a.axZm.displayNavi && "top" == a.axZm.naviPos ? "#" + sb : "#" + Xk),
                    bn(a.axZm.zoomID)),
                    Kb && (a("#" + mg).css({
                        width: A.galHorContW,
                        display: fa
                    }).insertBefore("#axZm_zoomGalPH"),
                        a("#axZm_zoomGalPH").axZmRemove(!0),
                        cn(a.axZm.zoomID));
            a("#axZm_zoomNavigationPH").remove();
            a.axZm.fullScreenExitText && !x && a("#axZm_prextetext, #axZm_prextebox").stop().axZmRemove();
            "window" == a.axZm.fullScreenRel && document.body.removeEventListener && document.body.removeEventListener(Vd, Xi, !1);
            a("#" + Fh).css("top", y - hf);
            "window" == a.axZm.fullScreenRel && A.overflowX && A.overflowY && (!D.msie || D.msie && 7 <= D.versionNumber) && a(a.axZm.emulIE7 ? "html" : "body").removeClass("axZmLock");
            a.axZm.fsi = !1;
            nq("restore", b);
            Qm();
            yd();
            Cc();
            A = null;
            a("#" + oc).css("display", fa);
            0 < a("#" + rg).length || (c.restore ? Jh(b, "min") || th() : th());
            !1 === Mg && Ij(!0);
            setTimeout(function () {
                window.scrollTo(0, w(aj));
                aj = !1
            }, x ? 1 : 55);
            N("onFullScreenCloseEnd");
            zd && !Nb && zd.axZmThumbSlider("kill");
            Ad && !Kb && Ad.axZmThumbSlider("kill");
            setTimeout(function () {
                tj(!0)
            }, 100);
            setTimeout(function () {
                a("#zFsO").axZmRemove(!0)
            }, 50)
        }
    }
    function wn(a) {
        document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen ? document.webkitExitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.msExitFullscreen && document.msExitFullscreen()
    }
    function Jh(a, c, d, f) {
        t(a) || (a = pb(!0));
        if (0 == a.x1 && 0 == a.y1 && a.x2 >= H && a.y2 >= F || H <= z && F <= y)
            return !1;
        d || (Vb(),
            vb({
                x1: a.x1,
                y1: a.y1,
                x2: a.x2,
                y2: a.y2,
                ajxTo: 20,
                setBg: !0,
                speed: 0,
                speedZoomed: 0,
                selectionMod: c,
                translZoom: 1,
                callback: f
            }));
        return !0
    }
    function yd() {
        var b = a.axZm.fullScreenCornerButtonMouseOver
            , c = Ia(ni)
            , d = Ia(oi)
            , f = function () {
                a.axZm.fullScreenCornerButton && b && !x && (yn(),
                    na.one(Ma, $k))
            };
        gb && a.axZm.fullScreenNaviButton && (ob("axZm_zoomFullScreenButton"),
            a("#axZm_zoomFullScreenButton").bind(Ha(), function (b) {
                Jb(b, a(this)) && (a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? a.fn.axZm.initFullScreen() : a.fn.axZm.closeFullScreen(),
                    f(),
                    yd())
            }),
            a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? Oa("axZm_zoomFullScreenButton", "fullScreen", !1) : Oa("axZm_zoomFullScreenButton", "fullScreenExit", !1));
        kc("mFullScreen") && (a("#" + (hb + "mFullScreen")).unbind(Lb).bind(Lb, function (b) {
            db(b);
            a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? a.fn.axZm.initFullScreen() : a.fn.axZm.closeFullScreen();
            f();
            yd()
        }),
            a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? Pe("mFullScreen") : Pe("mFullScreen", "mFullScreenExit"));
        if (a.axZm.fullScreenCornerButton && (!1 !== a.axZm.fullScreenCornerButtonTouch || !x || D.desktop)) {
            var g = function () {
                a("#" + Xd).unbind().bind(Ha(), function (b) {
                    Jb(b, a(this)) && (b.stopPropagation(),
                        b.preventDefault(),
                        a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? a.fn.axZm.initFullScreen() : a.fn.axZm.closeFullScreen(),
                        f(),
                        yd())
                });
                setTimeout(function () {
                    U() && (a.axZm.fsi && "window" != a.axZm.fullScreenRel || !a.axZm.fsi ? (a("#" + Xd).attr("src", c).css({
                        width: a.axZm.icons[ni].w,
                        height: a.axZm.icons[ni].h
                    }),
                        Oa(Xd, ni, !1)) : (a("#" + Xd).attr("src", d).css({
                            width: a.axZm.icons[oi].w,
                            height: a.axZm.icons[oi].h
                        }),
                            Oa(Xd, oi, !1)))
                }, 10)
            }
                , h = Th(a.axZm.fullScreenCornerButtonPos || "topRight", 0, 0, a.axZm.fullScreenCornerButtonMarginX, a.axZm.fullScreenCornerButtonMarginY);
            if (a("#" + Xd, na).length)
                g();
            else {
                a.axZm.cBh = 0;
                var k = new Image;
                pa(c, null, function () {
                    if (U() && (a.axZm.cBh = k.width,
                        a(k).attr("id", Xd).css({
                            position: V,
                            cursor: yc,
                            zIndex: 666,
                            display: !b || x || a.axZm.fsi ? fa : E
                        }).css(h).appendTo(na),
                        g(),
                        b && !x))
                        na.bind(Ua, $k).bind(oa, yn).one(Ma, $k)
                })
            }
            a("#" + Xd).css(h)
        }
    }
    function yn(b, c) {
        if (Yb || x)
            return !1;
        c ? Jf(a("#" + Xd)) : (T(cj),
            cj = null,
            cj = setTimeout(function () {
                yn(b, 1)
            }, a.axZm.autoHideEllDelay))
    }
    function $k() {
        T(cj);
        cj = null;
        Je(a("#" + Xd))
    }
    function Je(a) {
        if (a)
            if (Ec)
                a.css({
                    display: fa,
                    visibility: "visible"
                });
            else {
                var c = a.css("opacity");
                if (1 !== c || "block" != a.css("display"))
                    a.stop().css({
                        display: fa,
                        opacity: 1 > c ? 0 : 1
                    })[da]({
                        opacity: 1
                    }, {
                            queue: !1,
                            duration: 150
                        })
            }
    }
    function Jf(b) {
        if (vm || !b)
            return !1;
        if (Ec)
            b.css({
                display: E
            });
        else if (0 !== b.css("opacity"))
            b.stop()[da]({
                opacity: 0
            }, {
                    queue: !1,
                    duration: 300,
                    complete: function () {
                        a(this).css({
                            display: E
                        })
                    }
                })
    }
    function il(b, c, d, f, g, h, k, l, m) {
        var n = a("#" + oc)
            , q = window.fullScreenStartSplash || {}
            , q = a.extend(!0, {
                enable: !0,
                className: !1,
                opacity: 0.75
            }, q);
        !t(c) && m && Zk(kn(m, c));
        Kh = xe = jl = null;
        var u = !1
            , r = g || "window";
        m = q.className;
        if (0 < n.length) {
            ib = a("#zFsO");
            if (ib.length) {
                if (jl = Ta(a.axZm),
                    wg = ib.parent(),
                    ib.attr("id", "zFsOTempRemove"),
                    q.enable && (a("." + gc, ib).length || ib.addClass("zFsOResOverlay")),
                    m && ib.addClass(m),
                    ib.css("zIndex", wj - 100),
                    a.each(jl.fullScreenSpace, function (b, c) {
                        if ("layout" != b && "always" != b && "config" != b && 0 < c) {
                            var d = eb + sf(b);
                            a("#" + d, ib).attr("id", d + "TempRemove")
                        }
                    }),
                    u = wg.is("body") || wg.attr("id") && wg.attr("id") != g)
                    Kh = A.fullScreenRel,
                        xe = r,
                        r = wg.is("body") ? "window" : wg.attr("id")
            } else
                ib = null;
            a("#" + rg).axZmRemove(!0);
            delete a.axZm;
            a.axZmLR = 0
        }
        sg = !0;
        g = !1;
        b && b.type && "string" == typeof b.type && (g = !0);
        l ? xa = !0 : !1 === l && (xa = !1);
        nn();
        Fa = null;
        eq();
        on();
        al();
        bl();
        dq();
        b = !1;
        t(c) && null == d && (b = !0);
        var v = !1;
        l = !1;
        h && !x && sl() && (l = v = Fa = !0);
        h && !x && (document.documentElement.requestFullscreen ? (v = Fa = !0,
            "window" == r && g && document.documentElement.requestFullscreen()) : document.documentElement.webkitRequestFullScreen ? (v = Fa = !0,
                "window" == r && g && document.documentElement.webkitRequestFullScreen()) : document.documentElement.mozRequestFullScreen ? (v = Fa = !0,
                    "window" == r && g && document.documentElement.mozRequestFullScreen()) : document.documentElement.msRequestFullscreen && !mk() && (v = Fa = !0,
                        "window" == r && g && document.documentElement.msRequestFullscreen()));
        l || !1 !== h && ("window" != r || g) || (v = Fa = !1);
        var p = {
            parameter: b ? null : d,
            path: b ? null : c,
            opt: {
                byLoadPrivate: function () {
                    "boolean" == a.type(h) && (a.axZm.fullScreenApi = h);
                    Zi = k ? !0 : !1;
                    setTimeout(function () {
                        tg(!1, function () {
                            yd()
                        }, !0, !0, function () {
                            xe && (jl = wg = null,
                                A.fullScreenRel = xe,
                                "window" != r ? (a.axZm.fullScreenRelSave = xe,
                                    a.axZm.ovrFsInitPause = !0) : xe && Kh && xe != Kh && (a.axZm.fullScreenRelSave = xe,
                                        A.fullScreenRel = Kh,
                                        a.axZm.ovrFsInitPause = !0),
                                Kh = xe = null,
                                ib.remove());
                            Zi = !1
                        });
                        a.axZmLR = 0;
                        setTimeout(function () {
                            Vn();
                            a("#" + zb).axZmRemove(!0)
                        }, 300)
                    }, a.axZm.useSess || !M ? 100 : 1)
                },
                byFullScreenClosePrivate: function () {
                    v && wn(3);
                    setTimeout(function () {
                        a("#" + rg).axZmRemove(!0)
                    }, 300)
                },
                woFS: v ? "yes" : !0,
                noApiFStest: !0,
                relCont: r
            },
            divID: rg
        };
        a.extend(!0, p.opt, f);
        a("<div />").css({
            display: E
        }).attr("id", rg).appendTo("body");
        r && "window" != r && a("#" + r).css("position");
        Wa(navigator.userAgent, "safari");
        aj = cd();
        "window" == r || !1 === r ? (d = a("<div />").attr("id", zb),
            q.enable && d.addClass("zFsOResOverlay"),
            m && d.addClass(m),
            Nc() && window.scrollTo(0, 1),
            d.css({
                position: Nc() || ib ? V : "fixed",
                left: 0,
                top: Nc() ? 1 : 0,
                width: ib ? "100%" : Cd(!0),
                height: ib ? "100%" : Kc(!0, !1, !0),
                zIndex: 99999999,
                opacity: q.opacity
            }),
            ib ? d.appendTo("#axZm_zoomLayer") : d.appendTo("body")) : r && (d = a("<div />").attr("id", zb),
                q.enable && d.addClass("axZm_loading"),
                m && d.addClass(m),
                f = a("#" + r).css("position"),
                f = "absolute" == f || "relative" == f || "fixed" == f,
                d.css({
                    position: V,
                    zIndex: 99999999,
                    opacity: q.opacity,
                    width: f ? "100%" : a("#" + r).width(),
                    height: f ? "100%" : a("#" + r).height()
                }),
                f && d.css({
                    left: 0,
                    top: 0
                }),
                ib ? d.appendTo("#axZm_zoomLayer") : a("#" + r).html(d));
        if (b)
            a("#" + p.divID).html(c),
                p.relCont = r,
                setTimeout(function () {
                    a.fn.axZm(p.opt)
                }, 100);
        else
            return p.postMode = xa,
                Zp(p)
    }
    function Pr() {
        lk();
        var b = Fb(G);
        $ = a("msie" == D.name && 9 <= D.versionNumber || D.opera ? "<svg />" : "<div />").css({
            position: V,
            display: kl ? fa : E,
            width: b.w || z,
            height: b.h || y,
            left: b.l || 0,
            top: b.t || 0,
            backgroundColor: Ge,
            pointerEvents: E,
            zIndex: 2
        }).attr("id", "axZmHotspot").css(Sa()).appendTo(na)
    }
    function lk() {
        $ && ($.axZmRemove(),
            $ = null);
        ma = null;
        ma = {};
        jb = null;
        jb = {}
    }
    function Ui(a) {
        $ && ($.css({
            display: E
        }),
            a && (kl = !1))
    }
    function Sk(a) {
        (a || !1 != kl) && $ && ($.css({
            display: fa
        }),
            a && (kl = !0),
            jg())
    }
    function im() {
        if ($ && !fb) {
            if ($.css("display") == fa)
                return Ui(1),
                    0;
            Sk(1);
            return 1
        }
    }
    function dn() {
        a(".axZmHoverTooltip").axZmRemove()
    }
    function Ue(b, c, d) {
        if (U() && (b = b || a.axZm.hotspots,
            a.axZm.hotspots = b,
            t(b))) {
            Qb();
            var f = ta();
            a.each(b, function (b, c) {
                t(c.position) || (a.axZm.hotspots[b].position = {})
            });
            f || (lk(),
                a.each(a.axZm.hotspots, function (b, c) {
                    if (t(c.position[a.axZm.zoomID]) || t(c.position[a.axZm.zoomGA[a.axZm.zoomID].img]))
                        f = !0
                }));
            f && (Pr(),
                Qr(),
                setTimeout(function () {
                    a.each(a.axZm.hotspots, function (a, b) {
                        Rr(a)
                    });
                    setTimeout(function () {
                        K(c) && c(d)
                    }, 0)
                }, 10))
        }
    }
    function Qr() {
        t(a.axZm.hotspots) && (ta(),
            a.each(a.axZm.hotspots, function (b, c) {
                if (t(c.position)) {
                    var d = a.extend({}, Ag, c);
                    c = Ta(d);
                    a.axZm.hotspots[b] = Ta(c);
                    a.each(c.position, function (c, d) {
                        if (t(d)) {
                            if (!(0 < c)) {
                                var h = c;
                                if (c = a.axZm.zoomGA[a.axZm.zoomID].img == h ? w(a.axZm.zoomID) : a.axZm.zoomReverse[c])
                                    a.axZm.hotspots[b].position[c] = d,
                                        delete a.axZm.hotspots[b].position[h]
                            }
                            c && (h = Lh(d, !1),
                                a.axZm.hotspots[b].position[c].l = h.left,
                                a.axZm.hotspots[b].position[c].t = h.top,
                                h.width && (a.axZm.hotspots[b].position[c].w = h.width),
                                h.height && (a.axZm.hotspots[b].position[c].h = h.height))
                        }
                    })
                }
            }))
    }
    function oq(b, c, d, f) {
        c = vh(c);
        return a.axZm.hotspots && t(a.axZm.hotspots[b]) && t(d) ? (a.axZm.hotspots[b].position[c] = d,
            d = Lh(d),
            a.axZm.hotspots[b].position[c].l = d.left,
            a.axZm.hotspots[b].position[c].t = d.top,
            d.width && (a.axZm.hotspots[b].position[c].w = d.width),
            d.height && (a.axZm.hotspots[b].position[c].h = d.height),
            f && c == a.axZm.zoomID && ma && ma[b].css(dj(b)),
            !0) : !1
    }
    function ll(a, c) {
        "string" == typeof a ? -1 != a.indexOf("%") ? a = ea(c * (parseFloat(a) / 100)) : -1 != left.indexOf("px") && (a = ea(parseInt(a))) : "number" == typeof a && (a = parseInt(a));
        return a
    }
    function Lh(b, c, d) {
        if (t(b)) {
            var f = {}
                , g = a.axZm.ow
                , h = a.axZm.oh;
            c && (g = G.width(),
                h = G.height());
            b.left && b.top || 0 <= b.left && 0 <= b.top ? (Wa(b.left, "%") && (f.left = parseFloat(b.left)),
                Wa(b.top, "%") && (f.top = parseFloat(b.top)),
                Wa(b.width, "%") && (f.width = parseFloat(b.width)),
                Wa(b.height, "%") && (f.height = parseFloat(b.height)),
                f.left || (f.left = parseFloat(b.left) / g * 100),
                f.top || (f.top = parseFloat(b.top) / h * 100),
                d && (f.left += "%",
                    f.top += "%"),
                b.width && !f.width && (f.width = parseFloat(b.width) / g * 100,
                    d && (f.width += "%")),
                b.height && !f.height && (f.height = parseFloat(b.height) / h * 100,
                    d && (f.height += "%"))) : f = {
                        left: !1,
                        top: !1
                    };
            return f
        }
    }
    function zn(b, c) {
        if ((!ta() || a.axZm.spinPreloaded) && t(a.axZm.hotspots) && a.axZm.hotspots[b]) {
            var d = a.extend(!0, {}, {
                zoomID: !1,
                zoomLevel: !1,
                zoomToRect: !1,
                findMiddle: !1,
                spinAndZoom: !1,
                switchQuick: !1,
                speed: a.axZm.zoomSpeed,
                speedZoomed: a.axZm.zoomSpeed,
                easing: a.axZm.zoomEaseIn,
                callback: null
            }, c)
                , f = function () {
                    if (ma[b]) {
                        var c = ma[b], f = a.axZm.hotspots[b], k = c.css("visibility"), l = c.css("display"), m = !1, n = f.shape, q = f.position, u = ta(), r = !1, v;
                        l == E || k && "hidden" == k.toLowerCase() || (m = !0);
                        d.zoomLevel && w(d.zoomLevel) != id() && (m = !1,
                            r = !0);
                        d.zoomID && q[d.zoomID] && (v = d.zoomID,
                            v != a.axZm.zoomID && (m = !1));
                        !v && q[a.axZm.zoomID] && (v = a.axZm.zoomID);
                        var p = function (l, m) {
                            var q = pq(b, m ? m : null)
                                , p = Ta(q);
                            k = c.css("visibility");
                            "rect" == n && (p.left = q.left + w(q.width / 2),
                                p.top = q.top + w(q.height / 2));
                            var s = {
                                motion: d.easing,
                                motionZoomed: d.easing,
                                speed: d.speed,
                                speedZoomed: d.speedZoomed,
                                ajxTo: d.speed,
                                callback: d.callback
                            }
                                , v = d.zoomToRect;
                            if ("rect" == n && Ob(v)) {
                                p = a.extend({}, s, {
                                    x1: q.left - v,
                                    y1: q.top - v,
                                    x2: q.left + q.width + v,
                                    y2: q.top + q.height + v
                                });
                                if (l)
                                    return p.action = "zoomTo",
                                        p;
                                vb(p)
                            } else if (k && "hidden" == k.toLowerCase() || r || d.spinAndZoom && u) {
                                q = !1;
                                0 == f.zoomRangeMin && 100 == f.zoomRangeMax && (q = !0);
                                p = a.extend({}, s, {
                                    x1: p.left,
                                    y1: p.top,
                                    zoomLevel: d.zoomLevel ? w(d.zoomLevel) + "%" : q ? !1 : (f.zoomRangeMin ? f.zoomRangeMin : f.zoomRangeMax) + "%"
                                });
                                if (l)
                                    return p.action = "zoomTo",
                                        p;
                                vb(p)
                            } else {
                                p = a.extend({}, s, {
                                    x1: p.left,
                                    y1: p.top
                                });
                                if (l)
                                    return p.action = "panTo",
                                        p;
                                yk(p)
                            }
                        };
                        if (!v && u || d.findMiddle && u) {
                            var s = []
                                , t = 0
                                , x = 0;
                            s[0] = [];
                            a.each(q, function (b, c) {
                                b = parseInt(b);
                                0 != x && -1 == a.inArray(b - 1, s[t]) && (t++ ,
                                    s[t] = []);
                                s[t].push(b);
                                x++
                            });
                            var l = s.length
                                , y = s[l - 1]
                                , z = [];
                            1 < l && 1 == s[0][0] && y[y.length - 1] == a.axZm.numGA && (s[0] = a.merge(y, s[0]),
                                s.splice(l - 1));
                            a.each(s, function (a, b) {
                                z[a] = b.length
                            });
                            l = Math.max.apply(Math, z);
                            l = a.inArray(l, z);
                            1 != l && s[l] && (l = s[l],
                                y = v,
                                v = l[Aa((l.length - 1) / 2)],
                                q[v] || (v = null),
                                v && v != y && (m = !1))
                        }
                        m ? p() : a.each(q, function (b, c) {
                            v && (b = v);
                            if (u)
                                if (d.spinAndZoom) {
                                    var f = p(!0, parseInt(b));
                                    xh(parseInt(b), !1, !1, d.callback, f ? f : null)
                                } else
                                    xh(parseInt(b), !1, !1, p);
                            else
                                parseInt(b) != a.axZm.zoomID ? d.switchQuick ? Uk(parseInt(b), p) : rd(parseInt(b), !1, !1, p) : p();
                            return !1
                        })
                    }
                };
            ta() || ma[b] ? f() : d.zoomID && (d.switchQuick ? Uk(d.zoomID, setTimeout(function () {
                zn(b, c)
            }, 1)) : rd(d.zoomID, !1, !1, setTimeout(function () {
                zn(b, c)
            }, 1)))
        }
    }
    function dj(b) {
        var c = a.axZm.hotspots[b]
            , d = c.position
            , f = a.axZm.zoomID
            , g = {};
        c.enabled && !c.dis && t(d[f]) && 0 <= d[f].l ? (g = {
            left: d[f].l + "%",
            top: d[f].t + "%",
            display: fa
        },
            d[f].w && d[f].h && (g.width = d[f].w + "%",
                g.height = d[f].h + "%")) : g = {
                    display: E
                };
        (b = qq(b, "ret")) && g.display == fa && (g.visibility = b);
        return g
    }
    function Gp() {
        $ && t(a.axZm.hotspots) && a.each(a.axZm.hotspots, function (a, c) {
            ma[a] && qq(a, "set")
        })
    }
    function qq(b, c) {
        var d = a.axZm.hotspots[b]
            , f = d.zoomRangeMin
            , d = d.zoomRangeMax
            , g = Fg
            , h = "";
        0 < g && (0 != f || 100 != d) && (h = g >= f && g <= d ? "visible" : "hidden");
        if ("ret" == c)
            return a.axZm.hotspots[b].vis = h;
        h && "set" == c && h != a.axZm.hotspots[b].vis && (ma[b].css("visibility", h),
            a.axZm.hotspots[b].vis = h)
    }
    function Sr(b, c) {
        if (b && $ && t(a.axZm.hotspots)) {
            c = c || "enable";
            var d = 0
                , f = function (b) {
                    if (a.axZm.hotspots[b] && ma[b]) {
                        d++;
                        var f = c;
                        "toggle" == c && (f = !0 === a.axZm.hotspots[b].enabled ? "disable" : "enable");
                        a.axZm.hotspots[b].enabled = "enable" == f ? !0 : !1;
                        ma[b].css(dj(b))
                    }
                };
            Yn(b) || t(b) ? a.each(b, function (a, b) {
                f(b)
            }) : f(b);
            return d
        }
    }
    function ml(a, c, d) {
        return (d.y - a.y) * (c.x - a.x) > (c.y - a.y) * (d.x - a.x)
    }
    function rq(a, c) {
        for (var d = 0, f = 0; 4 > f; f++)
            if (ml(a[f][0], c[0], c[1]) != ml(a[f][1], c[0], c[1]) && ml(a[f][0], a[f][1], c[0]) != ml(a[f][0], a[f][1], c[1])) {
                d = 1;
                break
            }
        return d
    }
    function nl(a, c) {
        return Math.sqrt(Math.pow(a.x - c.x, 2) + Math.pow(a.y - c.y, 2))
    }
    function ol(a, c) {
        var d = nl(a, c)
            , d = 180 / Math.PI * Math.acos((a.y - c.y) / d);
        a.x > c.x && (d *= -1);
        return d
    }
    function sq(a, c, d, f, g) {
        var h = 2 * Math.PI / 360 * a
            , k = Math.cos(h)
            , h = Math.sin(h)
            , l = 0
            , m = 0;
        g = g ? "%" : "px";
        0 < a && 90 > a ? l = -(c.x - d.x) / f + g : -90 > a && -180 < a ? m = -(c.y - d.y) / f + g : 90 <= a && 180 >= a && (m = -(c.y - d.y) / f + g,
            l = -(c.x - d.x) / f + g);
        return {
            filter: "progid:DXImageTransform.Microsoft.Matrix(SizingMethod='auto expand', M11=" + k + ", M12=" + -1 * h + ", M21=" + h + ", M22=" + k + ")",
            marginLeft: l,
            marginTop: m
        }
    }
    function Mh(b, c, d) {
        if (jb[b]) {
            var f = a.axZm.hotspots[b]
                , g = dj(b)
                , h = f.draftLineType
                , k = f.draftLineT2c
                , l = f.draftLineT2skew
                , m = H / F
                , n = parseFloat(f.draftPosLeft)
                , q = parseFloat(f.draftPosTop)
                , u = f.draftIndPos
                , x = a.axZm.zoomID;
            c && (c = ma[b].position(),
                c = Lh(c, !0, !0),
                g.left = c.left,
                g.top = c.top);
            !d && t(u) && t(u[x]) && (n = parseFloat(u[x].l),
                q = parseFloat(u[x].t));
            d && (n = jb[b].label.position(),
                q = Lh(n, !0, !0),
                n = r(parseFloat(q.left), 5),
                q = r(parseFloat(q.top), 5));
            if ("none" != g.display && 1 == h) {
                var v = {
                    x: n * m,
                    y: q
                }
                    , p = {
                        x: parseFloat(g.left) * m,
                        y: parseFloat(g.top)
                    };
                g.height = nl(v, p) + "%";
                "msie" == D.name && 9 > D.versionNumber ? g = a.extend(!0, {}, g, sq(ol(v, p), p, v, m, !0)) : g[ia("transform")] = "rotate(" + ol(v, p) + "deg)"
            } else if ("none" != g.display && 2 == h) {
                v = {
                    x: n,
                    y: q
                };
                p = {
                    x: parseFloat(g.left),
                    y: parseFloat(g.top)
                };
                h = Math.min(p.x, v.x);
                d = Math.min(p.y, v.y);
                u = Math.max(p.x, v.x) - h;
                x = Math.max(p.y, v.y) - d;
                c = w(f.draftLine);
                var s = 0
                    , J = 0
                    , y = 0
                    , z = 0
                    , f = v.y > p.y
                    , v = v.x < p.x
                    , m = 1 < u * m / x;
                l && (k = 4);
                3 == k || m && 1 == k || !m && 2 == k ? (f ? s = c : y = c,
                    v ? z = c : J = c) : (f ? y = c : s = c,
                        v ? J = c : z = c);
                g.left = h + "%";
                g.top = d + "%";
                g.width = u + "%";
                g.height = x + "%";
                k = {
                    borderTopWidth: s,
                    borderRightWidth: J,
                    borderBottomWidth: y,
                    borderLeftWidth: z
                };
                m = 1;
                l && (f ? (v && (m = -1),
                    k[ia("transform-origin")] = "0 0") : (v || (m = -1),
                        k[ia("transform-origin")] = "0 100%"),
                    k[ia("transform")] = "skewX(" + l * m + "deg)");
                jb[b].lineInner1.css(k)
            }
            jb[b].line.css(g);
            jb[b].label.css({
                left: n + "%",
                top: q + "%",
                display: g.display,
                visibility: g.visibility || ""
            })
        }
    }
    function An(b) {
        var c = a.axZm.hotspots[b];
        if (c && c.labelLine) {
            var d = a(".axZmHotspot_line", ma[b]);
            if (d.length) {
                var f = a(".axZmHotspot_label", ma[b]);
                if (f && ma[b].css("display") != E) {
                    var g = f.position()
                        , h = f.data("az_dim");
                    if (b = d.data("az_dimL")) {
                        var k = h.w
                            , l = h.h;
                        b = {
                            x: b.l,
                            y: b.t
                        };
                        var h = c.labelLine
                            , m = w(c.labelLinePoint)
                            , n = c.labelLineAdjust;
                        if (c = c.labelIndPar[a.axZm.zoomID])
                            c.p && (m = w(c.p)),
                                c.a && (n = c.a);
                        g.left += w(f.css("marginLeft"));
                        g.top += w(f.css("marginTop"));
                        var f = {
                            1: {
                                x: g.left,
                                y: g.top
                            },
                            2: {
                                x: g.left + k / 2,
                                y: g.top
                            },
                            3: {
                                x: g.left + k,
                                y: g.top
                            },
                            4: {
                                x: g.left + k,
                                y: g.top + l / 2
                            },
                            5: {
                                x: g.left + k,
                                y: g.top + l
                            },
                            6: {
                                x: g.left + k / 2,
                                y: g.top + l
                            },
                            7: {
                                x: g.left,
                                y: g.top + l
                            },
                            8: {
                                x: g.left,
                                y: g.top + l / 2
                            },
                            9: {
                                x: g.left + k / 2,
                                y: g.top + l / 2
                            }
                        }, q = [1, 2, 3, 4, 5, 6, 7, 8], u = [2, 4, 6, 8], r = [5, 7], v = [1, 3], p = [], c = 1, s, t = 0;
                        if (9 >= m)
                            c = m;
                        else {
                            if (10 == m)
                                p = q,
                                    t = 1;
                            else if (11 == m)
                                p = u,
                                    t = 1;
                            else if (12 == m)
                                p = r;
                            else if (13 == m)
                                p = v;
                            else
                                return;
                            g = {
                                1: {
                                    x: g.left + 0.5,
                                    y: g.top + 0.5
                                },
                                3: {
                                    x: g.left + k - 0.5,
                                    y: g.top + 0.5
                                },
                                5: {
                                    x: g.left + k - 0.5,
                                    y: g.top + l - 0.5
                                },
                                7: {
                                    x: g.left + 0.5,
                                    y: g.top + l - 0.5
                                }
                            };
                            g = [[g[1], g[3]], [g[3], g[5]], [g[5], g[7]], [g[7], g[1]]];
                            for (k = 0; k < p.length; k++)
                                (l = p[k],
                                    m = nl(f[l], b),
                                    s) ? !(m < s) || t && rq(g, [f[l], b]) || (s = m,
                                        c = l) : t && rq(g, [f[l], b]) || (c = l,
                                            s = m)
                        }
                        s = {};
                        s.height = nl(f[c], b) + h / 2 + w(n);
                        "msie" == D.name && 9 > D.versionNumber ? s = a.extend(!0, {}, s, sq(ol(f[c], b), b, f[c], 1, !1)) : s[ia("transform")] = "rotate(" + ol(f[c], b) + "deg)";
                        d.css(s)
                    }
                }
            }
        }
    }
    function jg() {
        $ && t(a.axZm.hotspots) && a.each(a.axZm.hotspots, function (b, c) {
            if (ma[b]) {
                ma[b].css(dj(b));
                Bn(b);
                var d = a.axZm.hotspots[b]
                    , f = a.axZm.zoomID;
                if (d.labelTitle && ma[b] && "none" != ma[b].css("display") && !tc(d.labelIndPar)) {
                    var g = d.labelIndPar[f]
                        , h = {}
                        , k = a(".axZmHotspot_label", ma[b]);
                    if (k.length) {
                        var l = k.data("az_dim")
                            , h = t(d.labelIndPar) && d.labelIndPar[f] ? yj(g.g, l.w, l.h, g.x, g.y, g.o) : yj(d.labelGravity, l.w, l.h, d.labelOffsetX, d.labelOffsetY, d.labelBaseOffset);
                        l.l = h.left;
                        l.t = h.top;
                        l.r = h.right;
                        l.b = h.bottom;
                        k.css(h).data("az_dim", l)
                    }
                }
                An(b);
                Mh(b)
            }
        })
    }
    function Bn(b) {
        if (ta() && !a.axZm.zAxis && "point" == a.axZm.hotspots[b].shape && $ && ma[b] && a.axZm.hotspots[b].perspective.keyFrame) {
            var c = a.axZm.hotspots[b].perspective
                , d = 360 / a.axZm.numGA * (c.keyFrame - a.axZm.zoomID);
            0 > d && (d = 360 + d);
            c.reverse && (d *= -1);
            d = "rotateY(" + -r(d) + "deg)";
            c.tilt && (d += "rotateX(" + c.tilt + "deg)");
            ma[b].css("perspective", w(c.perspective) + "px");
            a(".axZm_perspective", ma[b]).css(ia("transform"), d)
        }
    }
    function Tr(b, c, d, f, g) {
        var h = {
            name: "",
            posObj: "",
            autoPos: "",
            draggable: "",
            noRightClickRemove: "",
            callback: "",
            noInit: !1,
            autoTitle: !0,
            settings: {
                shape: "point"
            }
        }
            , k = {}
            , l = a.axZm.zoomID;
        t(b) ? (k = a.extend(!0, {}, h, b),
            b = k.name,
            c = k.posObj,
            d = k.autoPos,
            f = k.draggable) : k = h;
        g = g || k.settings.shape;
        k.settings.shape = g;
        "rect" == g && a.each({
            borderWidth: 2,
            borderStyle: "solid",
            borderColor: "green"
        }, function (a, b) {
            void 0 == k.settings[a] && (k.settings[a] = b)
        });
        b || (b = "rand_" + Math.random().toString(36).substring(2));
        a.axZm.hotspots || (a.axZm.hotspots = {});
        if (t(a.axZm.hotspots[b]))
            fc("Hotspot with this name (" + b + ") already exists");
        else {
            var m = {}
                , h = a.axZm.zoomGA[l].img
                , n = {
                    left: "50%",
                    top: "50%"
                }
                , q = {
                    left: "40%",
                    top: "40%",
                    width: "20%",
                    height: "20%"
                };
            t(c) && (m = Ta(c));
            if (d || !t(m[l]) && !t(m[h]))
                if (c = a.axZm.lastZoom) {
                    var u = c.x2 - c.x1
                        , r = c.y2 - c.y1;
                    "rect" == g ? q = {
                        left: w(c.x1 + 0.4 * u),
                        top: w(c.y1 + 0.4 * r),
                        width: w(0.2 * u),
                        height: w(0.2 * r)
                    } : n = {
                        left: w(c.x1 + 0.5 * u),
                        top: w(c.y1 + 0.5 * r)
                    }
                }
            d && a.each(a.axZm.zoomGA, function (a, b) {
                t(m[a]) || t(m[b.img]) || (m[b.img] = "rect" == g ? q : n)
            });
            !d && tc(m) && (m[l] = "rect" == g ? q : n);
            a.axZm.hotspots[b] = {};
            a.each(k.settings, function (c, d) {
                "position" != c && (a.axZm.hotspots[b][c] = d)
            });
            a.axZm.hotspots[b].position = m;
            k.autoTitle && !k.settings.altTitle && (a.axZm.hotspots[b].altTitle = b);
            var v = {
                pos: m[h],
                name: b
            };
            k.noInit || Ue(null, k.callback, v);
            f && setTimeout(function () {
                tq("", k.noRightClickRemove)
            }, 100);
            k.noInit && K(k.callback) && setTimeout(function () {
                k.callback(v)
            }, 100);
            return !0
        }
    }
    function Qp(b) {
        t(a.axZm.hotspots) && (a.each(a.axZm.hotspots, function (a, b) {
            Cn(a)
        }),
            lk(),
            K(b) && setTimeout(b, 1))
    }
    function Cn(b) {
        if (!t(a.axZm.hotspots) || !a.axZm.hotspots[b])
            return !1;
        a.axZm.hotspots[b] = null;
        delete a.axZm.hotspots[b];
        ma && ma[b] && (jb[b] && (jb[b].line.axZmRemove(),
            jb[b].label.axZmRemove(),
            delete jb[b]),
            ma[b].axZmRemove(),
            ma[b] = null,
            delete ma[b]);
        N("onHotspotDelete", b)
    }
    function uq(b, c, d) {
        if (!t(a.axZm.hotspots))
            return !1;
        var f = a.axZm.hotspots
            , g = {
                name: b
            };
        if (f[b] && f[b].position) {
            !d || 0 < d || (d = a.axZm.zoomReverse[d]);
            d = d || a.axZm.zoomID;
            d = w(d);
            g.frame = d;
            var h = a("#axZmHotspot_" + b);
            c || (c = f[b].position[d] ? "disable" : "enable");
            f[b].position[d] && "disable" == c ? (h.data("sP", f[b].position[d]),
                delete a.axZm.hotspots[b].position[d],
                d == a.axZm.zoomID && h.css({
                    display: E
                }),
                Mh(b),
                g.action = "disable",
                N("onHotspotToggle", g)) : "enable" == c && (f[b].position[d] || (c = h.data("sP"),
                    t(c) || (c = {
                        left: "50%",
                        top: "50%",
                        l: 50,
                        t: 50
                    }),
                    a.axZm.hotspots[b].position[d] = Ta(c),
                    d == a.axZm.zoomID && h.css({
                        left: c.left,
                        top: c.top,
                        display: fa
                    })),
                    Mh(b),
                    g.action = "enable",
                    N("onHotspotToggle", g))
        }
    }
    function vq(b, c) {
        if (!t(a.axZm.hotspots))
            return !1;
        var d = {};
        if (a.axZm.hotspots[b] && a.axZm.hotspots[b].position)
            return a.each(a.axZm.hotspots[b].position, function (b, g) {
                0 <= g.l && 0 <= g.t && (0 < b && c && (b = a.axZm.zoomGA[b].img),
                    d[b] = {
                        left: r(g.l, 6) + "%",
                        top: r(g.t, 6) + "%"
                    },
                    g.w && (d[b].width = r(g.w, 6) + "%",
                        d[b].height = r(g.h, 6) + "%"))
            }),
                d
    }
    function pq(b, c) {
        if (!t(a.axZm.hotspots))
            return !1;
        !c || 0 < c || (c = a.axZm.zoomReverse[c]);
        c = c || a.axZm.zoomID;
        var d = {};
        if (a.axZm.hotspots[b] && a.axZm.hotspots[b].position) {
            var f = a.axZm.hotspots[b].position[c];
            t(f) && (d = {
                left: f.l / 100 * H,
                top: f.t / 100 * F,
                l: f.l,
                t: f.t
            },
                f.w && (d.width = f.w / 100 * H,
                    d.height = f.h / 100 * F,
                    d.w = f.w,
                    d.h = f.h))
        }
        return d
    }
    function Ur(b, c, d) {
        if (!t(a.axZm.hotspots))
            return {};
        var f = {};
        a.each(a.axZm.hotspots, function (g, h) {
            f[g] = {};
            a.each(h, function (a, d) {
                if (void 0 !== Ag[a] && "vis" != a && "dis" != a) {
                    if (Ag[a] !== d || b)
                        c && K(d) && (d = d.toString().replace(/(\r\n|\n|\r\s+)/gm, "")),
                            f[g][a] = d;
                    Ag[a] && ("checked" == d ? f[g][a] = !0 : "undefined" == d ? f[g][a] = !1 : "false" == d ? f[g][a] = !1 : "true" == d && (f[g][a] = !0))
                }
            });
            f[g].position = vq(g, d)
        });
        return f
    }
    function Dn(b) {
        if (2 == b.button || 3 == b.which)
            b = a(this).data("name"),
                uq(a(this).data("name"), "disable"),
                a.axZm.hsRightClickDel && Cn(b)
    }
    function tq(b, c, d) {
        if (!t(a.axZm.hotspots))
            return !1;
        a.each(a.axZm.hotspots, function (f, g) {
            var h = a("#axZmHotspot_" + f)
                , k = "axZmHotspot_" + f + "_drag";
            if (b)
                h.is(".ui-draggable") && h.draggable("destroy"),
                    h.unbind(Ja, Dn),
                    K(a.fn.resizable) && h.is(".ui-resizable") && h.resizable("destroy"),
                    a("#" + k).axZmRemove();
            else {
                "rect" == g.shape && (a("#" + k).axZmRemove(),
                    a("<div />").css({
                        position: V,
                        width: "100%",
                        height: "100%",
                        left: 0,
                        top: 0,
                        zIndex: -1,
                        pointerEvents: "auto",
                        cursor: "move",
                        backgroundImage: "url(" + a.axZm.icon + "move_drag_64.png)",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat"
                    }).attr("id", k).appendTo("#axZmHotspot_" + f));
                var l = !1
                    , m = function () {
                        var b = h.position();
                        "rect" == g.shape && (b.width = h.width() + "px",
                            b.height = h.height() + "px");
                        b = Lh(b, !0, !0);
                        h.css(b);
                        h.css({
                            opacity: a.axZm.hotspots[f].opacity
                        });
                        oq(f, a.axZm.zoomID, b) || fc('Error modifying hotspots "' + f + '" position');
                        l = !1;
                        a("input, textarea").blur();
                        setTimeout(function () {
                            h.data("dragged", !1);
                            N("onHotspotsDragEnd", f);
                            K(d) && d(f)
                        }, 50)
                    }
                    , n = function () {
                        l || (h.data("dragged", !0),
                            h.css({
                                opacity: 0.7
                            }),
                            l = !0);
                        Mh(f, !0)
                    };
                h.is(".ui-draggable") && h.draggable("destroy");
                h.data("name", f).draggable({
                    refreshPositions: !0,
                    handler: "rect" == g.shape ? "#" + k : "",
                    delay: 0,
                    distance: 1,
                    scroll: !1,
                    appendTo: "#axZmHotspot",
                    start: function () {
                        h.data("dragged", !1);
                        N("onHotspotsDragStart", f)
                    },
                    drag: function () {
                        N("onHotspotsDragDrag", f);
                        n()
                    },
                    stop: function () {
                        m()
                    }
                });
                c || h.unbind(Ja, Dn).bind(Ja, Dn);
                "rect" == g.shape && (h.is(".ui-resizable") && h.resizable("destroy"),
                    h.resizable({
                        handles: "all",
                        start: function (b) {
                            a(this).data("dragged", !1)
                        },
                        resize: function (a) {
                            n()
                        },
                        stop: function (a) {
                            m()
                        }
                    }),
                    setTimeout(function () {
                        a("#axZmHotspot_" + f + " .ui-resizable-handle").css({
                            pointerEvents: "auto"
                        })
                    }, 1))
            }
        })
    }
    function Em(b) {
        if (a.axZm && Rd && Rd.length && a.axZm.dragToSpin) {
            var c = a.axZm.dragToSpin["fade" + b];
            if (jj) {
                var d = {};
                d.opacity = "In" == b ? 1 : 0;
                d[ia("transition")] = "opacity " + c / 1E3 + "s linear";
                Rd.css(d)
            } else
                Rd.fadeTo(c, 1, function () {
                    a(this).css("opacity", "")
                })
        } else
            Rd = null
    }
    function Hd(b, c) {
        a.axZm && a.axZm.dragToSpin && Rd && (c || !sc()) && (T(ip),
            T(jp),
            T(wq),
            b ? (Em("Out"),
                wq = setTimeout(function () {
                    Hd()
                }, w(a.axZm.dragToSpin.fadeOut) + 10)) : (Rd.stop(!0, !1).remove(),
                    Rd = null))
    }
    function Qb() {
        ec && (ec.axZmRemove(),
            ec = null,
            a("#axZmHotspotOverlay").axZmRemove(),
            a(window).unbind("orientationchange.azPop resize.azPop scroll.azPop"),
            a("body").unbind("click.azPop"))
    }
    function Vr(b, c, d) {
        if (t(b))
            Ue(b, d);
        else if (a.trim(b)) {
            !1 !== c && !0 !== c && (c = !1);
            b = a.trim(b);
            var f = function () {
                nf = b;
                Ue(!1, d)
            }
                , g = ".js" == b.substr(b.length - 3) ? "script" : "html";
            Ca ? ln(b + (c ? "" : "?_" + 1E3 * za()), f, function () {
                nf = !1
            }) : a.ajax({
                url: b,
                dataType: g,
                cache: c,
                success: function (c) {
                    if ("html" == g) {
                        var d = null;
                        try {
                            d = eval("(" + c.replace(/(\r\n|\n|\r)/gm, "") + ")")
                        } catch (l) { }
                        if (!U())
                            return !1;
                        t(d) ? a.axZm.hotspots = Ta(d) : (a.axZm.hotspots = {},
                            a.axZm.errors && Ae("Loaded Object from (" + b + ") contains errors", "Error loading hotspot file!", !1, !1))
                    }
                    f()
                },
                error: function (c) {
                    nf = !1;
                    a.axZm.errors && ("200" == c.status && "script" == g ? Ae("Loaded hotspots from (" + b + ") retuned errors", "Error loading hotspot file!", !1, !1) : Ae("An error " + c.status + " occurred while loading hotspots from " + b, "Error loading hotspot file!", !1, !1))
                }
            })
        } else
            K(d) && d()
    }
    function xq(a, c, d, f, g, h) {
        switch (a) {
            case "topLeft":
                a = -r(c + f);
                d = -r(d + f);
                break;
            case "top":
                a = -r(c / 2 + f);
                d = -r(d + f);
                break;
            case "topRight":
                a = 0;
                d = -r(d + f);
                break;
            case "right":
                a = 0;
                d = -r(d / 2 + f);
                break;
            case "bottomRight":
                d = a = 0;
                break;
            case "bottom":
                a = -r(c / 2 + f);
                d = 0;
                break;
            case "bottomLeft":
                a = -r(c + f);
                d = 0;
                break;
            case "left":
                a = -r(c + f);
                d = -r(d / 2 + f);
                break;
            default:
                a = -r(c / 2 + f),
                    d = -r(d / 2 + f)
        }
        return {
            l: a + g,
            t: d + h
        }
    }
    function Rr(b) {
        if ($ && t(a.axZm.hotspots) && t(a.axZm.hotspots[b])) {
            var c = a.axZm.hotspots[b];
            if (!ma[b] && t(c.position)) {
                var d = 0
                    , f = 0
                    , g = c.width
                    , h = c.height
                    , k = c.padding
                    , l = c.shape
                    , m = c.borderWidth
                    , n = c.hotspotObjects
                    , q = bd(c.altTitle)
                    , u = bd(c.labelTitle)
                    , r = bd(c.draftTitle)
                    , v = c.hotspotClass
                    , p = c.hotspotClassOnHover;
                "point" == l ? (f = xq(c.gravity, g, h, k, c.offsetX, c.offsetY),
                    d = f.l,
                    f = f.t) : (d = -k,
                        f = -k);
                m && (d -= m,
                    f -= m);
                d = {
                    position: V,
                    zIndex: c.zIndex,
                    opacity: Wb ? "" : c.opacity,
                    pointerEvents: "point" == l ? "auto" : E,
                    padding: k,
                    marginTop: f,
                    marginLeft: d,
                    backgroundColor: c.backColor || "",
                    cursor: c.cursor,
                    display: E
                };
                m && (d.borderWidth = m,
                    d.borderColor = c.borderColor,
                    d.borderStyle = c.borderStyle,
                    d.borderRadius = c.borderRadius);
                "point" == l ? (d.width = g,
                    d.height = h,
                    d.overflow = "visible") : d.opacity = c.opacity;
                ma[b] = a("<div />").addClass("axZmHotspotO").css(Sa()).css(d).css(dj(b)).attr({
                    id: "axZmHotspot_" + b
                });
                var m = a("<div />").attr({
                    id: "axZmHotspotText_" + b
                })
                    , s = "point" == l ? ma[b] : m;
                Wb || x || c.opacityOnHover == c.opacity || (s.bind(nc, function () {
                    ma[b].stop(!0, !1)[da]({
                        opacity: c.opacityOnHover
                    }, {
                            queue: !1,
                            duration: 150
                        })
                }),
                    s.bind(fk, function () {
                        ma[b].stop(!0, !1)[da]({
                            opacity: c.opacity
                        }, {
                                queue: !1,
                                duration: 150
                            })
                    }));
                d = {
                    position: V,
                    pointerEvents: E,
                    left: c.padding,
                    top: c.padding,
                    width: c.width,
                    height: c.height
                };
                if ("point" == l) {
                    var J = a("<div />").css(d).css({
                        zIndex: 1
                    }).addClass("axZm_perspective").appendTo(ma[b]), A;
                    c.hotspotImage && (A = Rh(c.hotspotImage));
                    var B = Rh(c.hotspotImageOnHover)
                        , D = a("<img>").attr({
                            id: "axZmHotspotImg_" + b,
                            src: vj
                        }).css({
                            width: c.width,
                            height: c.height,
                            pointerEvents: E
                        }).appendTo(J);
                    A ? pa(A, null, function () {
                        D.attr({
                            src: A
                        });
                        v && D.addClass(v);
                        p && !x && s.bind(Ua + ".az_img", function () {
                            D.addClass(p)
                        }).bind(oa + ".az_img", function () {
                            D.removeClass(p)
                        })
                    }) : (v && J.addClass(v),
                        p && !x && s.bind(Ua + ".az_img", function () {
                            J.addClass(p)
                        }).bind(oa + ".az_img", function () {
                            J.removeClass(p)
                        }));
                    B && (pa(B),
                        s.bind(gd("azHts"), function () {
                            a("#axZmHotspotImg_" + b, $).attr("src", B)
                        }),
                        s.bind(Be("azHts"), function () {
                            a("#axZmHotspotImg_" + b, $).attr("src", A)
                        }))
                }
                "point" == l ? m.css(d) : (m.css({
                    pointerEvents: "auto"
                }).addClass("axZmBorderBox"),
                    c.hotspotTextFill && m.css({
                        width: "100%",
                        height: "100%"
                    }));
                m.css({
                    zIndex: 2
                }).addClass("axZmHotspotText").addClass(c.hotspotTextClass || "");
                t(c.hotspotTextCss) && m.css(c.hotspotTextCss);
                var F = !1;
                c.hotspotText && (F = !0);
                m.html(bd(c.hotspotText) || "");
                m.appendTo(ma[b]);
                "point" == l || tc(n) || a.each(n, function (c, d) {
                    var f = a(d);
                    f.css({
                        position: V,
                        pointerEvents: "auto"
                    });
                    f.attr("id") || f.attr("id", "axZmHotspotObj_" + b + "_" + c);
                    if (f.attr("style")) {
                        F = !0;
                        try {
                            f.appendTo(ma[b])
                        } catch (g) { }
                    }
                });
                c.href && (F = !0,
                    "_blank" == c.hrefTarget ? s.bind("click", function () {
                        if (!0 === ma[b].data("dragged"))
                            return !1;
                        window.open(bd(c.href))
                    }) : s.bind("click", function () {
                        if (!0 === ma[b].data("dragged"))
                            return !1;
                        window.location.href = bd(c.href)
                    }));
                a.each(["click", nc, fk, Ua, oa, Ja, Ga, yh, Wi], function (a, d) {
                    if (c[d] && "string" == typeof c[d])
                        try {
                            F = !0,
                                c[d] = eval("(" + c[d].replace(/&#34;/g, '"').replace(/(\r\n|\n|\r)/gm, "") + ")")
                        } catch (f) { }
                    K(c[d]) && s.bind(d, function () {
                        if (!0 === ma[b].data("dragged"))
                            return !1;
                        c[d](b, c)
                    })
                });
                if (u) {
                    var n = c.labelGravity
                        , H = c.labelClass
                        , P = parseFloat(c.labelOpacity)
                        , d = parseInt(c.labelBaseOffset)
                        , k = parseInt(c.labelOffsetX)
                        , f = parseInt(c.labelOffsetY)
                        , u = a("<div />").addClass("axZmContentBox").addClass(H ? H : "axZmHotspotLabel").addClass("axZmHotspot_label").attr("id", "axZmLabel_" + b).css({
                            position: V,
                            zIndex: 7,
                            left: 0,
                            top: 0,
                            opacity: 1 > P ? P : ""
                        }).html(u).appendTo("body")
                        , H = u.width() + 1
                        , P = u.outerWidth() + 1
                        , N = u.outerHeight()
                        , L = {};
                    t(c.labelIndPar) && c.labelIndPar[a.axZm.zoomID] ? (n = c.labelIndPar[a.axZm.zoomID],
                        L = yj(n.g, P, N, n.x, n.y, n.o)) : L = yj(n, P, N, k, f, d);
                    u.css({
                        width: H
                    }).css(L).appendTo(ma[b]).bind(nc, function (a) {
                        a.preventDefault()
                    }).data("az_dim", {
                        hw: g,
                        hh: h,
                        w: P,
                        h: N,
                        l: L.left,
                        t: L.top,
                        r: L.right,
                        b: L.bottom
                    });
                    u = c.labelLine;
                    "point" == l && u && (n = {
                        pointerEvents: "none",
                        top: g / 2 - u / 2,
                        left: h / 2 - u / 2,
                        backgroundColor: c.labelLineColor,
                        width: w(u)
                    },
                        n[ia("transform-origin")] = u / 2 + "px " + u / 2 + "px",
                        a("<div />").css(n).data("az_dimL", {
                            l: g / 2,
                            t: h / 2
                        }).addClass("axZmHotspot_line").addClass("axZmBorderBox").css(ia("backface-visibility"), "hidden").attr("id", "axZmLine_" + b).appendTo(ma[b]))
                }
                if (r) {
                    var M = c.draftClick
                        , g = c.draftLineType
                        , h = c.draftLine
                        , u = !1;
                    jb[b] = {};
                    r = a("<div />").addClass(c.draftClass || "axZmHotspotLabelR").css({
                        margin: 1
                    }).html(r);
                    jb[b].label = a("<div />").addClass("axZmConentBox").addClass("axZmHotspot_labelR").append(r).attr("id", "axZmLabelR_" + b).css({
                        pointerEvents: "auto",
                        position: V,
                        zIndex: 7,
                        left: c.draftPosLeft + "%",
                        top: c.draftPosTop + "%"
                    }).appendTo("body");
                    c.draftTriggerClick && (u = 1,
                        r.css({
                            cursor: yc
                        }).bind("click", function (a) {
                            a.stopPropagation();
                            s.trigger("click")
                        }));
                    if (M) {
                        try {
                            M = eval("(" + M.replace(/&#34;/g, '"').replace(/(\r\n|\n|\r)/gm, "") + ")")
                        } catch (O) { }
                        K(M) && (u = 1,
                            r.css({
                                cursor: yc
                            }).bind("click", function (a) {
                                a.stopPropagation();
                                M(b, c)
                            }))
                    }
                    n = Ba(jb[b].label.outerWidth());
                    d = Ba(jb[b].label.outerHeight());
                    n = xq(c.draftGravity, n, d, 0, c.draftOffsetX, c.draftOffsetY);
                    d = {
                        zIndex: c.zIndex,
                        marginLeft: n.l,
                        marginTop: n.t,
                        pointerEvents: E
                    };
                    k = {};
                    f = c.draftBorderColor;
                    H = c.draftBackColor;
                    P = c.draftFontColor;
                    f && (k.borderColor = f);
                    H && (k.backgroundColor = H);
                    P && (k.color = P);
                    k.pointerEvents = u ? "auto" : "none";
                    r.css(k);
                    jb[b].label.css(d).appendTo($);
                    r = {};
                    u = {};
                    1 == g ? (r = {
                        pointerEvents: E,
                        height: 0,
                        backgroundColor: c.draftLineColor,
                        width: h
                    },
                        r[ia("transform-origin")] = "0px 0px",
                        r[ia("transform")] = "rotate(0deg)") : 2 == g && (jb[b].lineInner1 = a("<div />").addClass("axZmBorderBox"),
                            r = {
                                pointerEvents: E,
                                overflow: "hidden",
                                height: 0,
                                width: 0,
                                padding: h / 2,
                                marginTop: -h / 2,
                                marginLeft: -h / 2
                            },
                            u = {
                                pointerEvents: E,
                                position: "absolute",
                                width: "100%",
                                height: "100%",
                                left: 0,
                                top: 0,
                                backgroundColor: Ge,
                                borderStyle: c.draftLineT2s,
                                borderWidth: h,
                                borderColor: c.draftLineColor
                            },
                            u[ia("transform-origin")] = "0px 0px");
                    jb[b].line = a("<div />").css(r).data("az_dimL", {
                        l: n.l,
                        t: n.t
                    }).addClass("axZmHotspotR_line").addClass(1 == g ? "axZmBorderBox" : "axZmContentBox").css(ia("backface-visibility"), "hidden").attr("id", "axZmLineR_" + b);
                    c.draftLineClass && (1 == g ? jb[b].line.addClass(c.draftLineClass) : jb[b].lineInner1.addClass(c.draftLineClass));
                    2 == g && jb[b].lineInner1.addClass("axZmBorderBox").addClass("axZmHotspotRI1_line").css(u).appendTo(jb[b].line);
                    jb[b].line.appendTo($)
                }
                if (c.toolTipEvent != nc && q) {
                    var I, F = !0;
                    s.bind(gd("azToolTip"), function (b) {
                        if (!fd(b)) {
                            var d = c.altTitleAdjustX
                                , f = c.altTitleAdjustY
                                , g = c.altTitleClass;
                            I = a("<div />").addClass("axZmHoverTooltip");
                            g && I.addClass(g);
                            I.html(q).css({
                                display: fa,
                                position: V,
                                zIndex: wj
                            }).appendTo("body");
                            I.data("width", I.outerWidth());
                            I.data("height", I.outerHeight());
                            I.data("paddingX", w(I.css("paddingLeft")) + w(I.css("paddingRight")));
                            I.data("paddingY", w(I.css("paddingTop")) + w(I.css("paddingBottom")));
                            I.css({
                                left: b.pageX + d,
                                top: b.pageY + f
                            });
                            var h = Dd()
                                , k = dd();
                            a(this).unbind(uj("azToolTip")).bind(uj("azToolTip"), function (a) {
                                var b = Gl(a);
                                a = b.pageX;
                                var b = b.pageY
                                    , c = I.data("width")
                                    , g = I.data("height")
                                    , l = {};
                                l.left = a + c + d + 10 > h ? a - c - d + 16 - I.data("paddingX") : a + d;
                                b + g + f + 10 > k + cd() ? l.top = b - g : l.top = b + f;
                                I.css(l)
                            })
                        }
                    }).bind(Be("azToolTip"), function () {
                        a(this).unbind(uj("azToolTip"));
                        I && I.axZmRemove()
                    })
                }
                c.expHtml && s.bind("click", function (d) {
                    if (!0 === ma[b].data("dragged"))
                        return !1;
                    if (!K(a.axZmEb))
                        return fc("jquery.axZm.expButton.js not loaded!"),
                            Ae("jquery.axZm.expButton.js not loaded!", "Error"),
                            !1;
                    var f = c.expFullscreen ? "body" : "#axZm_zoomLayer";
                    Lc() && (f = "#axZm_zoomLayer");
                    a.axZmEb({
                        title: bd(c.expTitle),
                        descr: bd(c.expHtml),
                        gravity: function () {
                            var c;
                            var d = "body" == f ? 1 : 0;
                            if (t(a.axZm.hotspots)) {
                                if (c = {},
                                    a.axZm.hotspots[b]) {
                                    var g = a("#axZmHotspot_" + b);
                                    g.length && (d ? (c = g.offset(),
                                        c.top -= cd()) : (d = Fb(G),
                                            c = g.position(),
                                            c.left += d.l,
                                            c.top += d.t),
                                        c.left += w(g.css("marginLeft")),
                                        c.top += w(g.css("marginTop")))
                                }
                            } else
                                c = !1;
                            return c
                        },
                        hideScrlBar: !1,
                        marginX: 0,
                        marginY: 0,
                        autoOpen: !0,
                        removeOnClose: !0,
                        par: f,
                        parO: f
                    })
                });
                if (c.toolTipHtml || c.toolTipTitle || c.toolTipAjaxUrl) {
                    F = !0;
                    x && (c.toolTipEvent = "click");
                    s.bind(c.toolTipEvent == nc ? nc : "click", function (c) {
                        if (!0 === ma[b].data("dragged"))
                            return !1;
                        S(a(this), c)
                    });
                    var Q = !1
                        , R = null;
                    c.toolTipEvent == nc ? "hover" != c.toolTipGravity && "fullsize" != c.toolTipGravity && s.bind(fk, function () {
                        R = setTimeout(function () {
                            W(b);
                            R = null
                        }, c.toolTipHideTimout)
                    }) : Q = !0;
                    "fullsize" == c.toolTipGravity && (Q = !0);
                    var S = function (d, f) {
                        var g = a("#axZmToolTip_" + b).length;
                        Qb();
                        Hd();
                        T(R);
                        R = null;
                        if (fb || "click" == c.toolTipEvent && c.toolTipClickClose && g)
                            return !1;
                        var h = d.children(":first-child");
                        1 > h.length && (h = d.parent());
                        var g = a(document).scrollTop()
                            , k = a(document).scrollLeft()
                            , l = h.offset()
                            , m = h.outerWidth()
                            , n = h.outerHeight()
                            , q = bd(c.toolTipHtml)
                            , p = c.toolTipGravity
                            , s = c.toolTipGravFixed
                            , r = c.toolTipFullSizeOffset
                            , u = bd(c.toolTipTitle)
                            , v = bd(c.toolTipAjaxUrl)
                            , J = w(c.toolTipWidth)
                            , A = w(c.toolTipHeight)
                            , B = c.toolTipCustomClass
                            , C = w(c.toolTipAdjustX)
                            , D = w(c.toolTipAdjustY)
                            , h = c.toolTipAutoFlip
                            , F = c.toolTipOpacity
                            , H = c.toolTipFade
                            , G = c.toolTipEvent
                            , L = w(c.toolTipHideTimout)
                            , I = c.toolTipDraggable
                            , P = c.toolTipCloseIcon
                            , M = c.toolTipCloseIconWidth
                            , N = c.toolTipCloseIconHeight
                            , O = c.toolTipCloseIconOffset
                            , Z = c.toolTipCloseIconPosition
                            , U = c.toolTipCloseIconMouseOver
                            , S = c.toolTipOverlayShow
                            , Y = c.toolTipOverlayOpacity
                            , aa = c.toolTipOverlayColor
                            , ba = c.toolTipOverlayClickClose;
                        Lc() && (l.left -= k,
                            l.top -= g,
                            k = g = 0);
                        ec = a("<div />").addClass("axZmToolTipOuter").attr({
                            id: "axZmToolTip_" + b
                        }).css({
                            width: J,
                            "min-height": w(A) + "px"
                        });
                        var X = a("<div />").addClass(B ? B : "axZmToolTipInner").css({
                            "min-height": w(A) + "px",
                            opacity: H ? 0 : F
                        }).html(In(K(q) ? q(a.extend({}, !0, c, {
                            name: b
                        })) : q)).appendTo(ec);
                        v && a.ajax({
                            url: v,
                            dataType: "html",
                            cache: !0,
                            complete: function (a) {
                                200 == a.status && X.append(a.responseText)
                            }
                        });
                        u && (q = a("<div />").addClass("axZmToolTipTitle").addClass(c.toolTipTitleCustomClass || "").html(In(K(u) ? u(a.extend({}, !0, c, {
                            name: b
                        })) : u)).prependTo(X),
                            I && !x && (q.css({
                                cursor: "move"
                            }),
                                ec.draggable({
                                    refreshPositions: !1,
                                    delay: 0,
                                    distance: 1,
                                    scroll: !1,
                                    handle: q,
                                    appendTo: "body"
                                }).css({
                                    position: V
                                })));
                        "fullsize" == p && (s = !1);
                        I = Lc() || "fullsize" == p || s;
                        "fullscreen" == p && Lc() && Fa && (I = !0);
                        ec.appendTo(I ? na : "body");
                        if (c.toolTipFade)
                            X.stop(!0, !1)[da]({
                                opacity: c.toolTipOpacity
                            }, {
                                    queue: !1,
                                    duration: c.toolTipFade
                                });
                        S && (S = Pn(),
                            Y = a("<div />").css({
                                backgroundColor: aa,
                                opacity: Y,
                                position: !I && S ? "fixed" : V,
                                zIndex: I ? 2 : 999,
                                left: I ? "" : S ? 0 : ul(),
                                top: I ? "" : S ? 0 : cd(),
                                width: "100%",
                                height: "100%",
                                pointerEvents: E
                            }).attr("id", "axZmHotspotOverlay").addClass("axZmHotspotOverlay").appendTo(I ? na : "body"),
                            ba && Y.bind("click", function () {
                                W(b)
                            }).css("pointerEvents", "auto"));
                        var $ = ec.outerHeight()
                            , ja = ec.outerWidth();
                        Q || G != nc || ec.bind(oa, function () {
                            R = setTimeout(function () {
                                W(b);
                                R = null
                            }, L)
                        }).bind(Ua, function () {
                            T(R);
                            R = null
                        });
                        (Q || U) && pa(Rh(P), null, function () {
                            var c = M || 30
                                , d = N || 30
                                , f = Ob(O)
                                , g = {};
                            t(O) ? g = O : (Wa(Z, "left") ? g.left = f ? O : -(c / 2) : g.right = f ? O : -(c / 2),
                                Wa(Z, "top") ? g.top = f ? O : -(d / 2) : g.bottom = f ? O : -(d / 2));
                            "fullsize" != p && "fullscreen" != p || a.each(["top", "right", "bottom", "left"], function (a, b) {
                                -g[b] > r && (g[b] = -r)
                            });
                            a("<div />").css({
                                position: V,
                                zIndex: 999,
                                cursor: yc,
                                width: c,
                                height: d,
                                backgroundImage: "url(" + Rh(P) + ")"
                            }).addClass("axZmToolTipCloseIcon").css(g).bind("click", function () {
                                W(b)
                            }).appendTo(ec)
                        });
                        var ca = {}
                            , G = function (c) {
                                var d = 0
                                    , g = 0;
                                switch (c) {
                                    case "topLeft":
                                        s ? ca = {
                                            left: r,
                                            top: r
                                        } : (d = l.left - ja - C,
                                            g = l.top + D);
                                        break;
                                    case "top":
                                        s ? ca = {
                                            left: (z - ja) / 2,
                                            top: r
                                        } : (d = l.left - (ja - m) / 2 + C,
                                            g = l.top - $ - D);
                                        break;
                                    case "topRight":
                                        s ? ca = {
                                            right: r,
                                            top: r
                                        } : (d = l.left + m + C,
                                            g = l.top + D);
                                        break;
                                    case "right":
                                        s ? ca = {
                                            right: r,
                                            top: (y - $) / 2
                                        } : (d = l.left + m + C,
                                            g = l.top + D - $ / 2);
                                        break;
                                    case "bottomRight":
                                        s ? ca = {
                                            bottom: r,
                                            right: r
                                        } : (d = l.left + m + C,
                                            g = l.top + D - $);
                                        break;
                                    case "bottom":
                                        s && (ca = {
                                            bottom: r,
                                            left: (z - ja) / 2
                                        });
                                        d = l.left - (ja - m) / 2 + C;
                                        g = l.top + n + D;
                                        break;
                                    case "bottomLeft":
                                        s ? ca = {
                                            bottom: r,
                                            left: r
                                        } : (d = l.left - ja - C,
                                            g = l.top + D - $);
                                        break;
                                    case "left":
                                        s ? ca = {
                                            left: r,
                                            top: (y - $) / 2
                                        } : (d = l.left - ja - C,
                                            g = l.top + D - $ / 2);
                                        break;
                                    case "hover":
                                        s ? ca = {
                                            left: (z - ja) / 2,
                                            top: (y - $) / 2
                                        } : (d = l.left - (ja - m) / 2,
                                            g = l.top - ($ - n) / 2);
                                        break;
                                    case "fullsize":
                                        ec.css({
                                            left: r,
                                            top: r,
                                            width: z - 2 * r,
                                            height: y - 2 * r
                                        });
                                        c = y - 2 * r - 2 * w(X.css("paddingLeft"));
                                        X.css({
                                            height: c,
                                            overflow: "hidden"
                                        });
                                        var h = X.find("iframe");
                                        if (2 == X.children().length && h) {
                                            if ("100%" == h.attr("height")) {
                                                var k = X.find(".axZmToolTipTitle");
                                                h.css("height", c - w(k.outerHeight()) - w(k.css("marginBottom")) - w(k.css("marginTop")))
                                            }
                                            "100%" == h.attr("width") && h.css("width", X.innerWidth() - w(X.css("paddingLeft")) - w(X.css("paddingRight")));
                                            h = null
                                        }
                                        break;
                                    case "fullscreen":
                                        c = Lc(),
                                            ec.css({
                                                left: r + (c ? 0 : ul()),
                                                top: r + (c ? 0 : cd()),
                                                width: Dd() - 2 * r,
                                                height: dd() - 2 * r
                                            }),
                                            c = dd() - 2 * r - 2 * w(X.css("paddingLeft")),
                                            X.css({
                                                height: c,
                                                overflow: "hidden"
                                            }),
                                            h = X.find("iframe"),
                                            2 == X.children().length && h && ("100%" == h.attr("height") && (k = X.find(".axZmToolTipTitle"),
                                                h.css("height", c - w(k.outerHeight()) - w(k.css("marginBottom")) - w(k.css("marginTop")))),
                                                "100%" == h.attr("width") && h.css("width", X.innerWidth() - 2 * w(X.css("paddingLeft"))),
                                                h = null),
                                            f.stopPropagation(),
                                            a(window).bind("orientationchange.azPop resize.azPop scroll.azPop", function () {
                                                W(b)
                                            }),
                                            a("body").bind("click.azPop", function () {
                                                W(b)
                                            })
                                }
                                return {
                                    left: d,
                                    top: g
                                }
                            };
                        if ("fullsize" == p || "fullscreen" == p || s)
                            "fullsize" == p || "fullscreen" == p ? G(p) : (G(p),
                                ec.css(ca));
                        else {
                            if (h && "hover" != p)
                                if (Wa(p, "left") || Wa(p, "right"))
                                    l.left - k + m / 2 > Dd() / 2 ? (p = yb("right", "left", p),
                                        p = yb("Right", "Left", p)) : (p = yb("left", "right", p),
                                            p = yb("Left", "Right", p));
                                else if ("bottom" == p || "top" == p)
                                    p = l.top - g + n / 2 > dd() / 2 ? "top" : "bottom";
                            h = G(p);
                            h.top < g + 20 ? "top" != p ? h.top = g + 20 : h = G("bottom") : h.top + $ + 10 > g + dd() && ("bottom" != p ? h.top = g + dd() - $ - 10 : h = G("top"));
                            h.left < k + 10 ? "left" != p ? h.left = k + 10 : h = G("right") : h.left + ja + 10 > k + Dd() && ("right" != p ? h.left = k + Dd() - ja - 10 : h = G("left"));
                            ec.css({
                                left: h.left,
                                top: h.top
                            })
                        }
                    }
                        , W = function (b) {
                            a(".axZmToolTipOuter").not("#axZmToolTip_" + b).axZmRemove();
                            if (c.toolTipFade)
                                a("#axZmToolTip_" + b)[da]({
                                    opacity: 0
                                }, {
                                        queue: !1,
                                        duration: c.toolTipFade,
                                        complete: function () {
                                            a(this).axZmRemove(!0)
                                        }
                                    });
                            else
                                a("#axZmToolTip_" + b).axZmRemove(!0);
                            a("#axZmHotspotOverlay").axZmRemove();
                            a(window).unbind("orientationchange.azPop resize.azPop scroll.azPop");
                            a("body").unbind("click.azPop")
                        }
                }
                F || "rect" != l || m.css("paddingTop", 0);
                ma[b].appendTo($);
                An(b);
                Mh(b);
                Bn(b);
                s.data("aZmWL") || s.data("aZmWL", 1).axZmUnWheel().axZmWheel(function (a, b) {
                    Ml ? ko(a, b) : jo(a, b)
                });
                var U = c.onRender;
                if (U && null !== U) {
                    if ("string" == typeof U)
                        try {
                            F = !0,
                                U = eval("(" + U.replace(/&#34;/g, '"').replace(/(\r\n|\n|\r)/gm, "") + ")")
                        } catch (Y) { }
                    K(U) && setTimeout(function () {
                        U(b, c)
                    }, 0)
                }
            }
        }
    }
    function wr() {
        var b = !1;
        a.each(Wr, function (a, d) {
            if (La(d))
                return b = !0,
                    !1
        });
        return La("onZoomStart") && !li ? !0 : b
    }
    function Wf(a, c) {
        if (0 == a.length)
            return "";
        var d;
        d = void 0;
        d = "undefined" == typeof d ? !1 : d;
        var f, g, h, k, l, m = [], n;
        n = d ? En(a) : a;
        for (var q = 0; q < n.length; q += 4)
            f = of.indexOf(n.charAt(q)),
                g = of.indexOf(n.charAt(q + 1)),
                k = of.indexOf(n.charAt(q + 2)),
                l = of.indexOf(n.charAt(q + 3)),
                h = f << 18 | g << 12 | k << 6 | l,
                f = h >>> 16 & 255,
                g = h >>> 8 & 255,
                h &= 255,
                m[q / 4] = String.fromCharCode(f, g, h),
                64 == l && (m[q / 4] = String.fromCharCode(f, g)),
                64 == k && (m[q / 4] = String.fromCharCode(f));
        k = m.join("");
        d = d ? En(k) : k;
        d = pl(d);
        k = pl(ej(c).slice(0, 16));
        l = d.length;
        f = d[l - 1];
        g = d[0];
        for (n = 2654435769 * Aa(6 + 52 / l); 0 != n;) {
            m = n >>> 2 & 3;
            for (q = l - 1; 0 <= q; q--)
                f = d[0 < q ? q - 1 : l - 1],
                    f = (f >>> 5 ^ g << 2) + (g >>> 3 ^ f << 4) ^ (n ^ g) + (k[q & 3 ^ m] ^ f),
                    g = d[q] -= f;
            n -= 2654435769
        }
        return En(yq(d).replace(/\0+$/, ""))
    }
    function pl(a) {
        for (var c = Array(Ba(a.length / 4)), d = 0; d < c.length; d++)
            c[d] = a.charCodeAt(4 * d) + (a.charCodeAt(4 * d + 1) << 8) + (a.charCodeAt(4 * d + 2) << 16) + (a.charCodeAt(4 * d + 3) << 24);
        return c
    }
    function yq(a) {
        for (var c = Array(a.length), d = 0; d < a.length; d++)
            c[d] = String.fromCharCode(a[d] & 255, a[d] >>> 8 & 255, a[d] >>> 16 & 255, a[d] >>> 24 & 255);
        return c.join("")
    }
    function ej(a) {
        a = a.replace(/[\u0080-\u07ff]/g, function (a) {
            a = a.charCodeAt(0);
            return String.fromCharCode(192 | a >> 6, 128 | a & 63)
        });
        return a = a.replace(/[\u0800-\uffff]/g, function (a) {
            a = a.charCodeAt(0);
            return String.fromCharCode(224 | a >> 12, 128 | a >> 6 & 63, 128 | a & 63)
        })
    }
    function En(a) {
        a = a.replace(/[\u00e0-\u00ef][\u0080-\u00bf][\u0080-\u00bf]/g, function (a) {
            a = (a.charCodeAt(0) & 15) << 12 | (a.charCodeAt(1) & 63) << 6 | a.charCodeAt(2) & 63;
            return String.fromCharCode(a)
        });
        return a = a.replace(/[\u00c0-\u00df][\u0080-\u00bf]/g, function (a) {
            a = (a.charCodeAt(0) & 31) << 6 | a.charCodeAt(1) & 63;
            return String.fromCharCode(a)
        })
    }
    function Fn(a) {
        var c = function (a, b) {
            var c, d, f, g, h;
            f = a & 2147483648;
            g = b & 2147483648;
            c = a & 1073741824;
            d = b & 1073741824;
            h = (a & 1073741823) + (b & 1073741823);
            return c & d ? h ^ 2147483648 ^ f ^ g : c | d ? h & 1073741824 ? h ^ 3221225472 ^ f ^ g : h ^ 1073741824 ^ f ^ g : h ^ f ^ g
        }, d = function (a, b, d, f, g, h, k) {
            a = c(a, c(c(b & d | ~b & f, g), k));
            return c(a << h | a >>> 32 - h, b)
        }, f = function (a, b, d, f, g, h, k) {
            a = c(a, c(c(b & f | d & ~f, g), k));
            return c(a << h | a >>> 32 - h, b)
        }, g = function (a, b, d, f, g, h, k) {
            a = c(a, c(c(b ^ d ^ f, g), k));
            return c(a << h | a >>> 32 - h, b)
        }, h = function (a, b, d, f, g, h, k) {
            a = c(a, c(c(d ^ (b | ~f), g), k));
            return c(a << h | a >>> 32 - h, b)
        }, k = function (a) {
            var b = "", c = "", d;
            for (d = 0; 3 >= d; d++)
                c = a >>> 8 * d & 255,
                    c = "0" + c.toString(16),
                    b += c.substr(c.length - 2, 2);
            return b
        }, l = [], m, n, q, r, w, v, p, s, t;
        a = ej(a);
        l = function (a) {
            var b, c = a.length;
            b = c + 8;
            for (var d = 16 * ((b - b % 64) / 64 + 1), f = Array(d - 1), g = 0, h = 0; h < c;)
                b = (h - h % 4) / 4,
                    g = h % 4 * 8,
                    f[b] |= a.charCodeAt(h) << g,
                    h++;
            b = (h - h % 4) / 4;
            f[b] |= 128 << h % 4 * 8;
            f[d - 2] = c << 3;
            f[d - 1] = c >>> 29;
            return f
        }(a);
        v = 1732584193;
        p = 4023233417;
        s = 2562383102;
        t = 271733878;
        a = l.length;
        for (m = 0; m < a; m += 16)
            n = v,
                q = p,
                r = s,
                w = t,
                v = d(v, p, s, t, l[m + 0], 7, 3614090360),
                t = d(t, v, p, s, l[m + 1], 12, 3905402710),
                s = d(s, t, v, p, l[m + 2], 17, 606105819),
                p = d(p, s, t, v, l[m + 3], 22, 3250441966),
                v = d(v, p, s, t, l[m + 4], 7, 4118548399),
                t = d(t, v, p, s, l[m + 5], 12, 1200080426),
                s = d(s, t, v, p, l[m + 6], 17, 2821735955),
                p = d(p, s, t, v, l[m + 7], 22, 4249261313),
                v = d(v, p, s, t, l[m + 8], 7, 1770035416),
                t = d(t, v, p, s, l[m + 9], 12, 2336552879),
                s = d(s, t, v, p, l[m + 10], 17, 4294925233),
                p = d(p, s, t, v, l[m + 11], 22, 2304563134),
                v = d(v, p, s, t, l[m + 12], 7, 1804603682),
                t = d(t, v, p, s, l[m + 13], 12, 4254626195),
                s = d(s, t, v, p, l[m + 14], 17, 2792965006),
                p = d(p, s, t, v, l[m + 15], 22, 1236535329),
                v = f(v, p, s, t, l[m + 1], 5, 4129170786),
                t = f(t, v, p, s, l[m + 6], 9, 3225465664),
                s = f(s, t, v, p, l[m + 11], 14, 643717713),
                p = f(p, s, t, v, l[m + 0], 20, 3921069994),
                v = f(v, p, s, t, l[m + 5], 5, 3593408605),
                t = f(t, v, p, s, l[m + 10], 9, 38016083),
                s = f(s, t, v, p, l[m + 15], 14, 3634488961),
                p = f(p, s, t, v, l[m + 4], 20, 3889429448),
                v = f(v, p, s, t, l[m + 9], 5, 568446438),
                t = f(t, v, p, s, l[m + 14], 9, 3275163606),
                s = f(s, t, v, p, l[m + 3], 14, 4107603335),
                p = f(p, s, t, v, l[m + 8], 20, 1163531501),
                v = f(v, p, s, t, l[m + 13], 5, 2850285829),
                t = f(t, v, p, s, l[m + 2], 9, 4243563512),
                s = f(s, t, v, p, l[m + 7], 14, 1735328473),
                p = f(p, s, t, v, l[m + 12], 20, 2368359562),
                v = g(v, p, s, t, l[m + 5], 4, 4294588738),
                t = g(t, v, p, s, l[m + 8], 11, 2272392833),
                s = g(s, t, v, p, l[m + 11], 16, 1839030562),
                p = g(p, s, t, v, l[m + 14], 23, 4259657740),
                v = g(v, p, s, t, l[m + 1], 4, 2763975236),
                t = g(t, v, p, s, l[m + 4], 11, 1272893353),
                s = g(s, t, v, p, l[m + 7], 16, 4139469664),
                p = g(p, s, t, v, l[m + 10], 23, 3200236656),
                v = g(v, p, s, t, l[m + 13], 4, 681279174),
                t = g(t, v, p, s, l[m + 0], 11, 3936430074),
                s = g(s, t, v, p, l[m + 3], 16, 3572445317),
                p = g(p, s, t, v, l[m + 6], 23, 76029189),
                v = g(v, p, s, t, l[m + 9], 4, 3654602809),
                t = g(t, v, p, s, l[m + 12], 11, 3873151461),
                s = g(s, t, v, p, l[m + 15], 16, 530742520),
                p = g(p, s, t, v, l[m + 2], 23, 3299628645),
                v = h(v, p, s, t, l[m + 0], 6, 4096336452),
                t = h(t, v, p, s, l[m + 7], 10, 1126891415),
                s = h(s, t, v, p, l[m + 14], 15, 2878612391),
                p = h(p, s, t, v, l[m + 5], 21, 4237533241),
                v = h(v, p, s, t, l[m + 12], 6, 1700485571),
                t = h(t, v, p, s, l[m + 3], 10, 2399980690),
                s = h(s, t, v, p, l[m + 10], 15, 4293915773),
                p = h(p, s, t, v, l[m + 1], 21, 2240044497),
                v = h(v, p, s, t, l[m + 8], 6, 1873313359),
                t = h(t, v, p, s, l[m + 15], 10, 4264355552),
                s = h(s, t, v, p, l[m + 6], 15, 2734768916),
                p = h(p, s, t, v, l[m + 13], 21, 1309151649),
                v = h(v, p, s, t, l[m + 4], 6, 4149444226),
                t = h(t, v, p, s, l[m + 11], 10, 3174756917),
                s = h(s, t, v, p, l[m + 2], 15, 718787259),
                p = h(p, s, t, v, l[m + 9], 21, 3951481745),
                v = c(v, n),
                p = c(p, q),
                s = c(s, r),
                t = c(t, w);
        return (k(v) + k(p) + k(s) + k(t)).toLowerCase()
    }
    function Db(a) {
        if (jf[a])
            return jf[a];
        var c = '\\/?%*:"<>.,|()&= '.split("");
        if ("md5" == fj) {
            var d = kb(".", a);
            d || (d = a);
            c = Fn(d);
            c = c.charAt(0) + "/" + c.charAt(1) + "/";
            return jf[a] = c
        }
        if ("md5_2" == fj)
            return (d = kb(".", a)) || (d = a),
                c = Fn(d),
                c = c.substr(0, 2) + "/" + c.substr(2, 2) + "/",
                c = c.replace("ad", "g0"),
                jf[a] = c;
        if ("char" == fj) {
            (d = kb(".", a)) || (d = a);
            var f = d.split("")
                , d = f[0] || "_"
                , g = f[1] || "_";
            hc(d, c) && (d = "_");
            hc(g, c) && (g = "_");
            jf[a] = d + "/" + g + "/";
            return d + "/" + g + "/"
        }
        if ("char_2" == fj) {
            (d = kb(".", a)) || (d = a);
            var f = d.split("")
                , d = f[0] || "_"
                , g = f[1] || "_"
                , h = f[2] || "_"
                , f = f[3] || "_";
            hc(d, c) && (d = "_");
            hc(g, c) && (g = "_");
            hc(h, c) && (h = "_");
            hc(f, c) && (d = "_");
            c = (d + g + "/" + h + f + "/").replace("ad", "g0");
            return jf[a] = c
        }
        return ""
    }
    function Xr() {
        var b = a.axZm.scrollBrowserExcl
            , c = a.axZm.scrollBrowserExclPar;
        a.axZm.scrollAnm && t(b) && !tc(b) && t(c) && a.each(b, function (b, c) {
            b == D.name && D.versionNumber < c && (a.axZm.scrollAnm = !1,
                a.axZm.scrollZoom = a.axZm.scrollBrowserExclPar.scrollZoom,
                a.axZm.scrollAjax = a.axZm.scrollBrowserExclPar.scrollAjax)
        })
    }
    function Ti() {
        li = !1;
        a.axZm.aZjsVer = Tj;
        a.axZm.aZjsDate = zq;
        Mc = "";
        Ri = a.axZm.zoomLoadSess;
        tb = a.axZm.keepBoxW;
        ub = a.axZm.keepBoxH;
        M = a.axZm.pyrLoadTiles;
        qa = a.axZm.useMap;
        Ib = a.axZm.dragMap;
        jc = a.axZm.zoomMapVis;
        $b = a.axZm.mapParent;
        Oe = a.axZm.mapMouseOver;
        de = a.axZm.mapClickZoom;
        $o = a.axZm.spinContra;
        xa ? a.axZm.postMode = xa : xa = a.axZm.postMode;
        $b && (jc = !0);
        Oe && (de = !1);
        (cb = a.axZm.zoomDoubleClickTap) && 1 > cb && (cb = 350);
        ji = a.axZm.mapSelSmoothDrag;
        hf = a.axZm.descrAreaHeight;
        mc = a.axZm.galleryNavi;
        pd = a.axZm.galleryNaviPos;
        Jc = tc(a.axZm.stepPicDim) ? null : Ta(a.axZm.stepPicDim);
        kp = a.axZm.stepPicPreload;
        fj = a.axZm.subfolderStructure;
        if (a.axZm[ql] == Yr + "ris" && a.axZm[Yp]) {
            var b = a.axZm[Zr]
                , c = window[Ac][$r];
            if (Wa(window[Ac][$f], as) || b && Wf(b, bs + cs) || Wa(c, "D:" + ds + es))
                Ca = to = !0,
                    a[ql + "_aZ"] = a.axZm[ql],
                    a.axZmL = {},
                    a.axZmL.status = 200,
                    delete a.axZm[ql];
            else {
                Aq = !0;
                return
            }
        }
        gb = a.axZm.displayNavi || a.axZm.fullScreenNaviBar;
        Xc = a.axZm.deaktTransp;
        Nb = a.axZm.useGallery;
        Ud = a.axZm.useFullGallery;
        Kb = a.axZm.useHorGallery;
        ad = a.axZm.fullScreenVertGallery;
        Dc = a.axZm.fullScreenHorzGallery;
        Nb && Kb && (Kb = !1);
        ad && Dc && (Dc = !1);
        lf.uG = Nb;
        lf.fSVG = ad;
        mf.uhG = Kb;
        mf.fSHG = Dc;
        Zf = rf(a.axZm.iff) ? a.axZm.iff : null;
        Bc = rf(a.axZm.ift) ? a.axZm.ift : null;
        Vf = rf(a.axZm.iftw) ? a.axZm.iftw : null;
        Ff = a.axZm.mouseScrollMsg || {};
        B = a.axZm.mNavi;
        $a = a.axZm.mapOwnImage;
        "string" != typeof $a && ($a = !1);
        sa = a.axZm.fullScreenSpace;
        t(sa) || (sa = {
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            layout: 1,
            always: 0
        });
        sa.config || (sa.config = {});
        Ih = {};
        ie = !1;
        I = a.axZm.iw;
        W = a.axZm.ih;
        H = a.axZm.ow;
        F = a.axZm.oh;
        z = a.axZm.boxW;
        y = a.axZm.boxH;
        If = a.axZm.zoomLoaderFrames;
        a.axZm.lang || (a.axZm.lang = "en")
    }
    function Ld(a, c) {
        this.ms = c;
        this.fn = a || function () { }
            ;
        this.status = this.statusTimer = this.timer = null;
        this.init()
    }
    function Bq(a) {
        if (zi)
            return a.preventDefault(),
                !1
    }
    Array.prototype.indexOf || (Array.prototype.indexOf = function (a, c) {
        var d = this.length >>> 0
            , f = Number(c) || 0
            , f = 0 > f ? Math.ceil(f) : Math.floor(f);
        for (0 > f && (f += d); f < d; f++)
            if (f in this && this[f] === a)
                return f;
        return -1
    }
    );
    var Nq = Date.now || function () {
        return (new Date).getTime()
    }
        , db = function (a) {
            a.stopPropagation();
            a.preventDefault()
        }
        , Zq = function (b) {
            b = fd(b);
            var c = a(this);
            c.data("dis") || c.data("lock") || c.data("lock", !0).data("touch", b).data("btnSrc", c.attr("src")).attr("src", Ia(c.data("btn"), b ? "_down" : "_over"))
        }
        , $q = function (b) {
            var c = a(this);
            c.data("touch");
            c.attr("src", c.data("btnSrc"));
            setTimeout(function () {
                c.data("lock", !1)
            }, 1)
        }
        , br = function (b) {
            b = a(this);
            b.data("touch") || b.attr("src", B.hover && !b.data("dis") ? Ia(b.data("btn"), "_over") : b.data("btnSrc"))
        }
        , ar = function (b) {
            var c = a(this);
            c.data("touch") || (b.preventDefault(),
                c.data("dis") || (B.hover || c.data("btnSrc", c.attr("src")),
                    c.attr("src", Ia(c.data("btn"), "_down"))))
        }
        , ak = function (b) {
            db(b);
            Od();
            mm({
                action: "Wheel",
                realAction: "onZoomInButton",
                dir: "IN",
                pZoom: a.axZm.pZoom,
                motion: a.axZm.zoomEaseIn,
                speed: a.axZm.zoomSpeed,
                waitNext: 30,
                ajxTo: a.axZm.buttonAjax,
                stepZoom: a.axZm.stepZoom
            })
        }
        , ck = function (b) {
            db(b);
            Od();
            Do({
                action: "Wheel",
                realAction: "onZoomOutButton",
                dir: "OUT",
                pZoom: a.axZm.pZoomOut,
                motion: a.axZm.zoomEaseOut,
                speed: a.axZm.zoomOutSpeed,
                waitNext: 30,
                ajxTo: a.axZm.buttonAjax,
                stepZoom: a.axZm.stepZoom
            })
        }
        , hl = function (a) {
            27 == a.keyCode && (kd(!1),
                kf())
        }
        , iq = function (b) {
            27 == b.keyCode && (kd(!1),
                a("#" + zb).axZmRemove(!0),
                a(".zFsOResOverlay").length ? el() : (kf(),
                    setTimeout(function () {
                        a.axZm && a.axZm.fsi && el()
                    }, 300)))
        };
    a.fn.axZmRemove = function (b) {
        null == Yi && (bl(),
            al());
        return Yi && Wb ? b ? this.each(function () {
            var b = a(this);
            setTimeout(function () {
                b.find("*").css("background-image", E).attr("style", "")
            }, 0);
            setTimeout(function () {
                b.css("background-image", E).attr("style", "").remove()
            }, 0)
        }) : this.css("background-image", "none").remove() : this.remove()
    }
        ;
    a.fn.axZmLoad = function (a) {
        return this.each(function (c) {
            this.onload = a
        })
    }
        ;
    a.fn.axZmError = function (a) {
        return this.each(function (c) {
            this.onerror = a
        })
    }
        ;
    a.fn.axZmEmpty = function (b) {
        null == Yi && (bl(),
            al());
        return Yi && Wb ? b ? this.each(function () {
            var b = a(this);
            setTimeout(function () {
                b.find("*").css("background-image", E).attr("style", "")
            }, 0);
            setTimeout(function () {
                b.empty()
            }, 0)
        }) : this.empty() : this.empty()
    }
        ;
    Ld.prototype.cancel = function () {
        null !== this.timer && (clearTimeout(this.timer),
            clearTimeout(this.statusTimer),
            this.status = this.timer = null);
        return this
    }
        ;
    Ld.prototype.getStatus = function () {
        return this.status
    }
        ;
    Ld.prototype.init = function () {
        var a = this;
        a.cancel();
        a.status = "runnung";
        a.timer = setTimeout(this.fn, this.ms);
        a.statusTimer = setTimeout(function () {
            a.status = null
        }, this.ms);
        return this
    }
        ;
    Ld.prototype.run = function () {
        null !== this.timer && (this.cancel(),
            K(this.fn) && this.fn());
        return this
    }
        ;
    a.fn.axZm = function (b) {
        b = b || {};
        var c = Ta(Qn)
            , d = a.extend(c, b);
        if ("undefined" == typeof a.axZm || !t(a.axZm))
            return !0 === d.errorObject && fc("$.axZm is not a valid object or undefined"),
                sg = fb = !1,
                a.axZmLR = 0,
                !1;
        sg = !0;
        Jr();
        a(document).unbind(Vd, Bq).bind(Vd, Bq);
        d.relCont && t(a.axZm) && (a.axZm.fullScreenRel = d.relCont);
        d.postMode && (xa = !0);
        ib && a("#" + lb, ib).axZmRemove();
        Cq = a.axZm.lK;
        Gn = gs;
        od = a.axZm.dwh;
        delete a.axZm.dwh;
        //X && X.userFunc ? a.axZm.userFunc = Ta(X.userFunc) : (a.axZm.userFunc = {},
        X && X.userFunc ? a.axZm.userFunc = Ta(X.userFunc) : (a.axZm.userFunc = a.axZm.userFunc || {},
            a.each(d, function (b, c) {
                !K(c) && !t(c) || Wa(b, "Private") || (a.axZm.userFunc[b] = c)
            }),
            xn = K(d.byFullScreenClosePrivate) ? d.byFullScreenClosePrivate : null);
        Ti();
        ga ? ga.cancel() : ga = new Ld(null, 0);
        t(a.axZm.zoomGA) && a.axZm.zoomGA[a.axZm.zoomID] && (a.axZm.fileBase = kb(".", a.axZm.zoomGA[a.axZm.zoomID].img),
            a.axZm.fileType = Oc(".", a.axZm.zoomGA[a.axZm.zoomID].img));
        K(d.byBeforeStartPrivate) && d.byBeforeStartPrivate();
        Fg = id();
        a.axZm.globalZoomLevel = Fg;
        La("onBeforeStart") && (N("onBeforeStart"),
            Ti());
        vd && (clearInterval(vd),
            vd = null);
        ud && (clearInterval(ud),
            ud = null);
        nn();
        D.msie && (tf = a.axZm.msInterp);
        eq();
        on();
        dq();
        d.noApiFStest || (Fa = null);
        aq();
        b = a().jquery;
        0 > Yk(b, "1.6.0") && fc("AJAX-ZOOM message:\n\nYou are running jQuery version " + b + ".\nAJAX-ZOOM requires at least jQuery 1.4.3 to operate properly.");
        Ir();
        var f = function () {
            T(b);
            if (U())
                if (a.axZm.jsDone) {
                    Ec = "msie" == D.name && 8 >= D.versionNumber ? !0 : !1;
                    al();
                    bl();
                    if (t(a.axZm.gpuAccel)) {
                        if (b = a.axZm.gpuAccel.firefox)
                            a.axZm.gpuAccel.mozilla = b
                    } else
                        a.axZm.gpuAccel = {
                            safari: 5,
                            chrome: 10,
                            firefox: 22,
                            mozilla: 22
                        };
                    a.each(a.axZm.gpuAccel, function (a, b) {
                        a == D.name && D.versionNumber >= b && (nj = !0)
                    });
                    if (!a.axZm.zoomID) {
                        Pf("off");
                        a("#" + rc).fadeTo(500, 0.2);
                        var b = a("<div />").addClass("axZm_zoomWarningHTML")
                            , c = a("<div />").css({
                                width: a.axZm.boxW - 6,
                                padding: 3,
                                wordWrap: "break-word"
                            }).html("Loading images failed with the following query string:<br>" + decodeURIComponent(lj())).appendTo(b);
                        a("#" + lb + ", #" + zb).removeClass("axZm_loading");
                        a.axZm.backRemoved = !0;
                        d.noApiFStest ? (c.css({
                            width: a("#" + zb).innerWidth() - 6
                        }),
                            b.appendTo("#" + zb)) : a("#" + gj).css({
                                width: "auto",
                                display: fa
                            }).append(b).fadeTo(500, 1);
                        Sc(!0);
                        return !1
                    }
                    N("onStart");
                    d.relCont && (a.axZm.fullScreenRel = d.relCont);
                    na = a("#" + gc).unbind(Ua, Jn).unbind(oa, Kn).unbind(gd(), kd).bind(Ua, Jn).bind(oa, Kn).bind(gd(), kd);
                    Tq();
                    a.each("fImgLoaded zoomGalLoaded zoomGalHorLoaded zoomGalFullLoaded zoomInMoveLock maxZ forcedSwitch forcedSwitchFrom spinSwitched spinObjDyn spinObj spinObjAll spinObjAllMap spinPreloading spinPreloaded zoomPrevID numGA hotspots autoPlayStatus sW sH".split(" "), function (b, c) {
                        a.axZm[c] = !1
                    });
                    Tf();
                    ba = 0;
                    ne = ig = null;
                    lh = Bi = sd = hg = !1;
                    Fc = {};
                    Ok = Rb = null;
                    nh = Ai = !1;
                    qb = zc = null;
                    Ea = {};
                    aa = 1;
                    Fm();
                    Ki = Di = oh = Gb = !1;
                    jf = {};
                    bb = Qa = qg = nf = fe = !1;
                    Ze = Ra = mb = null;
                    rh = !1;
                    Mg = !0;
                    X = {};
                    Yc = {};
                    Pa = {};
                    a("#" + oc).css(Sa());
                    S = a("#" + a.axZm.overLayer);
                    Vh = a.axZm.overLayer;
                    xj = a("#" + a.axZm.backDiv).css(Sa());
                    G = a("#" + a.axZm.backLayer).css(Sa());
                    Pb = a("#" + a.axZm.backInnerDiv);
                    D.desktop || a("#" + lb).css(D.mozilla || D.msie ? {} : Sa(!0));
                    Ph();
                    Y = a("#" + a.axZm.picLayer).css(Sa());
                    Zb = a("#axZm_zoomLevel");
                    va = a("#" + Mj);
                    Da = a("#" + Nf);
                    rb = a("#" + di);
                    bc = a("#" + Nj);
                    S.unbind("touchstart.azNoZoom").bind("touchstart.azNoZoom", function (a) {
                        if (Gd(a))
                            return a.preventDefault(),
                                !1
                    });
                    x && (Da.css(Sa()),
                        rb.css(Sa()),
                        bc.css(Sa()));
                    a("#" + ff).css("pointerEvents", E);
                    xd = a.axZm.tileSize;
                    a.axZm.zoomGA && (b = a.axZm.zoomGA[a.axZm.zoomID].ts,
                        xd = 128 <= b ? b : xd);
                    a.axZm.pyrTilesPxMode && (ca = !1);
                    ef = {};
                    ef[a.axZm.zoomID] = Oi(!0);
                    Jk();
                    xf();
                    Hr();
                    Kr();
                    x && (dg(sb),
                        dg(Zc));
                    tj(!0);
                    if (!Aq)
                        if (a.axZm.cursorConf || (a.axZm.cursorConf = Ta(a.axZm.cursor),
                            a.each(a.axZm.cursorConf, function (b, c) {
                                if (c[0] && "string" == typeof c[0]) {
                                    D.mozilla && (c[0] = c[0].replace(".cur", ".png"));
                                    var d = -1 != c[0].indexOf("/") ? c[0] : a.axZm.icon + c[0];
                                    a.axZm.cursor[b] = "url(" + d + ")";
                                    pa(d);
                                    c[1] && (a.axZm.cursor[b] += ", " + c[1])
                                } else
                                    a.axZm.cursor[b] = c[1]
                            })),
                            t(a.axZm.preloadImg) && a.each(a.axZm.preloadImg, function (b, c) {
                                pa(a.axZm.icon + c)
                            }),
                            Ue(),
                            Ao(!0),
                            Hq()) {
                            Xr();
                            a.axZm.falseBrowser = !1;
                            a("#" + gj).axZmEmpty(!0).removeAttr("style").addClass(gj).css({
                                display: E
                            });
                            qa && (ra = 2 * a.axZm.zoomMapSelBorder,
                                ae() && (ra = 0),
                                Uc = nd = !1,
                                Ib || (a.axZm.mapHolderHeight = 0),
                                Ib && Uq(),
                                a.axZm.zoomMapRest && Ib && a(window).unbind("resize", no).bind("resize", no));
                            Vp();
                            rr(d);
                            var b = function () {
                                qa && !jc && Qg();
                                vk();
                                gn();
                                hn();
                                ai();
                                yd();
                                a.axZm.zoomGalVisible && a.axZm.ajaxSetLoading ? Hh() : a.axZm.galFullAutoStart && (a.axZm.galleryAutoPlay = !1,
                                    ek());
                                var b = a.axZm.zoomID;
                                Mi(b);
                                a.axZm.saveDim[b] = {
                                    iw: a.axZm.iw,
                                    ih: a.axZm.ih,
                                    ow: a.axZm.ow,
                                    oh: a.axZm.oh
                                };
                                Nb || xp();
                                an(!1) && a("#" + rc).css("opacity", 1);
                                a.axZm.ajaxSetLoading = !1
                            }
                                , c = "firstLoad=1&reset=1&aZjsVer=" + Tj + "&randNumber=" + a.axZm.randNum + "&" + a.axZm.parToPass
                                , k = "sessionCheck=" + a.axZm.randNum;
                            if (Cq == Xg || Gn == fs || Gn == gs)
                                if (!od || !a("#" + gc + " > #axZm_" + Xg).length)
                                    return !1;
                            Ca || !a.axZm.useSess && M ? b() : (b(),
                                a.ajax({
                                    url: Ri,
                                    type: xa ? Vc : Wc,
                                    data: xa ? uc(c) : c,
                                    dataType: "script",
                                    cache: !1,
                                    complete: function () {
                                        a.axZm.useSess && a.ajax({
                                            url: Ri,
                                            type: xa ? Vc : Wc,
                                            data: xa ? uc(k) : k,
                                            dataType: "script",
                                            cache: !1
                                        })
                                    }
                                }));
                            Lp(function () {
                                Zi = !1;
                                Np(!1, d.byLoadPrivate, d.noOnLoad ? !1 : !0)
                            })
                        } else
                            a.axZm.falseBrowser = !0,
                                a("#" + rc).css("display", E),
                                Vp(),
                                Pf("off"),
                                Uc = Ib = jc = qa = !1,
                                a.axZm.zoomWarningBrowser && (b = "<div class='axZm_zoomWarningHTML' style='height:150px;'>" + ("<div style='position: absolute; right: 3px; top: 3px; width: 26px; height: 20px;'><img id='axZm_zoomCloseWarning' src='" + Ia("close") + "' style='border: 0px; cursor: pointer;' alt='Close'></div>"),
                                    b += "<div style='position: absolute; left: 5px; top: 5px; margin: 0px; padding: 0px; width: 50px; height: 50px'><img src='" + a.axZm.icon + "browser_chrome.png' style='border: 0px;'></div>",
                                    b += "<div style='position: absolute; left: 70px; top: 5px; width: 170px'>Warning: Your browser " + D.name + " Ver. " + D.versionNumber + " is to old or not suitable for ajax zoom!<br><br><span style='color:#444444'>Please consider making an update. We suggest <a href='//google.com/chrome' target='_blank'>chrome</a> browser.</span></div>",
                                    b += "</div>",
                                    a("#" + gj).append(b).css({
                                        zIndex: 501
                                    }).fadeTo(500, 1),
                                    a("#axZm_zoomCloseWarning").bind("click", function () {
                                        a("#" + gj).fadeOut(500).hide()
                                    }))
                } else {
                    if (a.axZm.errLic)
                        return !1;
                    var b = setTimeout(function () {
                        f()
                    }, 200)
                }
        };
        f()
    }
        ;
    a.extend(a.fn.axZm, {
        loadTheme: function (a, c) {
            Zk(a, c)
        },
        changeTheme: function (a) {
            Zk(a)
        },
        killInternalGalleries: function () {
            mn()
        },
        aktCrop: function (a) {
            je(a)
        },
        aktDrag: function (a) {
            ah(a)
        },
        aktMove: function () {
            Xj()
        },
        aktPan: function (a) {
            ih(a)
        },
        aktSpin: function (a) {
            $g(a)
        },
        aktZoomIn: function () {
            Zg()
        },
        aktZoomOut: function () {
            Yj()
        },
        areaResize: function (a, c) {
            Ee(a, c)
        },
        areaDisable: function (a) {
            Aj(a)
        },
        areaRestart: function () {
            Gf()
        },
        cHP: function (a, c, d) {
            return Lh(a, c, d)
        },
        deaktCrop: function (a, c) {
            gm(a, c)
        },
        deaktMove: function () {
            ke()
        },
        deaktPan: function (a, c) {
            xm(a, c)
        },
        deaktZoomIn: function () {
            Wj()
        },
        deaktZoomOut: function () {
            ui()
        },
        deleteDimensions: function () {
            zf()
        },
        fillArea: function (a) {
            Hp(a)
        },
        fullGalShow: function () {
            Hh()
        },
        fullGalHide: function () {
            Uf()
        },
        fullGalToggle: function () {
            ek()
        },
        getBackColor: function (a, c, d) {
            return Mp(a, c, d)
        },
        getImagePath: function (a, c) {
            return Eg(a, c)
        },
        getCropValues: function (a) {
            var c = a;
            t(c) && (c = [c.x1, c.y1, c.x2, c.y2]);
            Yn(c) || (c = [0, 0, z, y]);
            a = 0;
            Hm();
            var d = w(c[0])
                , f = w(c[1])
                , g = w(c[2])
                , c = w(c[3])
                , h = w(G.css("left"))
                , k = w(G.css("top"));
            if (0 < h) {
                var l = z - h - I;
                h > d ? (d = 0,
                    a = 1) : d -= h;
                d > z - l && (d = z - l,
                    a = 1);
                h > g ? (g = 0,
                    a = 1) : g -= h;
                g > z - h - l && (g = z - h - l,
                    a = 1)
            }
            0 < k && (l = y - k - W,
                k > f ? (f = 0,
                    a = 1) : f -= k,
                f > y - l && (f = y - l,
                    a = 1),
                k > c ? (c = 0,
                    a = 1) : c -= k,
                c > y - k - l && (c = y - k - l,
                    a = 1));
            var l = 1 / Fl(1) * 100
                , m = 0
                , n = 0;
            0 > h && (m = R(h));
            0 > k && (n = R(k));
            return [[d, f, g, c], [r(d * l + m * l), r(f * l + n * l), r(g * l + m * l), r(c * l + n * l)], a]
        },
        getCurrentZoom: function () {
            return Hm()
        },
        getCurrentZoomLevel: function () {
            return Fl(1)
        },
        getImgPath: function () {
            return so()
        },
        getLastZoomInfo: function () {
            return Af
        },
        getParameter: function () {
            return lj()
        },
        installPath: function (a) {
            return bo(a)
        },
        reloadGallery: function (a) {
            gn(!0, a)
        },
        reloadHorGallery: function (a) {
            hn(!0, a)
        },
        loadAjaxSet: function (a, c, d) {
            Pp(a, c, d)
        },
        loadAjax360Type: function (a, c, d, f) {
            Fr(a, c, d, f)
        },
        load: function (a) {
            Zp(a)
        },
        mNaviRebuild: function () {
            B = a.axZm.mNavi;
            Ao(!0)
        },
        panTo: function (a) {
            return yk(a)
        },
        preloadAllGalleryThumbs: function () {
            Tp("full")
        },
        preloadAllInitialPic: function (a) {
            Tp("init", a)
        },
        preloadPrevNextImg: function () {
            np()
        },
        remove: function () {
            Vi()
        },
        resizeStart: function (a, c, d) {
            cl();
            dl(a, c, d)
        },
        restoreForcedSwitch: function () {
            Yg()
        },
        setDescr: function (b, c, d) {
            (b = vh(b)) && a.axZm.zoomGA[b] && (c && (a.axZm.zoomGA[b].fD = "unset" == c ? !1 : c),
                d && (a.axZm.zoomGA[b].tD = "unset" == d ? !1 : d,
                    "unset" == d && (d = ""),
                    a("#axZm_zoomGalDescr_" + b).html(d),
                    a("#axZm_zoomFullGalDescr_" + b).html(d)))
        },
        spinTo: function (a, c, d, f, g) {
            xh(a, c, d, f, g)
        },
        spinBy: function (a, c, d) {
            kg(a, c, d)
        },
        spinBySmooth: function (b, c, d, f, g, h) {
            var k;
            k = parseInt(b);
            var l = a.axZm.numAxis;
            b = a.axZm.spinCount;
            var m = a.axZm.zoomID - td();
            if (k || c && 1 < l) {
                1 == l && (c = null);
                c && !k && (k = 0);
                c && (1 > aa + c && (c = 1 - aa),
                    aa + c > l && (c = l - aa));
                var l = k
                    , n = 0 > k ? 1 : 0;
                a.axZm.spinReverse && (n = 0 == n ? 1 : 0);
                k = Xe(m, b, R(k), n, !1);
                k += td();
                d = d || a.axZm.spinDemoTime || 1E3;
                c && (k += c * b);
                xh(k, d + "|" + l, f, g, h)
            } else
                K(g) && g()
        },
        spinRotate: function (a) {
            return Zo(a)
        },
        spinInit: function () {
            ok()
        },
        spinPreload: function () {
            return K(Ze) ? (Ze(),
                !0) : !1
        },
        spinStart: function (a, c, d, f, g) {
            pc(a, c, d, !1, f, g)
        },
        spinStop: function () {
            Za(!0, !0)
        },
        spinPlayToggle: function (a, c, d, f, g, h) {
            if (Sd)
                return Za(!0, !0),
                    "stop";
            pc(a, c, d, !1, f, g);
            return "start"
        },
        startPlay: function () {
            Fk(!0);
            Mm()
        },
        stopPlay: function () {
            lc();
            lg()
        },
        switchCrop: function () {
            var b = null;
            try {
                b = a.fn.axZm.switchCrop.caller.arguments[0]
            } catch (c) { }
            Cc("crop", null, b ? !0 : !1)
        },
        switchPan: function (b) {
            b = null;
            try {
                b = a.fn.axZm.switchPan.caller.arguments[0]
            } catch (c) { }
            Cc("pan", null, b ? !0 : !1)
        },
        switchSpin: function () {
            var b = null;
            try {
                b = a.fn.axZm.switchSpin.caller.arguments[0]
            } catch (c) { }
            Cc("spin", null, b ? !0 : !1, 1)
        },
        toStr: function (a) {
            "string" != typeof a && (a = a.toString());
            a = a.replace(/(\r\n|\n|\r|\r\s+|\t)/gm, "");
            return a.replace(/(\s+)/gm, " ")
        },
        turnImgArea: function (a) {
            Kg(a)
        },
        virtualResize: function (a, c, d, f) {
            return wd(a, c, d, f, !1)
        },
        zoomAlert: function (a, c, d, f, g, h) {
            Ae(a, c, d, f, g, h)
        },
        zoomAlertClose: function () {
            var b = a(".axZmAlertBox:first");
            b.length && !b.data("er") && sj(b)
        },
        adjustAlertBox: function (a) {
            tj(a)
        },
        zoomIn: function (a) {
            mm(a)
        },
        zoomOut: function (a) {
            Do(a)
        },
        zoomInitDim: function (a) {
            Mi(a)
        },
        zoomPrevNext: function (a, c, d) {
            op(a, c, d)
        },
        zoomResetSession: function () {
            Vj()
        },
        zoomSwitch: function (a, c, d, f, g) {
            rd(a, c, d, f, g)
        },
        zoomSwitchQuick: function (a, c) {
            Uk(a, c)
        },
        zoomTo: function (a) {
            return vb(a)
        },
        initHotspots: function (a, c) {
            Ue(a, c)
        },
        renderHotspots: jg,
        createNewHotspot: function (a, c, d, f, g) {
            Tr(a, c, d, f, g)
        },
        toggleHotspotFrame: function (a, c, d) {
            uq(a, c, d)
        },
        switchHotspot: function (a, c) {
            return Sr(a, c)
        },
        hotspotsDraggable: function (a, c, d) {
            tq(a, c, d)
        },
        deleteHotspot: function (a) {
            Cn(a)
        },
        getHotspot: function (a) {
            a = t(ma) && ma[a] ? ma[a] : {};
            return a
        },
        getHotspotPositions: function (a, c) {
            return vq(a, c)
        },
        getHotspotPosition: function (a, c) {
            return pq(a, c)
        },
        getHotspotObj: function (a, c, d) {
            return Ur(a, c, d)
        },
        hideHotspotLayer: function () {
            Ui(1)
        },
        showHotspotLayer: function () {
            Sk(1)
        },
        toggleHotspotLayer: function () {
            im()
        },
        loadHotspotsFromJsFile: function (a, c, d) {
            Vr(a, c, d)
        },
        modifyHotspotPosition: function (a, c, d, f) {
            return oq(a, c, d, f)
        },
        removeAllToolTips: function () {
            Qb()
        },
        setLabelLine: function (a) {
            An(a)
        },
        setLabelDraftLine: function (a, c, d) {
            Mh(a, c, d)
        },
        convertHotspotPositionToPx: function (b) {
            if (t(b)) {
                var c = {}
                    , d = a.axZm.ow
                    , f = a.axZm.oh;
                "undefined" != b.left && (c.left = ll(b.left, d));
                "undefined" != b.top && (c.top = ll(b.top, f));
                "undefined" != b.width && (c.width = ll(b.width, d));
                "undefined" != b.height && (c.height = ll(b.height, f));
                b = c
            } else
                b = void 0;
            return b
        },
        getHotspotJsFile: function (a) {
            a = nf ? a ? nf.split("/").reverse()[0] : nf : !1;
            return a
        },
        getHotspotDefaults: function () {
            Un({});
            return a.axZm.hotspotDefaults
        },
        setHotspotDefaults: function (a) {
            Un(a)
        },
        removeAllHotspots: function (a) {
            Qp(a)
        },
        zoomToHotspot: function (a, c) {
            zn(a, c)
        },
        mergeCallBackObj: function (a, c) {
            return Sn(a, c)
        },
        addCallback: function (b, c) {
            var d;
            if (a.axZm.userFunc) {
                d = b + "";
                var f = {};
                f[d] = c;
                a.axZm.userFunc = Sn(a.axZm.userFunc, f);
                d = !0
            } else
                d = !1;
            return d
        },
        removeDragToSpinMsg: function (a) {
            Hd(a, !0)
        },
        getLiveZoom: function (a) {
            return pb(a)
        },
        adjVertGallery: function (a) {
            fc("adjVertGallery removed")
        },
        adjFullGallery: function (a) {
            fc("adjFullGallery removed")
        },
        zoomLoading: function () {
            var b;
            b = fb || sg || a.axZmL && a.axZmL.readyState && 1 == a.axZmL.readyState ? !0 : !1;
            return b
        },
        frameTest: function () {
            var a = Xf(document[Yf])
                , c = window[Ac][$f];
            a && (c = c + "|" + a);
            a = hs;
            if (0 == c.length)
                c = "";
            else {
                c = pl(ej(c));
                1 >= c.length && (c[1] = 0);
                for (var a = pl(ej(a).slice(0, 16)), d = c.length, f = c[d - 1], g = c[0], h, k = Aa(6 + 52 / d), l = 0; 0 < k--;) {
                    l += 2654435769;
                    h = l >>> 2 & 3;
                    for (var m = 0; m < d; m++)
                        g = c[(m + 1) % d],
                            f = (f >>> 5 ^ g << 2) + (g >>> 3 ^ f << 4) ^ (l ^ g) + (a[m & 3 ^ h] ^ f),
                            f = c[m] += f
                }
                d = yq(c);
                h = void 0;
                a = [];
                c = "";
                h = ("undefined" == typeof h ? 0 : h) ? ej(d) : d;
                d = h.length % 3;
                if (0 < d)
                    for (; 3 > d++;)
                        c += "=",
                            h += "\x00";
                for (d = 0; d < h.length; d += 3)
                    k = h.charCodeAt(d),
                        l = h.charCodeAt(d + 1),
                        m = h.charCodeAt(d + 2),
                        f = k << 16 | l << 8 | m,
                        k = f >> 18 & 63,
                        l = f >> 12 & 63,
                        m = f >> 6 & 63,
                        f &= 63,
                        a[d / 3] = of.charAt(k) + of.charAt(l) + of.charAt(m) + of.charAt(f);
                a = a.join("");
                c = a = a.slice(0, a.length - c.length) + c
            }
            return c
        },
        resetTiles: function (a, c) {
            return Sb(t(a) ? a : "auto", c)
        },
        clearTiles: function (a) {
            ld(a)
        },
        setTiles: function () {
            return Bj()
        },
        removeTilesNotInView: function () {
            return Mk()
        },
        initFullScreen: function (b) {
            if (U())
                if (K(a.axZm.ovrFsInit) && !a.axZm.ovrFsInitPause)
                    a.axZm.ovrFsInit();
                else {
                    var c = a.axZm.fsi
                        , d = a.axZm.fullScreenRel;
                    tg(!1);
                    if (!(!1 === b || Fa && a.axZm.fullScreenApi)) {
                        var f = function (b) {
                            setTimeout(function () {
                                if (a.axZm.fsi && !c || c && d != a.axZm.fullScreenRel || 20 < b)
                                    return !1;
                                tg(!1);
                                f(b + 1)
                            }, 100)
                        };
                        f(0)
                    }
                }
        },
        closeFullScreen: function (b) {
            if (U())
                if (K(a.axZm.ovrFsClose) && !a.axZm.ovrFsClosePause)
                    a.axZm.ovrFsClose();
                else {
                    if ("window" != a.axZm.fullScreenRel)
                        return !1;
                    kf();
                    if (!1 !== b) {
                        var c = function () {
                            setTimeout(function () {
                                if ("window" != a.axZm.fullScreenRel || !a.axZm.fsi)
                                    return !1;
                                kf();
                                c()
                            }, 200)
                        };
                        c()
                    }
                }
        },
        fullScreenRelChange: function (b, c) {
            (ug && "window" != a.axZm.fullScreenRel || ovrOpt.ovr && a("#zFsO").length) && a("#" + b).length && (N("onBeforeFullScreenRelChange", b),
                a.axZm.fullScreenRelSave = a.axZm.fullScreenRel,
                ug = a("#" + b),
                ug.empty().append(a("#zFsO")),
                a.axZm.fullScreenRel = b,
                dl(1, c))
        },
        getIntVar: function () {
            return A
        },
        changePrevFullScreenRel: function (a) {
            A && (A.fullScreenRel = a)
        },
        fullScreenRelRestore: function (b) {
            ug && a.axZm.fullScreenRelSave && a("#zFsO").length && (Hj(),
                "window" == a.axZm.fullScreenRel ? (A.fullScreenRel = a.axZm.fullScreenRelSave,
                    a.fn.axZm.closeFullScreen(),
                    K(b) && b()) : (N("onBeforeFullScreenRelRestore"),
                        a.axZm.fullScreenRel = a.axZm.fullScreenRelSave,
                        a("#zFsO").appendTo(a("#" + a.axZm.fullScreenRel)),
                        xc(),
                        a.fn.axZm.resizeStart(1, b)))
        },
        moveDir: function (a) {
            ch(a)
        },
        openFullScreen: function (b, c, d, f, g, h, k, l, m) {
            m || (m = 0);
            m++;
            4 < m && (sg = fb = !1,
                a.axZmLR = 0,
                m = 1);
            a.axZmWait && (clearTimeout(a.axZmWait),
                a.axZmWait = null);
            if (a.axZmLR)
                a.axZmWait = setTimeout(function () {
                    a.fn.axZm.openFullScreen(b, c, d, f, g, h, k, l, m)
                }, 100);
            else {
                a.axZmLR = 1;
                var n = null;
                if (b && b.type)
                    return il(b, c, d, f, g, h, k, l);
                try {
                    n = a.fn.axZm.openFullScreen.caller.arguments[0]
                } catch (q) { }
                il(n, b, c, d, f, g, h, k)
            }
        },
        openResponsive: function (b, c, d, f, g, h, k, l, m) {
            m || (m = 0);
            m++;
            4 < m && (a.axZmLR = 0,
                m = 1);
            a.axZmWait && (clearTimeout(a.axZmWait),
                a.axZmWait = null);
            if (a.axZmLR)
                a.axZmWait = setTimeout(function () {
                    a.fn.axZm.openResponsive(b, c, d, f, g, h, k, l, m)
                }, 100);
            else {
                a.axZmLR = 1;
                var n = null;
                if (b && b.type)
                    return il(b, c, d, f, g, h, k, l);
                try {
                    n = a.fn.axZm.openResponsive.caller.arguments[0]
                } catch (q) { }
                il(n, b, c, d, f, g, h, k)
            }
        },
        fullScreenSpaceHide: function (a, c) {
            var d = c;
            t(d) || (d = {});
            a && void 0 !== sa[a] && !Ih[a] ? (Ih[a] = !0,
                dl(d.t || 0, d.clb, !0)) : K(d.clb) && d.clb()
        },
        fullScreenSpaceShow: function (a, c) {
            var d = c;
            t(d) || (d = {});
            void 0 !== sa[a] && Ih[a] ? (delete Ih[a],
                dl(0, d.clb, !0)) : K(d.clb) && d.clb()
        },
        tapHide: function (a) {
            return Ij(!0, a)
        },
        tapShow: function () {
            return Hj()
        },
        tapToggle: function (a) {
            return Dj(a, 1)
        },
        citeAllInitialPic: function (a) {
            return lr(a)
        },
        getAllCallBackNames: function () {
            return Iq()
        },
        toggleHelp: function (a) {
            dk(a)
        },
        helpToggle: function (a) {
            dk(a)
        },
        helpHide: function () {
            Qk()
        },
        helpShow: function (a) {
            Ip(a)
        },
        stepPicDim: function () {
            return [Jc, ya]
        },
        isMouseOver: function () {
            return ij
        },
        isZoomSwitching: function () {
            return fb
        },
        resetBack: function () {
            ce()
        },
        loadingStart: function (a) {
            md(a)
        },
        loadingEnd: function (a) {
            Sc(a)
        },
        zoomMapSwitch: function (a) {
            Pf(a)
        },
        zoomMapToggle: function (a) {
            ei(a)
        },
        zoomReset: function (a, c, d, f) {
            ag(a, c, d, !0)
        },
        zoomMapSwitchButton: function () {
            Vl()
        },
        urlencode: function (a) {
            return Gq(a)
        },
        md5: function (a) {
            return Fn(a)
        },
        setHotspotFile: function (a) {
            nf = a
        },
        setHotspotPerspective: function (a) {
            Bn(a)
        },
        getCurrentMod: function () {
            return ig
        },
        resetMap: function (b, c, d, f) {
            b && c && (a.axZm.mapWidth = b,
                a.axZm.mapHeight = c);
            d && f && (a.axZm.fullScreenMapWidth = d,
                a.axZm.fullScreenMapHeight = f);
            ci();
            Qg(!0, !0);
            Of()
        },
        zoomMapDrag: Oj,
        setCornerButton: function () {
            yd()
        },
        preloadImg: function (a, c, d, f, g, h) {
            pa(a, c, d, f, g, h, 1)
        },
        fsReady: function () {
            return lq()
        },
        doTestParentFrameID: function (a) {
            a && window.JSON && window[$i] && document.location != window.parent.location && (window.addEventListener("message", function (c) {
                if (c = c ? c.data : null) {
                    if (!t(c) && Ln(c))
                        try {
                            c = window.JSON.parse(c)
                        } catch (d) {
                            c = null
                        }
                    t(c) && !0 === c.success && (fl = a,
                        gl = !0)
                }
            }, !1),
                window.parent[$i](JSON.stringify({
                    act: "check",
                    trg: a
                }), document.referrer))
        },
        getTestParentFrameID: function () {
            return gl ? !0 : !1
        },
        setParentFrameID: function (a) {
            a && window.JSON && window[$i] && document.location != window.parent.location && (fl = a,
                gl = !0)
        },
        getPrevNextInitImg: function (a, c, d, f) {
            return rm(a, c, d, f)
        },
        setFullScreenSpace: function (b) {
            a(".axZmFsSpace", "#zFsO").remove();
            sa = b;
            a.axZm.fullScreenSpace = b
        },
        removeAzThemes: function () {
            a.each(a('link[href*="axZm/themes"]'), function () {
                this.disabled = !0;
                a(this).remove();
                a.axZmJsL.theme = ""
            })
        },
        removeAZ: function () {
            Za();
            mn();
            Vi();
            a("#axZmTempBody").axZmRemove(!0);
            a("#axZmTempLoading").axZmRemove(!0)
        },
        getVer: function () {
            return {
                v: Tj,
                d: zq
            }
        }
    });
    var Tj = "5.0.15", zq = "2018-02-05", zi = !1, Wr = "onZoom onZoomTo onZoomInClickStart onZoomInClickEnd onZoomOutClickStart onZoomOutClickEnd onSelection onSelectionEnd onZoomOutButtonStart onZoomOutButtonEnd onZoomInButtonStart onZoomInButtonEnd onSliderZoom onButtonClickMove_N onButtonClickMove_E onButtonClickMove_S onButtonClickMove_W onMouseWheelZoomIn onMouseWheelZoomOut".split(" "), Qn = {
        onZoom: !1,
        onZoomSpinPanOnce: {},
        onZoomStart: !1,
        onZoomTo: !1,
        onZoomInClickStart: !1,
        onZoomInClickEnd: !1,
        onZoomOutClickStart: !1,
        onZoomOutClickEnd: !1,
        onSelection: !1,
        onSelectionEnd: !1,
        onZoomOutButtonStart: !1,
        onZoomOutButtonEnd: !1,
        onZoomInButtonStart: !1,
        onZoomInButtonEnd: !1,
        onZoomFirstLoad: !1,
        onSliderZoom: !1,
        onButtonClickMove_N: !1,
        onButtonClickMove_E: !1,
        onButtonClickMove_S: !1,
        onButtonClickMove_W: !1,
        onMouseWheelZoomIn: !1,
        onMouseWheelZoomOut: !1,
        onDragStart: !1,
        onDragDrag: !1,
        onDragEnd: !1,
        onDragEndAcc: !1,
        onMapDragStart: !1,
        onMapDragDrag: !1,
        onMapDragEnd: !1,
        onBeforeStart: !1,
        onStart: !1,
        onImageLoad: !1,
        onLoad: !1,
        onLoadAjaxSet: !1,
        onStartPlay: !1,
        onStopPlay: !1,
        onFullGalShow: !1,
        onFullGalHide: !1,
        onImageChange: !1,
        onImageChangeEnd: !1,
        onCropEnd: !1,
        onRestoreStart: !1,
        onRestoreEnd: !1,
        onSwipe: !1,
        onSwipeEnd: !1,
        onSwipeAbort: !1,
        onResizeEnd: !1,
        onFullScreenStartFromRel: !1,
        onFullScreenStartEndFromRel: !1,
        onFullScreenCloseFromRel: !1,
        onFullScreenCloseEndFromRel: !1,
        onFullScreenStart: !1,
        onFullScreenReady: !1,
        onFullScreenResizeEnd: !1,
        onFullScreenClose: !1,
        onFullScreenCloseEnd: !1,
        onFullScreenSpaceAdded: !1,
        onFullScreenSpaceAddedFirst: !1,
        onFullScreenSpaceAdjust: !1,
        onFullScreenSpaceRemove: !1,
        onStartSpin: !1,
        onStopSpin: !1,
        onSpinChange: !1,
        onSpinPreload: !1,
        onSpinPreloadEnd: !1,
        onSpinStart: !1,
        onSpinMove: !1,
        onSpinEnd: !1,
        onSpinEndRotate: !1,
        onSpinAnmStart: !1,
        onSpinAnmEnd: !1,
        onMapMouseOverClick: !1,
        onMapMouseOverDbClick: !1,
        onVertGalLoaded: !1,
        onHorGalLoaded: !1,
        onFullGalLoaded: !1,
        onHotspotsDragStart: !1,
        onHotspotsDragDrag: !1,
        onHotspotsDragEnd: !1,
        onHotspotDelete: !1,
        onHotspotToggle: !1,
        onImageProcessStart: !1,
        onImageProcessEnd: !1,
        onBeforePrevNext: !1,
        onMapMouseOverEnter: !1,
        onMapMouseOverMove: !1,
        onMapMouseOverLeave: !1,
        onTouchEnable: !1,
        onTouchDisable: !1,
        onBeforeFullScreenRelChange: !1,
        onBeforeFullScreenRelRestore: !1,
        onMobileNaviBuild: !1,
        byFullScreenClosePrivate: !1,
        byBeforeStartPrivate: !1,
        byLoadPrivate: !1,
        woFS: !1,
        errorObject: !0,
        postMode: !1,
        relCont: !1,
        noApiFStest: !1,
        noOnLoad: !1
    }, hs = "2YVJjwMC5KtlVh8J6m1aacPx0ZgmnQvzV9SsyaJ63shxDRMK", vj = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAAK/INwWK6QAAAF5JREFUeNpi/P//PwMlACCAmBgoBAABRLEBAAFEsQEAAUSxAQABRLEBAAFEsQEAAUSxAQABRLEBAAFEsQEAAUSxAQABRLEBAAFEsQEAAUSxAQABRLEBAAFEsQEAAQYAY5oDHQGSqgwAAAAASUVORK5CYII=", of = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", bs = "411123424f372f2c2c594e434e101430", Cb = {}, Dq = function () {
        return window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame || function (a, c) {
            window.setTimeout(a, c || 1E3 / 60)
        }
    }(), is = function () {
        return window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.oCancelAnimationFrame || window.msCancelAnimationFrame || function (a) {
            window.clearTimeout(a)
        }
    }(), Lo = function (a) {
        Cb[a] && Cb[a].run && (Cb[a].stop = !0)
    }, gr = function (a, c, d) {
        Cb[a] || (Cb[a] = {});
        if (Cb[a].run)
            return !1;
        js(a, c, d || 60)
    }, js = function (a, c, d) {
        Cb[a] || (Cb[a] = {});
        Cb[a].run = !0;
        var f = 1E3 / (d || 60)
            , g = 0
            , h = 0
            , k = 0;
        Cb[a].loop = function (d) {
            d || (d = (new Date).getTime());
            g || (g = d);
            if (Cb[a].stop)
                return Cb[a].stop = !1,
                    Cb[a].run = !1,
                    is(Cb[a].timeout),
                    Cb[a]["var"] = void 0,
                    !1;
            Cb[a].timeout = Dq(Cb[a].loop, 0 == k ? 0 : f);
            Io ? k++ : (k++ ,
                h = g - d);
            c(h)
        }
            ;
        Cb[a].timeout = Dq(Cb[a].loop)
    }, ba = 0, nk = "", Xp = "outerHTML", Ml = !1, sn = !1, lf = {}, mf = {}, mh = !1, Fj = !1, Ii = null, cj = null, $h = null, ri = null, ti = null, Ni = null, Ng = null, Qf = null, Rf = null, hi = null, ii = null, yf = !1, zd = null, Lb = "touchend.mNavi click.mNavi", Xc = 0.5, fp = 0, Zb = null, Pb = null, Ab = null, Wh = {}, Cf = null, jd = null, Df = null, ir = [], yi = 0, af = null, Bb = null, xe = null, Kh = null, jl = null, ib = null, wg = null, Se = 0, wb = !1, A = null, hp = null, xb = null, ig = null, ne = null, hg = !1, gi = null, wi = null, xi = null, Gc = null, qm = null, vi = null, kk = null, rk = null, Bi = !1, sd = !1, Vo, Uo, lh = !1, Fc = {}, Ai = !1, Ci = null, Rb = null, Ok = null, nh = !1, zc = null, qb = null, fg = !1;
    qf = pf = void 0;
    var Ea = {}, Bk, Ck, Ki = !1, qk = !1, be = null, Di = !1, rh = !1, oh = !1, Yo = !1, Gb = !1, Rd = null, ip = null, jp = null, wq = null, jf = {}, fn = !1, fj = !1, $o = !1, Cm = null, dc = null, la = {}, tf = !1, Hl = "", $d = null, mi = null, da = "animate", li = !1, xn = null, Ze = null, nj = !1, Q = null, Ec = !1, Zr = "lKey", Xg = "demo", fs = "evaluation", gs = "developer", Mq = "visibility: visible !important; display: block !important;", Nd = "axZm_zoomCustomNavi", cf = "axZm_zoombutton_slide_next", df = "axZm_zoombutton_slide_prev", qe = "axZm_spinPlayPause", bf = "axZm_zoomNaviPlayPause", Xd = "axZm_zoomCornerFsc", eb = "axZmFsSpace", Eh = null, gb = null, si = [], B = !1, Rk = null, Bo = !1, qn = null, rn = null, ve = 100, aj = !1, Ah = null, ef = null, Sj = 0, Vm = 0, Td = {}, qc = null, $c = null, ca = !1, Bp = !0, Nk = 0, dm = function () { }, Fg = !1, Rc = null, Zh = null, Ra = null, S = null, Vh = null, Y = null, G = null, xj = null, na = null, $ = null, kl = !0, ma = {}, jb = {}, nf = !1, mb = null, xd = 256, aa = 1, Cq = null, Gn = gs, od = null, Wg = 0, ga = null, me = null, Na = !1, $a = !1, Yb = !1, Sd = !1, Md = null, Wl = !1, hf = 0, tb = !0, ub = !0, M = !1, Ic = null, pn = null, qa = !1, Ib = !1, ji = !1, Nb = !1, Ud = !1, Kb = !1, jm = null, om = null, ad = !1, Dc = !1, Zi = !1, Mf = {}, ha = !1, Qa = !1, bb = !1, nb = !1, Ug = !1, fb = !1, sg = !1, Id = null, Jd = null, Uc = !1, jc = !1, Oe = !1, de = !1, $b = !1, nd = !1, Ul = !1, Lj = !1, se = !1, zk = null, fe = !1, Uj = null, en = null, ik = null, jk = null, Mc = "", Ri = "", Gk = null, ud = null, Om = null, Gi = null, fm, uo, Aq = null, vd = null, Ch = null, Gm = null, $m = null, Af = {}, Yc = {}, Pa = {}, fh = !1, ij = !1, uh = !1, ug, X = {}, wa = {}, Ka = {}, Al, x = !1, Fa = null, Mo = !1, xl = !1, Bg = !1, Cl = !1, D = null, pj = !1, Wm = !1, Me = !1, Wb = !1, Si = !1, Dl = !1, jj = !1, pm, Bc = null, Vf = null, Yi = null, um = null, He = null, Cj = null, Ef = null, Oo = null, to = !1, fl = "", gl = !1, ds = "/users", wj = 2147483647, cc = "www.", bm = "424a2e1351312143502d14382b52531", cs = "1138311138442f25452e11304a422a4d", Zf = null, mc = !1, pd = "navi", Mg = !0, vm = !1, es = "/vad", Ac = "location", Vc = "POST", Wc = "GET", El = "http", xa = null, ql = "vendor", Qi = 0, Qd = null, rg = "axZmTempBody", lb = "axZm_zoomContainer", gc = "axZm_zoomLayer", sb = "axZm_zoomNavigation", Zc = "axZm_zoomGalleryNavi", zh = "axZm_zoomGallery", as = "localhost", rc = "axZm_zoomNaviInner", Ji = "axZm_zoomSliderSpin", Jm = "axZm_zoomSliderSpinContainer", ng = "axZm_zoomGalleryVerticalContainer", ka = "axZm_zoomMapHolder", Tc = "axZm_zoomMapHandle", ee = "axZm_zoomMapLoading", tk = "axZm_spinContainer", Mb = null, Hc = null, pg = "axZm_zoomFullGallery", Gh = "axZm_zoomFullGalleryHolder", Qj = "axZm_zoomMapButton", mg = "axZm_zoomGalHorCont", Ad = null, Bd = null, Rm = "axZm_zoomGalHor", am = "7332c582a22583a231158193145524511", Cg = "axZmAlertInner", go = "axZm_zoomCropContainer", ho = "axZm_zoomCropBorder", io = "axZm_zoomCropCross", ue = "axZm_zoomedHelp", te = "axZm_zoomedHelpHolder", Fh = "axZm_zoomDescr", ff = "axZm_zoomDescrHolder", Hf = "axZm_zoomLoader", If = !1, dh = "axZm_zoomNaviOut", eg = "axZm_zoomNaviIn", oe = "axZm_zoomNaviPan", pe = "axZm_zoomNaviCrop", jh = "axZm_zoomNaviSpin", Xk = "axZm_zoomBorder", Kf = "axZm_zoomSliderZoomContainer", Sm = "axZm_zoomGalleryNaviButtons", Kd = "axZm_zoomedImage", Vg = "*", uk = "axZm_spinPreloaderHolder", Tm = "axZm_tilesLayerHolder", ab = "axZm_circlePreloader", pi = "axZm_zoomDescrButton", gf = "axZm_zoomTempDescr", Up = "axZm_zoomFullGalleryInner", Bl = null, Wp = "top", Yr = "hyb", $i = "postMessage", Bh = 0, Zm = null, Ym = null, oc = "axZm_zoomAll", gj = "axZm_zoomWarning", bj = "axZm_zoomLogHolder", Xm = "axZm_zoomAdminHtml", Ge = "transparent", fa = "block", E = "none", ya = {}, Jc = null, kp = !1, Lm = 0, yc = "pointer", Yp = "stylePath", $r = "pathname", Ga = "mousedown", Ma = "mousemove", Ja = "mouseup", nc = "mouseover", fk = "mouseout", oa = "mouseleave", Ua = "mouseenter", yh = "touchstart", Vd = "touchmove", Wi = "touchend", $p = "touchcancel", vn = "fullscreenchange webkitfullscreenchange mozfullscreenchange MSFullscreenChange", un = "orientationchange", $l = "334a524b4c473932153321453954142", V = "absolute", $f = "hostname", xo = "axZm_zoomCustomNaviTooltip", ni = "fullScreenCornerInit", oi = "fullScreenCornerRestore", zb = "axZmTempLoading", cm = "552183722411612502e142455453a2715", Ek = "customBtn_m", hb = "customBtn_", Ff = {}, Ll = !1, cb = !1, sa = {}, Ih = {}, Ca = !0, ie = !1, va = null, Mj = "axZm_zoomMapSel", rb = null, di = "axZm_zoomMap", bc = null, Nj = "axZm_zoomMapSelArea", Da = null, Nf = "axZm_zoomMapImg", ra = 0, Sf = null, Xl = null, Wo = null, pk = null, qg = !1, ec = null, Ya = [], I = null, W = null, H = null, F = null, z = null, y = null, qj = !1, Zl = "parent", Yf = "referrer", wc = null, Xb = null, Gj = !1, oj = null, lp = null, Hi = null, O = "azM", Lk = {
        position: V,
        zIndex: 1,
        backgroundColor: "rgba(255,255,255,0.01)",
        "float": "left",
        opacity: 0
    }, Ag = {
        shape: "point",
        enabled: !0,
        width: 32,
        height: 32,
        gravity: "center",
        offsetX: 0,
        offsetY: 0,
        zoomRangeMin: 0,
        zoomRangeMax: 100,
        vis: !0,
        hotspotImage: "hotspot64_green.png",
        hotspotImageOnHover: !1,
        hotspotClass: "",
        hotspotClassOnHover: "",
        padding: 0,
        opacity: 1,
        opacityOnHover: 1,
        backColor: !1,
        zIndex: 1,
        borderWidth: 0,
        borderColor: "red",
        borderStyle: "solid",
        borderRadius: 0,
        cursor: "pointer",
        hotspotText: !1,
        hotspotTextFill: !1,
        hotspotTextClass: !1,
        hotspotTextCss: {},
        hotspotObjects: {},
        altTitle: !1,
        altTitleClass: !1,
        altTitleAdjustX: 20,
        altTitleAdjustY: 20,
        labelTitle: !1,
        labelGravity: "right",
        labelBaseOffset: 5,
        labelOffsetX: 0,
        labelOffsetY: 0,
        labelClass: !1,
        labelOpacity: 1,
        labelIndPar: {},
        labelLine: 0,
        labelLineColor: "rgb(255, 0, 0)",
        labelLinePoint: 11,
        labelLineAdjust: 0,
        draftTitle: !1,
        draftPosLeft: 20,
        draftPosTop: 10,
        draftGravity: "center",
        draftOffsetX: 0,
        draftOffsetY: 0,
        draftBorderColor: !1,
        draftBackColor: !1,
        draftFontColor: !1,
        draftClass: !1,
        draftTriggerClick: !1,
        draftClick: null,
        draftLine: 1,
        draftLineType: 1,
        draftLineT2c: 1,
        draftLineT2s: "solid",
        draftLineT2skew: 0,
        draftLineColor: "rgb(255, 0, 0)",
        draftLineClass: !1,
        draftIndPos: {},
        toolTipTitle: !1,
        toolTipHtml: !1,
        toolTipAjaxUrl: !1,
        toolTipWidth: 250,
        toolTipHeight: 120,
        toolTipGravity: "hover",
        toolTipGravFixed: !1,
        toolTipFullSizeOffset: 40,
        toolTipCustomClass: !1,
        toolTipTitleCustomClass: !1,
        toolTipAdjustX: 10,
        toolTipAdjustY: 10,
        toolTipAutoFlip: !0,
        toolTipOpacity: 1,
        toolTipFade: !1,
        toolTipEvent: "click",
        toolTipClickClose: !0,
        toolTipHideTimout: 1E3,
        toolTipDraggable: !0,
        toolTipCloseIcon: "fancy_closebox.png",
        toolTipCloseIconWidth: 30,
        toolTipCloseIconHeight: 30,
        toolTipCloseIconPosition: "topRight",
        toolTipCloseIconOffset: !1,
        toolTipCloseIconMouseOver: !1,
        toolTipOverlayShow: !1,
        toolTipOverlayOpacity: 0.75,
        toolTipOverlayColor: "#000000",
        toolTipOverlayClickClose: !1,
        expTitle: !1,
        expHtml: !1,
        expFullscreen: !1,
        href: !1,
        hrefTarget: "_blank",
        perspective: {
            keyFrame: !1,
            perspective: 32,
            tilt: 0,
            reverse: !1
        },
        onRender: null,
        mouseover: null,
        mouseout: null,
        mouseenter: null,
        mouseleave: null,
        mousedown: null,
        mouseup: null,
        click: null,
        position: {}
    };
    cq("transition");
    var Io = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame;
    (function () {
        function b(b) {
            var d = b || window.event
                , f = g.call(arguments, 1)
                , l = 0
                , r = 0
                , p = 0
                , s = 0;
            b = a.event.fix(d);
            b.type = "axZmWheel";
            "detail" in d && (p = -1 * d.detail);
            "wheelDelta" in d && (p = d.wheelDelta);
            "wheelDeltaY" in d && (p = d.wheelDeltaY);
            "wheelDeltaX" in d && (r = -1 * d.wheelDeltaX);
            "axis" in d && d.axis === d.HORIZONTAL_AXIS && (r = -1 * p,
                p = 0);
            l = 0 === p ? r : p;
            "deltaY" in d && (l = p = -1 * d.deltaY);
            "deltaX" in d && (r = d.deltaX,
                0 === p && (l = -1 * r));
            if (0 !== p || 0 !== r) {
                1 === d.deltaMode ? (s = a.data(this, "aZmWlH"),
                    l *= s,
                    p *= s,
                    r *= s) : 2 === d.deltaMode && (s = a.data(this, "aZmWpH"),
                        l *= s,
                        p *= s,
                        r *= s);
                s = Math.max(Math.abs(p), Math.abs(r));
                if (!k || s < k)
                    k = s,
                        m.settings.aOd && "mousewheel" === d.type && 0 === s % 120 && (k /= 40);
                m.settings.aOd && "mousewheel" === d.type && 0 === s % 120 && (l /= 40,
                    r /= 40,
                    p /= 40);
                l = Math[1 <= l ? "floor" : "ceil"](l / k);
                r = Math[1 <= r ? "floor" : "ceil"](r / k);
                p = Math[1 <= p ? "floor" : "ceil"](p / k);
                b.deltaX = r;
                b.deltaY = p;
                b.deltaFactor = k;
                b.deltaMode = 0;
                f.unshift(b, l, r, p);
                h && clearTimeout(h);
                h = setTimeout(c, 200);
                return (a.event.dispatch || a.event.handle).apply(this, f)
            }
        }
        function c() {
            k = null
        }
        if (!a.fn.axZmWheel) {
            var d = ["wheel", "mousewheel", "DOMMouseScroll", "MozMousePixelScroll"], f = "onwheel" in document || 9 <= document.documentMode ? ["wheel"] : ["mousewheel", "DomMouseScroll", "MozMousePixelScroll"], g = Array.prototype.slice, h, k;
            if (a.event.fixHooks && a.event.mouseHooks)
                for (var l = d.length; l;)
                    a.event.fixHooks[d[--l]] = a.event.mouseHooks;
            var m = a.event.special.axZmWheel = {
                setup: function () {
                    if (this.addEventListener)
                        for (var c = f.length; c;)
                            this.addEventListener(f[--c], b, !1);
                    else
                        this.onmousewheel = b;
                    a.data(this, "aZmWlH", m.gLh(this));
                    a.data(this, "aZmWpH", m.gPh(this))
                },
                teardown: function () {
                    if (this.removeEventListener)
                        for (var a = f.length; a;)
                            this.removeEventListener(f[--a], b, !1);
                    else
                        this.onmousewheel = null
                },
                gLh: function (b) {
                    return parseInt(a(b)["offsetParent" in a.fn ? "offsetParent" : "parent"]().css("fontSize"), 10)
                },
                gPh: function (b) {
                    return a(b).height()
                },
                settings: {
                    aOd: !0
                }
            };
            a.fn.extend({
                axZmWheel: function (a) {
                    return a ? this.bind("axZmWheel", a) : this.trigger("axZmWheel")
                },
                axZmUnWheel: function (a) {
                    return this.unbind("axZmWheel", a)
                }
            })
        }
    }
    )()
}
)(jQuery);
