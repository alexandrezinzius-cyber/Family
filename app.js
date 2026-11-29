"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = function (obj, key, value) { return key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value: value }) : obj[key] = value; };
var __spreadValues = function (a, b) {
    var e_1, _d;
    for (var prop in b || (b = {}))
        if (__hasOwnProp.call(b, prop))
            __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
        try {
            for (var _e = __values(__getOwnPropSymbols(b)), _f = _e.next(); !_f.done; _f = _e.next()) {
                var prop = _f.value;
                if (__propIsEnum.call(b, prop))
                    __defNormalProp(a, prop, b[prop]);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_d = _e.return)) _d.call(_e);
            }
            finally { if (e_1) throw e_1.error; }
        }
    return a;
};
var __spreadProps = function (a, b) { return __defProps(a, __getOwnPropDescs(b)); };
(function () {
    "use strict";
    var __m = {};
    __m.util = /* @__PURE__ */ (function () {
        var $ = function (s, r) {
            if (r === void 0) { r = document; }
            return r.querySelector(s);
        };
        var $$ = function (s, r) {
            if (r === void 0) { r = document; }
            return __spreadArray([], __read(r.querySelectorAll(s)), false);
        };
        var esc = function (s) { return String(s != null ? s : "").replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
        var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
        var shuffle = function (a) {
            var _d;
            a = __spreadArray([], __read(a), false);
            for (var i = a.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                _d = __read([a[j], a[i]], 2), a[i] = _d[0], a[j] = _d[1];
            }
            return a;
        };
        var PEOPLE = ["Famille", "Emilie", "Alexandre", "Hugo", "Gaspard"];
        var DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
        var ymd = function (d) { return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")); };
        var parseYmd = function (s) {
            var _d = __read(s.split("-").map(Number), 3), y = _d[0], m = _d[1], d = _d[2];
            return new Date(y, m - 1, d);
        };
        var addDays = function (d, n) {
            var x = new Date(d);
            x.setDate(x.getDate() + n);
            return x;
        };
        var weekStartSaturday = function (d) { return addDays(new Date(d.getFullYear(), d.getMonth(), d.getDate()), -((d.getDay() + 1) % 7)); };
        var fmtLong = function (d) { return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); };
        var fmtShort = function (d) { return d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }); };
        var fmtTime = function (iso) { return new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }); };
        var toLocalInput = function (iso) {
            var d = new Date(iso);
            d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
            return d.toISOString().slice(0, 16);
        };
        var toastTimer;
        function toast(msg, kind) {
            if (kind === void 0) { kind = ""; }
            var t = $("#toast");
            if (!t)
                return;
            t.textContent = msg;
            t.className = "show " + kind;
            clearTimeout(toastTimer);
            toastTimer = setTimeout(function () { return t.className = ""; }, 2800);
        }
        var isOpen = function (d) { return !!(d.open || d.hasAttribute("open")); };
        function openModal(html, _d) {
            var _e = _d === void 0 ? {} : _d, _f = _e.wide, wide = _f === void 0 ? false : _f, onMount = _e.onMount;
            var dlg = $("#dlg");
            $("#dlgBody").innerHTML = html;
            dlg.classList.toggle("wide", wide);
            if (!isOpen(dlg)) {
                if (typeof dlg.showModal === "function")
                    dlg.showModal();
                else {
                    dlg.setAttribute("open", "");
                    dlg.classList.add("fallback");
                    document.body.style.overflow = "hidden";
                }
            }
            onMount && onMount($("#dlgBody"));
        }
        var closeModal = function () {
            var d = $("#dlg");
            if (!isOpen(d))
                return;
            if (typeof d.close === "function")
                d.close();
            else {
                d.removeAttribute("open");
                document.body.style.overflow = "";
            }
        };
        function fieldHTML(f, v) {
            if (v === void 0) { v = ""; }
            var val = v != null ? v : "";
            var req = f.required ? "required" : "";
            var input;
            if (f.type === "select")
                input = "<select name=\"".concat(f.name, "\" ").concat(req, ">").concat(f.options.map(function (o) {
                    var _d = __read(Array.isArray(o) ? o : [o, o], 2), ov = _d[0], ol = _d[1];
                    return "<option value=\"".concat(esc(ov), "\" ").concat(String(ov) === String(val) ? "selected" : "", ">").concat(esc(ol), "</option>");
                }).join(""), "</select>");
            else if (f.type === "textarea")
                input = "<textarea name=\"".concat(f.name, "\" rows=\"").concat(f.rows || 4, "\" placeholder=\"").concat(esc(f.placeholder || ""), "\" ").concat(req, ">").concat(esc(val), "</textarea>");
            else if (f.type === "checkbox")
                return "<label class=\"field check ".concat(f.full ? "full" : "", "\"><input type=\"checkbox\" name=\"").concat(f.name, "\" ").concat(val ? "checked" : "", "> <span>").concat(esc(f.label), "</span></label>");
            else if (f.type === "file")
                input = "<input type=\"file\" name=\"".concat(f.name, "\" accept=\"image/*\">");
            else
                input = "<input type=\"".concat(f.type || "text", "\" name=\"").concat(f.name, "\" value=\"").concat(esc(val), "\" placeholder=\"").concat(esc(f.placeholder || ""), "\" ").concat(f.list ? "list=\"".concat(f.list, "\"") : "", " ").concat(f.step ? "step=\"".concat(f.step, "\"") : "", " ").concat(req, ">");
            return "<label class=\"field ".concat(f.full ? "full" : "", "\"><span>").concat(esc(f.label), "</span>").concat(input).concat(f.hint ? "<small>".concat(esc(f.hint), "</small>") : "", "</label>");
        }
        function formDialog(_d) {
            var _this = this;
            var title = _d.title, fields = _d.fields, _e = _d.values, values = _e === void 0 ? {} : _e, _f = _d.submitLabel, submitLabel = _f === void 0 ? "Enregistrer" : _f, onSubmit = _d.onSubmit, _g = _d.extra, extra = _g === void 0 ? "" : _g, _h = _d.wide, wide = _h === void 0 ? false : _h, onMount = _d.onMount, danger = _d.danger;
            var html = "<form id=\"genForm\" class=\"genform\"><h2 class=\"script\">".concat(esc(title), "</h2>\n    <div class=\"fields\">").concat(fields.map(function (f) { return fieldHTML(f, values[f.name]); }).join(""), "</div>\n    ").concat(extra, "\n    <div class=\"formactions\">").concat(danger ? "<button type=\"button\" class=\"btn danger\" data-danger>".concat(esc(danger.label), "</button>") : "", "<span class=\"grow\"></span>\n    <button type=\"button\" class=\"btn ghost\" data-close>Annuler</button><button class=\"btn primary\">").concat(esc(submitLabel), "</button></div></form>");
            openModal(html, {
                wide: wide,
                onMount: function (root) {
                    var form = $("#genForm", root);
                    $("[data-close]", root).onclick = closeModal;
                    if (danger)
                        $("[data-danger]", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_d) {
                                switch (_d.label) {
                                    case 0:
                                        if (!confirm(danger.confirm || "Supprimer ?")) return [3 /*break*/, 2];
                                        return [4 /*yield*/, danger.run()];
                                    case 1:
                                        _d.sent();
                                        closeModal();
                                        _d.label = 2;
                                    case 2: return [2 /*return*/];
                                }
                            });
                        }); };
                    form.onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var btn, out, fields_1, fields_1_1, f, v, err_1;
                        var e_2, _d;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0:
                                    e.preventDefault();
                                    btn = form.querySelector("button.primary");
                                    btn.disabled = true;
                                    out = {};
                                    try {
                                        for (fields_1 = __values(fields), fields_1_1 = fields_1.next(); !fields_1_1.done; fields_1_1 = fields_1.next()) {
                                            f = fields_1_1.value;
                                            if (f.type === "file") {
                                                out[f.name] = form.elements[f.name].files[0] || null;
                                                continue;
                                            }
                                            if (f.type === "checkbox") {
                                                out[f.name] = form.elements[f.name].checked;
                                                continue;
                                            }
                                            v = form.elements[f.name].value;
                                            if (f.type === "number")
                                                v = v === "" ? null : Number(v);
                                            else if (typeof v === "string") {
                                                v = v.trim();
                                                if (v === "")
                                                    v = null;
                                            }
                                            out[f.name] = v;
                                        }
                                    }
                                    catch (e_2_1) { e_2 = { error: e_2_1 }; }
                                    finally {
                                        try {
                                            if (fields_1_1 && !fields_1_1.done && (_d = fields_1.return)) _d.call(fields_1);
                                        }
                                        finally { if (e_2) throw e_2.error; }
                                    }
                                    _e.label = 1;
                                case 1:
                                    _e.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, onSubmit(out)];
                                case 2:
                                    _e.sent();
                                    closeModal();
                                    return [3 /*break*/, 4];
                                case 3:
                                    err_1 = _e.sent();
                                    console.error(err_1);
                                    toast(err_1.message || "Erreur", "err");
                                    btn.disabled = false;
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                    onMount && onMount(root, form);
                }
            });
        }
        function compressImage(file_1) {
            return __awaiter(this, arguments, void 0, function (file, max, quality) {
                var bmp, _d, bw, bh, k, c;
                if (max === void 0) { max = 1100; }
                if (quality === void 0) { quality = 0.82; }
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (!window.createImageBitmap) return [3 /*break*/, 2];
                            return [4 /*yield*/, createImageBitmap(file)];
                        case 1:
                            _d = _e.sent();
                            return [3 /*break*/, 4];
                        case 2: return [4 /*yield*/, new Promise(function (res, rej) {
                                var im = new Image();
                                im.onload = function () { return res(im); };
                                im.onerror = rej;
                                im.src = URL.createObjectURL(file);
                            })];
                        case 3:
                            _d = _e.sent();
                            _e.label = 4;
                        case 4:
                            bmp = _d;
                            bw = bmp.width || bmp.naturalWidth, bh = bmp.height || bmp.naturalHeight;
                            k = Math.min(1, max / Math.max(bw, bh));
                            c = document.createElement("canvas");
                            c.width = Math.round(bw * k) || 1;
                            c.height = Math.round(bh * k) || 1;
                            c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
                            return [2 /*return*/, new Promise(function (res) { return c.toBlob(res, "image/jpeg", quality); })];
                    }
                });
            });
        }
        var ingredientLines = function (text) { return String(text || "").split(/\r?\n/).map(function (l) { return l.replace(/^[\s\-•*·–]+/, "").trim(); }).filter(function (l) { return l && !/:$/.test(l); }); };
        var norm = function (t) { return String(t || "").toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, ""); };
        var PROCESSED = /(concentr|coulis|puree|concass|boite|conserve|sauce|pelee|sech|surgel|confit|jus de|huile|sirop|compote|confiture|vinaigre|bouillon|cube|poudre|\blait|creme|fromage|beurre|\bfarine\b|sucre|\bpate|\bvin\b|moutarde|ketchup|cornichon|lardon|jambon|saucisse|chocolat|miel|\bsel\b|poivre|epice|paprika|cumin|curry|muscade|raclette|mozzarella|parmesan|emmental|comte)/;
        var FRESH = /(carotte|poireau|courgette|aubergine|tomate|salade|laitue|radis|betterave|betrave|\bchou|celeri|oignon|echalote|\bail\b|pomme|poire|citron|\boranges?\b|clementine|mandarine|kiwi|banane|fraise|framboise|cerise|abricot|peche|nectarine|melon|raisin|figue|fruit|legume|persil|basilic|coriandre|menthe|ciboulette|thym|romarin|gingembre|cebette|ciboule|champignon|epinard|haricots? verts?|poivron|concombre|navet|potiron|courge|butternut|patate|endive|fenouil|panais|asperge|artichaut|avocat|mache|brocoli|petits? pois|\bmais\b|poulet|volaille|canard|dinde|pintade|caille|magret|aiguillette|\boeuf)/;
        var guessShop = function (line) {
            var n = norm(line);
            return !PROCESSED.test(n) && FRESH.test(n) ? "March\xE9" : "Supermarch\xE9";
        };
        return { $: $, $$: $$, esc: esc, pick: pick, shuffle: shuffle, PEOPLE: PEOPLE, DAYS: DAYS, ymd: ymd, parseYmd: parseYmd, addDays: addDays, weekStartSaturday: weekStartSaturday, fmtLong: fmtLong, fmtShort: fmtShort, fmtTime: fmtTime, toLocalInput: toLocalInput, toast: toast, openModal: openModal, closeModal: closeModal, fieldHTML: fieldHTML, formDialog: formDialog, compressImage: compressImage, ingredientLines: ingredientLines, norm: norm, guessShop: guessShop };
    })();
    __m.season = (function () {
        var strip = function (s) { return String(s || "").toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, ""); };
        var PRODUCE = [
            ["poireau", "poireau", "9-4"],
            ["courge", "courge(?!tte)|potiron|potimarron|butternut|citrouille", "9-2"],
            ["chou-fleur", "chou.?fleur", "9-4"],
            ["brocoli", "brocoli", "9-3"],
            ["chou", "\\bchou(?!.?fleur)", "10-3"],
            ["c\xE9leri", "celeri", "9-3"],
            ["betterave", "betterave|betrave", "9-4"],
            ["navet", "navet", "10-4"],
            ["panais", "panais", "10-3"],
            ["topinambour", "topinambour", "10-3"],
            ["endive", "endive", "11-3"],
            ["fenouil", "fenouil", "10-3"],
            ["m\xE2che", "mache", "10-3"],
            ["\xE9pinard", "epinard", "3-6,9-11"],
            ["pomme", "\\bpommes?\\b(?!\\s+(de terre|dauphine|noisette))", "9-4"],
            ["poire", "\\bpoires?\\b", "9-3"],
            ["orange", "\\boranges?\\b", "11-3"],
            ["cl\xE9mentine", "clementine|mandarine", "11-2"],
            ["kiwi", "kiwi", "11-4"],
            ["pamplemousse", "pamplemousse", "11-3"],
            ["ch\xE2taigne", "chataigne|marron", "10-12"],
            ["coing", "coing", "10-12"],
            ["champignon des bois", "cepe|girolle|chanterelle|morille", "9-11"],
            ["tomate", "tomate", "6-9"],
            ["courgette", "courgette", "6-10"],
            ["aubergine", "aubergine", "7-10"],
            ["poivron", "poivron", "7-10"],
            ["concombre", "concombre", "6-9"],
            ["haricot vert", "haricots? verts?", "6-10"],
            ["petit pois", "petits? pois", "5-7"],
            ["asperge", "asperge", "4-6"],
            ["artichaut", "artichaut", "5-9"],
            ["ma\xEFs", "\\bmais\\b", "7-10"],
            ["radis", "radis", "3-10"],
            ["salade", "salade|laitue", "4-10"],
            ["fraise", "fraise", "4-7"],
            ["framboise", "framboise", "6-8"],
            ["cerise", "cerise", "5-7"],
            ["abricot", "abricot", "6-8"],
            ["p\xEAche", "peche|nectarine", "6-9"],
            ["melon", "melon", "6-9"],
            ["past\xE8que", "pasteque", "7-9"],
            ["figue", "figue", "8-10"],
            ["raisin", "raisin", "8-10"]
        ].map(function (_d) {
            var _e = __read(_d, 3), name = _e[0], re = _e[1], months = _e[2];
            return ({ name: name, re: new RegExp(re), months: months });
        });
        var inSeason = function (months, m) { return months.split(",").some(function (r) {
            var _d = __read(r.split("-").map(Number), 2), a = _d[0], b = _d[1];
            return a <= b ? m >= a && m <= b : m >= a || m <= b;
        }); };
        var PROCESSED = /(concentr|coulis|puree|concass|boite|conserve|sauce|pelee|sech|surgel|confit|jus de|huile|sirop|compote|confiture|vinaigre|bouillon|cube)/;
        var MONTHS = ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"];
        var seasonalNames = function (m) { return PRODUCE.filter(function (p) { return inSeason(p.months, m); }).map(function (p) { return p.name; }); };
        function scoreRecipe(recipe, month) {
            var e_3, _d;
            var text = strip(recipe.ingredients).split("\n").filter(function (l) { return !PROCESSED.test(l); }).join("\n");
            var score = 0;
            var hits = [];
            try {
                for (var PRODUCE_1 = __values(PRODUCE), PRODUCE_1_1 = PRODUCE_1.next(); !PRODUCE_1_1.done; PRODUCE_1_1 = PRODUCE_1.next()) {
                    var p = PRODUCE_1_1.value;
                    if (!p.re.test(text))
                        continue;
                    if (inSeason(p.months, month)) {
                        score++;
                        hits.push(p.name);
                    }
                    else
                        score--;
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (PRODUCE_1_1 && !PRODUCE_1_1.done && (_d = PRODUCE_1.return)) _d.call(PRODUCE_1);
                }
                finally { if (e_3) throw e_3.error; }
            }
            return { score: Math.max(-3, Math.min(4, score)), hits: hits };
        }
        return { MONTHS: MONTHS, seasonalNames: seasonalNames, scoreRecipe: scoreRecipe };
    })();
    __m.db = (function () {
        var TABLES = ["cellar_items", "recipes", "meal_plans", "shopping_items", "family_events", "playlists", "family_notes", "family_photos", "family_tracks", "family_calendars", "family_reminders", "family_albums", "family_notebooks", "family_pages"];
        var OPTIONAL = ["family_photos", "family_tracks", "family_calendars", "family_reminders", "family_albums", "family_notebooks", "family_pages"];
        var CACHE_KEY = "family-cache-v3";
        var store = {
            sb: null,
            user: null,
            familyId: null,
            t: Object.fromEntries(TABLES.map(function (k) { return [k, []]; })),
            sync: "offline"
            // offline | connecting | live
        };
        var listeners = /* @__PURE__ */ new Set();
        var onChange = function (fn) {
            listeners.add(fn);
            return function () { return listeners.delete(fn); };
        };
        var emit = function (table) { return listeners.forEach(function (f) { return f(table); }); };
        var setSync = function (s) {
            store.sync = s;
            emit("_sync");
        };
        function createClientFromConfig() {
            var cfg = window.APP_CONFIG || {};
            var url = cfg.SUPABASE_URL || window.SUPABASE_URL;
            var key = cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY || window.SUPABASE_ANON_KEY;
            if (!window.supabase) {
                store.configError = "La biblioth\xE8que Supabase ne s\u2019est pas charg\xE9e (v\xE9rifiez la connexion).";
                return null;
            }
            if (!url || !key || /VOTRE/.test(url + key)) {
                store.configError = "Configuration Supabase \xE0 v\xE9rifier dans config.js (URL ou cl\xE9 manquante).";
                return null;
            }
            store.sb = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
            return store.sb;
        }
        function readCache() {
            var _a;
            try {
                var c_1 = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
                if (c_1 && c_1.uid === ((_a = store.user) == null ? void 0 : _a.id))
                    TABLES.forEach(function (k) {
                        store.t[k] = c_1.t[k] || [];
                    });
            }
            catch (e) {
            }
        }
        var cacheTimer;
        function writeCache() {
            clearTimeout(cacheTimer);
            cacheTimer = setTimeout(function () {
                var _a;
                try {
                    localStorage.setItem(CACHE_KEY, JSON.stringify({ uid: (_a = store.user) == null ? void 0 : _a.id, t: store.t }));
                }
                catch (e) {
                }
            }, 600);
        }
        function clearCache() {
            try {
                localStorage.removeItem(CACHE_KEY);
            }
            catch (e) {
            }
            TABLES.forEach(function (k) { return store.t[k] = []; });
        }
        function loadFamily() {
            return __awaiter(this, void 0, void 0, function () {
                var _d, data, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0: return [4 /*yield*/, store.sb.from("profiles").select("family_id,display_name").eq("id", store.user.id).maybeSingle()];
                        case 1:
                            _d = _e.sent(), data = _d.data, error = _d.error;
                            if (error)
                                throw error;
                            store.familyId = (data == null ? void 0 : data.family_id) || null;
                            store.displayName = (data == null ? void 0 : data.display_name) || "";
                            return [2 /*return*/, store.familyId];
                    }
                });
            });
        }
        function loadAll() {
            return __awaiter(this, void 0, void 0, function () {
                var results, failed;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            readCache();
                            emit("*");
                            return [4 /*yield*/, Promise.all(TABLES.map(function (k) { return store.sb.from(k).select("*"); }))];
                        case 1:
                            results = _d.sent();
                            results.forEach(function (r, i) {
                                if (r.error)
                                    console.error(TABLES[i], r.error);
                                else
                                    store.t[TABLES[i]] = r.data;
                            });
                            writeCache();
                            emit("*");
                            failed = results.find(function (r, i) { return r.error && OPTIONAL.indexOf(TABLES[i]) < 0; });
                            if (failed)
                                throw failed.error;
                            return [2 /*return*/];
                    }
                });
            });
        }
        var channel, pollTimer;
        function startRealtime() {
            stopRealtime();
            setSync("connecting");
            channel = store.sb.channel("family-sync");
            TABLES.forEach(function (table) { return channel.on("postgres_changes", { event: "*", schema: "public", table: table }, function (p) { return applyChange(table, p); }); });
            channel.subscribe(function (status) {
                if (status === "SUBSCRIBED") {
                    setSync("live");
                    loadAll().catch(function () {
                    });
                }
                else if (["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(status))
                    setSync("offline");
            });
            document.addEventListener("visibilitychange", onVisible);
            window.addEventListener("online", onVisible);
            pollTimer = setInterval(function () {
                if (!document.hidden)
                    loadAll().catch(function () {
                    });
            }, store.sb && store.sb.__mini ? 3e4 : 12e4);
        }
        function stopRealtime() {
            if (channel) {
                store.sb.removeChannel(channel);
                channel = null;
            }
            clearInterval(pollTimer);
            document.removeEventListener("visibilitychange", onVisible);
            window.removeEventListener("online", onVisible);
            setSync("offline");
        }
        var onVisible = function () {
            if (!document.hidden && store.user)
                loadAll().catch(function () {
                });
        };
        function applyChange(table, p) {
            var rows = store.t[table];
            if (p.eventType === "DELETE")
                store.t[table] = rows.filter(function (r) { return r.id !== p.old.id; });
            else {
                var i = rows.findIndex(function (r) { return r.id === p.new.id; });
                if (i >= 0)
                    rows[i] = p.new;
                else
                    rows.push(p.new);
            }
            writeCache();
            emit(table);
        }
        var upsertLocal = function (table, row) {
            var rows = store.t[table];
            var i = rows.findIndex(function (r) { return r.id === row.id; });
            if (i >= 0)
                rows[i] = row;
            else
                rows.push(row);
        };
        function add(table, row) {
            return __awaiter(this, void 0, void 0, function () {
                var _d, data, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0: return [4 /*yield*/, store.sb.from(table).insert(row).select().single()];
                        case 1:
                            _d = _e.sent(), data = _d.data, error = _d.error;
                            if (error)
                                throw error;
                            upsertLocal(table, data);
                            writeCache();
                            emit(table);
                            return [2 /*return*/, data];
                    }
                });
            });
        }
        function addMany(table_1, rows_1) {
            return __awaiter(this, arguments, void 0, function (table, rows, _d) {
                var q, _e, data, error;
                var _f = _d === void 0 ? {} : _d, _g = _f.ignoreDuplicates, ignoreDuplicates = _g === void 0 ? false : _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if (!rows.length)
                                return [2 /*return*/, []];
                            q = ignoreDuplicates ? store.sb.from(table).upsert(rows, { onConflict: "family_id,external_id", ignoreDuplicates: true }).select() : store.sb.from(table).insert(rows).select();
                            return [4 /*yield*/, q];
                        case 1:
                            _e = _h.sent(), data = _e.data, error = _e.error;
                            if (error)
                                throw error;
                            (data || []).forEach(function (r) { return upsertLocal(table, r); });
                            writeCache();
                            emit(table);
                            return [2 /*return*/, data || []];
                    }
                });
            });
        }
        function patch(table, id, changes) {
            return __awaiter(this, void 0, void 0, function () {
                var old, _d, data, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            old = store.t[table].find(function (r) { return r.id === id; });
                            if (old) {
                                upsertLocal(table, __spreadValues(__spreadValues({}, old), changes));
                                emit(table);
                            }
                            return [4 /*yield*/, store.sb.from(table).update(changes).eq("id", id).select().single()];
                        case 1:
                            _d = _e.sent(), data = _d.data, error = _d.error;
                            if (error) {
                                if (old) {
                                    upsertLocal(table, old);
                                    emit(table);
                                }
                                throw error;
                            }
                            upsertLocal(table, data);
                            writeCache();
                            emit(table);
                            return [2 /*return*/, data];
                    }
                });
            });
        }
        function del(table, id) {
            return __awaiter(this, void 0, void 0, function () {
                var old, error;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            old = store.t[table].find(function (r) { return r.id === id; });
                            store.t[table] = store.t[table].filter(function (r) { return r.id !== id; });
                            emit(table);
                            return [4 /*yield*/, store.sb.from(table).delete().eq("id", id)];
                        case 1:
                            error = (_d.sent()).error;
                            if (error) {
                                if (old) {
                                    store.t[table].push(old);
                                    emit(table);
                                }
                                throw error;
                            }
                            writeCache();
                            return [2 /*return*/];
                    }
                });
            });
        }
        function delMany(table, ids) {
            return __awaiter(this, void 0, void 0, function () {
                var old, set, i, error;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!ids.length)
                                return [2 /*return*/, 0];
                            old = store.t[table].filter(function (r) { return ids.indexOf(r.id) >= 0; }), set = new Set(ids);
                            store.t[table] = store.t[table].filter(function (r) { return !set.has(r.id); });
                            emit(table);
                            i = 0;
                            _d.label = 1;
                        case 1:
                            if (!(i < ids.length)) return [3 /*break*/, 4];
                            return [4 /*yield*/, store.sb.from(table).delete().in("id", ids.slice(i, i + 100))];
                        case 2:
                            error = (_d.sent()).error;
                            if (error) {
                                old.forEach(function (r) {
                                    if (!store.t[table].some(function (x) { return x.id === r.id; }))
                                        store.t[table].push(r);
                                });
                                emit(table);
                                throw error;
                            }
                            _d.label = 3;
                        case 3:
                            i += 100;
                            return [3 /*break*/, 1];
                        case 4:
                            writeCache();
                            return [2 /*return*/, ids.length];
                    }
                });
            });
        }
        function uploadPhoto(blob_1) {
            return __awaiter(this, arguments, void 0, function (blob, folder, mime) {
                var ext, path, error;
                if (folder === void 0) { folder = "misc"; }
                if (mime === void 0) { mime = "image/jpeg"; }
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            ext = { "image/png": "png", "image/webp": "webp", "image/gif": "gif" }[mime] || "jpg";
                            path = "".concat(folder, "/").concat(crypto.randomUUID(), ".").concat(ext);
                            return [4 /*yield*/, store.sb.storage.from("photos").upload(path, blob, { contentType: mime, cacheControl: "31536000" })];
                        case 1:
                            error = (_d.sent()).error;
                            if (error)
                                throw error;
                            return [2 /*return*/, store.sb.storage.from("photos").getPublicUrl(path).data.publicUrl];
                    }
                });
            });
        }
        return { TABLES: TABLES, store: store, onChange: onChange, createClientFromConfig: createClientFromConfig, clearCache: clearCache, loadFamily: loadFamily, loadAll: loadAll, startRealtime: startRealtime, stopRealtime: stopRealtime, add: add, addMany: addMany, patch: patch, del: del, delMany: delMany, uploadPhoto: uploadPhoto };
    })();
    __m.ext = (function () {
        var pick = __m.util.pick;
        var db = __m.db;
        var MEAL = "https://www.themealdb.com/api/json/v1/1/";
        var COCK = "https://www.thecocktaildb.com/api/json/v1/1/";
        function getJSON(url) {
            return __awaiter(this, void 0, void 0, function () {
                var r;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0: return [4 /*yield*/, fetch(url)];
                        case 1:
                            r = _d.sent();
                            if (!r.ok)
                                throw new Error("Service indisponible (" + r.status + ")");
                            return [2 /*return*/, r.json()];
                    }
                });
            });
        }
        var MEAL_CATS = {
            "Entr\xE9e": ["Starter"],
            "Plat": ["Beef", "Chicken", "Lamb", "Pork", "Pasta", "Seafood", "Vegetarian", "Miscellaneous"],
            "Dessert": ["Dessert"],
            "Accompagnement": ["Side"],
            "Ap\xE9ro": ["Starter", "Side"],
            "Brunch": ["Breakfast"]
        };
        var PAIRING = {
            Rouge: ["Beef", "Lamb", "Pork"],
            Blanc: ["Seafood", "Chicken", "Vegetarian"],
            "Ros\xE9": ["Pasta", "Chicken", "Starter"],
            Effervescent: ["Starter", "Seafood"],
            Liquoreux: ["Dessert"],
            "Fortifi\xE9": ["Dessert"],
            Spiritueux: ["Dessert"]
        };
        var SPIRIT_MAP = { whisky: "Whiskey", whiskey: "Whiskey", scotch: "Scotch", bourbon: "Bourbon", rhum: "Rum", rum: "Rum", gin: "Gin", vodka: "Vodka", tequila: "Tequila", cognac: "Cognac", brandy: "Brandy", champagne: "Champagne", "cr\xE9mant": "Champagne", prosecco: "Prosecco", porto: "Port", "vin": "Wine" };
        function normMeal(m) {
            var ing = [];
            for (var i = 1; i <= 20; i++) {
                var n = (m["strIngredient" + i] || "").trim();
                if (n)
                    ing.push("".concat((m["strMeasure" + i] || "").trim(), " ").concat(n).trim());
            }
            return {
                kind: "recipe",
                title: m.strMeal,
                category: m.strCategory,
                area: m.strArea,
                ingredients: ing.join("\n"),
                instructions: (m.strInstructions || "").replace(/\r/g, "").replace(/\n{2,}/g, "\n").trim(),
                photo_url: m.strMealThumb,
                source_url: m.strSource || (m.strYoutube || null),
                id: m.idMeal,
                lang: "en"
            };
        }
        function normCocktail(c) {
            var ing = [];
            for (var i = 1; i <= 15; i++) {
                var n = (c["strIngredient" + i] || "").trim();
                if (n)
                    ing.push("".concat((c["strMeasure" + i] || "").trim(), " ").concat(n).trim());
            }
            var fr = (c.strInstructionsFR || "").trim();
            return {
                kind: "cocktail",
                title: c.strDrink,
                category: c.strAlcoholic === "Alcoholic" ? "Cocktail avec alcool" : "Cocktail sans alcool",
                area: [c.strGlass, c.strCategory].filter(Boolean).join(" \xB7 "),
                ingredients: ing.join("\n"),
                instructions: fr || (c.strInstructions || "").trim(),
                photo_url: c.strDrinkThumb,
                source_url: null,
                id: c.idDrink,
                lang: fr ? "fr" : "en"
            };
        }
        var FR_TERM = { Beef: "boeuf", Chicken: "poulet", Lamb: "agneau", Pork: "porc", Pasta: "p\xE2tes", Seafood: "poisson", Vegetarian: "l\xE9gumes", Miscellaneous: "gratin", Starter: "entr\xE9e", Side: "accompagnement", Dessert: "dessert", Breakfast: "brunch" };
        var FR_TYPE = { Starter: "entree", Side: "accompagnement", Dessert: "dessert", Breakfast: "" };
        var FR_SPIRIT = { Whiskey: "whisky", Scotch: "whisky", Bourbon: "bourbon", Rum: "rhum", Gin: "gin", Vodka: "vodka", Tequila: "tequila", Cognac: "cognac", Brandy: "cognac", Champagne: "champagne", Prosecco: "prosecco", Port: "porto", Wine: "vin" };
        var PROXIES = [function (u) { return "https://api.allorigins.win/raw?url=" + encodeURIComponent(u); }, function (u) { return "https://corsproxy.io/?" + encodeURIComponent(u); }];
        var withTimeout = function (p, ms, label) { return Promise.race([p, new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error(label + " : pas de r\xE9ponse en " + ms / 1e3 + " s")); }, ms); })]); };
        function viaProxy(url) {
            return __awaiter(this, void 0, void 0, function () {
                var last, PROXIES_1, PROXIES_1_1, mk, r, t, err_2, e_4_1;
                var e_4, _d;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            last = "relais indisponible";
                            _e.label = 1;
                        case 1:
                            _e.trys.push([1, 11, 12, 13]);
                            PROXIES_1 = __values(PROXIES), PROXIES_1_1 = PROXIES_1.next();
                            _e.label = 2;
                        case 2:
                            if (!!PROXIES_1_1.done) return [3 /*break*/, 10];
                            mk = PROXIES_1_1.value;
                            _e.label = 3;
                        case 3:
                            _e.trys.push([3, 8, , 9]);
                            return [4 /*yield*/, withTimeout(fetch(mk(url)), 12e3, "relais")];
                        case 4:
                            r = _e.sent();
                            if (!r.ok) return [3 /*break*/, 6];
                            return [4 /*yield*/, r.text()];
                        case 5:
                            t = _e.sent();
                            if (t.length > 2e3)
                                return [2 /*return*/, t];
                            last = "page vide";
                            return [3 /*break*/, 7];
                        case 6:
                            last = "relais " + r.status;
                            _e.label = 7;
                        case 7: return [3 /*break*/, 9];
                        case 8:
                            err_2 = _e.sent();
                            last = err_2.message || "relais indisponible";
                            return [3 /*break*/, 9];
                        case 9:
                            PROXIES_1_1 = PROXIES_1.next();
                            return [3 /*break*/, 2];
                        case 10: return [3 /*break*/, 13];
                        case 11:
                            e_4_1 = _e.sent();
                            e_4 = { error: e_4_1 };
                            return [3 /*break*/, 13];
                        case 12:
                            try {
                                if (PROXIES_1_1 && !PROXIES_1_1.done && (_d = PROXIES_1.return)) _d.call(PROXIES_1);
                            }
                            finally { if (e_4) throw e_4.error; }
                            return [7 /*endfinally*/];
                        case 13: throw new Error("Marmiton inaccessible (" + last + ")");
                    }
                });
            });
        }
        var htmlDec = function (s) {
            var t = document.createElement("textarea");
            t.innerHTML = String(s == null ? "" : s);
            return t.value.trim();
        };
        function ldRecipe(html) {
            var re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
            var m;
            var nodes = [];
            var walk = function (x) {
                if (Array.isArray(x))
                    x.forEach(walk);
                else if (x && typeof x === "object") {
                    nodes.push(x);
                    if (x["@graph"])
                        walk(x["@graph"]);
                }
            };
            while (m = re.exec(html)) {
                try {
                    walk(JSON.parse(m[1]));
                }
                catch (err) {
                }
            }
            return nodes.find(function (n) { return [].concat(n["@type"] || []).indexOf("Recipe") >= 0; });
        }
        var ldImg = function (i) { return !i ? null : typeof i === "string" ? i : Array.isArray(i) ? ldImg(i[0]) : i.url || null; };
        var ldSteps = function (x) { return Array.isArray(x) ? x.reduce(function (a, y) { return a.concat(ldSteps(y)); }, []) : typeof x === "string" ? [htmlDec(x)] : x && x.itemListElement ? ldSteps(x.itemListElement) : x && x.text ? [htmlDec(x.text)] : []; };
        function marmitonDirect(q, type, exclude) {
            return __awaiter(this, void 0, void 0, function () {
                var base, search, links, cands, got, ok;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            base = "https://www.marmiton.org";
                            search = function (withType) { return __awaiter(_this, void 0, void 0, function () {
                                var html, out, re, m, u;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0: return [4 /*yield*/, viaProxy("".concat(base, "/recettes/recherche.aspx?aqt=").concat(encodeURIComponent(q)).concat(withType && type ? "&type=" + type : ""))];
                                        case 1:
                                            html = _d.sent();
                                            out = [], re = /href=["'](\/recettes\/recette_[a-z0-9\-]+_\d+\.aspx)["']/gi;
                                            while (m = re.exec(html)) {
                                                u = base + m[1];
                                                if (out.indexOf(u) < 0 && (exclude || []).indexOf(u) < 0)
                                                    out.push(u);
                                            }
                                            return [2 /*return*/, out];
                                    }
                                });
                            }); };
                            return [4 /*yield*/, search(true)];
                        case 1:
                            links = _d.sent();
                            if (!!links.length) return [3 /*break*/, 3];
                            return [4 /*yield*/, search(false)];
                        case 2:
                            links = _d.sent();
                            _d.label = 3;
                        case 3:
                            if (!links.length)
                                throw new Error("aucune recette trouv\xE9e sur Marmiton");
                            cands = shuffleArr(links.slice(0, 14)).slice(0, 3);
                            got = [];
                            return [4 /*yield*/, Promise.all(cands.map(function (url) { return __awaiter(_this, void 0, void 0, function () {
                                    var r, _d, ar, rating, err_3;
                                    return __generator(this, function (_e) {
                                        switch (_e.label) {
                                            case 0:
                                                _e.trys.push([0, 2, , 3]);
                                                _d = ldRecipe;
                                                return [4 /*yield*/, viaProxy(url)];
                                            case 1:
                                                r = _d.apply(void 0, [_e.sent()]);
                                                if (!r)
                                                    return [2 /*return*/];
                                                ar = r.aggregateRating || {}, rating = Number(ar.ratingValue);
                                                got.push({ kind: "recipe", title: htmlDec(r.name), category: "Marmiton", area: htmlDec([].concat(r.recipeCategory || []).join(" \xB7 ")), ingredients: (r.recipeIngredient || []).map(htmlDec).join("\n"), instructions: ldSteps(r.recipeInstructions).filter(Boolean).join("\n"), photo_url: ldImg(r.image), source_url: url, id: url, lang: "fr", source: "Marmiton", rating: rating > 0 ? Math.round(rating * 10) / 10 : null, ratingCount: Number(ar.ratingCount || ar.reviewCount || 0) || null });
                                                return [3 /*break*/, 3];
                                            case 2:
                                                err_3 = _e.sent();
                                                return [3 /*break*/, 3];
                                            case 3: return [2 /*return*/];
                                        }
                                    });
                                }); }))];
                        case 4:
                            _d.sent();
                            ok = got.filter(function (g) { return g.ingredients; });
                            if (!ok.length)
                                throw new Error("fiches Marmiton illisibles");
                            ok.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); });
                            return [2 /*return*/, ok.filter(function (g) { return (g.rating || 0) >= 4; })[0] || ok[0]];
                    }
                });
            });
        }
        var shuffleArr = function (a) {
            a = a.slice();
            for (var i = a.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
            return a;
        };
        function marmiton(q, type, exclude) {
            return __awaiter(this, void 0, void 0, function () {
                var fnErr, _d, data, error, msg, b, _e, x_1, err_4, err_5;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            fnErr = "";
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 9, , 10]);
                            return [4 /*yield*/, Promise.race([db.store.sb.functions.invoke(window.FN_MARMITON || "marmiton", { body: { q: q, type: type, exclude: exclude } }), new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("pas de r\xE9ponse en 25 s")); }, 25e3); })])];
                        case 2:
                            _d = _f.sent(), data = _d.data, error = _d.error;
                            if (!error) return [3 /*break*/, 8];
                            msg = error.message || "erreur";
                            _f.label = 3;
                        case 3:
                            _f.trys.push([3, 6, , 7]);
                            _e = error.context;
                            if (!_e) return [3 /*break*/, 5];
                            return [4 /*yield*/, error.context.json()];
                        case 4:
                            _e = (_f.sent());
                            _f.label = 5;
                        case 5:
                            b = _e;
                            if (b && b.error)
                                msg = b.error;
                            return [3 /*break*/, 7];
                        case 6:
                            x_1 = _f.sent();
                            return [3 /*break*/, 7];
                        case 7: throw new Error(msg);
                        case 8:
                            if (data && data.idea)
                                return [2 /*return*/, data.idea];
                            throw new Error(data && data.error || "r\xE9ponse vide");
                        case 9:
                            err_4 = _f.sent();
                            fnErr = err_4.message || "erreur";
                            return [3 /*break*/, 10];
                        case 10:
                            _f.trys.push([10, 12, , 13]);
                            return [4 /*yield*/, marmitonDirect(q, type, exclude)];
                        case 11: return [2 /*return*/, _f.sent()];
                        case 12:
                            err_5 = _f.sent();
                            throw new Error("fonction : ".concat(fnErr, " \u00B7 acc\u00E8s direct : ").concat(err_5.message));
                        case 13: return [2 /*return*/];
                    }
                });
            });
        }
        function marmitonSearch(q, type) {
            return __awaiter(this, void 0, void 0, function () {
                var _d, data, error, msg, b, _e, x_2;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0: return [4 /*yield*/, Promise.race([db.store.sb.functions.invoke(window.FN_MARMITON || "marmiton", { body: { q: q, type: type || void 0, mode: "search" } }), new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("pas de r\xE9ponse en 40 s")); }, 4e4); })])];
                        case 1:
                            _d = _f.sent(), data = _d.data, error = _d.error;
                            if (!error) return [3 /*break*/, 7];
                            msg = error.message || "erreur";
                            _f.label = 2;
                        case 2:
                            _f.trys.push([2, 5, , 6]);
                            _e = error.context;
                            if (!_e) return [3 /*break*/, 4];
                            return [4 /*yield*/, error.context.json()];
                        case 3:
                            _e = (_f.sent());
                            _f.label = 4;
                        case 4:
                            b = _e;
                            if (b && b.error)
                                msg = b.error;
                            return [3 /*break*/, 6];
                        case 5:
                            x_2 = _f.sent();
                            return [3 /*break*/, 6];
                        case 6: throw new Error(msg);
                        case 7:
                            if (data && data.results)
                                return [2 /*return*/, data.results];
                            throw new Error(data && data.error || "r\xE9ponse vide");
                    }
                });
            });
        }
        var FALLBACK = function (err) { return "Marmiton indisponible (".concat(String(err && err.message || err || "erreur").slice(0, 140), ") : id\u00E9e issue de TheMealDB."); };
        function randomMeal() {
            return __awaiter(this, arguments, void 0, function (cats, exclude, opts) {
                var cat, err_6, why, idea;
                if (cats === void 0) { cats = MEAL_CATS["Plat"]; }
                if (exclude === void 0) { exclude = []; }
                if (opts === void 0) { opts = {}; }
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            cat = pick(cats);
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, marmiton(opts.query || FR_TERM[cat] || "plat", FR_TYPE[cat] === void 0 ? "platprincipal" : FR_TYPE[cat], exclude)];
                        case 2: return [2 /*return*/, _d.sent()];
                        case 3:
                            err_6 = _d.sent();
                            console.warn("Marmiton", err_6);
                            why = err_6;
                            return [3 /*break*/, 4];
                        case 4: return [4 /*yield*/, randomMealDB(cats, exclude)];
                        case 5:
                            idea = _d.sent();
                            idea.note = FALLBACK(why);
                            return [2 /*return*/, idea];
                    }
                });
            });
        }
        var marmitonMeal = function (query, exclude) {
            if (exclude === void 0) { exclude = []; }
            return marmiton(query || "plat", "platprincipal", exclude);
        };
        function randomMealDB(cats, exclude) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, t, list, cand, d;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            t = 0;
                            _d.label = 1;
                        case 1:
                            if (!(t < 4)) return [3 /*break*/, 5];
                            return [4 /*yield*/, getJSON(MEAL + "filter.php?c=" + encodeURIComponent(pick(cats)))];
                        case 2:
                            list = _d.sent();
                            cand = (list.meals || []).filter(function (m) { return !exclude.includes(m.idMeal); });
                            if (!cand.length)
                                return [3 /*break*/, 4];
                            return [4 /*yield*/, getJSON(MEAL + "lookup.php?i=" + pick(cand).idMeal)];
                        case 3:
                            d = _d.sent();
                            if ((_a = d.meals) == null ? void 0 : _a[0])
                                return [2 /*return*/, normMeal(d.meals[0])];
                            _d.label = 4;
                        case 4:
                            t++;
                            return [3 /*break*/, 1];
                        case 5: throw new Error("Aucune id\xE9e trouv\xE9e, r\xE9essayez.");
                    }
                });
            });
        }
        function randomCocktail() {
            return __awaiter(this, arguments, void 0, function (o) {
                var _d, alcoholic, _e, ingredient, err_7, why, idea;
                if (o === void 0) { o = {}; }
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            _d = o.alcoholic, alcoholic = _d === void 0 ? true : _d, _e = o.ingredient, ingredient = _e === void 0 ? null : _e;
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, marmiton(ingredient && FR_SPIRIT[ingredient] ? "cocktail " + FR_SPIRIT[ingredient] : alcoholic ? "cocktail alcool" : "cocktail sans alcool", "", o.exclude || [])];
                        case 2: return [2 /*return*/, _f.sent()];
                        case 3:
                            err_7 = _f.sent();
                            console.warn("Marmiton", err_7);
                            why = err_7;
                            return [3 /*break*/, 4];
                        case 4: return [4 /*yield*/, randomCocktailDB(o)];
                        case 5:
                            idea = _f.sent();
                            idea.note = FALLBACK(why).replace("TheMealDB", "TheCocktailDB");
                            return [2 /*return*/, idea];
                    }
                });
            });
        }
        function randomCocktailDB() {
            return __awaiter(this, arguments, void 0, function (_d) {
                var _a, ids, l, t, d, c;
                var _e = _d === void 0 ? {} : _d, _f = _e.alcoholic, alcoholic = _f === void 0 ? true : _f, _g = _e.ingredient, ingredient = _g === void 0 ? null : _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if (!ingredient) return [3 /*break*/, 2];
                            return [4 /*yield*/, getJSON(COCK + "filter.php?i=" + encodeURIComponent(ingredient))];
                        case 1:
                            l = _h.sent();
                            ids = l.drinks;
                            _h.label = 2;
                        case 2:
                            if (!(!ids || !ids.length)) return [3 /*break*/, 4];
                            return [4 /*yield*/, getJSON(COCK + "filter.php?a=" + (alcoholic ? "Alcoholic" : "Non_Alcoholic"))];
                        case 3:
                            ids = (_h.sent()).drinks;
                            _h.label = 4;
                        case 4:
                            t = 0;
                            _h.label = 5;
                        case 5:
                            if (!(t < 4)) return [3 /*break*/, 8];
                            return [4 /*yield*/, getJSON(COCK + "lookup.php?i=" + pick(ids).idDrink)];
                        case 6:
                            d = _h.sent();
                            c = (_a = d.drinks) == null ? void 0 : _a[0];
                            if (c)
                                return [2 /*return*/, normCocktail(c)];
                            _h.label = 7;
                        case 7:
                            t++;
                            return [3 /*break*/, 5];
                        case 8: throw new Error("Aucun cocktail trouv\xE9, r\xE9essayez.");
                    }
                });
            });
        }
        function tr(text) {
            return __awaiter(this, void 0, void 0, function () {
                var chunks, cur, _d, _e, line, out, chunks_1, chunks_1_1, c, r, d, e_5_1;
                var e_6, _f, e_5, _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            chunks = [];
                            cur = "";
                            try {
                                for (_d = __values(text.split("\n")), _e = _d.next(); !_e.done; _e = _d.next()) {
                                    line = _e.value;
                                    if ((cur + "\n" + line).length > 1200 && cur) {
                                        chunks.push(cur);
                                        cur = line;
                                    }
                                    else
                                        cur = cur ? cur + "\n" + line : line;
                                }
                            }
                            catch (e_6_1) { e_6 = { error: e_6_1 }; }
                            finally {
                                try {
                                    if (_e && !_e.done && (_f = _d.return)) _f.call(_d);
                                }
                                finally { if (e_6) throw e_6.error; }
                            }
                            if (cur)
                                chunks.push(cur);
                            out = [];
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 7, 8, 9]);
                            chunks_1 = __values(chunks), chunks_1_1 = chunks_1.next();
                            _h.label = 2;
                        case 2:
                            if (!!chunks_1_1.done) return [3 /*break*/, 6];
                            c = chunks_1_1.value;
                            return [4 /*yield*/, fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=" + encodeURIComponent(c))];
                        case 3:
                            r = _h.sent();
                            if (!r.ok)
                                throw new Error("translate " + r.status);
                            return [4 /*yield*/, r.json()];
                        case 4:
                            d = _h.sent();
                            out.push(d[0].map(function (x) { return x[0]; }).join(""));
                            _h.label = 5;
                        case 5:
                            chunks_1_1 = chunks_1.next();
                            return [3 /*break*/, 2];
                        case 6: return [3 /*break*/, 9];
                        case 7:
                            e_5_1 = _h.sent();
                            e_5 = { error: e_5_1 };
                            return [3 /*break*/, 9];
                        case 8:
                            try {
                                if (chunks_1_1 && !chunks_1_1.done && (_g = chunks_1.return)) _g.call(chunks_1);
                            }
                            finally { if (e_5) throw e_5.error; }
                            return [7 /*endfinally*/];
                        case 9: return [2 /*return*/, out.join("\n")];
                    }
                });
            });
        }
        function translateIdea(idea) {
            return __awaiter(this, void 0, void 0, function () {
                var _d, title, ingredients, instructions, e_7;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (idea.lang === "fr")
                                return [2 /*return*/, idea];
                            _e.label = 1;
                        case 1:
                            _e.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, Promise.all([tr(idea.title), tr(idea.ingredients), tr(idea.instructions)])];
                        case 2:
                            _d = __read.apply(void 0, [_e.sent(), 3]), title = _d[0], ingredients = _d[1], instructions = _d[2];
                            return [2 /*return*/, __spreadProps(__spreadValues({}, idea), { title: title, ingredients: ingredients, instructions: instructions, lang: "fr", translated: true })];
                        case 3:
                            e_7 = _e.sent();
                            console.warn("Traduction indisponible", e_7);
                            return [2 /*return*/, idea];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        }
        return { MEAL_CATS: MEAL_CATS, PAIRING: PAIRING, SPIRIT_MAP: SPIRIT_MAP, marmitonSearch: marmitonSearch, randomMeal: randomMeal, marmitonMeal: marmitonMeal, randomCocktail: randomCocktail, translateIdea: translateIdea };
    })();
    __m.ingredients = (function () {
        var norm = __m.util.norm;
        var UNITS = [
            [/^kg\b\.?/, "g", 1e3],
            [/^(?:g|gr|grammes?)\b\.?/, "g", 1],
            [/^mg\b\.?/, "g", 1e-3],
            [/^(?:l|litres?)\b\.?/, "ml", 1e3],
            [/^dl\b\.?/, "ml", 100],
            [/^cl\b\.?/, "ml", 10],
            [/^ml\b\.?/, "ml", 1],
            [/^(?:c\.a\.?(?=\s)|c\.?\s*a\.?\s*soupe|c\.?\s*a\.?\s*s\b\.?|c\.?s\b\.?|cs\b|cuil(?:l?eres?)?\.?\s*a\.?\s*soupe|cuil(?:l?eres?)?\.?\s*a\.?\s*s\b\.?|tbsp)/, "cas", 1],
            [/^(?:c\.?\s*a\.?\s*cafe|c\.?\s*a\.?\s*c\b\.?|c\.?c\b\.?|cc\b|cuil(?:l?eres?)?\.?\s*a\.?\s*cafe|cuil(?:l?eres?)?\.?\s*a\.?\s*c\b\.?|tsp)/, "cac", 1],
            [/^pinc(?:ees?\b|\.)/, "pinc\xE9e", 1],
            [/^bou(?:quets?\b|\.)/, "bouquet", 1],
            [/^bottes?\b/, "botte", 1],
            [/^boites?\b/, "bo\xEEte", 1],
            [/^gousses?\b/, "gousse", 1],
            [/^tran(?:ches?\b|\.)/, "tranche", 1],
            [/^filets?\b/, "filet", 1],
            [/^(?:sachets?|sac\.)/, "sachet", 1],
            [/^pots?\b/, "pot", 1],
            [/^paquets?\b/, "paquet", 1],
            [/^bocal(?:aux)?\b/, "bocal", 1],
            [/^brins?\b/, "brin", 1],
            [/^branches?\b/, "branche", 1],
            [/^feuilles?\b/, "feuille", 1],
            [/^verres?\b/, "verre", 1],
            [/^tasses?\b/, "tasse", 1],
            [/^poign(?:ees?|e)\b/, "poign\xE9e", 1],
            [/^morceaux?\b/, "morceau", 1],
            [/^cubes?\b/, "cube", 1],
            [/^rouleaux?\b/, "rouleau", 1],
            [/^tiges?\b/, "tige", 1],
            [/^batons?\b/, "b\xE2ton", 1],
            [/^(?:pieces?|portions?|p\.)(?=\s|$)/, "n", 1]
        ];
        var WORDS = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6 };
        var FRACS = { "\xBD": 0.5, "\xBC": 0.25, "\xBE": 0.75, "\u2153": 1 / 3 };
        var SKIP = /^(?:(?:gros |fin |fleur de |du moulin )?(?:sel|poivre)\b.*|eau\b.*|blender|pic(?:s)? a brochette|bol|robot.*|ustensile.*)$/;
        var TYPOS = [[/\bcarrotes?\b/gi, "carotte"], [/\bspagh?ett?hi\b/gi, "spaghetti"], [/\bsaussices?\b/gi, "saucisse"], [/\bboulghour\b/gi, "boulgour"], [/\bcebette\b/gi, "c\xE9bette"], [/\bchampignons? de pari\b/gi, "champignons de Paris"], [/\bpoigne\b/gi, "poign\xE9e"]];
        var PREP = /^(?:a|au|aux|de|du|des|d['’]|en|pour|selon|avec|sans|ou)\b/i;
        var PARTICIPLE = /(?:e|ee|es|ees)\s*$/i;
        var isSkippedName = function (name) { return SKIP.test(norm(name).replace(/\(.*?\)/g, "").trim()); };
        function splitLine(s) {
            if (/^[\d½¼¾⅓]/.test(s) || !/[,+]|\s+et\s+/i.test(s))
                return [s];
            var parts = s.split(/\s*(?:,|\+|\s+et\s+)\s*/i).map(function (x) { return x.trim(); }).filter(Boolean);
            if (parts.length < 2 || parts.length > 6)
                return [s];
            if (parts.some(function (p) { return PREP.test(p) || /^\d/.test(p) || p.split(/\s+/).length > 4 || /(?:é|ée|és|ées)$/i.test(p) || /^(?:facultatif|environ)/i.test(norm(p)); }))
                return [s];
            return parts;
        }
        function parseOne(s0) {
            var e_8, _d, e_9, _e;
            var s = s0.replace(/(?:[\uD83C-\uD83F][\uDC00-\uDFFF]|[\u2600-\u27BF️‍])/g, " ").replace(/[’‘ʼ´`]/g, "'").replace(/\s+/g, " ").trim();
            s = s.replace(/^[^:\d]{3,26}:\s+(?=\S)/, "");
            var notes = [];
            s = s.replace(/\(([^)]*)\)/g, function (m2, t) {
                if (t.trim())
                    notes.push(t.trim());
                return " ";
            }).replace(/\s+/g, " ").trim();
            s = s.replace(/^(\d+(?:[.,]\d+)?)\s*(?:ou|à|-)\s*\d+(?:[.,]\d+)?(?!\d)/i, "$1");
            var altM = s.match(/\s+ou\s+.*$/i);
            var alt = altM ? altM[0].trim() : "";
            s = s.replace(/\s+ou\s+.*$/i, "");
            try {
                for (var TYPOS_1 = __values(TYPOS), TYPOS_1_1 = TYPOS_1.next(); !TYPOS_1_1.done; TYPOS_1_1 = TYPOS_1.next()) {
                    var _f = __read(TYPOS_1_1.value, 2), re = _f[0], to = _f[1];
                    s = s.replace(re, to);
                }
            }
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (TYPOS_1_1 && !TYPOS_1_1.done && (_d = TYPOS_1.return)) _d.call(TYPOS_1);
                }
                finally { if (e_8) throw e_8.error; }
            }
            if (!/^[\d½¼¾⅓]/.test(s) && /^(?:(?:une?|petite?s?|grande?s?|belle|bonne|grosse?)\s+)?(?:pinc[ée]e(?!s)|bouquet|gousse(?!s)|bo[iî]te|tranche(?!s)|poign[ée]e?|botte|branche|brin|feuille(?!s)|pot|paquet|sachet|filet|morceau|c\.a\.(?=\s)|c\.?\s*[àa]\.?\s*(?:s|c|soupe|caf[ée])\b|c\.?[cs]\.?(?=\s)|cuill?\.?)/i.test(norm(s)))
                s = "1 " + s.replace(/^(?:(?:une?|petite?s?|grande?s?|belle|bonne|grosse?|quelques?)\s+)/i, "");
            var n = norm(s), qty = null, pos = 0, m;
            if (m = n.match(/^(\d+)\s*([½¼¾⅓])/)) {
                qty = +m[1] + FRACS[m[2]];
                pos = m[0].length;
            }
            else if (m = n.match(/^([½¼¾⅓])/)) {
                qty = FRACS[m[1]];
                pos = m[0].length;
            }
            else if (m = n.match(/^(\d+)\s*\/\s*(\d+)/)) {
                qty = +m[1] / +m[2];
                pos = m[0].length;
            }
            else if (m = n.match(/^(\d+(?:[.,]\d+)?)(?:\s*(?:a|-|ou)\s*\d+(?:[.,]\d+)?)?/)) {
                qty = parseFloat(m[1].replace(",", "."));
                pos = m[0].length;
            }
            else if (m = n.match(/^(un|une|deux|trois|quatre|cinq|six)\s+(?=pincee|bouquet|gousse|boite|tranche|poignee|botte|branche|brin|feuille|verre|tasse|pot|paquet|sachet|filet|morceau|cuil|c\.?\s?[asc]\b)/)) {
                qty = WORDS[m[1]];
                pos = m[0].length;
            }
            var rest = n.slice(pos).replace(/^\s+/, ""), fam = "n", u0 = "";
            if (qty !== null) {
                var adj_1 = rest.replace(/^(?:grosse?|petite?|belle|bonne|grande?)\s+/, "");
                if (adj_1 !== rest && UNITS.some(function (_d) {
                    var _e = __read(_d, 1), re = _e[0];
                    return re.test(adj_1);
                }))
                    rest = adj_1;
                try {
                    for (var UNITS_1 = __values(UNITS), UNITS_1_1 = UNITS_1.next(); !UNITS_1_1.done; UNITS_1_1 = UNITS_1.next()) {
                        var _g = __read(UNITS_1_1.value, 3), re = _g[0], f = _g[1], k = _g[2];
                        var u = rest.match(re);
                        if (u) {
                            fam = f;
                            if (f === "ml")
                                u0 = { 1e3: "l", 100: "dl", 10: "cl", 1: "ml" }[k];
                            qty *= k;
                            rest = rest.slice(u[0].length).replace(/^\s+/, "");
                            if (f === "cas" || f === "cac")
                                rest = rest.replace(/^(?:soupe|cafe)\b\s*/, "");
                            break;
                        }
                    }
                }
                catch (e_9_1) { e_9 = { error: e_9_1 }; }
                finally {
                    try {
                        if (UNITS_1_1 && !UNITS_1_1.done && (_e = UNITS_1.return)) _e.call(UNITS_1);
                    }
                    finally { if (e_9) throw e_9.error; }
                }
                var sz_1 = rest.match(/^(?:de|d')\s*(\d+(?:[.,]\d+)?)\s*(kg|g|ml|cl|l)\b\s*/);
                if (sz_1 && ["pot", "bo\xEEte", "sachet", "paquet", "bocal"].includes(fam)) {
                    var u2 = UNITS.find(function (_d) {
                        var _e = __read(_d, 1), re = _e[0];
                        return re.test(sz_1[2]);
                    }), v = parseFloat(sz_1[1].replace(",", ".")) * (u2 ? u2[2] : 1);
                    qty = qty * v;
                    fam = u2 ? u2[1] : "n";
                    rest = rest.slice(sz_1[0].length);
                }
            }
            var name;
            name = s.slice(Math.min(n.length - rest.length, s.length));
            name = name.replace(/^\s*(?:de la |de l'|du |des |de |d')\s*/i, "").replace(/^\s*(?:de |d')/i, "");
            var tail = name.match(/\s+(\d+(?:[.,]\d+)?)\s*(branches?|feuilles?|gousses?|brins?|filets?)\b\.?/i);
            if (tail) {
                if (qty === null) {
                    qty = parseFloat(tail[1].replace(",", "."));
                    fam = norm(tail[2]).replace(/s$/, "").replace("branche", "branche");
                    fam = { branche: "branche", feuille: "feuille", gousse: "gousse", brin: "brin", filet: "filet" }[fam] || "n";
                }
                name = name.replace(tail[0], " ");
            }
            name = name.replace(/\b(\w+) \1\b/gi, "$1").replace(/\b(?:facultatif|selon son go[uû]t|au go[uû]t|pour la d[ée]co(?:ration)?|environ|[àa] volont[ée])\b/gi, " ").replace(/\s+/g, " ").replace(/[.,;:+\-–\s]+$/, "").replace(/^[.,;:+\-–\s]+/, "").trim();
            if (!name)
                name = s0.replace(/[^\wÀ-ÿ' ]/g, " ").trim();
            return { qty: qty, fam: fam, name: name, note: notes.join(", "), alt: alt, u: u0 };
        }
        function parseIngredient(line) {
            var raw = String(line || "").replace(/^[\s\-•*·–]+/, "").trim();
            if (!raw || /:$/.test(raw))
                return [];
            return splitLine(raw.replace(/’/g, "'")).map(parseOne).filter(function (p) { return p.name; }).map(function (p) { return __spreadProps(__spreadValues({}, p), { skip: isSkippedName(p.name) }); });
        }
        var DROP = new Set("fait faite belle bonne petit petite petits petites grand grande gros grosse jeune jeunes moyen moyenne taille entier entiere frais fraiche fraiches fraichement cru crue crus cuit cuite hache hachee haches hachees cisele ciselee ciselees emince eminee eminees rape rapee rapes pele pelee peles coupe coupee bien mur mure mures bio biologique extra quelque quelques un une".split(" "));
        var RULES = [
            [/^huile de olive/, "huile d\u2019olive"],
            [/^huile( de cuisson| vegetal)?$/, "huile"],
            [/^lait( entier| demi.ecreme| ecreme| frais)?$/, "lait"],
            [/^lait de coco/, "lait de coco"],
            [/^creme (fraiche|epais)/, "cr\xE8me \xE9paisse"],
            [/^creme( entiere?| liquide| fleurette| fluide)*$/, "cr\xE8me liquide"],
            [/^farine/, "farine"],
            [/^oignon( jaune| blanc| doux)?$/, "oignon"],
            [/^oignon rouge/, "oignon rouge"],
            [/^echalote/, "\xE9chalote"],
            [/^poireau/, "poireau"],
            [/^persil/, "persil"],
            [/^(?:feuille de )?basilic/, "basilic"],
            [/^menthe/, "menthe"],
            [/^tomate.* concass|^pulpe de tomate|^pulpe tomate|^coulis? de tomate|^couli de tomate|^tomate pele|^de de tomate/, "tomates concass\xE9es"],
            [/^(?:double )?concentre de tomate|^boite de concentre de tomate/, "concentr\xE9 de tomate"],
            [/^puree de tomate/, "pur\xE9e de tomate"],
            [/^tomate( multicolore| rond| grappe)?$/, "tomate"],
            [/^pomme de terre/, "pomme de terre"],
            [/^patate douce/, "patate douce"],
            [/^lardon|^laniere de bacon/, "lardons"],
            [/^oeuf( entier)?$/, "\u0153uf"],
            [/^jaune de oeuf/, "jaune d\u2019\u0153uf"],
            [/^blanc de oeuf/, "blanc d\u2019\u0153uf"],
            [/^(?:bouillon|cube).*legume/, "bouillon de l\xE9gumes"],
            [/^(?:bouillon|cube).*(?:poulet|volaille)/, "bouillon de poulet"],
            [/^(?:bouillon|cube).*boeuf/, "bouillon de b\u0153uf"],
            [/^bouillon$/, "bouillon"],
            [/^(?:tranche )?jambon blanc/, "jambon blanc"],
            [/^(?:tranche )?jambon cru/, "jambon cru"],
            [/^vin blanc/, "vin blanc"],
            [/^vin rouge/, "vin rouge"],
            [/^thon/, "thon"],
            [/^miel/, "miel"],
            [/^herbe.? (?:de provence|aromatique)/, "herbes de provence"],
            [/^(?:noix de )?muscade/, "muscade"],
            [/^pate (?:coquillage|torsade|penne|macaroni|coquillette)|^pate$/, "p\xE2tes"],
            [/^(?:pousse de )?epinard/, "\xE9pinards"],
            [/^parmesan/, "parmesan"],
            [/^thym/, "thym"],
            [/^laurier/, "laurier"],
            [/^carotte/, "carotte"],
            [/^champignon/, "champignons"],
            [/^lentille vert/, "lentilles vertes"],
            [/^lentille corail/, "lentilles corail"],
            [/^lentille$/, "lentilles"],
            [/^poi chiche|^pois chiche/, "pois chiches"],
            [/^petit poi|^petit pois/, "petits pois"],
            [/^sauce tomate (?:au |de )?basilic|^sauce tomate$/, "sauce tomate"],
            [/^tomate seche|^tomate sechee/, "tomates s\xE9ch\xE9es"],
            [/^noix de beurre|^beurre (?:doux|demi.sel|sale|mou|ramolli|fondu)?$/, "beurre"],
            [/^vinaigre (?:de )?balsamique/, "vinaigre balsamique"],
            [/^vinaigre (?:de )?vin blanc/, "vinaigre de vin blanc"],
            [/^poivron (?:rouge|vert|jaune|orange)s?$|^poivron$/, "poivron"],
            [/^gruyere/, "gruy\xE8re"],
            [/^emmental/, "emmental"],
            [/^comte/, "comt\xE9"],
            [/^creme de coco|^lait de coco/, "lait de coco"],
            [/^citron vert/, "citron vert"],
            [/^citron$/, "citron"],
            [/^spaghetti/, "spaghetti"],
            [/^saucisse$/, "saucisse"]
        ];
        var sing = function (w) { return w === "brocolis" ? "brocoli" : /^choux/.test(w) ? sing(w.replace(/^choux/, "chou")) : w.length > 3 && /[s]$/.test(w) && !/(?:ss|us|is|ois|ais)$/.test(w) && !/^(?:mais|bras|pois|riz|jus|anis|cassis|brebis|couscous|tapas|noix|gruyere)$/.test(w) ? w.slice(0, -1) : w; };
        function canonical(name) {
            if (/petits? pois/i.test(norm(name)))
                return { display: "petits pois", key: "petit pois" };
            var s = String(name).replace(/’/g, "'").replace(/(?:[\uD83C-\uD83F][\uDC00-\uDFFF]|[\u2600-\u27BF️])/g, " ");
            s = s.replace(/(?:^|\s)[àa] chair \w+/gi, " ").replace(/\bde taille (?:moyenne|normale)\b/gi, " ");
            var toks = s.split(/\s+/).filter(Boolean).filter(function (t) {
                var x = norm(t).replace(/[^a-z]/g, "");
                return !(DROP.has(x) || DROP.has(x.replace(/s$/, "")));
            });
            while (toks.length && /^(?:de|d'|du|des|a|au|aux|en|et)$/i.test(norm(toks[toks.length - 1])))
                toks.pop();
            var key0 = toks.map(function (t) { return norm(t).replace(/[,;]/g, ""); }).join(" ").replace(/\bd'/g, "de ").replace(/\s+/g, " ").trim();
            var keyS = key0.split(" ").map(sing).join(" ");
            var hit = RULES.find(function (_d) {
                var _e = __read(_d, 1), re = _e[0];
                return re.test(keyS);
            });
            if (hit && hit[1])
                return { display: hit[1], key: norm(hit[1]).split(" ").map(sing).join(" ") };
            var HEADS = /^(oeuf|courgette|carotte|oignon|tomate|pomme|poire|poivron|aubergine|citron|orange|echalote|banane|concombre|navet|avocat|endive|kiwi|clementine|patate|saucisse|artichaut|betterave|figue|peche|abricot|fraise|cuisse|escalope|crepe|poireau)s?$/;
            var ADJ = /^(rouge|vert|jaune|blanc|noir|douce|violette|cerise|sechee|seche|fumee|briseee|brisee|feuilletee|sablee|confit)s$/;
            var disp = toks.map(function (t, k) {
                var x = norm(t);
                return k === 0 && HEADS.test(x) && /s$/i.test(t) && !/(?:us|is)$/.test(x) || k > 0 && ADJ.test(x) ? t.slice(0, -1) : t;
            }).join(" ").replace(/^./, function (c) { return c.toLowerCase(); });
            return { display: disp || name, key: keyS };
        }
        return { isSkippedName: isSkippedName, parseIngredient: parseIngredient, canonical: canonical };
    })();
    __m.shopping = (function () {
        var db = __m.db;
        var _d = __m.util, ingredientLines = _d.ingredientLines, guessShop = _d.guessShop, norm = _d.norm;
        var _e = __m.ingredients, parseIngredient = _e.parseIngredient, canonical = _e.canonical, isSkippedName = _e.isSkippedName;
        var isSkipped = function (name) { return isSkippedName(name); };
        function parseLine(line) {
            var items = parseIngredient(line);
            if (!items.length)
                return null;
            var p = items[0], c = canonical(p.name);
            return { qty: p.qty, fam: p.fam, unit: p.fam, name: c.display, key: c.key, skip: p.skip };
        }
        var parseLines = function (line) { return parseIngredient(line).map(function (p) {
            var c = canonical(p.name);
            return { qty: p.qty, fam: p.fam === "n" && p.qty !== null && /^bouillon/.test(c.display) ? "cube" : p.fam, unit: p.fam, name: c.display, key: c.key, skip: p.skip };
        }); };
        var PLURAL = { morceau: "morceaux", rouleau: "rouleaux" };
        var fmtNum = function (x) { return (Math.round(x * 100) / 100).toString().replace(".", ","); };
        var FR = { 0.25: "\xBC", 0.5: "\xBD", 0.75: "\xBE", 0.33: "\u2153", 0.67: "\u2154" };
        var fmtFrac = function (x) {
            var w = Math.floor(x), f = Math.round((x - w) * 100) / 100;
            return FR[f] ? w ? "".concat(w).concat(FR[f]) : FR[f] : fmtNum(x);
        };
        function formatQty(qty, fam, u) {
            if (qty === null || qty === void 0)
                return "";
            if (fam === "kg")
                return "".concat(fmtNum(Math.round(qty * 100) / 100), " kg");
            if (fam === "g")
                return qty >= 1e3 ? "".concat(fmtNum(qty / 1e3), " kg") : "".concat(fmtNum(qty), " g");
            if (fam === "ml")
                return qty >= 1e3 ? "".concat(fmtNum(qty / 1e3), " l") : qty >= 10 ? "".concat(fmtNum(qty / 10), " cl") : "".concat(fmtNum(qty), " ml");
            if (fam === "cas")
                return "".concat(fmtFrac(qty), " c. \u00E0 s.");
            if (fam === "cac")
                return "".concat(fmtFrac(qty), " c. \u00E0 c.");
            if (fam === "n")
                return fmtFrac(qty);
            return "".concat(fmtFrac(qty), " ").concat(qty > 1 ? PLURAL[fam] || fam + "s" : fam);
        }
        var LIQUID = /^(huile|lait|creme|vinaigre|vin |vin$|bouillon|jus |sauce soja|eau|cafe|biere|cidre)/;
        var TO_ML = { cas: 15, cac: 5, verre: 200, tasse: 240, filet: 10 };
        var VEG = /^(carotte|oignon|echalote|pomme de terre|patate|tomate|courgette|aubergine|poivron|poireau|champignon|epinard|concombre|navet|betterave|chou|brocoli|celeri|fenouil|butternut|potiron|courge|haricot vert|radis|salade|endive|avocat|artichaut|petit pois|asperge|panais|topinambour|citrouille|mais)/;
        var NOT_VEG = /(concasse|seche|coulis|puree|concentre|sauce|pulpe|poudre|conserve|jus|confit|cornichon|chips|chapelure|boite)/;
        var PIECE_KG = { carotte: 0.1, oignon: 0.12, echalote: 0.04, "pomme de terre": 0.15, patate: 0.3, tomate: 0.12, courgette: 0.25, aubergine: 0.3, poivron: 0.2, poireau: 0.2, champignon: 0.025, concombre: 0.35, navet: 0.15, betterave: 0.15, chou: 1, brocoli: 0.4, celeri: 0.5, fenouil: 0.3, butternut: 1, potiron: 1.5, courge: 1, radis: 0.015, salade: 0.25, endive: 0.1, avocat: 0.2, artichaut: 0.25, panais: 0.15, topinambour: 0.1 };
        var isVeg = function (key) { return VEG.test(key) && !NOT_VEG.test(key); };
        function combine(list, key) {
            var liquid = LIQUID.test(key), veg = isVeg(key), out = {};
            list.forEach(function (a) {
                var qty = a.qty, fam = a.fam;
                if (veg) {
                    var per = Object.keys(PIECE_KG).find(function (k) { return key.indexOf(k) === 0; });
                    if (fam === "g") {
                        qty /= 1e3;
                        fam = "kg";
                    }
                    else if (fam === "n" && per) {
                        qty *= PIECE_KG[per];
                        fam = "kg";
                    }
                }
                else if (liquid && TO_ML[fam] && !(fam === "filet" && qty > 3)) {
                    qty *= TO_ML[fam];
                    fam = "ml";
                }
                else if (liquid && fam === "g")
                    fam = "ml";
                out[fam] = (out[fam] || 0) + qty;
            });
            return Object.keys(out).map(function (f) { return ({ fam: f, qty: out[f] }); });
        }
        var amountsText = function (list) { return list.map(function (a) { return list.length > 1 && a.fam === "n" ? "".concat(formatQty(a.qty, "n"), " pi\u00E8ce").concat(a.qty > 1 ? "s" : "") : formatQty(a.qty, a.fam); }).join(" + ") || null; };
        var amountsOf = function (row) { return !row.quantity ? [] : String(row.quantity).split(/\s*\+\s*/).map(function (part) {
            var p = parseLine(part + " " + row.name);
            return p && p.qty !== null ? { qty: p.qty, fam: p.fam } : null;
        }).filter(Boolean); };
        var keyOf = function (row) { return canonical(row.name).key; };
        var addTitle = function (t, title) { return !title || (t || "").split(", ").includes(title) ? t : [t, title].filter(Boolean).join(", ").slice(0, 120); };
        var itemLabel = function (row) {
            if (!row.quantity)
                return row.name;
            var first = amountsOf(row)[0], name = first ? plural(row.name, first.qty, first.fam) : row.name;
            if (/^[\d.,/\s½¼¾]+$/.test(row.quantity))
                return "".concat(row.quantity, " ").concat(name);
            return "".concat(row.quantity, " ").concat(VOWEL.test(name) ? "d\u2019" : "de ").concat(name);
        };
        function addLines(lines_1, title_1) {
            return __awaiter(this, arguments, void 0, function (lines, title, _d) {
                var parsed, existing, fresh, count, _loop_1, parsed_1, parsed_1_1, p, _e, _f, x, e_10_1;
                var e_11, _g, e_10, _h;
                var _j = _d === void 0 ? {} : _d, _k = _j.dropSaltPepper, dropSaltPepper = _k === void 0 ? true : _k, _l = _j.shop, shop = _l === void 0 ? null : _l;
                return __generator(this, function (_m) {
                    switch (_m.label) {
                        case 0:
                            parsed = lines.reduce(function (a, l) { return a.concat(parseLines(l)); }, []).filter(function (p) { return !(dropSaltPepper && p.skip); });
                            existing = db.store.t.shopping_items.filter(function (i) { return !i.checked; }).map(function (row) { return ({ row: row, key: keyOf(row), name: row.name, amounts: amountsOf(row), title: row.recipe_title, dirty: false }); });
                            fresh = [];
                            count = 0;
                            _loop_1 = function (p) {
                                var hit = existing.find(function (x) { return x.key === p.key; }) || fresh.find(function (x) { return x.key === p.key; });
                                var am = p.qty !== null ? [{ qty: p.qty, fam: p.fam }] : [];
                                if (!hit) {
                                    fresh.push({ key: p.key, name: p.name, amounts: am, title: title });
                                    count++;
                                    return "continue";
                                }
                                hit.amounts = hit.amounts.concat(am);
                                hit.dirty = true;
                                count++;
                                var t = addTitle(hit.title, title);
                                if (t !== hit.title)
                                    hit.title = t;
                            };
                            try {
                                for (parsed_1 = __values(parsed), parsed_1_1 = parsed_1.next(); !parsed_1_1.done; parsed_1_1 = parsed_1.next()) {
                                    p = parsed_1_1.value;
                                    _loop_1(p);
                                }
                            }
                            catch (e_11_1) { e_11 = { error: e_11_1 }; }
                            finally {
                                try {
                                    if (parsed_1_1 && !parsed_1_1.done && (_g = parsed_1.return)) _g.call(parsed_1);
                                }
                                finally { if (e_11) throw e_11.error; }
                            }
                            _m.label = 1;
                        case 1:
                            _m.trys.push([1, 6, 7, 8]);
                            _e = __values(existing.filter(function (e) { return e.dirty; })), _f = _e.next();
                            _m.label = 2;
                        case 2:
                            if (!!_f.done) return [3 /*break*/, 5];
                            x = _f.value;
                            return [4 /*yield*/, db.patch("shopping_items", x.row.id, { quantity: amountsText(combine(x.amounts, x.key)), recipe_title: x.title || null })];
                        case 3:
                            _m.sent();
                            _m.label = 4;
                        case 4:
                            _f = _e.next();
                            return [3 /*break*/, 2];
                        case 5: return [3 /*break*/, 8];
                        case 6:
                            e_10_1 = _m.sent();
                            e_10 = { error: e_10_1 };
                            return [3 /*break*/, 8];
                        case 7:
                            try {
                                if (_f && !_f.done && (_h = _e.return)) _h.call(_e);
                            }
                            finally { if (e_10) throw e_10.error; }
                            return [7 /*endfinally*/];
                        case 8: return [4 /*yield*/, db.addMany("shopping_items", fresh.map(function (f) { return ({ name: f.name, quantity: amountsText(combine(f.amounts, f.key)), shop: shop || guessShop(f.name), recipe_title: f.title || null, checked: false }); }))];
                        case 9:
                            _m.sent();
                            return [2 /*return*/, count];
                    }
                });
            });
        }
        var addIngredients = function (recipe) { return addLines(ingredientLines(recipe.ingredients), recipe.title); };
        function tidyList() {
            return __awaiter(this, arguments, void 0, function (_d) {
                var rows, removed, merged, moved, groups, _loop_2, rows_1, rows_1_1, row, e_12_1, groups_1, groups_1_1, g, _e, _f, id, e_13_1, shop, quantity, e_14_1;
                var e_12, _g, e_14, _h, e_13, _j;
                var _k = _d === void 0 ? {} : _d, _l = _k.auto, auto = _l === void 0 ? false : _l;
                return __generator(this, function (_m) {
                    switch (_m.label) {
                        case 0:
                            rows = db.store.t.shopping_items.filter(function (i) { return !i.checked; });
                            removed = 0, merged = 0, moved = 0;
                            groups = [];
                            _loop_2 = function (row) {
                                var p, c, g, am;
                                return __generator(this, function (_o) {
                                    switch (_o.label) {
                                        case 0:
                                            p = parseLine(row.name);
                                            if (!(!p || p.skip)) return [3 /*break*/, 3];
                                            if (!!auto) return [3 /*break*/, 2];
                                            return [4 /*yield*/, db.del("shopping_items", row.id)];
                                        case 1:
                                            _o.sent();
                                            removed++;
                                            _o.label = 2;
                                        case 2: return [2 /*return*/, "continue"];
                                        case 3:
                                            c = canonical(row.name), g = groups.find(function (x) { return x.key === c.key; });
                                            am = amountsOf(row);
                                            if (g) {
                                                g.amounts = g.amounts.concat(am);
                                                g.title = addTitle(g.title, row.recipe_title);
                                                g.drop.push(row.id);
                                            }
                                            else
                                                groups.push({ key: c.key, name: c.display, row: row, amounts: am, title: row.recipe_title, drop: [] });
                                            return [2 /*return*/];
                                    }
                                });
                            };
                            _m.label = 1;
                        case 1:
                            _m.trys.push([1, 6, 7, 8]);
                            rows_1 = __values(rows), rows_1_1 = rows_1.next();
                            _m.label = 2;
                        case 2:
                            if (!!rows_1_1.done) return [3 /*break*/, 5];
                            row = rows_1_1.value;
                            return [5 /*yield**/, _loop_2(row)];
                        case 3:
                            _m.sent();
                            _m.label = 4;
                        case 4:
                            rows_1_1 = rows_1.next();
                            return [3 /*break*/, 2];
                        case 5: return [3 /*break*/, 8];
                        case 6:
                            e_12_1 = _m.sent();
                            e_12 = { error: e_12_1 };
                            return [3 /*break*/, 8];
                        case 7:
                            try {
                                if (rows_1_1 && !rows_1_1.done && (_g = rows_1.return)) _g.call(rows_1);
                            }
                            finally { if (e_12) throw e_12.error; }
                            return [7 /*endfinally*/];
                        case 8:
                            _m.trys.push([8, 21, 22, 23]);
                            groups_1 = __values(groups), groups_1_1 = groups_1.next();
                            _m.label = 9;
                        case 9:
                            if (!!groups_1_1.done) return [3 /*break*/, 20];
                            g = groups_1_1.value;
                            _m.label = 10;
                        case 10:
                            _m.trys.push([10, 15, 16, 17]);
                            _e = (e_13 = void 0, __values(g.drop)), _f = _e.next();
                            _m.label = 11;
                        case 11:
                            if (!!_f.done) return [3 /*break*/, 14];
                            id = _f.value;
                            return [4 /*yield*/, db.del("shopping_items", id)];
                        case 12:
                            _m.sent();
                            merged++;
                            _m.label = 13;
                        case 13:
                            _f = _e.next();
                            return [3 /*break*/, 11];
                        case 14: return [3 /*break*/, 17];
                        case 15:
                            e_13_1 = _m.sent();
                            e_13 = { error: e_13_1 };
                            return [3 /*break*/, 17];
                        case 16:
                            try {
                                if (_f && !_f.done && (_j = _e.return)) _j.call(_e);
                            }
                            finally { if (e_13) throw e_13.error; }
                            return [7 /*endfinally*/];
                        case 17:
                            shop = guessShop(g.name), quantity = amountsText(combine(g.amounts, g.key));
                            if (!(g.drop.length || g.row.name !== g.name || (g.row.quantity || null) !== quantity || g.row.shop !== shop)) return [3 /*break*/, 19];
                            if (g.row.shop !== shop)
                                moved++;
                            return [4 /*yield*/, db.patch("shopping_items", g.row.id, { name: g.name, quantity: quantity, shop: shop, recipe_title: g.title || null })];
                        case 18:
                            _m.sent();
                            _m.label = 19;
                        case 19:
                            groups_1_1 = groups_1.next();
                            return [3 /*break*/, 9];
                        case 20: return [3 /*break*/, 23];
                        case 21:
                            e_14_1 = _m.sent();
                            e_14 = { error: e_14_1 };
                            return [3 /*break*/, 23];
                        case 22:
                            try {
                                if (groups_1_1 && !groups_1_1.done && (_h = groups_1.return)) _h.call(groups_1);
                            }
                            finally { if (e_14) throw e_14.error; }
                            return [7 /*endfinally*/];
                        case 23: return [2 /*return*/, { removed: removed, merged: merged, moved: moved }];
                    }
                });
            });
        }
        var VOWEL = /^(?:[aeiouyàâäéèêëîïôöùûüœ]|huile|herbe|huitre|huître)/i;
        var COUNTABLE = /^(œuf|courgette|carotte|oignon|tomate|pomme de terre|pomme|poire|poivron|aubergine|citron|orange|échalote|champignon|banane|concombre|navet|avocat|endive|kiwi|clémentine|patate|tranche|filet|gousse|cuisse|escalope|saucisse|tortilla|crêpe|poireau|artichaut|betterave|figue|pêche|abricot|fraise|brin|feuille|bûche|pâte(?= (?:brisée|feuilletée|sablée)))\b/i;
        var VEG_KG = /^(pomme de terre|carotte|tomate|courgette|oignon|aubergine|poireau|champignon|patate|navet|betterave|pomme|poire|artichaut|concombre|endive|avocat|échalote|poivron|radis)\b/i;
        var plural = function (name, qty, fam) {
            var m = name.match(COUNTABLE);
            if (!m)
                return name;
            var need = fam === "n" && qty > 1 || fam === "g" && qty > 0 && VEG_KG.test(name);
            if (!need)
                return name;
            var head = m[0], rest = name.slice(head.length);
            var adj = function (r) { return r.replace(/\b(rouge|vert|jaune|blanc|noir|douce|violette|cerise|séchée|brisée|feuilletée|sablée|fumée|confit)\b/gi, function (w) { return /s$/i.test(w) ? w : w + "s"; }); };
            if (/^pomme de terre/i.test(head))
                return "pommes de terre" + rest;
            return (/[sxz]$/i.test(head) ? head : head + "s") + adj(rest);
        };
        var TYPO = [[/\bsauss?ices?\b/gi, function (m) { return /s$/i.test(m) ? "saucisses" : "saucisse"; }], [/\bsaussice/gi, "saucisse"], [/\bspagh?etthi/gi, "spaghetti"], [/\bbou?lghour\b/gi, "boulgour"], [/\bcebettes?(?![A-Za-zÀ-ÿ])/gi, "c\xE9bette"], [/\bpari\b/gi, "Paris"], [/\bpoigne\b/gi, "poign\xE9e"], [/(^|[^A-Za-zÀ-ÿ])rap[ée](s?)(?![A-Za-zÀ-ÿ])/gi, "$1r\xE2p\xE9$2"], [/(^|[^A-Za-zÀ-ÿ])s[èe]ch[ée](e?s?)(?![A-Za-zÀ-ÿ])/gi, "$1s\xE9ch\xE9$2"], [/(^|[^A-Za-zÀ-ÿ])pinc[ée](?![A-Za-zÀ-ÿ])/gi, "$1pinc\xE9e"], [/(^|[^A-Za-zÀ-ÿ])bou\.?(?=\s)/gi, "$1bouquet"], [/(^|[^A-Za-zÀ-ÿ])carr?ott?es?(?![A-Za-zÀ-ÿ])/gi, function (m, a) { return a + (/s$/i.test(m) ? "carottes" : "carotte"); }], [/\bpinc\.?(?=\s)/gi, "pinc\xE9e"], [/\btran\.(?=\s)/gi, "tranche"], [/\bpommes? de terres?\b/gi, function (m) { return /^pommes/i.test(m) ? "pommes de terre" : "pomme de terre"; }], [/\boeufs?\b/gi, function (m) { return /s$/i.test(m) ? "\u0153ufs" : "\u0153uf"; }], [/\bboeuf\b/gi, "b\u0153uf"], [/bouillon de legumes?(?![A-Za-zÀ-ÿ])/gi, "bouillon de l\xE9gumes"], [/tomates? s[èée]ch[ée]e?s?(?![A-Za-zÀ-ÿ])/gi, function (m) { return /s$/i.test(m) ? "tomates s\xE9ch\xE9es" : "tomate s\xE9ch\xE9e"; }], [/\blegumes?\b/gi, function (m) { return /s$/i.test(m) ? "l\xE9gumes" : "l\xE9gume"; }], [/\bherbes? de provence\b/gi, "herbes de Provence"], [/\bcreme\b/gi, "cr\xE8me"], [/\bpate\b/gi, "p\xE2te"], [/\bsouple\b/gi, "souple"]];
        var SPOON_S = /\b(?:c\.?\s?à\.?\s?s\b\.?|c\.?\s?a\.?\s?s\b\.?|c\.à\.s\.?|cs\b\.?|c\.s\b\.?|cuill?[èe]res?(?:\(s\))?\.?\s+à\s+soupe|cuill?[èe]re?\.?\s+à\s+s\b\.?|cuil\.?\s+à\s+soupe|c\.?\s+à\s+soupe|tbsp)/gi;
        var SPOON_C = /\b(?:c\.?\s?à\.?\s?c\b\.?|c\.?\s?a\.?\s?c\b\.?|c\.à\.c\.?|cc\b\.?|c\.c\b\.?|càc\b|cuill?[èe]res?(?:\(s\))?\.?\s+à\s+caf[ée]|cuil\.?\s+à\s+caf[ée]|c\.?\s+à\s+caf[ée]|tsp)/gi;
        var FRAC = { "1/2": "\xBD", "1/4": "\xBC", "3/4": "\xBE", "1/3": "\u2153", "2/3": "\u2154", "0.5": "\xBD", "0,5": "\xBD", "0.25": "\xBC", "0,25": "\xBC", "0.75": "\xBE" };
        var fixAdj = function (w, pl) {
            var l = w.toLowerCase();
            var b = l.replace(/^sèch/, "s\xE9ch").replace(/s$/, "");
            if (/^(séché|concassé)$/.test(b))
                b += "e";
            if (/^(émincé)$/.test(b))
                b += pl ? "" : "";
            return pl ? /^(?:émincé)$/.test(b) ? b + "s" : b + "s" : b;
        };
        var num = function (t) { return parseFloat(String(t).replace(",", ".")); };
        function harmonizeLine(line) {
            var e_15, _d;
            var t = String(line || "").replace(/(?:[\uD83C-\uD83F][\uDC00-\uDFFF]|[\u2600-\u27BF️‍])/g, " ").replace(/\s+/g, " ").replace(/^[\s\-•*·–]+/, "").trim();
            if (!t || /:$/.test(t))
                return t;
            t = t.replace(/(\w)[’‘ʼ´`'](?=\w)/g, "$1\u2019");
            try {
                for (var TYPO_1 = __values(TYPO), TYPO_1_1 = TYPO_1.next(); !TYPO_1_1.done; TYPO_1_1 = TYPO_1.next()) {
                    var _e = __read(TYPO_1_1.value, 2), re = _e[0], to = _e[1];
                    t = t.replace(re, to);
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (TYPO_1_1 && !TYPO_1_1.done && (_d = TYPO_1.return)) _d.call(TYPO_1);
                }
                finally { if (e_15) throw e_15.error; }
            }
            t = t.replace(SPOON_S, "c. \xE0 s.").replace(SPOON_C, "c. \xE0 c.").replace(/c\. à (s|c)\.\s*\./g, "c. \xE0 $1.").replace(/(c\. à s\.) [Ss]oupe\b/, "$1");
            t = t.replace(/^(\d+)\.(\d+)(?=\s)/, "$1,$2");
            t = t.replace(/(\d+(?:[.,]\d+)?)\s*(kg|g|gr|grammes?|mg)\b\.?/gi, function (m2, n, u) {
                var v = num(n), un = /^kg$/i.test(u) ? "kg" : /^mg$/i.test(u) ? "mg" : "g";
                if (un === "g" && v >= 1e3) {
                    v /= 1e3;
                    un = "kg";
                    return "".concat(String(Math.round(v * 100) / 100).replace(".", ","), " kg");
                }
                return "".concat(n.replace(".", ","), " ").concat(un);
            });
            t = t.replace(/(\d+(?:[.,]\d+)?|\d+\/\d+|[½¼¾⅓⅔])\s*(ml|cl|dl|l|litres?)\b\.?/gi, function (m2, n, u) {
                var _a;
                var v = (_a = { "\xBD": 0.5, "\xBC": 0.25, "\xBE": 0.75, "\u2153": 1 / 3, "\u2154": 2 / 3 }[n]) != null ? _a : n.includes("/") ? n.split("/")[0] / n.split("/")[1] : num(n);
                var ml = v * { ml: 1, cl: 10, dl: 100, l: 1e3, litre: 1e3, litres: 1e3 }[u.toLowerCase()];
                return formatQty(Math.round(ml * 100) / 100, "ml");
            });
            t = t.replace(/(^|\s)(\d+)\s*(1\/2|1\/4|3\/4)(?=\s)/g, function (m2, a, w, f) { return "".concat(a).concat(w).concat(FRAC[f]); }).replace(/(^|\s)(1\/2|1\/4|3\/4|1\/3|2\/3|0[.,]5|0[.,]25|0[.,]75)(?=\s)/g, function (m2, a, f) { return a + FRAC[f]; });
            t = t.replace(/^((?:\d+[\d.,/½¼¾⅓⅔]*|[½¼¾⅓⅔])\s*(?:à\s*\d+\s*)?(?:g|kg|mg|cl|l|ml|c\. à s\.|c\. à c\.))\s+(?!de\b|d’|du\b|des\b|d'|\()(\S)/i, function (m2, q, c) { return "".concat(q, " ").concat(/^[aeiouyàâéèêëîïôöùûüœh]/i.test(c) ? "d\u2019" : "de ").concat(c); });
            t = t.replace(/^((?:[\d½¼¾⅓⅔][^a-zA-ZÀ-ÿ]*(?:\s*(?:kg|mg|g|cl|l|ml|c\. à s\.|c\. à c\.)\s+(?:de |d’)?)?)|(?:(?:de |d’)))?([A-ZÀ-ÝŒ])(?=[a-zà-ÿœ])/, function (m2, a, c) { return (a || "") + c.toLowerCase(); });
            t = t.replace(/^(\d+)\s+bouillons?\s+cubes?\s+de\s+/i, function (m2, n) { return "".concat(n, " ").concat(+n > 1 ? "cubes" : "cube", " de bouillon de "); });
            t = t.replace(/^(\d+)\s+bouquets?\s+garnis?\b/i, function (m2, n) { return "".concat(n, " ").concat(+n > 1 ? "bouquets garnis" : "bouquet garni"); });
            var UW = "pinc\xE9e|tranche|gousse|branche|feuille|brin|sachet|bo\xEEte|botte|bouquet|paquet|pot|verre|tasse|poign\xE9e|morceau|cube|rouleau|tige|b\xE2ton|portion";
            var m = t.match(new RegExp("^(\\d+(?:[.,]\\d+)?)\\s+(" + UW + ")(?=\\s|$)(\\s+(?:de |d\u2019)?)?([A-Z\xC0-\xDD\u0152](?=[a-z\xE0-\xFF\u0153]))?"));
            if (m) {
                var q = num(m[1]);
                t = m[1] + " " + m[2] + (q > 1 && !/s$/.test(m[2]) ? "s" : "") + (m[3] || "") + (m[4] ? m[4].toLowerCase() : "") + t.slice(m[0].length);
            }
            else {
                var AG_1 = /(^|\s)(sèchées?|séchées?|séché|sèché|concassées?|concassé|rouges?|verts?|vertes?|jaunes?|blancs?|noirs?|douces?|violettes?|cerises?|fumées?|fumés?|brisées?|feuilletées?|sablées?|émincés?|émincées?)(?![A-Za-zÀ-ÿ])/gi;
                var agr_1 = function (r, pl) { return r.replace(AG_1, function (x, sp, w) {
                    return sp + fixAdj(w, pl);
                }); };
                var PLG = /^(pomme de terre|carotte|tomate|courgette|oignon|aubergine|poireau|champignon|patate|navet|betterave|pomme|poire|lardon|poivron|échalote|endive|concombre|crevette|avocat)(s?)(?![A-Za-zÀ-ÿ])/i;
                var PLN = /^(pomme de terre|carotte|tomate|courgette|oignon|aubergine|poireau|champignon|patate|navet|betterave|pomme|poire|lardon|poivron|échalote|endive|concombre|crevette|avocat|œuf|saucisse|reblochon|cornichon|chipolata|tortilla|banane|citron|orange|clémentine|kiwi|figue|abricot|pêche|fraise|artichaut|crêpe|escalope|cuisse|paupiette|merguez|brochette)(s?)(?![A-Za-zÀ-ÿ])/i;
                var apply = function (name, pl, re) {
                    var h = name.match(re);
                    if (!h)
                        return name;
                    var head = h[1].toLowerCase(), rest = name.slice(h[0].length);
                    if (pl)
                        head = head === "pomme de terre" ? "pommes de terre" : /s$/.test(head) ? head : head + "s";
                    return head + agr_1(rest, pl);
                };
                var m2 = void 0;
                if (m2 = t.match(/^((?:\d+(?:[.,]\d+)?|[½¼¾⅓⅔])(?:\s*(?:à|-)\s*\d+(?:[.,]\d+)?)?)\s+(?!(?:kg|mg|g|cl|ml|l|c\. à|pincée|tranche|gousse|branche|feuille|brin|sachet|boîte|botte|bouquet|paquet|pot|verre|tasse|poignée|morceau|cube|rouleau|tige|bâton|portion|petite|petit|grosse?|bon)\b)(\S.*)$/i)) {
                    var q = num(m2[1]);
                    t = m2[1] + " " + apply(m2[2].replace(/^[A-ZÀ-ÝŒ](?=[a-zà-ÿœ])/, function (c) { return c.toLowerCase(); }), q > 1, PLN);
                }
                else if (m2 = t.match(/^(\S+\s+(?:kg|g)\s+(?:de |d’))(.*)$/))
                    t = m2[1] + apply(m2[2], true, PLG);
            }
            t = t.replace(/^(\d+(?:[.,]\d+)?\s+(?:bouillon|œuf)s?\s)/i, function (a, b) { return b; }).replace(/ (Bœuf|Poulet|Légumes|Volaille)\b/g, function (a, w) { return " " + w.toLowerCase(); });
            t = t.replace(new RegExp("^((?:\\d+[.,]?\\d*|[\xBD\xBC\xBE\u2153\u2154])\\s+(?:" + UW + ")s?)\\s+(?!de\\b|d\u2019|du\\b|des\\b|garni|\\(|de la\\b|\xE0\\b|aux?\\b|petite|petit|grosse?|bien|bonne|belle)([A-Za-z\xC0-\xFF\u0152\u0153])", "i"), function (m2, q, c) { return "".concat(q, " ").concat(/^[aeiouyàâéèêëîïôöùûüœh]/i.test(c) ? "d\u2019" : "de ").concat(c); });
            t = t.replace(/(cubes? de bouillon[^()]*?) \(cubes?\)/i, "$1");
            var PROPER = /^(Paris|Provence|Dijon|Toulouse|Morteau|Montbéliard|Savoie|Bourgogne|Jean|Louis|Jean-Louis|Amiotte|Frankfort|Parmigiano|Reggiano|Dauphiné|Arborio|Rocamadour|Monsieur|Combava|Bretonne|Fontenay|Mille|QS)$/;
            t = t.replace(/(^|[\s(])([A-ZÀ-ÝŒ][a-zà-ÿœ’-]+)/g, function (m2, a, w) { return PROPER.test(w) ? m2 : a + w[0].toLowerCase() + w.slice(1); });
            return t.replace(/\s+/g, " ").replace(/\s+([,.;])/g, "$1").replace(/\s*\.$/, "").trim();
        }
        var harmonizeIngredients = function (text) { return String(text || "").split(/\r?\n/).map(function (l) { return l.trim() ? harmonizeLine(l) : ""; }).filter(function (l, i, a) { return l || i && a[i - 1]; }).join("\n").trim(); };
        var QTY0 = /^(\d+\s*[½¼¾⅓⅔]|\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?|[½¼¾⅓⅔])(\s*(?:à|-)\s*(\d+(?:[.,]\d+)?))?/;
        var toNum = function (t) {
            t = String(t).trim();
            var fr = { "\xBD": 0.5, "\xBC": 0.25, "\xBE": 0.75, "\u2153": 1 / 3, "\u2154": 2 / 3 };
            var m = t.match(/^(\d+)\s*([½¼¾⅓⅔])$/);
            if (m)
                return +m[1] + fr[m[2]];
            if (fr[t])
                return fr[t];
            m = t.match(/^(\d+)\s*\/\s*(\d+)$/);
            if (m)
                return m[1] / m[2];
            return parseFloat(t.replace(",", "."));
        };
        var niceNum = function (v, unit) {
            if (unit) {
                var r = v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
                return String(r).replace(".", ",");
            }
            var q = Math.round(v * 4) / 4, w = Math.floor(q), f = q - w, fr = f === 0.25 ? "\xBC" : f === 0.5 ? "\xBD" : f === 0.75 ? "\xBE" : "";
            return (w ? String(w) : "") + fr || "\xBC";
        };
        function scaleIngredients(text, from, to) {
            if (!from || !to || from === to)
                return String(text || "");
            var k = to / from;
            return String(text || "").split(/\r?\n/).map(function (line) {
                var t = line.trim(), m = t.match(QTY0);
                if (!m || /^(?:\d+\s*(?:°|h\b))/.test(t))
                    return line;
                var rest = t.slice(m[0].length), unit = /^\s*(?:kg|mg|g|cl|ml|l|dl|c\. à)/i.test(rest);
                var a = toNum(m[1]) * k, b = m[3] ? toNum(m[3]) * k : null;
                var head = b !== null ? "".concat(niceNum(a, unit), " \u00E0 ").concat(niceNum(b, unit)) : niceNum(a, unit);
                return harmonizeLine(head + rest);
            }).join("\n");
        }
        return { isSkipped: isSkipped, parseLine: parseLine, parseLines: parseLines, formatQty: formatQty, itemLabel: itemLabel, addLines: addLines, addIngredients: addIngredients, tidyList: tidyList, harmonizeLine: harmonizeLine, harmonizeIngredients: harmonizeIngredients, scaleIngredients: scaleIngredients };
    })();
    __m.scan = (function () {
        var esc = __m.util.esc;
        var harmonizeIngredients = __m.shopping.harmonizeIngredients;
        var SRC = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
        var LANG = "https://tessdata.projectnaptha.com/4.0.0_fast";
        var loading = null;
        function loadLib() {
            if (window.Tesseract)
                return Promise.resolve();
            return loading || (loading = new Promise(function (res, rej) {
                var s = document.createElement("script");
                s.src = SRC;
                s.onload = res;
                s.onerror = function () {
                    loading = null;
                    rej(new Error("biblioth\xE8que de lecture indisponible (connexion ?)"));
                };
                document.head.appendChild(s);
            }));
        }
        function prepare(file_1) {
            return __awaiter(this, arguments, void 0, function (file, max) {
                var bmp, _d, w0, h0, k, c, x, d, p, lo, hi, i, g, span, i, v;
                if (max === void 0) { max = 1800; }
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (!window.createImageBitmap) return [3 /*break*/, 2];
                            return [4 /*yield*/, createImageBitmap(file)];
                        case 1:
                            _d = _e.sent();
                            return [3 /*break*/, 4];
                        case 2: return [4 /*yield*/, new Promise(function (res, rej) {
                                var im = new Image();
                                im.onload = function () { return res(im); };
                                im.onerror = rej;
                                im.src = URL.createObjectURL(file);
                            })];
                        case 3:
                            _d = _e.sent();
                            _e.label = 4;
                        case 4:
                            bmp = _d;
                            w0 = bmp.width || bmp.naturalWidth, h0 = bmp.height || bmp.naturalHeight, k = Math.min(1, max / Math.max(w0, h0));
                            c = document.createElement("canvas");
                            c.width = Math.round(w0 * k);
                            c.height = Math.round(h0 * k);
                            x = c.getContext("2d");
                            x.drawImage(bmp, 0, 0, c.width, c.height);
                            d = x.getImageData(0, 0, c.width, c.height), p = d.data;
                            lo = 255, hi = 0;
                            for (i = 0; i < p.length; i += 4) {
                                g = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11 | 0;
                                p[i] = g;
                                if (g < lo)
                                    lo = g;
                                if (g > hi)
                                    hi = g;
                            }
                            span = Math.max(40, hi - lo);
                            for (i = 0; i < p.length; i += 4) {
                                v = Math.max(0, Math.min(255, (p[i] - lo) * 255 / span));
                                p[i] = p[i + 1] = p[i + 2] = v;
                            }
                            x.putImageData(d, 0, 0);
                            return [2 /*return*/, c];
                    }
                });
            });
        }
        function ocr(file, onProgress) {
            return __awaiter(this, void 0, void 0, function () {
                var canvas, r;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            onProgress && onProgress("Chargement du lecteur de texte (la premi\xE8re fois, quelques Mo)\u2026");
                            return [4 /*yield*/, loadLib()];
                        case 1:
                            _d.sent();
                            return [4 /*yield*/, prepare(file)];
                        case 2:
                            canvas = _d.sent();
                            return [4 /*yield*/, window.Tesseract.recognize(canvas, "fra", { langPath: LANG, logger: function (m) {
                                        if (onProgress && m.status === "recognizing text")
                                            onProgress("Lecture de la photo\u2026 ".concat(Math.round((m.progress || 0) * 100), " %"));
                                        else if (onProgress && /loading|initializ/.test(m.status || ""))
                                            onProgress("Pr\xE9paration du lecteur\u2026");
                                    } })];
                        case 3:
                            r = _d.sent();
                            return [2 /*return*/, String(r && r.data && r.data.text || "")];
                    }
                });
            });
        }
        var NOISE = /(mis en bouteille|propri[ée]taire|r[ée]colt|produit (de|en)|contient|sulfite|alc\.?|\bvol\b|%|enceinte|grossesse|www\.|\.com|\.fr\b|e\s?\d{2,3}\s?ml|\bcl\b|lot\b|recyc|trier|consommation|abus|sant[ée]|imported|product of)/i;
        var REGIONS = [["Bordeaux", "France"], ["M\xE9doc", "France"], ["Haut-M\xE9doc", "France"], ["Margaux", "France"], ["Pauillac", "France"], ["Saint-Est\xE8phe", "France"], ["Saint-Julien", "France"], ["Pomerol", "France"], ["Saint-\xC9milion", "France"], ["Pessac-L\xE9ognan", "France"], ["Graves", "France"], ["Sauternes", "France"], ["Bourgogne", "France"], ["Chablis", "France"], ["Meursault", "France"], ["Pommard", "France"], ["Gevrey-Chambertin", "France"], ["Beaujolais", "France"], ["Morgon", "France"], ["Brouilly", "France"], ["C\xF4tes du Rh\xF4ne", "France"], ["Ch\xE2teauneuf-du-Pape", "France"], ["Gigondas", "France"], ["Hermitage", "France"], ["Sancerre", "France"], ["Pouilly-Fum\xE9", "France"], ["Vouvray", "France"], ["Chinon", "France"], ["Muscadet", "France"], ["Alsace", "France"], ["Languedoc", "France"], ["Minervois", "France"], ["Corbi\xE8res", "France"], ["Provence", "France"], ["Bandol", "France"], ["Cahors", "France"], ["Madiran", "France"], ["Juran\xE7on", "France"], ["Champagne", "France"], ["Cr\xE9mant", "France"], ["Chianti", "Italie"], ["Barolo", "Italie"], ["Barbaresco", "Italie"], ["Prosecco", "Italie"], ["Toscana", "Italie"], ["Rioja", "Espagne"], ["Ribera del Duero", "Espagne"], ["Cava", "Espagne"], ["Douro", "Portugal"], ["Porto", "Portugal"], ["Mosel", "Allemagne"], ["Napa", "\xC9tats-Unis"], ["Mendoza", "Argentine"], ["Marlborough", "Nouvelle-Z\xE9lande"]];
        var noacc = function (t) { return String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
        function parseWine(text) {
            var out = {}, raw = String(text || "");
            var lines = raw.split(/\r?\n/).map(function (l) { return l.replace(/[^\wÀ-ÿ'’.,;:()&\/%°\- ]/g, " ").replace(/\s+/g, " ").trim(); }).filter(function (l) { return l.length > 2 && (l.match(/[A-Za-zÀ-ÿ]/g) || []).length >= Math.ceil(l.length * 0.5); });
            var all = noacc(raw);
            var vint = raw.match(/\b(19[5-9]\d|20[0-3]\d)\b/g);
            if (vint)
                out.vintage = Number(vint[vint.length - 1]);
            var m = raw.match(/\b(\d{2,3})\s?(cl|ml)\b/i);
            if (m) {
                var cl = m[2].toLowerCase() === "ml" ? Math.round(Number(m[1]) / 10) : Number(m[1]);
                if ([20, 37, 50, 70, 75, 150, 300].includes(cl) || cl >= 10 && cl <= 300)
                    out.bottle_size = "".concat(cl, " cl");
            }
            if (/magnum/.test(all))
                out.bottle_size = "150 cl";
            if (/champagne|cremant|prosecco|\bcava\b|brut\b|methode traditionnelle|petillant/.test(all))
                out.wine_type = "Effervescent";
            else if (/sauternes|liquoreux|moelleux|vendanges tardives/.test(all))
                out.wine_type = "Liquoreux";
            else if (/porto|banyuls|xeres|sherry|maury|pineau|muscat de/.test(all))
                out.wine_type = "Fortifi\xE9";
            else if (/whisky|whiskey|cognac|armagnac|\brhum\b|\bgin\b|vodka|calvados|tequila/.test(all))
                out.wine_type = "Spiritueux";
            else if (/\brose\b/.test(all))
                out.wine_type = "Ros\xE9";
            else if (/\bblanc\b|blanc de/.test(all))
                out.wine_type = "Blanc";
            else if (/\brouge\b/.test(all))
                out.wine_type = "Rouge";
            var ac = raw.match(/(?:A\.?O\.?[CP]\.?|Appellation)\s+([A-Za-zÀ-ÿ'’\- ]{3,40}?)\s+(?:Contr[ôo]l[ée]e|Prot[ée]g[ée]e|A\.?O\.?[CP])/i);
            var hit = REGIONS.find(function (_d) {
                var _e = __read(_d, 1), r = _e[0];
                return all.indexOf(noacc(r)) >= 0;
            });
            if (ac) {
                out.region = ac[1].trim().toLowerCase().replace(/(^|[\s\-])([a-zà-ÿ])/g, function (s, a, b) { return a + b.toUpperCase(); });
                var h2 = REGIONS.find(function (_d) {
                    var _e = __read(_d, 1), r = _e[0];
                    return noacc(ac[1]).indexOf(noacc(r)) >= 0;
                });
                out.country = h2 ? h2[1] : "France";
            }
            else if (hit) {
                out.region = hit[0];
                out.country = hit[1];
            }
            if (!out.country) {
                if (/italia|italy|\bdocg?\b|\bigt\b/.test(all))
                    out.country = "Italie";
                else if (/espana|spain|denominacion/.test(all))
                    out.country = "Espagne";
                else if (/portugal/.test(all))
                    out.country = "Portugal";
                else if (/deutsch|germany|qualitatswein/.test(all))
                    out.country = "Allemagne";
                else if (/\bfrance\b|\baoc\b|\baop\b/.test(all))
                    out.country = "France";
            }
            var cand = lines.filter(function (l) { return !NOISE.test(l) && !/^(\d|[a-z]\s)/.test(l) && l.length <= 48; });
            var prod = cand.find(function (l) { return /(ch[aâ]teau|domaine|clos\b|maison|\bmas\b|cave |cuv[ée]e)/i.test(l); });
            if (prod)
                out.producer = prod.replace(/\b\d{4}\b/g, "").trim();
            var rest = cand.filter(function (l) { return l !== prod && !(out.region && noacc(l) === noacc(out.region)) && !/^(appellation|grand vin|vin de)/i.test(l) && !/\b(A\.?O\.?[CP]|contr[ôo]l|prot[ée]g[ée]e)/i.test(l) && !/\b(19|20)\d\d\b/.test(l); });
            var upper = rest.filter(function (l) { return l === l.toUpperCase(); }).sort(function (a, b) { return b.length - a.length; })[0];
            out.name = (upper || rest.sort(function (a, b) { return b.length - a.length; })[0] || out.producer || "").replace(/\s+/g, " ");
            if (out.name)
                out.name = out.name.toLowerCase().replace(/(^|[\s'’\-])([a-zà-ÿ])/g, function (s, a, b) { return a + b.toUpperCase(); });
            return out;
        }
        function parseRecipe(text) {
            var out = {};
            var lines = String(text || "").split(/\r?\n/).map(function (l) { return l.replace(/[^\wÀ-ÿ'’.,;:()&\/%°€\-–•½¼¾+ ]/g, " ").replace(/\s+/g, " ").trim(); }).filter(function (l) { return l.length > 1; });
            if (!lines.length)
                return out;
            var iIng = lines.findIndex(function (l) { return /^ingr[ée]dients?\b/i.test(l); }), iPrep = lines.findIndex(function (l, i) { return i > iIng && /^(pr[ée]paration|recette|d[ée]roulement|instructions?|[ée]tapes?|progression)\b/i.test(l); });
            var head = lines.slice(0, iIng > 0 ? iIng : 1);
            var title = head.find(function (l) { return l.length > 3 && !/^(pour|temps|pr[ée]paration|cuisson|\d)/i.test(l); }) || lines[0];
            out.title = title.replace(/[.:]+$/, "").replace(/^./, function (c) { return c.toUpperCase(); });
            var all = lines.join(" ");
            var m = all.match(/(?:pour\s+)?(\d{1,2})\s*(?:personnes?|pers\b\.?|parts?|portions?|convives)/i);
            if (m)
                out.servings = Number(m[1]);
            m = all.match(/pr[ée]paration\s*:?\s*(\d+)\s*(h|min)/i);
            if (m)
                out.prep_minutes = m[2].toLowerCase() === "h" ? Number(m[1]) * 60 : Number(m[1]);
            m = all.match(/cuisson\s*:?\s*(\d+)\s*(h|min)/i);
            if (m)
                out.cook_minutes = m[2].toLowerCase() === "h" ? Number(m[1]) * 60 : Number(m[1]);
            var ing = [], steps = [];
            if (iIng >= 0) {
                ing = lines.slice(iIng + 1, iPrep > iIng ? iPrep : void 0);
                if (iPrep > iIng)
                    steps = lines.slice(iPrep + 1);
            }
            else {
                var body = lines.filter(function (l) { return l !== title; });
                ing = body.filter(function (l) { return /^(\d|[-•]\s|[½¼¾]|une?\s|quelques|sel|poivre)/i.test(l) && l.length < 60; });
                steps = body.filter(function (l) { return ing.indexOf(l) < 0 && l.length > 25; });
            }
            var ingOut = [];
            ing.forEach(function (l) {
                if (/^(pour|temps|cuisson|pr[ée]paration)\b/i.test(l))
                    return;
                ingOut.push(l.replace(/^[-•]\s*/, ""));
            });
            out.ingredients = harmonizeIngredients(ingOut.join("\n"));
            var joined = steps.join(" ").replace(/(\d+)\s*[.)]\s+(?=[A-ZÉÈÀ])/g, "\n").replace(/\.\s+(?=[A-ZÉÈÀ])/g, ".\n");
            out.instructions = joined.split("\n").map(function (s) { return s.trim(); }).filter(Boolean).join("\n");
            return out;
        }
        var scanBox = function (label) { return "<div class=\"scanbox\"><b>".concat(esc(label), "</b><div class=\"scanbtns\"><label class=\"btn small\">Prendre une photo<input type=\"file\" accept=\"image/*\" capture=\"environment\" id=\"scanCam\" hidden></label><label class=\"btn small\">Choisir une photo<input type=\"file\" accept=\"image/*\" id=\"scanPick\" hidden></label></div><div id=\"scanMsg\" class=\"muted small\">La fiche est remplie automatiquement ; v\u00E9rifiez les champs avant d\u2019enregistrer.</div></div>"); };
        function bindScan(root, run) {
            var _this = this;
            var msg = function (t) {
                var m = root.querySelector("#scanMsg");
                if (m)
                    m.textContent = t;
            };
            var go = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var f, n, err_8;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            f = e.target.files && e.target.files[0];
                            e.target.value = "";
                            if (!f)
                                return [2 /*return*/];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            msg("Lecture en cours\u2026");
                            return [4 /*yield*/, run(f, msg)];
                        case 2:
                            n = _d.sent();
                            msg(n ? "".concat(n, " champ").concat(n > 1 ? "s" : "", " rempli").concat(n > 1 ? "s" : "", " : v\u00E9rifiez et corrigez si besoin.") : "Peu de texte reconnu : essayez une photo plus nette, bien \xE9clair\xE9e et de face, ou saisissez la fiche \xE0 la main.");
                            return [3 /*break*/, 4];
                        case 3:
                            err_8 = _d.sent();
                            console.error(err_8);
                            msg("Lecture impossible sur cet appareil (" + (err_8.message || "erreur") + "). Saisissez la fiche \xE0 la main.");
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            }); };
            ["#scanCam", "#scanPick"].forEach(function (s) {
                var i = root.querySelector(s);
                if (i)
                    i.onchange = go;
            });
        }
        function fillForm(form, values) {
            var n = 0;
            Object.keys(values).forEach(function (k) {
                var el = form.elements[k], v = values[k];
                if (!el || v === void 0 || v === null || v === "")
                    return;
                if (el.value && String(el.value).trim() && !(k === "wine_type" || k === "category"))
                    return;
                el.value = v;
                n++;
            });
            return n;
        }
        return { ocr: ocr, parseWine: parseWine, parseRecipe: parseRecipe, scanBox: scanBox, bindScan: bindScan, fillForm: fillForm };
    })();
    __m.seed = (function () {
        var db = __m.db;
        function importFile(table, file) {
            return __awaiter(this, void 0, void 0, function () {
                var key, rows, _d, withFamily, n, i, res;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            key = table === "recipes" ? "recipes" : "cellar";
                            if (!(window.SEED && window.SEED[key])) return [3 /*break*/, 1];
                            _d = window.SEED[key];
                            return [3 /*break*/, 4];
                        case 1: return [4 /*yield*/, fetch(file)];
                        case 2: return [4 /*yield*/, (_e.sent()).json()];
                        case 3:
                            _d = _e.sent();
                            _e.label = 4;
                        case 4:
                            rows = _d;
                            withFamily = rows.map(function (r) { return __spreadProps(__spreadValues({}, r), { family_id: db.store.familyId }); });
                            n = 0;
                            i = 0;
                            _e.label = 5;
                        case 5:
                            if (!(i < withFamily.length)) return [3 /*break*/, 8];
                            return [4 /*yield*/, db.addMany(table, withFamily.slice(i, i + 40), { ignoreDuplicates: true })];
                        case 6:
                            res = _e.sent();
                            n += res.length;
                            _e.label = 7;
                        case 7:
                            i += 40;
                            return [3 /*break*/, 5];
                        case 8: return [2 /*return*/, n];
                    }
                });
            });
        }
        var importRecipes = function () { return importFile("recipes", "data/recipes.json"); };
        var importCellar = function () { return importFile("cellar_items", "data/cellar.json"); };
        return { importRecipes: importRecipes, importCellar: importCellar };
    })();
    __m.zip = /* @__PURE__ */ (function () {
        var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
        var DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
        var ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        function tree(lens, off, n) {
            var t = { c: new Uint16Array(16), s: new Uint16Array(n) }, o = new Uint16Array(16);
            var i, sum = 0;
            for (i = 0; i < n; i++)
                t.c[lens[off + i]]++;
            t.c[0] = 0;
            for (i = 0; i < 16; i++) {
                o[i] = sum;
                sum += t.c[i];
            }
            for (i = 0; i < n; i++)
                if (lens[off + i])
                    t.s[o[lens[off + i]]++] = i;
            return t;
        }
        function inflate(src, outLen) {
            var out = new Uint8Array(outLen);
            var sp = 0, op = 0, tag = 0, cnt = 0;
            var bit = function () {
                if (!cnt) {
                    tag = src[sp++];
                    cnt = 8;
                }
                var b = tag & 1;
                tag >>= 1;
                cnt--;
                return b;
            };
            var bits = function (n) {
                var v = 0;
                for (var i = 0; i < n; i++)
                    v |= bit() << i;
                return v;
            };
            var dec = function (t) {
                var sum = 0, cur = 0, len = 0;
                do {
                    cur = 2 * cur + bit();
                    len++;
                    sum += t.c[len];
                    cur -= t.c[len];
                } while (cur >= 0 && len < 16);
                return t.s[sum + cur];
            };
            var fl = new Uint8Array(288);
            for (var i = 0; i < 288; i++)
                fl[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8;
            var fd = new Uint8Array(30);
            for (var i = 0; i < 30; i++)
                fd[i] = 5;
            var FLT = tree(fl, 0, 288), FDT = tree(fd, 0, 30);
            var last;
            do {
                last = bit();
                var type = bits(2);
                var lt = void 0, dt = void 0;
                if (type === 0) {
                    cnt = 0;
                    var len = src[sp] | src[sp + 1] << 8;
                    sp += 4;
                    for (var i = 0; i < len; i++)
                        out[op++] = src[sp++];
                    continue;
                }
                if (type === 1) {
                    lt = FLT;
                    dt = FDT;
                }
                else if (type === 2) {
                    var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, lens = new Uint8Array(320);
                    for (var i = 0; i < hc; i++)
                        lens[ORDER[i]] = bits(3);
                    var ct = tree(lens, 0, 19);
                    var n = 0;
                    var all = new Uint8Array(320);
                    while (n < hl + hd) {
                        var s = dec(ct);
                        var rep = void 0, val = 0;
                        if (s < 16) {
                            all[n++] = s;
                            continue;
                        }
                        if (s === 16) {
                            val = all[n - 1];
                            rep = 3 + bits(2);
                        }
                        else if (s === 17)
                            rep = 3 + bits(3);
                        else
                            rep = 11 + bits(7);
                        while (rep--)
                            all[n++] = val;
                    }
                    lt = tree(all, 0, hl);
                    dt = tree(all, hl, hd);
                }
                else
                    throw new Error("zip : bloc invalide");
                for (;;) {
                    var s = dec(lt);
                    if (s < 256) {
                        out[op++] = s;
                        continue;
                    }
                    if (s === 256)
                        break;
                    s -= 257;
                    var len = LB[s] + bits(LE[s]);
                    var d = dec(dt), dist = DB[d] + bits(DE[d]);
                    for (var i = 0; i < len; i++) {
                        out[op] = out[op - dist];
                        op++;
                    }
                }
            } while (!last);
            return out;
        }
        function readZip(buf) {
            var u = new Uint8Array(buf), dv = new DataView(buf), ents = {};
            var e = u.length - 22;
            while (e >= 0 && dv.getUint32(e, true) !== 101010256)
                e--;
            if (e < 0)
                throw new Error("fichier zip invalide");
            var n = dv.getUint16(e + 10, true);
            var p = dv.getUint32(e + 16, true);
            for (var i = 0; i < n; i++) {
                if (dv.getUint32(p, true) !== 33639248)
                    break;
                var cs = dv.getUint32(p + 20, true), us = dv.getUint32(p + 24, true), off = dv.getUint32(p + 42, true);
                var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), method = dv.getUint16(p + 10, true);
                var name = "";
                for (var k = 0; k < nl; k++)
                    name += String.fromCharCode(u[p + 46 + k]);
                try {
                    name = decodeURIComponent(escape(name));
                }
                catch (er) {
                }
                var x = p + 46 + nl;
                var xe = x + xl;
                while (x + 4 <= xe) {
                    var id = dv.getUint16(x, true), sz = dv.getUint16(x + 2, true);
                    if (id === 1) {
                        var q = x + 4;
                        if (us === 4294967295) {
                            us = dv.getUint32(q, true);
                            q += 8;
                        }
                        if (cs === 4294967295) {
                            cs = dv.getUint32(q, true);
                            q += 8;
                        }
                        if (off === 4294967295)
                            off = dv.getUint32(q, true);
                    }
                    x += 4 + sz;
                }
                ents[name] = { method: method, cs: cs, us: us, off: off };
                p += 46 + nl + xl + cl;
            }
            var get = function (name) {
                var m = ents[name];
                if (!m)
                    return null;
                var st = m.off + 30 + dv.getUint16(m.off + 26, true) + dv.getUint16(m.off + 28, true);
                return m.method === 0 ? u.subarray(st, st + m.us) : inflate(u.subarray(st, st + m.cs), m.us);
            };
            return { names: Object.keys(ents), get: get };
        }
        function utf8(bytes) {
            var s = "";
            for (var i = 0; i < bytes.length; i += 8192)
                s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
            try {
                return decodeURIComponent(escape(s));
            }
            catch (e) {
                return s;
            }
        }
        return { inflate: inflate, readZip: readZip, utf8: utf8 };
    })();
    __m.rtk = (function () {
        var _d = __m.util, $ = _d.$, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, esc = _d.esc, compressImage = _d.compressImage;
        var db = __m.db;
        var _e = __m.zip, readZip = _e.readZip, utf8 = _e.utf8;
        var harmonizeIngredients = __m.shopping.harmonizeIngredients;
        var readBuf = function (f) { return new Promise(function (res, rej) {
            var r = new FileReader();
            r.onload = function () { return res(r.result); };
            r.onerror = function () { return rej(new Error("lecture impossible")); };
            r.readAsArrayBuffer(f);
        }); };
        var norm = function (s) { return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); };
        var num = function (v) {
            var n = parseInt(v, 10);
            return isNaN(n) ? null : n;
        };
        var FIELDS = ["title", "category", "description", "ingredients", "instructions", "servings", "prep_minutes", "cook_minutes", "total_minutes", "source_url", "notes", "nutrition"];
        function toRow(r) {
            return {
                external_id: r.uuid,
                title: String(r.title || "").trim(),
                category: r.categories && r.categories[0] && r.categories[0].title || "",
                description: r.description || "",
                ingredients: harmonizeIngredients(r.ingredients || "") || "",
                instructions: r.instructions || "",
                servings: r.quantity ? String(r.quantity) : "",
                prep_minutes: num(r.preparationTime),
                cook_minutes: num(r.cookingTime),
                total_minutes: num(r.totalTime),
                source_url: r.url || "",
                notes: r.notes || "",
                nutrition: r.nutrition || "",
                favorite: !!r.favorite,
                rating: r.rating || 0
            };
        }
        var same = function (a, b) { return String(a == null ? "" : a) === String(b == null ? "" : b); };
        var mime = function (u) { return u[0] === 137 ? "image/png" : "image/jpeg"; };
        function importRtk(file, say) {
            return __awaiter(this, void 0, void 0, function () {
                var zip, src, _d, have, byId, byTitle, added, updated, photos, same0, adds, jobs, up, i, jobs_1, jobs_1_1, j, url, e_16, e_17_1, adds_1, adds_1_1, a, url, e_18, e_19_1;
                var e_17, _e, e_19, _f;
                var _this = this;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            say("Lecture du fichier\u2026");
                            _d = readZip;
                            return [4 /*yield*/, readBuf(file)];
                        case 1:
                            zip = _d.apply(void 0, [_g.sent()]), src = [];
                            zip.names.filter(function (n) { return /^recipes.*\.json$/.test(n); }).forEach(function (n) {
                                try {
                                    JSON.parse(utf8(zip.get(n))).forEach(function (r) { return src.push(r); });
                                }
                                catch (e) {
                                }
                            });
                            if (!src.length)
                                throw new Error("aucune recette dans ce fichier");
                            have = db.store.t.recipes, byId = {}, byTitle = {};
                            have.forEach(function (r) {
                                if (r.external_id)
                                    byId[r.external_id] = r;
                                byTitle[norm(r.title)] = r;
                            });
                            added = 0, updated = 0, photos = 0, same0 = 0;
                            adds = [], jobs = [];
                            src.forEach(function (s) {
                                if (!s.title)
                                    return;
                                var row = toRow(s), cur = byId[row.external_id] || byTitle[norm(row.title)];
                                var pic = (s.pictures && s.pictures[0] || "").split("/").pop(), hasPic = pic && zip.names.indexOf(pic) >= 0;
                                if (!cur) {
                                    adds.push({ row: row, pic: hasPic ? pic : "" });
                                    return;
                                }
                                var ch = {};
                                FIELDS.forEach(function (k) {
                                    var v = row[k];
                                    if (v !== "" && v !== null && !same(v, cur[k]))
                                        ch[k] = v;
                                });
                                if (!cur.external_id)
                                    ch.external_id = row.external_id;
                                if (Object.keys(ch).length)
                                    jobs.push({ cur: cur, ch: ch, pic: !cur.photo_url && hasPic ? pic : "" });
                                else if (!cur.photo_url && hasPic)
                                    jobs.push({ cur: cur, ch: {}, pic: pic });
                                else
                                    same0++;
                            });
                            up = function (pic) { return __awaiter(_this, void 0, void 0, function () {
                                var u, blob, _d, _e;
                                return __generator(this, function (_f) {
                                    switch (_f.label) {
                                        case 0:
                                            u = zip.get(pic);
                                            if (!u)
                                                return [2 /*return*/, null];
                                            blob = new Blob([u], { type: mime(u) });
                                            photos++;
                                            _e = (_d = db).uploadPhoto;
                                            return [4 /*yield*/, compressImage(blob)];
                                        case 1: return [2 /*return*/, _e.apply(_d, [_f.sent(), "recipes"])];
                                    }
                                });
                            }); };
                            i = 0;
                            _g.label = 2;
                        case 2:
                            _g.trys.push([2, 12, 13, 14]);
                            jobs_1 = __values(jobs), jobs_1_1 = jobs_1.next();
                            _g.label = 3;
                        case 3:
                            if (!!jobs_1_1.done) return [3 /*break*/, 11];
                            j = jobs_1_1.value;
                            say("Mise \xE0 jour " + ++i + " / " + jobs.length + "\u2026");
                            _g.label = 4;
                        case 4:
                            _g.trys.push([4, 9, , 10]);
                            if (!j.pic) return [3 /*break*/, 6];
                            return [4 /*yield*/, up(j.pic)];
                        case 5:
                            url = _g.sent();
                            if (url)
                                j.ch.photo_url = url;
                            _g.label = 6;
                        case 6:
                            if (!Object.keys(j.ch).length) return [3 /*break*/, 8];
                            return [4 /*yield*/, db.patch("recipes", j.cur.id, j.ch)];
                        case 7:
                            _g.sent();
                            updated++;
                            _g.label = 8;
                        case 8: return [3 /*break*/, 10];
                        case 9:
                            e_16 = _g.sent();
                            return [3 /*break*/, 10];
                        case 10:
                            jobs_1_1 = jobs_1.next();
                            return [3 /*break*/, 3];
                        case 11: return [3 /*break*/, 14];
                        case 12:
                            e_17_1 = _g.sent();
                            e_17 = { error: e_17_1 };
                            return [3 /*break*/, 14];
                        case 13:
                            try {
                                if (jobs_1_1 && !jobs_1_1.done && (_e = jobs_1.return)) _e.call(jobs_1);
                            }
                            finally { if (e_17) throw e_17.error; }
                            return [7 /*endfinally*/];
                        case 14:
                            i = 0;
                            _g.label = 15;
                        case 15:
                            _g.trys.push([15, 24, 25, 26]);
                            adds_1 = __values(adds), adds_1_1 = adds_1.next();
                            _g.label = 16;
                        case 16:
                            if (!!adds_1_1.done) return [3 /*break*/, 23];
                            a = adds_1_1.value;
                            say("Nouvelle recette " + ++i + " / " + adds.length + "\u2026");
                            _g.label = 17;
                        case 17:
                            _g.trys.push([17, 21, , 22]);
                            if (!a.pic) return [3 /*break*/, 19];
                            return [4 /*yield*/, up(a.pic)];
                        case 18:
                            url = _g.sent();
                            if (url)
                                a.row.photo_url = url;
                            _g.label = 19;
                        case 19: return [4 /*yield*/, db.add("recipes", Object.assign({ family_id: db.store.familyId }, a.row))];
                        case 20:
                            _g.sent();
                            added++;
                            return [3 /*break*/, 22];
                        case 21:
                            e_18 = _g.sent();
                            return [3 /*break*/, 22];
                        case 22:
                            adds_1_1 = adds_1.next();
                            return [3 /*break*/, 16];
                        case 23: return [3 /*break*/, 26];
                        case 24:
                            e_19_1 = _g.sent();
                            e_19 = { error: e_19_1 };
                            return [3 /*break*/, 26];
                        case 25:
                            try {
                                if (adds_1_1 && !adds_1_1.done && (_f = adds_1.return)) _f.call(adds_1);
                            }
                            finally { if (e_19) throw e_19.error; }
                            return [7 /*endfinally*/];
                        case 26: return [2 /*return*/, { total: src.length, added: added, updated: updated, photos: photos, same: same0 }];
                    }
                });
            });
        }
        function rtkDialog() {
            var _this = this;
            openModal("<h2 class=\"script\">Importer depuis MyRecipeBox</h2>\n    <p class=\"muted small\">Choisissez votre sauvegarde (fichier .rtk) export\u00E9e depuis l\u2019application. Vous pouvez recommencer apr\u00E8s chaque mise \u00E0 jour : les nouvelles recettes sont ajout\u00E9es, les recettes modifi\u00E9es sont mises \u00E0 jour, rien n\u2019est dupliqu\u00E9 ni supprim\u00E9. Les ingr\u00E9dients ne changent pas (seules l\u2019orthographe et les unit\u00E9s sont harmonis\u00E9es). Les favoris et notes faits ici sont conserv\u00E9s.</p>\n    <label class=\"btn primary filebtn\">Choisir le fichier .rtk<input type=\"file\" id=\"rtkFile\" hidden></label><p id=\"rtkMsg\" class=\"muted\"></p>\n    <div class=\"actions\"><button class=\"btn\" id=\"rtkX\">Fermer</button></div>");
            var r = $("#dlgBody");
            $("#rtkX", r).onclick = closeModal;
            $("#rtkFile", r).onchange = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var f, msg, s, err_9;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            f = e.target.files && e.target.files[0];
                            if (!f)
                                return [2 /*return*/];
                            msg = $("#rtkMsg", r);
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, importRtk(f, function (t) {
                                    msg.textContent = t;
                                })];
                        case 2:
                            s = _d.sent();
                            msg.innerHTML = esc(s.total + " recettes lues : " + s.added + " ajout\xE9e(s), " + s.updated + " mise(s) \xE0 jour, " + s.same + " inchang\xE9e(s), " + s.photos + " photo(s) ajout\xE9e(s).");
                            toast("Import termin\xE9");
                            return [3 /*break*/, 4];
                        case 3:
                            err_9 = _d.sent();
                            msg.textContent = "Import impossible : " + (err_9.message || err_9);
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            }); };
        }
        return { importRtk: importRtk, rtkDialog: rtkDialog };
    })();
    __m.drink = (function () {
        var norm = __m.util.norm;
        var CAVE_TEMP = 18;
        var RULES = {
            Rouge: [
                [/barolo|barbaresco|brunello|amarone|sassicaia|taurasi/, 8, 25, "grand vin italien"],
                [/pauillac|saint.?julien|margaux|saint.?estephe|pomerol|pessac|grand cru classe|premier cru classe/, 7, 22, "grand Bordeaux"],
                [/saint.?emilion|haut.?medoc|medoc|listrac|moulis|graves|fronsac|canon/, 5, 15, "Bordeaux"],
                [/chambertin|romanee|musigny|echezeaux|clos vougeot|corton|richebourg|grands.?echezeaux/, 8, 25, "grand cru de Bourgogne"],
                [/gevrey|nuits|vosne|chambolle|volnay|pommard|aloxe|savigny|beaune|morey|santenay|chorey|marsannay|bourgogne/, 4, 12, "Bourgogne"],
                [/crozes|saint.?joseph/, 3, 10, "Rh\xF4ne nord"],
                [/hermitage|cote.?rotie|cornas/, 7, 22, "Rh\xF4ne nord (grand)"],
                [/chateauneuf|gigondas|vacqueyras|vinsobres|rasteau|cairanne/, 4, 14, "Rh\xF4ne sud"],
                [/cotes du rhone|ventoux|luberon|costieres|lirac|tavel|duche d uzes/, 2, 7, "C\xF4tes-du-Rh\xF4ne"],
                [/moulin.?a.?vent|morgon|fleurie|brouilly|chiroubles|julienas|chenas|regnie|saint.?amour/, 2, 7, "cru du Beaujolais"],
                [/beaujolais/, 0, 3, "Beaujolais"],
                [/chinon|bourgueil|saumur|anjou|touraine|cabernet franc/, 2, 9, "Loire"],
                [/cahors|madiran|malbec|irouleguy|tursan/, 4, 13, "Sud-Ouest"],
                [/bergerac|buzet|gaillac|fronton|saint.?mont|marmandais|pecharmant/, 2, 8, "Sud-Ouest"],
                [/languedoc|minervois|corbieres|fitou|faugeres|saint.?chinian|pic saint.?loup|roussillon|collioure|cotes du roussillon|terrasses du larzac|la clape/, 3, 10, "Languedoc-Roussillon"],
                [/provence|bandol|cotes de provence|coteaux varois|pierrevert/, 2, 8, "Provence"],
                [/gran reserva/, 8, 20, "Rioja Gran Reserva"],
                [/reserva|rioja|ribera|priorat/, 4, 14, "Espagne"],
                [/chianti|sangiovese|montepulciano|valpolicella|primitivo|nero d avola|rosso|barbera|dolcetto/, 3, 9, "Italie"],
                [/bordeaux|castillon|cotes de bourg|blaye|entre.?deux.?mers/, 3, 10, "Bordeaux"],
                [/savoie|mondeuse|arbois|jura/, 2, 7, "Savoie / Jura"],
                [/alsace|pinot noir/, 2, 7, "Pinot noir"]
            ],
            Blanc: [
                [/montrachet|corton.?charlemagne|meursault|puligny|chassagne/, 5, 16, "grand blanc de Bourgogne"],
                [/chablis/, 2, 9, "Chablis"],
                [/pouilly.?fuisse|saint.?veran|macon|vire|bourgogne|rully|montagny|aligote/, 2, 8, "Bourgogne blanc"],
                [/condrieu|hermitage|saint.?joseph|crozes/, 3, 12, "Rh\xF4ne nord blanc"],
                [/cotes du rhone|ventoux|luberon|chateauneuf/, 1, 5, "Rh\xF4ne blanc"],
                [/savennieres|vouvray|montlouis|chenin|coteaux du layon/, 3, 15, "chenin de Loire"],
                [/sancerre|pouilly.?fume|menetou|quincy|reuilly|sauvignon/, 1, 4, "Sauvignon"],
                [/muscadet|gros plant/, 1, 5, "Muscadet"],
                [/riesling|alsace|pinot gris|gewurztraminer|sylvaner|muscat/, 3, 12, "Alsace"],
                [/vin jaune/, 10, 50, "vin jaune"],
                [/savagnin|jura|arbois|chateau.?chalon/, 4, 15, "Jura"],
                [/pessac|graves|haut.?brion|chevalier|sauternes/, 4, 15, "Bordeaux blanc de garde"],
                [/bordeaux|entre.?deux.?mers/, 1, 5, "Bordeaux blanc"],
                [/picpoul|gascogne|colombard|igp|pays d oc|vin de france|chardonnay/, 1, 4, "blanc de fra\xEEcheur"],
                [/languedoc|roussillon|corbieres|minervois/, 1, 6, "Languedoc"],
                [/provence/, 1, 3, "Provence"]
            ],
            "Ros\xE9": [[/bandol/, 1, 4, "ros\xE9 de Bandol"], [/tavel/, 1, 4, "ros\xE9 de Tavel"], [/./, 0, 2, "ros\xE9"]],
            Effervescent: [
                [/champagne.*(millesime|vintage|grand cru)|millesime.*champagne|dom perignon|cristal|clicquot la grande|krug/, 5, 18, "champagne mill\xE9sim\xE9"],
                [/champagne/, 0, 4, "champagne non mill\xE9sim\xE9"],
                [/cremant|prosecco|cava|asti|blanquette|clairette|petillant|franciacorta|pet nat|mousseux/, 0, 3, "effervescent de fra\xEEcheur"],
                [/./, 0, 3, "effervescent"]
            ],
            Liquoreux: [[/sauternes|barsac|monbazillac|tokaj|jurancon|coteaux du layon|quarts de chaume|bonnezeaux|vendanges tardives|selection de grains/, 6, 30, "grand liquoreux"], [/./, 4, 20, "vin doux"]],
            "Fortifi\xE9": [[/vintage|colheita/, 15, 50, "porto vintage"], [/lbv|late bottled/, 4, 15, "porto LBV"], [/tawny|ruby|porto|port/, 0, 20, "porto"], [/banyuls|maury|rivesaltes|muscat de/, 3, 25, "vin doux naturel"], [/madere|madeira/, 10, 80, "mad\xE8re"], [/xeres|sherry|jerez|fino|amontillado/, 0, 15, "x\xE9r\xE8s"], [/./, 3, 25, "vin fortifi\xE9"]]
        };
        var STATES = {
            drink: { color: "#2e9e4f", label: "\xC0 consommer", short: "Vert" },
            keep: { color: "#e8892b", label: "\xC0 conserver", short: "Orange" },
            past: { color: "#d33a3a", label: "Apr\xE8s apog\xE9e", short: "Rouge" },
            unknown: { color: "#9aa3a8", label: "Maturit\xE9 inconnue", short: "Gris" }
        };
        var years = function (t) { return (String(t || "").match(/(?:19|20)\d{2}/g) || []).map(Number); };
        function drinkStatus(b, now) {
            if (now === void 0) { now = new Date(); }
            var year = now.getFullYear();
            if (!b || b.wine_type === "Spiritueux" || b.category === "Spiritueux")
                return __spreadProps(__spreadValues({ state: "unknown" }, STATES.unknown), { label: "Se conserve", why: "Spiritueux : pas d\u2019\xE9volution en bouteille ferm\xE9e." });
            var vintage = Number(b.vintage) || null;
            var type = RULES[b.wine_type] ? b.wine_type : "Rouge";
            var text = norm([b.name, b.producer, b.region, b.country, b.notes].join(" ")).replace(/[^a-z0-9 ]/g, " ");
            var from, to, why;
            var w = years(b.drinking_window);
            if (w.length >= 2) {
                var base2 = vintage || w[0];
                from = w[0] - base2;
                to = w[1] - base2;
                why = "Fen\u00EAtre indiqu\u00E9e sur la fiche : ".concat(w[0], "\u2013").concat(w[1], ".");
            }
            else if (w.length === 1 && vintage) {
                from = 0;
                to = w[0] - vintage;
                why = "\u00C0 boire avant ".concat(w[0], " (fiche).");
            }
            else {
                var rule = RULES[type].find(function (r) { return r[0].test(text); }) || __spreadArray([null], __read({ Rouge: [3, 8, "rouge"], Blanc: [2, 5, "blanc"] }[type] || [2, 8, "vin"]), false);
                from = rule[1];
                to = rule[2];
                why = "Estimation : ".concat(rule[3], " (").concat(from, "\u2013").concat(to, " ans apr\u00E8s le mill\u00E9sime).");
                if (!vintage && type === "Effervescent" && b.acquired_on)
                    vintage = Number(String(b.acquired_on).slice(0, 4)) || null;
            }
            if (!vintage)
                return __spreadProps(__spreadValues({ state: "unknown" }, STATES.unknown), { why: "Mill\xE9sime inconnu : impossible d\u2019estimer la maturit\xE9." });
            var age = year - vintage, ready = vintage + from, end = vintage + to, peak = Math.round(vintage + from + (to - from) * 0.45);
            var base = { from: ready, to: end, peak: peak, age: age, why: why };
            if (age < from)
                return __spreadProps(__spreadValues(__spreadValues({ state: "keep" }, STATES.keep), base), { detail: "\u00C0 garder jusqu\u2019en ".concat(ready, " (apog\u00E9e vers ").concat(peak, ").") });
            if (age > to)
                return __spreadProps(__spreadValues(__spreadValues({ state: "past" }, STATES.past), base), { detail: "Apog\u00E9e d\u00E9pass\u00E9e depuis ".concat(end, " : \u00E0 boire sans attendre.") });
            return __spreadProps(__spreadValues(__spreadValues({ state: "drink" }, STATES.drink), base), { label: to - age <= 1 && to > from ? "\xC0 consommer vite" : "\xC0 consommer", detail: "Pr\u00EAt jusqu\u2019en ".concat(end, " (apog\u00E9e vers ").concat(peak, ").") });
        }
        var drinkSummary = function (list) { return list.reduce(function (o, b) {
            var s = drinkStatus(b).state;
            o[s] = (o[s] || 0) + (Number(b.quantity) || 1);
            return o;
        }, { drink: 0, keep: 0, past: 0, unknown: 0 }); };
        return { CAVE_TEMP: CAVE_TEMP, STATES: STATES, drinkStatus: drinkStatus, drinkSummary: drinkSummary };
    })();
    __m.pairing = (function () {
        var _d = __m.util, esc = _d.esc, openModal = _d.openModal, closeModal = _d.closeModal, norm = _d.norm;
        var db = __m.db;
        var drinkStatus = __m.drink.drinkStatus;
        var RULES = [
            [/huitre|moule|coquillage|fruits de mer|crevette|langoustine|homard|crabe|saint jacques|coquille|bulot|palourde/, "Poisson ou fruits de mer : un blanc sec et vif, ou des bulles.", { Blanc: 3, Effervescent: 2.5, "Ros\xE9": 0.5 }, /chablis|muscadet|sancerre|picpoul|riesling|sauvignon|champagne|cremant|entre.?deux|bourgogne aligote|menetou|pouilly|albarino|vermentino/, /poisson|fruits de mer|coquillage|huitre|crustace/],
            [/saumon|truite|thon|cabillaud|colin|merlu|bar |daurade|sole|lotte|poisson|haddock|sardine|maquereau|lieu|raie|turbot|morue/, "Poisson : plut\xF4t un blanc sec ; un ros\xE9 ou un rouge l\xE9ger convient au saumon et au thon.", { Blanc: 3, "Ros\xE9": 1.5, Rouge: 0.3 }, /chablis|muscadet|sancerre|chenin|vouvray|saumur|savennieres|riesling|macon|pouilly|viognier|chardonnay|pinot noir|bourgogne blanc|alsace/, /poisson|saumon|thon/],
            [/poulet|dinde|pintade|volaille|lapin|chapon|escalope|supreme|cuisse/, "Volaille : un blanc ample et rond, ou un rouge l\xE9ger et fruit\xE9.", { Blanc: 2, Rouge: 2, "Ros\xE9": 1 }, /chardonnay|bourgogne|macon|viognier|pinot noir|beaujolais|loire|cotes du rhone|chinon|saumur|gamay|cote de/, /volaille|poulet|blanche/],
            [/canard|magret|confit|oie/, "Canard : un rouge fruit\xE9 et souple, ou un blanc moelleux sur le foie gras.", { Rouge: 3, Blanc: 0.5 }, /pinot noir|bourgogne|madiran|cahors|cotes du rhone|saint.?joseph|gamay|beaujolais|fronton|bergerac/, /canard|volaille|magret/],
            [/boeuf|bœuf|steak|entrecote|bavette|cote de boeuf|rumsteck|bourguignon|daube|carbonnade|osso|joue|souris|agneau|gigot|mouton|gibier|sanglier|cerf|biche|chevreuil|civet|rosbif|hachis|burger|chili|tournedos/, "Viande rouge ou mijot\xE9e : un rouge de caract\xE8re, structur\xE9.", { Rouge: 3.5, "Ros\xE9": 0.2 }, /bordeaux|medoc|saint.?emilion|pauillac|margaux|cahors|madiran|bandol|syrah|crozes|hermitage|saint.?joseph|cote.?rotie|chateauneuf|gigondas|corbieres|minervois|languedoc|cabernet|merlot|malbec|rioja|chianti|bourgogne|pommard|gevrey|nuits/, /viande rouge|boeuf|agneau|gibier|grillade/],
            [/porc|jambon|lardon|saucisse|cote de porc|roti de porc|filet mignon|veau|blanquette|saltimbocca|andouillette|chorizo|boudin/, "Porc ou veau : un rouge l\xE9ger, un ros\xE9 ou un blanc ample.", { Rouge: 2, Blanc: 1.8, "Ros\xE9": 1.8 }, /beaujolais|pinot noir|loire|cotes du rhone|chinon|alsace|pinot gris|chardonnay|provence|tavel|bourgueil|saumur/, /porc|veau|charcuterie/],
            [/pizza|lasagne|bolognaise|tomate|spaghetti|penne|tagliatelle|pates|ravioli|cannelloni|risotto|parmesan|aubergine|ratatouille|poivron/, "Cuisine italienne ou tomat\xE9e : un rouge souple et fruit\xE9, ou un ros\xE9.", { Rouge: 2.5, "Ros\xE9": 2, Blanc: 0.8 }, /chianti|sangiovese|montepulciano|barbera|valpolicella|nero d.?avola|primitivo|cotes du rhone|grenache|provence|languedoc|toscane|italie|pinot grigio|soave/, /pates|pizza|tomate|italien/],
            [/carbonara|creme|champignon|poireau|gratin|quiche|tarte salee|brie|camembert|chevre|comte|emmental|gruyere|raclette|tartiflette|fondue|reblochon|fromage|croque/, "Fromage, cr\xE8me ou gratin : un blanc sec et frais (Savoie, Jura, Alsace), ou un rouge l\xE9ger.", { Blanc: 3, Rouge: 1, "Ros\xE9": 0.8, Effervescent: 1 }, /apremont|chignin|roussette|savoie|jura|savagnin|alsace|riesling|pinot blanc|sylvaner|chablis|macon|sancerre|beaujolais|pinot noir|cremant/, /fromage|gratin|raclette|fondue/],
            [/curry|tajine|couscous|harissa|piment|epice|colombo|wok|thai|indien|chinois|nem|sushi|soja|gingembre|kebab|falafel|tikka|korma|massala/, "Plat \xE9pic\xE9 ou asiatique : un blanc aromatique, un ros\xE9 fruit\xE9 ou un rouge tr\xE8s souple.", { Blanc: 2.5, "Ros\xE9": 2.2, Rouge: 0.8, Effervescent: 0.8 }, /riesling|gewurztraminer|pinot gris|muscat|viognier|chenin|alsace|provence|tavel|beaujolais|vouvray/, /epice|asiat|curry/],
            [/salade|legume|courgette|carotte|epinard|asperge|haricot|champignon|veloute|soupe|potage|quinoa|houmous|tofu|vegetarien|omelette|oeuf/, "Plat l\xE9ger ou v\xE9g\xE9tal : un blanc sec fruit\xE9 ou un ros\xE9.", { Blanc: 2.5, "Ros\xE9": 2, Rouge: 0.5, Effervescent: 0.8 }, /sauvignon|chenin|muscadet|picpoul|vermentino|loire|provence|rose|macon|pinot blanc|sancerre|touraine|entre.?deux|riesling/, /legume|salade|leger/],
            [/gateau|tarte aux|mousse au|tiramisu|chocolat|creme brulee|flan|clafoutis|crumble|brownie|fondant|dessert|glace|sorbet|panna cotta|fraise|pomme|poire|caramel/, "Dessert : un vin doux (liquoreux ou effervescent demi-sec).", { Liquoreux: 3.5, Effervescent: 2.5, "Fortifi\xE9": 1.5 }, /sauternes|monbazillac|muscat|jurancon|coteaux|loupiac|moelleux|demi.?sec|asti|banyuls|rivesaltes|porto|vouvray|tokaji|late harvest|vendanges tardives/, /dessert|sucre|chocolat/]
        ];
        var DEFAULT_RULE = ["Plat polyvalent : un blanc sec ou un rouge l\xE9ger conviennent.", { Blanc: 2, Rouge: 2, "Ros\xE9": 1.5 }, null, null];
        function analyseDish(title, ingredients) {
            var text = norm(String(title || "") + " " + String(ingredients || "")).replace(/[^a-z0-9 ]/g, " ");
            var head = norm(String(title || "")).replace(/[^a-z0-9 ]/g, " ");
            var types = {}, advice = [], hints = [], foods = [];
            RULES.forEach(function (r) {
                var inTitle = r[0].test(head), inText = r[0].test(text);
                if (!inTitle && !inText)
                    return;
                var k = inTitle ? 1 : 0.55;
                Object.keys(r[2]).forEach(function (t) {
                    types[t] = (types[t] || 0) + r[2][t] * k;
                });
                if (inTitle || !advice.length)
                    advice.push(r[1]);
                if (r[3])
                    hints.push(r[3]);
                if (r[4])
                    foods.push(r[4]);
            });
            if (!advice.length) {
                Object.keys(DEFAULT_RULE[1]).forEach(function (t) {
                    types[t] = DEFAULT_RULE[1][t];
                });
                advice.push(DEFAULT_RULE[0]);
            }
            return { types: types, advice: advice.slice(0, 2), hints: hints, foods: foods };
        }
        var slotText = function (n) { return "\u00C9tag\u00E8re ".concat(Math.ceil(n / 4), " \u00B7 position ").concat((n - 1) % 4 + 1); };
        var posText = function (b) { return b.location_kind === "cave" ? b.slot ? slotText(b.slot) : "Cave" : b.location_kind === "placard" ? "Placard" + (b.place_label ? " \xB7 " + b.place_label : "") : "Ext\xE9rieur" + (b.place_label ? " \xB7 " + b.place_label : ""); };
        function suggestWines(title, ingredients, bottles) {
            var a = analyseDish(title, ingredients), list = [];
            (bottles || []).forEach(function (b) {
                if (!b || b.category === "Spiritueux" || b.wine_type === "Spiritueux" || !(Number(b.quantity) > 0))
                    return;
                var w = a.types[b.wine_type || "Rouge"];
                if (!w)
                    return;
                var st = drinkStatus(b), txt = norm([b.name, b.producer, b.region, b.cuvee, b.country].join(" ")).replace(/[^a-z0-9 ]/g, " ");
                var score = w;
                var why = [];
                if (a.hints.some(function (h) { return h.test(txt); })) {
                    score += 1.5;
                    why.push("appellation ou c\xE9page adapt\xE9");
                }
                if (b.food_pairing && a.foods.some(function (f) { return f.test(norm(b.food_pairing)); })) {
                    score += 1.5;
                    why.push("accord indiqu\xE9 sur la fiche");
                }
                if (st.state === "drink") {
                    score += 2;
                    why.push(st.label === "\xC0 consommer vite" ? "\xE0 boire vite" : "\xE0 maturit\xE9");
                }
                else if (st.state === "past") {
                    score += 1.2;
                    why.push("apog\xE9e d\xE9pass\xE9e : \xE0 boire sans attendre");
                }
                else if (st.state === "keep") {
                    score -= 3;
                    why.push("encore jeune : \xE0 garder");
                }
                list.push({ b: b, st: st, score: score, why: why });
            });
            list.sort(function (x, y) { return y.score - x.score; });
            return { analysis: a, picks: list.filter(function (x) { return x.score > 1; }).slice(0, 5) };
        }
        function winePairModal(title, ingredients) {
            var _d = suggestWines(title, ingredients, db.store.t.cellar_items), analysis = _d.analysis, picks = _d.picks;
            var best = Object.keys(analysis.types).sort(function (x, y) { return analysis.types[y] - analysis.types[x]; }).slice(0, 2);
            openModal("<div class=\"detail\"><h2 class=\"script\">Quel vin avec ce plat ?</h2><p><b>".concat(esc(title || ""), "</b></p>\n    <p>").concat(analysis.advice.map(esc).join(" "), "</p>\n    <h4>Dans votre cave</h4>\n    ").concat(picks.map(function (p) { return "<div class=\"row\"><span class=\"dot\" style=\"background:".concat(esc(p.st.color || "#999"), "\"></span><span class=\"grow\"><b>").concat(esc(p.b.name), "</b> ").concat(p.b.vintage ? "<span class=\"muted\">".concat(p.b.vintage, "</span>") : "", "<br><small>").concat(esc([p.b.wine_type, p.b.producer].filter(Boolean).join(" \xB7 ")), " \u00B7 ").concat(esc(posText(p.b)), "</small><br><small class=\"muted\">").concat(esc(p.st.label || "")).concat(p.why.length ? " \u2014 " + esc(p.why.join(", ")) : "", "</small></span></div>"); }).join("") || "<p class=\"muted\">Aucune bouteille adapt\u00E9e dans votre cave pour ce plat".concat(best.length ? " (cherchez plut\u00F4t un vin ".concat(esc(best.join(" ou ").toLowerCase()), ")") : "", ".</p>"), "\n    <p class=\"muted small\">Suggestion indicative d\u2019apr\u00E8s le type de vin, l\u2019appellation et la maturit\u00E9 estim\u00E9e de chaque bouteille.</p>\n    <div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn\" data-close>Fermer</button></div></div>"), { onMount: function (r) {
                    r.querySelector("[data-close]").onclick = closeModal;
                } });
        }
        document.addEventListener("click", function (e) {
            var b = e.target.closest && e.target.closest("[data-wine]");
            if (!b)
                return;
            e.stopPropagation();
            e.preventDefault();
            winePairModal(b.getAttribute("data-wt"), b.getAttribute("data-wi"));
        }, true);
        return { analyseDish: analyseDish, suggestWines: suggestWines, winePairModal: winePairModal };
    })();
    __m.ideas = (function () {
        var _d = __m.util, esc = _d.esc, openModal = _d.openModal, closeModal = _d.closeModal, toast = _d.toast;
        var _e = __m.ext, translateIdea = _e.translateIdea, marmitonSearch = _e.marmitonSearch;
        var db = __m.db;
        var winePairModal = __m.pairing.winePairModal;
        var _f = __m.shopping, harmonizeIngredients = _f.harmonizeIngredients, addIngredients = _f.addIngredients, scaleIngredients = _f.scaleIngredients;
        var ratingHTML = function (idea) { return idea.rating ? " <span class=\"chip rating\">\u2605 ".concat(String(idea.rating).replace(".", ","), "/5").concat(idea.ratingCount ? " \u00B7 ".concat(idea.ratingCount, " avis") : "", "</span>") : ""; };
        var stars = function (n) { return n ? " <span class=\"chip rating\">\u2605 ".concat(String(n).replace(".", ","), "/5</span>") : ""; };
        var reviewsHTML = function (idea) { return idea.source !== "Marmiton" ? "" : idea.reviews && idea.reviews.length ? "<h4>Commentaires des internautes</h4>".concat(idea.reviews.map(function (r) { return "<div class=\"review\"><b>".concat(esc(r.author || "Internaute"), "</b>").concat(stars(r.rating)).concat(r.date ? " <small class=\"muted\">".concat(esc(r.date), "</small>") : "", "<p>").concat(esc(r.text), "</p></div>"); }).join("")) : "<p class=\"muted small\">Pas de commentaires r\u00E9cup\u00E9r\u00E9s pour cette recette.".concat(idea.source_url ? " Ils sont lisibles sur la page Marmiton." : "", "</p>"); };
        var ideaCardHTML = function (idea) {
            var ing = String(harmonizeIngredients(idea.ingredients) || "").split("\n").filter(Boolean);
            var steps = String(idea.instructions || "").split("\n").filter(Boolean);
            return "<div class=\"idea\">\n    ".concat(idea.photo_url ? "<img class=\"ideaphoto\" src=\"".concat(esc(idea.photo_url), "\" alt=\"\" loading=\"lazy\">") : "", "\n    <div class=\"ideabody\">\n      <span class=\"chip\">").concat(esc(idea.source === "Marmiton" ? "Marmiton" : idea.kind === "cocktail" ? idea.category : "Id\xE9e recette"), "</span>").concat(ratingHTML(idea), "\n      <h3 class=\"script\">").concat(esc(idea.title), "</h3>\n      ").concat(idea.area ? "<p class=\"muted\">".concat(esc(idea.area), "</p>") : "", "\n      ").concat(idea.kind === "cocktail" ? "" : "<div class=\"servings\">Pour <button class=\"btn sm\" data-sv=\"-\" aria-label=\"Moins\">\u2212</button> <b id=\"svN\">".concat(idea.servings || 4, "</b> <span id=\"svL\">personne").concat((idea.servings || 4) > 1 ? "s" : "", "</span> <button class=\"btn sm\" data-sv=\"+\" aria-label=\"Plus\">+</button>").concat(idea.servings ? "" : ' <small class="muted">(nombre non pr\xE9cis\xE9 par la source)</small>', "</div>"), "\n      ").concat(idea.kind === "cocktail" ? "" : "<p><button class=\"btn sm\" data-wine data-wt=\"".concat(esc(idea.title), "\" data-wi=\"").concat(esc(String(idea.ingredients || "")), "\">Quel vin ?</button></p>"), "\n      <h4>Ingr\u00E9dients</h4><ul id=\"ingList\">").concat(ing.map(function (i) { return "<li>".concat(esc(i), "</li>"); }).join(""), "</ul>\n      <h4>Pr\u00E9paration</h4>").concat(steps.map(function (s) { return "<p>".concat(esc(s), "</p>"); }).join(""), "\n      ").concat(idea.lang === "en" ? '<p class="muted small">Texte en anglais (traduction automatique indisponible).</p>' : idea.translated ? '<p class="muted small">Traduit automatiquement.</p>' : "", "\n      ").concat(reviewsHTML(idea), "\n      ").concat(idea.note ? "<p class=\"muted small\">".concat(esc(idea.note), "</p>") : "", "\n      ").concat(idea.source_url ? "<p><a href=\"".concat(esc(idea.source_url), "\" target=\"_blank\" rel=\"noopener\">").concat(idea.source === "Marmiton" ? "Voir sur Marmiton \u2197" : "Source \u2197", "</a></p>") : "", "\n    </div></div>");
        };
        function bindServings(root, idea) {
            var minus = root.querySelector('[data-sv="-"]'), plus = root.querySelector('[data-sv="+"]');
            if (!minus || !plus)
                return;
            if (!idea.baseIngredients) {
                idea.baseIngredients = harmonizeIngredients(idea.ingredients);
                idea.baseServings = idea.servings || 4;
                idea.servings = idea.baseServings;
            }
            var apply = function (n) {
                n = Math.max(1, Math.min(40, n));
                idea.servings = n;
                idea.ingredients = scaleIngredients(idea.baseIngredients, idea.baseServings, n);
                root.querySelector("#svN").textContent = n;
                root.querySelector("#svL").textContent = n > 1 ? "personnes" : "personne";
                root.querySelector("#ingList").innerHTML = String(idea.ingredients).split("\n").filter(Boolean).map(function (i) { return "<li>".concat(esc(i), "</li>"); }).join("");
            };
            minus.onclick = function () { return apply((idea.servings || 4) - 1); };
            plus.onclick = function () { return apply((idea.servings || 4) + 1); };
        }
        function saveIdeaAsRecipe(idea, category) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_d) {
                    return [2 /*return*/, db.add("recipes", {
                            title: idea.title,
                            category: category || (idea.kind === "cocktail" ? idea.category : "Plat"),
                            ingredients: harmonizeIngredients(idea.ingredients),
                            instructions: idea.instructions,
                            photo_url: idea.photo_url,
                            source_url: idea.source_url,
                            notes: idea.source === "Marmiton" ? "Marmiton".concat(idea.rating ? " \xB7 note " + String(idea.rating).replace(".", ",") + "/5" : "") : "Id\xE9e trouv\xE9e sur internet",
                            servings: idea.kind === "cocktail" ? 1 : idea.servings || null
                        })];
                });
            });
        }
        function openIdea(fetcher_1) {
            return __awaiter(this, arguments, void 0, function (fetcher, _d) {
                var token, idea, load, paint, bind;
                var _this = this;
                var _e = _d === void 0 ? {} : _d, _f = _e.title, title = _f === void 0 ? "Une id\xE9e pour vous" : _f, saveCategory = _e.saveCategory;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            token = 0, idea = null;
                            load = function () { return __awaiter(_this, void 0, void 0, function () {
                                var my, t, e_20;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            my = ++token;
                                            idea = null;
                                            openModal("<div class=\"ideabox\"><h2 class=\"script\">".concat(esc(title), "</h2><div class=\"loading\"><span class=\"spinner\"></span> Recherche en cours\u2026</div></div>"), { wide: true });
                                            _d.label = 1;
                                        case 1:
                                            _d.trys.push([1, 4, , 5]);
                                            return [4 /*yield*/, fetcher()];
                                        case 2:
                                            idea = _d.sent();
                                            if (my !== token)
                                                return [2 /*return*/];
                                            paint();
                                            return [4 /*yield*/, translateIdea(idea)];
                                        case 3:
                                            t = _d.sent();
                                            if (my !== token)
                                                return [2 /*return*/];
                                            if (t !== idea) {
                                                idea = t;
                                                paint();
                                            }
                                            return [3 /*break*/, 5];
                                        case 4:
                                            e_20 = _d.sent();
                                            console.error(e_20);
                                            if (my === token)
                                                openModal("<div class=\"ideabox\"><h2 class=\"script\">".concat(esc(title), "</h2><p class=\"muted\">Impossible de r\u00E9cup\u00E9rer une id\u00E9e pour le moment (").concat(esc(e_20.message), "). V\u00E9rifiez la connexion et r\u00E9essayez.</p>\n        <div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn ghost\" data-close>Fermer</button><button class=\"btn primary\" data-again>R\u00E9essayer</button></div></div>"), { wide: true, onMount: bind });
                                            return [3 /*break*/, 5];
                                        case 5: return [2 /*return*/];
                                    }
                                });
                            }); };
                            paint = function () { return openModal("<div class=\"ideabox\"><h2 class=\"script\">".concat(esc(title), "</h2>").concat(ideaCardHTML(idea), "\n    <div class=\"formactions\"><button class=\"btn ghost\" data-close>Fermer</button><span class=\"grow\"></span>\n    <button class=\"btn\" data-again>\u21BB Une autre id\u00E9e</button><button class=\"btn primary\" data-save>\uFF0B Ajouter \u00E0 mes recettes</button></div></div>"), { wide: true, onMount: bind }); };
                            bind = function (root) {
                                var _a, _b, _c;
                                if (idea)
                                    bindServings(root, idea);
                                (_a = root.querySelector("[data-close]")) == null ? void 0 : _a.addEventListener("click", closeModal);
                                (_b = root.querySelector("[data-again]")) == null ? void 0 : _b.addEventListener("click", load);
                                (_c = root.querySelector("[data-save]")) == null ? void 0 : _c.addEventListener("click", function (e) { return __awaiter(_this, void 0, void 0, function () {
                                    var err_10;
                                    return __generator(this, function (_d) {
                                        switch (_d.label) {
                                            case 0:
                                                e.target.disabled = true;
                                                _d.label = 1;
                                            case 1:
                                                _d.trys.push([1, 3, , 4]);
                                                return [4 /*yield*/, saveIdeaAsRecipe(idea, saveCategory)];
                                            case 2:
                                                _d.sent();
                                                toast("Ajout\xE9 \xE0 votre carnet de recettes");
                                                closeModal();
                                                return [3 /*break*/, 4];
                                            case 3:
                                                err_10 = _d.sent();
                                                toast(err_10.message, "err");
                                                e.target.disabled = false;
                                                return [3 /*break*/, 4];
                                            case 4: return [2 /*return*/];
                                        }
                                    });
                                }); });
                            };
                            return [4 /*yield*/, load()];
                        case 1:
                            _g.sent();
                            return [2 /*return*/];
                    }
                });
            });
        }
        function openMarmitonSearch(initial) {
            var _this = this;
            if (initial === void 0) { initial = ""; }
            var TYPES = [["", "Tout"], ["entree", "Entr\xE9e"], ["platprincipal", "Plat"], ["dessert", "Dessert"]];
            var results = [], q = initial, type = "", busy = false, err = "";
            var draw = function () { return openModal("<div class=\"ideabox\"><h2 class=\"script\">Chercher sur Marmiton</h2>\n    <form id=\"mq\" class=\"inlineform\"><input name=\"q\" placeholder=\"ex. gratin dauphinois, tarte aux poireaux\u2026\" value=\"".concat(esc(q), "\" required><select name=\"type\">").concat(TYPES.map(function (t) { return "<option value=\"".concat(t[0], "\" ").concat(t[0] === type ? "selected" : "", ">").concat(t[1], "</option>"); }).join(""), "</select><button class=\"btn primary\">Chercher</button></form>\n    ").concat(busy ? '<div class="loading"><span class="spinner"></span> Recherche en cours\u2026</div>' : err ? "<p class=\"muted\">".concat(esc(err), "</p>") : results.length ? "<div class=\"mres\">".concat(results.map(function (r, i) { return "<button class=\"mrow2\" data-i=\"".concat(i, "\">").concat(r.photo_url ? "<img src=\"".concat(esc(r.photo_url), "\" alt=\"\" loading=\"lazy\">") : '<span class="noimg"></span>', "<span class=\"grow\"><b>").concat(esc(r.title), "</b><br><small>").concat(r.rating ? "\u2605 ".concat(String(r.rating).replace(".", ","), "/5").concat(r.ratingCount ? " \u00B7 ".concat(r.ratingCount, " avis") : "") : "pas de note").concat(r.area ? " \xB7 " + esc(r.area) : "", "</small></span></button>"); }).join(""), "</div>") : '<p class="muted small">Les r\xE9sultats s\u2019affichent tri\xE9s par note.</p>', "\n    <div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn ghost\" data-close>Fermer</button></div></div>"), { wide: true, onMount: function (root) {
                    root.querySelector("[data-close]").onclick = closeModal;
                    root.querySelector("#mq").onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var x_3;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.preventDefault();
                                    q = e.target.elements.q.value.trim();
                                    type = e.target.elements.type.value;
                                    if (!q)
                                        return [2 /*return*/];
                                    busy = true;
                                    err = "";
                                    results = [];
                                    draw();
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, marmitonSearch(q, type)];
                                case 2:
                                    results = _d.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    x_3 = _d.sent();
                                    err = "Recherche impossible (".concat(String(x_3.message || x_3).slice(0, 140), "). V\u00E9rifiez que la fonction Marmiton est bien en ligne.");
                                    return [3 /*break*/, 4];
                                case 4:
                                    busy = false;
                                    draw();
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    root.querySelectorAll("[data-i]").forEach(function (b) {
                        b.onclick = function () { return detail(results[+b.dataset.i]); };
                    });
                } }); };
            var detail = function (idea) { return openModal("<div class=\"ideabox\"><h2 class=\"script\">Marmiton</h2>".concat(ideaCardHTML(idea), "\n    <div class=\"formactions wrap\"><button class=\"btn ghost\" data-back>\u2039 R\u00E9sultats</button><button class=\"btn ghost\" data-close>Fermer</button><span class=\"grow\"></span><button class=\"btn\" data-shop>Ajouter aux courses</button><button class=\"btn primary\" data-save>\uFF0B Ajouter \u00E0 mes recettes</button></div></div>"), { wide: true, onMount: function (root) {
                    bindServings(root, idea);
                    root.querySelector("[data-back]").onclick = draw;
                    root.querySelector("[data-close]").onclick = closeModal;
                    root.querySelector("[data-shop]").onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var n, x_4;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.target.disabled = true;
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, addIngredients({ ingredients: idea.ingredients, title: idea.title })];
                                case 2:
                                    n = _d.sent();
                                    toast("".concat(n, " ingr\u00E9dient").concat(n > 1 ? "s" : "", " ajout\u00E9").concat(n > 1 ? "s" : "", " \u00E0 la liste de courses"));
                                    return [3 /*break*/, 4];
                                case 3:
                                    x_4 = _d.sent();
                                    toast(x_4.message, "err");
                                    return [3 /*break*/, 4];
                                case 4:
                                    e.target.disabled = false;
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    root.querySelector("[data-save]").onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var x_5;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.target.disabled = true;
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, saveIdeaAsRecipe(idea)];
                                case 2:
                                    _d.sent();
                                    toast("Ajout\xE9 \xE0 votre carnet de recettes");
                                    return [3 /*break*/, 4];
                                case 3:
                                    x_5 = _d.sent();
                                    toast(x_5.message, "err");
                                    e.target.disabled = false;
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                } }); };
            draw();
        }
        return { ratingHTML: ratingHTML, reviewsHTML: reviewsHTML, ideaCardHTML: ideaCardHTML, bindServings: bindServings, saveIdeaAsRecipe: saveIdeaAsRecipe, openIdea: openIdea, openMarmitonSearch: openMarmitonSearch };
    })();
    __m.vivino = (function () {
        var norm = __m.util.norm;
        function parseCSV(text) {
            var t = String(text || "").replace(/^﻿/, "");
            var first = t.split(/\r?\n/)[0] || "";
            var sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ";" : (first.match(/\t/g) || []).length > (first.match(/,/g) || []).length ? "	" : ",";
            var rows = [];
            var row = [], cur = "", q = false;
            for (var i = 0; i < t.length; i++) {
                var c = t[i];
                if (q) {
                    if (c === '"') {
                        if (t[i + 1] === '"') {
                            cur += '"';
                            i++;
                        }
                        else
                            q = false;
                    }
                    else
                        cur += c;
                }
                else if (c === '"')
                    q = true;
                else if (c === sep) {
                    row.push(cur);
                    cur = "";
                }
                else if (c === "\n" || c === "\r") {
                    if (c === "\r" && t[i + 1] === "\n")
                        i++;
                    row.push(cur);
                    cur = "";
                    if (row.some(function (x) { return x !== ""; }))
                        rows.push(row);
                    row = [];
                }
                else
                    cur += c;
            }
            row.push(cur);
            if (row.some(function (x) { return x !== ""; }))
                rows.push(row);
            if (!rows.length)
                return [];
            var head = rows[0].map(function (h) { return norm(h).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); });
            return rows.slice(1).map(function (r) {
                var o = {};
                head.forEach(function (h, i) {
                    o[h] = (r[i] || "").trim();
                });
                return o;
            });
        }
        var pickField = function (o, names) {
            var e_21, _d, e_22, _e;
            var _loop_3 = function (n) {
                var k = Object.keys(o).find(function (h) { return h === n; });
                if (k && o[k] !== "")
                    return { value: o[k] };
            };
            try {
                for (var names_1 = __values(names), names_1_1 = names_1.next(); !names_1_1.done; names_1_1 = names_1.next()) {
                    var n = names_1_1.value;
                    var state_1 = _loop_3(n);
                    if (typeof state_1 === "object")
                        return state_1.value;
                }
            }
            catch (e_21_1) { e_21 = { error: e_21_1 }; }
            finally {
                try {
                    if (names_1_1 && !names_1_1.done && (_d = names_1.return)) _d.call(names_1);
                }
                finally { if (e_21) throw e_21.error; }
            }
            var _loop_4 = function (n) {
                var k = Object.keys(o).find(function (h) { return h.indexOf(n) >= 0; });
                if (k && o[k] !== "")
                    return { value: o[k] };
            };
            try {
                for (var names_2 = __values(names), names_2_1 = names_2.next(); !names_2_1.done; names_2_1 = names_2.next()) {
                    var n = names_2_1.value;
                    var state_2 = _loop_4(n);
                    if (typeof state_2 === "object")
                        return state_2.value;
                }
            }
            catch (e_22_1) { e_22 = { error: e_22_1 }; }
            finally {
                try {
                    if (names_2_1 && !names_2_1.done && (_e = names_2.return)) _e.call(names_2);
                }
                finally { if (e_22) throw e_22.error; }
            }
            return "";
        };
        var vivinoId = function (url) {
            var m = String(url || "").match(/(?:\/wines\/|\/w\/)(\d+)/);
            return m ? m[1] : "";
        };
        var numOf = function (v) {
            var n = parseFloat(String(v || "").replace(",", "."));
            return Number.isFinite(n) ? n : null;
        };
        var keyOf = function (producer, name, vintage) { return norm([producer, name, vintage || ""].join(" ")).replace(/[^a-z0-9]/g, ""); };
        function readRows(csvRows) {
            return csvRows.map(function (o) {
                var url = pickField(o, ["link to wine", "wine url", "vivino url", "wine link", "url", "link"]);
                var name = pickField(o, ["wine name", "wine", "name", "nom"]);
                return {
                    producer: pickField(o, ["winery", "producer", "producteur", "domaine"]),
                    name: name,
                    url: url,
                    id: vivinoId(url),
                    vintage: numOf(pickField(o, ["vintage", "year", "millesime"])),
                    qty: numOf(pickField(o, ["quantity", "qty", "bottles", "nombre", "quantite"])),
                    rating: numOf(pickField(o, ["your rating", "user rating", "my rating", "rating", "note"])),
                    comment: pickField(o, ["your review", "review", "comment", "tasting note", "commentaire"]),
                    type: pickField(o, ["wine type", "type", "style"]),
                    country: pickField(o, ["country", "pays"]),
                    region: pickField(o, ["region", "region name"]),
                    price: numOf(pickField(o, ["purchase price", "price", "prix"])),
                    loc: pickField(o, ["cellar location", "location", "emplacement"]),
                    bin: pickField(o, ["bin number", "bin"]),
                    drink: pickField(o, ["drink", "drinking window", "apogee"])
                };
            }).filter(function (r) { return r.name; });
        }
        var TYPE_MAP = { red: "Rouge", white: "Blanc", rose: "Ros\xE9", sparkling: "P\xE9tillant", rouge: "Rouge", blanc: "Blanc", dessert: "Liquoreux", fortified: "Fortifi\xE9" };
        function zoneOf(loc) {
            var l = norm(loc || "");
            if (!l)
                return null;
            if (/exterieur|terrasse|jardin|abri|balcon/.test(l))
                return { kind: "exterieur", label: loc };
            if (/placard|carton|vrac|armoire|cellier|garage|cuisine|rangement|etagere/.test(l))
                return { kind: "placard", label: loc };
            return { kind: "cave", label: loc };
        }
        var binSlot = function (v) {
            var n = parseInt(String(v || "").replace(/[^0-9]/g, ""), 10);
            return n >= 1 && n <= 28 ? n : null;
        };
        var noteOf = function (r) { return ["Vivino" + (r.rating ? " : \u2605 ".concat(String(r.rating).replace(".", ","), "/5") : ""), r.comment].filter(Boolean).join(" \u2014 "); };
        var tokens = function () {
            var t = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                t[_i] = arguments[_i];
            }
            return new Set(norm(t.join(" ")).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2 && !/^(chateau|domaine|cuvee|rouge|blanc|vin|cave|les|des|the|de|du|la|le)$/.test(w); }));
        };
        var similar = function (a, b) {
            if (!a.size || !b.size)
                return 0;
            var i = 0;
            a.forEach(function (w) {
                if (b.has(w))
                    i++;
            });
            return i / (a.size + b.size - i);
        };
        var SLOT_ROW = function (b) { return b.location_kind === "cave" && b.slot; };
        var qtyOf = function (b) { return Number(b.quantity) || 1; };
        function planSync(rows0, existing, _d) {
            var e_23, _e;
            var _f = _d === void 0 ? {} : _d, _g = _f.cellarFile, cellarFile = _g === void 0 ? true : _g, _h = _f.freeSlots, freeSlots = _h === void 0 ? [] : _h;
            var rows = rows0;
            if (cellarFile) {
                var m_1 = /* @__PURE__ */ new Map();
                rows0.forEach(function (r) {
                    var k = r.id || keyOf(r.producer, r.name, r.vintage), q = r.qty > 0 ? r.qty : 1, u = [];
                    for (var i = 0; i < q; i++)
                        u.push({ loc: r.loc, bin: r.bin });
                    if (m_1.has(k)) {
                        var o = m_1.get(k);
                        o.qty += q;
                        o.units = o.units.concat(u);
                        o.rating = o.rating || r.rating;
                        o.comment = o.comment || r.comment;
                    }
                    else
                        m_1.set(k, __spreadProps(__spreadValues({}, r), { qty: q, units: u }));
                });
                rows = __spreadArray([], __read(m_1.values()), false);
            }
            var groups = /* @__PURE__ */ new Map();
            var addTo = function (k, b) {
                if (!k)
                    return;
                if (!groups.has(k))
                    groups.set(k, []);
                if (groups.get(k).indexOf(b) < 0)
                    groups.get(k).push(b);
            };
            existing.forEach(function (b) {
                addTo(vivinoId(b.vivino_url), b);
                addTo(keyOf(b.producer, b.name, b.vintage), b);
            });
            var tok = existing.map(function (b) { return ({ b: b, t: tokens(b.producer, b.name) }); });
            var findRows = function (r) {
                var g1 = r.id && groups.get(r.id) || [], g2 = groups.get(keyOf(r.producer, r.name, r.vintage)) || [];
                var g = g1.concat(g2.filter(function (b) { return g1.indexOf(b) < 0 && !vivinoId(b.vivino_url); }));
                if (g.length)
                    return g;
                var t = tokens(r.producer, r.name);
                var c = tok.filter(function (x) { return (Number(x.b.vintage) || null) === (r.vintage || null); }).map(function (x) { return ({ b: x.b, s: similar(t, x.t) }); }).filter(function (x) { return x.s >= 0.6; }).sort(function (x, y) { return y.s - x.s; });
                return c.length ? existing.filter(function (b) { return keyOf(b.producer, b.name, b.vintage) === keyOf(c[0].b.producer, c[0].b.name, c[0].b.vintage); }) : null;
            };
            var add = [], update = [], remove = [], seen = /* @__PURE__ */ new Set();
            var same = 0, unmatched = 0, slots = freeSlots.slice();
            var usedBins = /* @__PURE__ */ new Set();
            var newRow = function (r, quantity, base, unit) {
                var z = zoneOf(unit && unit.loc);
                var slot = null;
                if (!z || z.kind === "cave") {
                    var bs = binSlot(unit && unit.bin), i = bs ? slots.indexOf(bs) : -1;
                    if (i >= 0 && !usedBins.has(bs)) {
                        slot = bs;
                        slots.splice(i, 1);
                        usedBins.add(bs);
                    }
                    else if (slots.length)
                        slot = slots.shift();
                }
                return { name: r.name, producer: r.producer || null, vintage: r.vintage || null, country: r.country || null, region: r.region || null, wine_type: TYPE_MAP[norm(r.type)] || (r.type || base && base.wine_type || null), category: "Vin", bottle_size: base && base.bottle_size || "75 cl", quantity: slot ? 1 : quantity, vivino_url: r.url || base && base.vivino_url || null, location_kind: slot ? "cave" : z && z.kind !== "cave" ? z.kind : "placard", slot: slot || null, place_label: slot ? null : z && z.kind !== "cave" ? z.label : "\xC0 ranger", purchase_price: r.price || null, drinking_window: r.drink || null, notes: r.rating || r.comment ? noteOf(r) : null, external_id: r.id ? "vivino-" + r.id : null };
            };
            var _loop_5 = function (r) {
                var g = findRows(r);
                if (!g) {
                    if (!cellarFile || !(r.qty > 0)) {
                        unmatched++;
                        return "continue";
                    }
                    for (var i = 0; i < r.qty; i++) {
                        var n = newRow(r, 1, null, r.units && r.units[i]);
                        add.push(n);
                    }
                    return "continue";
                }
                g.forEach(function (b) { return seen.add(b.id); });
                var changed = false;
                var line = r.rating || r.comment ? noteOf(r) : "";
                g.forEach(function (b) {
                    var patch = {};
                    if (line) {
                        var old = String(b.notes || "").split("\n").filter(function (l) { return !/^Vivino\b/.test(l.trim()); }).join("\n").trim(), nn = [old, line].filter(Boolean).join("\n");
                        if (nn !== (b.notes || ""))
                            patch.notes = nn;
                    }
                    if (g.length === 1 && r.units && r.units.length === 1 && !SLOT_ROW(b)) {
                        var z = zoneOf(r.units[0].loc);
                        if (z && z.kind === "cave") {
                            var bs = binSlot(r.units[0].bin), i = bs ? slots.indexOf(bs) : -1, sl = i >= 0 ? (slots.splice(i, 1), bs) : slots.shift();
                            if (sl && qtyOf(b) === 1) {
                                patch.location_kind = "cave";
                                patch.slot = sl;
                                patch.place_label = null;
                            }
                        }
                        else if (z && (b.location_kind !== z.kind || (b.place_label || "") !== z.label)) {
                            patch.location_kind = z.kind;
                            patch.place_label = z.label;
                        }
                    }
                    if (r.url && !b.vivino_url)
                        patch.vivino_url = r.url;
                    if (r.drink && !b.drinking_window)
                        patch.drinking_window = r.drink;
                    if (Object.keys(patch).length) {
                        update.push({ id: b.id, name: b.name, patch: patch });
                        changed = true;
                    }
                });
                if (cellarFile && r.qty > 0) {
                    var T = g.reduce(function (t, b) { return t + qtyOf(b); }, 0), diff = r.qty - T;
                    if (diff > 0) {
                        var us = (r.units || []).slice(-diff);
                        for (var i = 0; i < diff; i++)
                            add.push(newRow(r, 1, g[0], us[i]));
                        changed = true;
                    }
                    else if (diff < 0) {
                        var need_1 = -diff;
                        changed = true;
                        __spreadArray([], __read(g), false).sort(function (x, y) { return (SLOT_ROW(x) ? 1 : 0) - (SLOT_ROW(y) ? 1 : 0); }).forEach(function (b) {
                            if (need_1 <= 0)
                                return;
                            var take = Math.min(qtyOf(b), need_1);
                            need_1 -= take;
                            remove.push({ id: b.id, name: b.name, vintage: b.vintage, slot: SLOT_ROW(b) ? b.slot : null, newQty: qtyOf(b) - take });
                        });
                    }
                }
                if (!changed)
                    same++;
            };
            try {
                for (var rows_2 = __values(rows), rows_2_1 = rows_2.next(); !rows_2_1.done; rows_2_1 = rows_2.next()) {
                    var r = rows_2_1.value;
                    _loop_5(r);
                }
            }
            catch (e_23_1) { e_23 = { error: e_23_1 }; }
            finally {
                try {
                    if (rows_2_1 && !rows_2_1.done && (_e = rows_2.return)) _e.call(rows_2);
                }
                finally { if (e_23) throw e_23.error; }
            }
            if (cellarFile)
                existing.forEach(function (b) {
                    if (!seen.has(b.id) && !remove.some(function (x) { return x.id === b.id; }))
                        remove.push({ id: b.id, name: b.name, vintage: b.vintage, slot: SLOT_ROW(b) ? b.slot : null, newQty: 0, absent: true });
                });
            return { add: add, update: update, remove: remove, same: same, unmatched: unmatched, missing: remove.filter(function (x) { return x.absent; }).length };
        }
        var isCellarFile = function (csvRows, fileName) {
            if (fileName === void 0) { fileName = ""; }
            var h = csvRows[0] ? Object.keys(csvRows[0]).join("|") : "";
            return /quantity|qty|bottles|quantite/.test(h) || /cellar|cave/i.test(fileName) || !/rating|review|comment|note/.test(h);
        };
        return { parseCSV: parseCSV, vivinoId: vivinoId, keyOf: keyOf, readRows: readRows, zoneOf: zoneOf, planSync: planSync, isCellarFile: isCellarFile };
    })();
    __m.recipes = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, formDialog = _d.formDialog, compressImage = _d.compressImage, ymd = _d.ymd, DAYS = _d.DAYS;
        var db = __m.db;
        var _e = __m.scan, scanBox = _e.scanBox, bindScan = _e.bindScan, fillForm = _e.fillForm, ocr = _e.ocr, parseRecipe = _e.parseRecipe;
        var _f = __m.ideas, openIdea = _f.openIdea, openMarmitonSearch = _f.openMarmitonSearch;
        var winePairModal = __m.pairing.winePairModal;
        var _g = __m.ext, randomMeal = _g.randomMeal, randomCocktail = _g.randomCocktail, MEAL_CATS = _g.MEAL_CATS;
        var importRecipes = __m.seed.importRecipes;
        var rtkDialog = __m.rtk.rtkDialog;
        var _h = __m.shopping, addIngredients = _h.addIngredients, harmonizeIngredients = _h.harmonizeIngredients;
        var CATEGORIES = ["Entr\xE9e", "Plat", "Dessert", "Accompagnement", "Ap\xE9ro", "Brunch", "Cocktail avec alcool", "Cocktail sans alcool"];
        var cat = "", query = "", favOnly = false;
        var recipes = function () { return db.store.t.recipes; };
        var filtered = function () {
            var q = query.toLowerCase();
            return recipes().filter(function (r) { return (!cat || r.category === cat) && (!favOnly || r.favorite) && (!q || [r.title, r.ingredients, r.category].join(" ").toLowerCase().includes(q)); }).sort(function (a, b) { return a.title.localeCompare(b.title, "fr"); });
        };
        var minutes = function (r) { return r.total_minutes || (r.prep_minutes || 0) + (r.cook_minutes || 0) || null; };
        var cardHTML = function (r) { return "<button class=\"rcard glass\" data-id=\"".concat(r.id, "\">\n  ").concat(r.photo_url ? "<img src=\"".concat(esc(r.photo_url), "\" alt=\"\" loading=\"lazy\">") : "<div class=\"noimg script\">".concat(esc(r.title.slice(0, 1)), "</div>"), "\n  <div class=\"rbody\"><b>").concat(esc(r.title), "</b><small>").concat(esc(r.category || "")).concat(minutes(r) ? " \u00B7 ".concat(minutes(r), " min") : "").concat(r.servings ? " \u00B7 ".concat(r.servings, " pers.") : "", "</small></div>").concat(r.favorite ? '<span class="fav">\u2665</span>' : "", "</button>"); };
        var gridHTML = function () { return filtered().map(cardHTML).join("") || '<div class="empty">Aucune recette trouv\xE9e.</div>'; };
        function html() {
            var mealCat = MEAL_CATS[cat] ? cat : "Plat";
            var imp = recipes().length === 0 ? "<div class=\"card glass accent\"><h3 class=\"script\">Premier d\u00E9marrage</h3><p>Votre sauvegarde MyRecipeBox (81 recettes avec photos) est pr\u00EAte \u00E0 \u00EAtre import\u00E9e.</p><button class=\"btn primary\" id=\"impRec\">Importer mes recettes</button></div>" : "";
            return "".concat(imp, "<div class=\"bar wrapbar\">\n    <input type=\"search\" id=\"rq\" placeholder=\"Rechercher une recette ou un ingr\u00E9dient\u2026\" value=\"").concat(esc(query), "\">\n    <button class=\"btn\" id=\"ideaMeal\">Id\u00E9e de ").concat(mealCat.toLowerCase(), "</button>\n    <button class=\"btn\" id=\"searchMarm\">Chercher sur Marmiton</button><button class=\"btn\" id=\"ideaAlc\">Cocktail</button><button class=\"btn\" id=\"ideaNoAlc\">Sans alcool</button>\n    <button class=\"btn\" id=\"rtkBtn\" title=\"Importer ou mettre \u00E0 jour depuis MyRecipeBox\">Importer MyRecipeBox</button><button class=\"btn\" id=\"harmBtn\" title=\"\u00C9crire tous les ingr\u00E9dients de la m\u00EAme fa\u00E7on\">Harmoniser</button><button class=\"btn\" id=\"scanRec\">Scanner une recette</button><button class=\"btn primary\" id=\"addRec\">\uFF0B Recette</button></div>\n  <div class=\"chips\" id=\"rchips\"><button data-c=\"\" class=\"").concat(!cat && !favOnly ? "on" : "", "\">Toutes (").concat(recipes().length, ")</button><button data-fav class=\"").concat(favOnly ? "on" : "", "\">\u2665 Favorites</button>\n    ").concat(CATEGORIES.map(function (c) { return "<button data-c=\"".concat(esc(c), "\" class=\"").concat(cat === c ? "on" : "", "\">").concat(esc(c), "</button>"); }).join(""), "</div>\n  <div class=\"rgrid\" id=\"rgrid\">").concat(gridHTML(), "</div>");
        }
        function lines(t) {
            return String(t || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
        }
        function openRecipe(id) {
            var _this = this;
            var r = recipes().find(function (x) { return x.id === id; });
            if (!r)
                return;
            var chips = [r.category, r.servings && "".concat(r.servings, " pers."), r.prep_minutes && "pr\u00E9paration ".concat(r.prep_minutes, " min"), r.cook_minutes && "cuisson ".concat(r.cook_minutes, " min")].filter(Boolean);
            openModal("<div class=\"detail recipe\">\n    ".concat(r.photo_url ? "<img class=\"rphoto\" src=\"".concat(esc(r.photo_url), "\" alt=\"\">") : "", "\n    <div class=\"rhead\"><h2 class=\"script\">").concat(esc(r.title), "</h2><button class=\"iconbtn\" data-act=\"fav\" aria-label=\"Favori\">").concat(r.favorite ? "\u2665" : "\u2661", "</button></div>\n    <div class=\"chips static\">").concat(chips.map(function (c) { return "<span class=\"chip\">".concat(esc(c), "</span>"); }).join(""), "</div>\n    <div class=\"stars\" data-stars>").concat([1, 2, 3, 4, 5].map(function (n) { return "<button data-star=\"".concat(n, "\" class=\"").concat(n <= (r.rating || 0) ? "on" : "", "\" aria-label=\"").concat(n, " \u00E9toiles\">\u2605</button>"); }).join(""), "</div>\n    ").concat(r.description ? "<p>".concat(esc(r.description), "</p>") : "", "\n    <div class=\"two\"><div><h4>Ingr\u00E9dients</h4><ul>").concat(lines(r.ingredients).map(function (l) { return "<li>".concat(esc(l), "</li>"); }).join("") || '<li class="muted">\u2014</li>', "</ul></div>\n    <div><h4>Pr\u00E9paration</h4>").concat(lines(r.instructions).map(function (l, i) { return "<p><b class=\"num\">".concat(i + 1, "</b> ").concat(esc(l), "</p>"); }).join("") || '<p class="muted">\u2014</p>', "</div></div>\n    ").concat(r.notes ? "<h4>Notes</h4><p>".concat(esc(r.notes), "</p>") : "").concat(r.nutrition ? "<details><summary>Valeurs nutritionnelles</summary><pre>".concat(esc(r.nutrition), "</pre></details>") : "", "\n    ").concat(r.source_url ? "<p><a href=\"".concat(esc(r.source_url), "\" target=\"_blank\" rel=\"noopener\">Recette d\u2019origine \u2197</a></p>") : "", "\n    <div class=\"formactions wrap\"><button class=\"btn\" data-act=\"plan\">Planifier</button><button class=\"btn\" data-act=\"shop\">Ajouter aux courses</button><button class=\"btn\" data-wine data-wt=\"").concat(esc(r.title), "\" data-wi=\"").concat(esc(r.ingredients || ""), "\">Quel vin ?</button><span class=\"grow\"></span>\n      <button class=\"btn\" data-act=\"edit\">Modifier</button><button class=\"btn ghost\" data-close>Fermer</button></div></div>"), {
                wide: true,
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    root.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var _a, star, n, a, n;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    star = e.target.closest("[data-star]");
                                    if (!star) return [3 /*break*/, 2];
                                    n = +star.dataset.star;
                                    return [4 /*yield*/, db.patch("recipes", r.id, { rating: n === r.rating ? 0 : n })];
                                case 1:
                                    _d.sent();
                                    return [2 /*return*/, openRecipe(id)];
                                case 2:
                                    a = (_a = e.target.closest("[data-act]")) == null ? void 0 : _a.dataset.act;
                                    if (!a)
                                        return [2 /*return*/];
                                    if (!(a === "fav")) return [3 /*break*/, 4];
                                    return [4 /*yield*/, db.patch("recipes", r.id, { favorite: !r.favorite })];
                                case 3:
                                    _d.sent();
                                    openRecipe(id);
                                    _d.label = 4;
                                case 4:
                                    if (a === "edit")
                                        editRecipe(r);
                                    if (!(a === "shop")) return [3 /*break*/, 6];
                                    return [4 /*yield*/, addIngredients(r)];
                                case 5:
                                    n = _d.sent();
                                    toast(n ? "".concat(n, " ingr\u00E9dient").concat(n > 1 ? "s" : "", " ajout\u00E9").concat(n > 1 ? "s" : "", " aux courses") : "D\xE9j\xE0 dans la liste de courses");
                                    _d.label = 6;
                                case 6:
                                    if (a === "plan")
                                        planRecipe(r);
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        function planRecipe(r) {
            var _this = this;
            formDialog({
                title: "Planifier \xAB " + r.title + " \xBB",
                submitLabel: "Planifier",
                fields: [{ name: "meal_date", label: "Jour", type: "date", required: true }, { name: "meal_type", label: "Repas", type: "select", options: [["soir", "D\xEEner"], ["midi", "D\xE9jeuner"]] }, { name: "servings", label: "Portions", type: "number" }],
                values: { meal_date: ymd(/* @__PURE__ */ new Date()), meal_type: "soir", servings: 3 },
                onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0: return [4 /*yield*/, db.add("meal_plans", __spreadProps(__spreadValues({}, v), { recipe_id: r.id, title: r.title }))];
                            case 1:
                                _d.sent();
                                toast("Ajout\xE9 au menu");
                                return [2 /*return*/];
                        }
                    });
                }); }
            });
        }
        function editRecipe(r, opts) {
            var _this = this;
            if (r === void 0) { r = {}; }
            if (opts === void 0) { opts = {}; }
            formDialog({
                extra: r.id ? "" : scanBox("Remplir depuis une photo de la recette"),
                onMount: function (root, form) {
                    bindScan(root, function (file, msg) { return __awaiter(_this, void 0, void 0, function () {
                        var p, _d;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0:
                                    _d = parseRecipe;
                                    return [4 /*yield*/, ocr(file, msg)];
                                case 1:
                                    p = _d.apply(void 0, [_e.sent()]);
                                    return [2 /*return*/, fillForm(form, p)];
                            }
                        });
                    }); });
                    if (opts.scan) {
                        var cam = root.querySelector("#scanCam");
                        if (cam)
                            cam.click();
                    }
                },
                title: r.id ? "Modifier la recette" : "Nouvelle recette",
                wide: true,
                values: __spreadValues({ category: "Plat" }, r),
                fields: [
                    { name: "title", label: "Nom", required: true, full: true },
                    { name: "category", label: "Cat\xE9gorie", type: "select", options: CATEGORIES },
                    { name: "servings", label: "Portions", type: "number" },
                    { name: "prep_minutes", label: "Pr\xE9paration (min)", type: "number" },
                    { name: "cook_minutes", label: "Cuisson (min)", type: "number" },
                    { name: "ingredients", label: "Ingr\xE9dients (un par ligne)", type: "textarea", rows: 7, full: true },
                    { name: "instructions", label: "Pr\xE9paration (une \xE9tape par ligne)", type: "textarea", rows: 8, full: true },
                    { name: "notes", label: "Notes", type: "textarea", rows: 2, full: true },
                    { name: "source_url", label: "Lien de la recette", full: true },
                    { name: "photo", label: "Photo", type: "file", full: true }
                ],
                danger: r.id ? { label: "Supprimer", confirm: "Supprimer cette recette ?", run: function () { return db.del("recipes", r.id); } } : null,
                onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                    var photo, _d, _e, _f;
                    return __generator(this, function (_g) {
                        switch (_g.label) {
                            case 0:
                                photo = v.photo;
                                delete v.photo;
                                if (!photo) return [3 /*break*/, 3];
                                _d = v;
                                _f = (_e = db).uploadPhoto;
                                return [4 /*yield*/, compressImage(photo)];
                            case 1: return [4 /*yield*/, _f.apply(_e, [_g.sent(), "recipes"])];
                            case 2:
                                _d.photo_url = _g.sent();
                                _g.label = 3;
                            case 3:
                                v.total_minutes = (v.prep_minutes || 0) + (v.cook_minutes || 0) || null;
                                if (!r.id) return [3 /*break*/, 5];
                                return [4 /*yield*/, db.patch("recipes", r.id, v)];
                            case 4:
                                _g.sent();
                                return [3 /*break*/, 7];
                            case 5: return [4 /*yield*/, db.add("recipes", v)];
                            case 6:
                                _g.sent();
                                _g.label = 7;
                            case 7:
                                toast("Recette enregistr\xE9e \u2014 synchronis\xE9e");
                                return [2 /*return*/];
                        }
                    });
                }); }
            });
        }
        function bind(root, rerender) {
            var _this = this;
            root.onclick = function (e) {
                var c = e.target.closest(".rcard");
                if (c)
                    return openRecipe(c.dataset.id);
            };
            $("#rchips", root).onclick = function (e) {
                var b = e.target.closest("button");
                if (!b)
                    return;
                if ("fav" in b.dataset)
                    favOnly = !favOnly;
                else {
                    cat = b.dataset.c;
                    favOnly = false;
                }
                rerender();
            };
            var q = $("#rq", root);
            q.oninput = function () {
                query = q.value;
                $("#rgrid", root).innerHTML = gridHTML();
            };
            $("#addRec", root).onclick = function () { return editRecipe(); };
            $("#scanRec", root).onclick = function () { return editRecipe({}, { scan: true }); };
            $("#rtkBtn", root).onclick = rtkDialog;
            $("#harmBtn", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                var n, _d, _e, r, h, e_24_1;
                var e_24, _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            n = 0;
                            _g.label = 1;
                        case 1:
                            _g.trys.push([1, 6, 7, 8]);
                            _d = __values(recipes()), _e = _d.next();
                            _g.label = 2;
                        case 2:
                            if (!!_e.done) return [3 /*break*/, 5];
                            r = _e.value;
                            h = harmonizeIngredients(r.ingredients);
                            if (!(h && h !== r.ingredients)) return [3 /*break*/, 4];
                            return [4 /*yield*/, db.patch("recipes", r.id, { ingredients: h })];
                        case 3:
                            _g.sent();
                            n++;
                            _g.label = 4;
                        case 4:
                            _e = _d.next();
                            return [3 /*break*/, 2];
                        case 5: return [3 /*break*/, 8];
                        case 6:
                            e_24_1 = _g.sent();
                            e_24 = { error: e_24_1 };
                            return [3 /*break*/, 8];
                        case 7:
                            try {
                                if (_e && !_e.done && (_f = _d.return)) _f.call(_d);
                            }
                            finally { if (e_24) throw e_24.error; }
                            return [7 /*endfinally*/];
                        case 8:
                            toast(n ? "".concat(n, " recette").concat(n > 1 ? "s" : "", " harmonis\u00E9e").concat(n > 1 ? "s" : "") : "Tous les ingr\xE9dients sont d\xE9j\xE0 harmonis\xE9s");
                            return [2 /*return*/];
                    }
                });
            }); };
            $("#ideaMeal", root).onclick = function () {
                var k = MEAL_CATS[cat] ? cat : "Plat";
                openIdea(function () { return randomMeal(MEAL_CATS[k]); }, { title: "Id\u00E9e de ".concat(k.toLowerCase()), saveCategory: k });
            };
            $("#searchMarm", root).onclick = function () { return openMarmitonSearch(query); };
            $("#ideaAlc", root).onclick = function () { return openIdea(function () { return randomCocktail({ alcoholic: true }); }, { title: "Id\xE9e de cocktail" }); };
            $("#ideaNoAlc", root).onclick = function () { return openIdea(function () { return randomCocktail({ alcoholic: false }); }, { title: "Id\xE9e de cocktail sans alcool" }); };
            var imp = $("#impRec", root);
            if (imp)
                imp.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var n, err_11;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                imp.disabled = true;
                                imp.textContent = "Import en cours\u2026";
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, importRecipes()];
                            case 2:
                                n = _d.sent();
                                toast("".concat(n, " recettes import\u00E9es"));
                                return [3 /*break*/, 4];
                            case 3:
                                err_11 = _d.sent();
                                toast(err_11.message, "err");
                                imp.disabled = false;
                                return [3 /*break*/, 4];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
        }
        return { CATEGORIES: CATEGORIES, cardHTML: cardHTML, html: html, openRecipe: openRecipe, editRecipe: editRecipe, bind: bind };
    })();
    __m.cellar = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, formDialog = _d.formDialog, compressImage = _d.compressImage, pick = _d.pick, norm = _d.norm;
        var db = __m.db;
        var _e = __m.scan, scanBox = _e.scanBox, bindScan = _e.bindScan, fillForm = _e.fillForm, ocr = _e.ocr, parseWine = _e.parseWine;
        var openIdea = __m.ideas.openIdea;
        var _f = __m.ext, randomMeal = _f.randomMeal, randomCocktail = _f.randomCocktail, PAIRING = _f.PAIRING, SPIRIT_MAP = _f.SPIRIT_MAP;
        var importCellar = __m.seed.importCellar;
        var _g = __m.drink, drinkStatus = _g.drinkStatus, drinkSummary = _g.drinkSummary, STATES = _g.STATES, CAVE_TEMP = _g.CAVE_TEMP;
        var _h = __m.vivino, parseCSV = _h.parseCSV, readRows = _h.readRows, planSync = _h.planSync, isCellarFile = _h.isCellarFile;
        var TYPES = ["Rouge", "Blanc", "Ros\xE9", "Effervescent", "Liquoreux", "Fortifi\xE9", "Spiritueux"];
        var CATS = ["Vin", "Champagne", "Cr\xE9mant", "Whisky", "Rhum", "Gin", "Cognac", "Vodka", "Tequila", "Liqueur", "Autre"];
        var KIND_LABEL = { cave: "Cave \xE0 vin", placard: "Placard", exterieur: "Ext\xE9rieur" };
        var GLASS = {
            Rouge: ["#6b1230", "#7d1a1a"],
            Blanc: ["#a9b64a", "#d9c77a"],
            "Ros\xE9": ["#e39aae", "#e9b3c0"],
            Effervescent: ["#c9b36a", "#d8b23a"],
            Liquoreux: ["#d99a2b", "#e8c25a"],
            "Fortifi\xE9": ["#6e3a1c", "#3b1f10"],
            Spiritueux: ["#a8662f", "#2a2a2a"]
        };
        var view = "cave", query = "", typeFilter = "";
        var items = function () { return db.store.t.cellar_items; };
        var inCave = function () { return items().filter(function (b) { return b.location_kind === "cave"; }); };
        var slotInfo = function (n) { return "\u00C9tag\u00E8re ".concat(Math.ceil(n / 4), " \u00B7 position ").concat((n - 1) % 4 + 1); };
        var bottleTitle = function (b) { return [b.producer, b.name].filter(Boolean).join(" \u2014 "); };
        function cabinetSVG() {
            var bySlot = Object.fromEntries(inCave().filter(function (b) { return b.slot; }).map(function (b) { return [b.slot, b]; }));
            var s = "<svg class=\"cabinet\" viewBox=\"0 0 640 840\" role=\"img\" aria-label=\"Cave \u00E0 vin de 28 bouteilles\">\n  <defs>\n    <linearGradient id=\"steel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3a4558\"/><stop offset=\".5\" stop-color=\"#1f2733\"/><stop offset=\"1\" stop-color=\"#0f141b\"/></linearGradient>\n    <linearGradient id=\"inside\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#52698a\"/><stop offset=\".35\" stop-color=\"#2a3850\"/><stop offset=\"1\" stop-color=\"#151c2a\"/></linearGradient>\n    <linearGradient id=\"wood\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9a56b\"/><stop offset=\".5\" stop-color=\"#b9824a\"/><stop offset=\"1\" stop-color=\"#8a5a30\"/></linearGradient>\n    <linearGradient id=\"led\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e6f3ff\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#e6f3ff\" stop-opacity=\"0\"/></linearGradient>\n    <linearGradient id=\"glare\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".18\"/><stop offset=\".35\" stop-color=\"#fff\" stop-opacity=\".02\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\".1\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient>\n    <linearGradient id=\"chrome\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8d98a8\"/><stop offset=\".5\" stop-color=\"#e3e9f2\"/><stop offset=\"1\" stop-color=\"#8d98a8\"/></linearGradient>\n  </defs>\n  <rect x=\"12\" y=\"10\" width=\"616\" height=\"800\" rx=\"38\" fill=\"url(#steel)\" stroke=\"#080b10\" stroke-width=\"2\"/>\n  <rect x=\"190\" y=\"26\" width=\"260\" height=\"36\" rx=\"11\" fill=\"#070b11\"/>\n  <text x=\"320\" y=\"50\" text-anchor=\"middle\" fill=\"#7fd0ff\" font-family=\"ui-monospace,Menlo,monospace\" font-size=\"16\" letter-spacing=\"1.5\">".concat(CAVE_TEMP, " \u00B0C \u00B7 ").concat(inCave().filter(function (b) { return b.slot; }).length, "/28</text>\n  <rect x=\"34\" y=\"74\" width=\"572\" height=\"700\" rx=\"16\" fill=\"url(#inside)\" stroke=\"#0a0f16\" stroke-width=\"3\"/>\n  <rect x=\"46\" y=\"80\" width=\"548\" height=\"5\" rx=\"2.5\" fill=\"#e8f4ff\"/><rect x=\"46\" y=\"85\" width=\"548\" height=\"70\" fill=\"url(#led)\"/>");
            for (var r = 0; r < 7; r++) {
                var base = 96 + r * 96 + 76;
                s += "<rect x=\"40\" y=\"".concat(base, "\" width=\"560\" height=\"14\" rx=\"3\" fill=\"url(#wood)\"/><rect x=\"40\" y=\"").concat(base + 14, "\" width=\"560\" height=\"6\" fill=\"#000\" opacity=\".25\"/>");
                s += "<text x=\"52\" y=\"".concat(base - 66, "\" fill=\"#bcd3f2\" opacity=\".55\" font-size=\"10\" font-family=\"system-ui,sans-serif\" letter-spacing=\"1\">\u00C9TAG\u00C8RE ").concat(r + 1, "</text>");
                var _loop_6 = function (c) {
                    var n = r * 4 + c + 1, x = 58 + c * 132, y = base - 40, b = bySlot[n];
                    var body = "M".concat(x + 8, ",").concat(y, " H").concat(x + 78, " Q").concat(x + 98, ",").concat(y + 2, " ").concat(x + 102, ",").concat(y + 13, " V").concat(y + 25, " Q").concat(x + 98, ",").concat(y + 36, " ").concat(x + 78, ",").concat(y + 38, " H").concat(x + 8, " Q").concat(x, ",").concat(y + 38, " ").concat(x, ",").concat(y + 30, " V").concat(y + 8, " Q").concat(x, ",").concat(y, " ").concat(x + 8, ",").concat(y, "Z");
                    s += "<g class=\"slot ".concat(b ? "filled" : "", "\" data-slot=\"").concat(n, "\" tabindex=\"0\" role=\"button\" aria-label=\"").concat(b ? esc(bottleTitle(b)) : "Emplacement libre " + n, "\"><title>").concat(b ? esc(bottleTitle(b) + (b.vintage ? " " + b.vintage : "")) : "Libre \u2014 " + slotInfo(n), "</title>");
                    if (b) {
                        var _d = __read(GLASS[b.wine_type] || GLASS.Rouge, 2), glass = _d[0], foil = _d[1];
                        s += "<path d=\"".concat(body, "\" fill=\"").concat(glass, "\" stroke=\"rgba(0,0,0,.45)\"/>\n          <rect x=\"").concat(x + 100, "\" y=\"").concat(y + 13, "\" width=\"28\" height=\"12\" rx=\"2\" fill=\"").concat(glass, "\" stroke=\"rgba(0,0,0,.4)\"/>\n          <rect x=\"").concat(x + 108, "\" y=\"").concat(y + 11.5, "\" width=\"20\" height=\"15\" rx=\"2\" fill=\"").concat(foil, "\"/>\n          <rect x=\"").concat(x + 16, "\" y=\"").concat(y + 6, "\" width=\"46\" height=\"26\" rx=\"3\" fill=\"#f4ecd9\"/>\n          <text x=\"").concat(x + 39, "\" y=\"").concat(y + 17.5, "\" text-anchor=\"middle\" font-size=\"6.5\" fill=\"#3b3226\" font-family=\"Georgia,serif\">").concat(esc((b.producer || b.name).length > 14 ? (b.producer || b.name).slice(0, 13) + "\u2026" : b.producer || b.name), "</text>\n          <text x=\"").concat(x + 39, "\" y=\"").concat(y + 27, "\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#7a2a2a\" font-family=\"Georgia,serif\">").concat(b.vintage || "NV", "</text>\n          <rect x=\"").concat(x + 6, "\" y=\"").concat(y + 3, "\" width=\"76\" height=\"4\" rx=\"2\" fill=\"#fff\" opacity=\".22\"/>\n          ").concat((function (d) { return d.state === "unknown" ? "" : "<circle cx=\"".concat(x + 70, "\" cy=\"").concat(y + 19, "\" r=\"5\" fill=\"").concat(d.color, "\" stroke=\"#fff\" stroke-width=\"1.5\"/>"); })(drinkStatus(b)));
                    }
                    else {
                        s += "<path d=\"".concat(body, "\" fill=\"rgba(255,255,255,.04)\" stroke=\"rgba(255,255,255,.2)\" stroke-dasharray=\"4 4\"/>\n          <rect x=\"").concat(x + 100, "\" y=\"").concat(y + 13, "\" width=\"28\" height=\"12\" rx=\"2\" fill=\"none\" stroke=\"rgba(255,255,255,.14)\" stroke-dasharray=\"3 3\"/>");
                    }
                    s += "<rect class=\"hit\" x=\"".concat(x - 4, "\" y=\"").concat(y - 6, "\" width=\"134\" height=\"58\" fill=\"transparent\"/>\n        <text x=\"").concat(x + 64, "\" y=\"").concat(base + 10.5, "\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"600\" fill=\"#4a2c12\" font-family=\"system-ui,sans-serif\" pointer-events=\"none\">").concat(n, "</text></g>");
                };
                for (var c = 0; c < 4; c++) {
                    _loop_6(c);
                }
            }
            s += "<path d=\"M40,74 H330 L120,774 H40 Z\" fill=\"url(#glare)\" pointer-events=\"none\"/><path d=\"M420,74 H520 L300,774 H230 Z\" fill=\"url(#glare)\" opacity=\".6\" pointer-events=\"none\"/>\n  <rect x=\"34\" y=\"74\" width=\"572\" height=\"700\" rx=\"16\" fill=\"none\" stroke=\"#8fa6c4\" stroke-opacity=\".35\" stroke-width=\"2\" pointer-events=\"none\"/>\n  <rect x=\"610\" y=\"270\" width=\"10\" height=\"240\" rx=\"5\" fill=\"url(#chrome)\"/>\n  <g stroke=\"#0a0f16\" stroke-width=\"3\" opacity=\".7\">".concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return "<line x1=\"".concat(180 + i * 20, "\" y1=\"786\" x2=\"").concat(180 + i * 20, "\" y2=\"802\"/>"); }).join(""), "</g>\n  <rect x=\"60\" y=\"808\" width=\"46\" height=\"20\" rx=\"5\" fill=\"#0b0f15\"/><rect x=\"534\" y=\"808\" width=\"46\" height=\"20\" rx=\"5\" fill=\"#0b0f15\"/></svg>");
            return s;
        }
        var totalValue = function () { return items().reduce(function (t, b) { return t + (Number(b.estimated_value) || 0) * (b.quantity || 1); }, 0); };
        var stat = function (n, l) { return "<div class=\"stat glass\"><b>".concat(n, "</b><span>").concat(l, "</span></div>"); };
        var qty = function (b) { return b.quantity || 1; };
        var sum = function (a) { return a.reduce(function (t, b) { return t + qty(b); }, 0); };
        var drinkPill = function (b) {
            var d = drinkStatus(b);
            return d.state === "unknown" ? "" : "<span class=\"chip drink\" title=\"".concat(esc(d.detail || d.why), "\"><i style=\"background:").concat(d.color, "\"></i>").concat(d.label, "</span>");
        };
        function rowHTML(b) {
            var where = b.location_kind === "cave" ? b.slot ? slotInfo(b.slot) : "Cave \xB7 \xE0 placer" : [KIND_LABEL[b.location_kind], b.place_label].filter(Boolean).join(" \xB7 ");
            return "<button class=\"row bottle\" data-id=\"".concat(b.id, "\">").concat(b.photo_url ? "<img class=\"thumb\" src=\"".concat(esc(b.photo_url), "\" alt=\"\" loading=\"lazy\">") : "<span class=\"dot\" style=\"background:".concat((GLASS[b.wine_type] || GLASS.Rouge)[0], "\"></span>"), "\n    <span class=\"grow\"><b>").concat(esc(b.name), "</b> ").concat(b.vintage ? "<span class=\"muted\">".concat(b.vintage, "</span>") : "", "<br><small>").concat(esc([b.producer, b.wine_type, b.country].filter(Boolean).join(" \xB7 ")), "</small></span>\n    <span class=\"where\"><small>").concat(esc(where)).concat(b.position_note ? " \u2014 <i>".concat(esc(b.position_note), "</i>") : "", "</small></span>").concat(b.estimated_value ? "<span class=\"chip price\">".concat(Number(b.estimated_value).toLocaleString("fr-FR"), " \u20AC</span>") : "").concat(drinkPill(b)).concat(qty(b) > 1 ? "<span class=\"chip\">\u00D7".concat(qty(b), "</span>") : "", "</button>");
        }
        var b64blob = function (b64, mime) {
            var s = atob(b64), a = new Uint8Array(s.length);
            for (var i = 0; i < s.length; i++)
                a[i] = s.charCodeAt(i);
            return new Blob([a], { type: mime });
        };
        var labelQuery = function (b) { return [b.producer, b.name, b.vintage].filter(Boolean).join(" "); };
        var fnMissing = false;
        var timeout = function (p, ms, label) { return Promise.race([p, new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error(label + " : pas de r\xE9ponse (" + ms / 1e3 + " s)")); }, ms); })]); };
        var words = function (t) { return norm(t).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2 && !/^(chateau|domaine|cuvee|vin|les|des|the|and|rouge|blanc|rose)$/.test(w); }); };
        function offLabel(b) {
            return __awaiter(this, void 0, void 0, function () {
                var q, r, want, best, bestScore, _loop_7, _d, _e, p, e_25_1;
                var e_25, _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            q = [b.producer, b.name].filter(Boolean).join(" ");
                            return [4 /*yield*/, timeout(fetch("https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=10&fields=product_name,brands,image_front_url,categories_tags&search_terms=" + encodeURIComponent(q)), 8e3, "Open Food Facts")];
                        case 1:
                            r = _g.sent();
                            if (!r.ok)
                                throw new Error("Open Food Facts " + r.status);
                            want = words(q);
                            if (!want.length)
                                return [2 /*return*/, null];
                            best = null, bestScore = 0;
                            _loop_7 = function (p) {
                                if (!p.image_front_url)
                                    return "continue";
                                var have = words((p.product_name || "") + " " + (p.brands || ""));
                                var hit = want.filter(function (w) { return have.includes(w); }).length, score = hit / want.length;
                                var wine = (p.categories_tags || []).some(function (t) { return /wine|vin|alcoholic|spirit/.test(t); });
                                if (score > bestScore && (score >= 0.6 || wine && score >= 0.5) && hit >= Math.min(2, want.length)) {
                                    best = p.image_front_url;
                                    bestScore = score;
                                }
                            };
                            _g.label = 2;
                        case 2:
                            _g.trys.push([2, 7, 8, 9]);
                            return [4 /*yield*/, r.json()];
                        case 3:
                            _d = __values.apply(void 0, [(_g.sent()).products || []]), _e = _d.next();
                            _g.label = 4;
                        case 4:
                            if (!!_e.done) return [3 /*break*/, 6];
                            p = _e.value;
                            _loop_7(p);
                            _g.label = 5;
                        case 5:
                            _e = _d.next();
                            return [3 /*break*/, 4];
                        case 6: return [3 /*break*/, 9];
                        case 7:
                            e_25_1 = _g.sent();
                            e_25 = { error: e_25_1 };
                            return [3 /*break*/, 9];
                        case 8:
                            try {
                                if (_e && !_e.done && (_f = _d.return)) _f.call(_d);
                            }
                            finally { if (e_25) throw e_25.error; }
                            return [7 /*endfinally*/];
                        case 9: return [2 /*return*/, best];
                    }
                });
            });
        }
        function vivinoViaRelay(b) {
            return __awaiter(this, void 0, void 0, function () {
                var r, h, m;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!b.vivino_url || !/^https:\/\/(www\.)?vivino\.com\//.test(b.vivino_url))
                                return [2 /*return*/, null];
                            return [4 /*yield*/, timeout(fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(b.vivino_url)), 8e3, "relais Vivino")];
                        case 1:
                            r = _d.sent();
                            if (!r.ok)
                                return [2 /*return*/, null];
                            return [4 /*yield*/, r.text()];
                        case 2:
                            h = _d.sent();
                            m = h.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || h.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
                            return [2 /*return*/, m ? m[1].startsWith("//") ? "https:" + m[1] : m[1] : null];
                    }
                });
            });
        }
        function labelFor(b) {
            return __awaiter(this, void 0, void 0, function () {
                var why, _d, data, error, r, e_26, u, e_27, u, e_28;
                var _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            why = "";
                            if (!!fnMissing) return [3 /*break*/, 6];
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 5, , 6]);
                            return [4 /*yield*/, timeout(db.store.sb.functions.invoke(window.FN_LABELS || "wine-labels", { body: { bottles: [{ id: b.id, url: b.vivino_url || void 0, query: labelQuery(b) }] } }), 2e4, "fonction wine-labels")];
                        case 2:
                            _d = _f.sent(), data = _d.data, error = _d.error;
                            if (error)
                                throw error;
                            r = data.results[0];
                            if (!r.ok) return [3 /*break*/, 4];
                            _e = {};
                            return [4 /*yield*/, db.uploadPhoto(b64blob(r.data, r.mime), "bottles", r.mime)];
                        case 3: return [2 /*return*/, (_e.url = _f.sent(), _e)];
                        case 4:
                            why = r.error;
                            return [3 /*break*/, 6];
                        case 5:
                            e_26 = _f.sent();
                            if (/not found|404|Failed to send|fetch|relay/i.test(e_26.message || ""))
                                fnMissing = true;
                            why = fnMissing ? "fonction \xAB wine-labels \xBB non install\xE9e" : e_26.message || "erreur";
                            return [3 /*break*/, 6];
                        case 6:
                            _f.trys.push([6, 8, , 9]);
                            return [4 /*yield*/, offLabel(b)];
                        case 7:
                            u = _f.sent();
                            if (u)
                                return [2 /*return*/, { url: u }];
                            why = why || "absente d\u2019Open Food Facts";
                            return [3 /*break*/, 9];
                        case 8:
                            e_27 = _f.sent();
                            why = why || e_27.message;
                            return [3 /*break*/, 9];
                        case 9:
                            _f.trys.push([9, 11, , 12]);
                            return [4 /*yield*/, vivinoViaRelay(b)];
                        case 10:
                            u = _f.sent();
                            if (u)
                                return [2 /*return*/, { url: u }];
                            return [3 /*break*/, 12];
                        case 11:
                            e_28 = _f.sent();
                            return [3 /*break*/, 12];
                        case 12: return [2 /*return*/, { error: why || "introuvable" }];
                    }
                });
            });
        }
        function fetchLabels(list, onProgress) {
            return __awaiter(this, void 0, void 0, function () {
                var done, fails, queue, worker;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            done = 0;
                            fails = [], queue = __spreadArray([], __read(list), false);
                            worker = function () { return __awaiter(_this, void 0, void 0, function () {
                                var _loop_8;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            _loop_8 = function () {
                                                var b, r, _e, _f, same, e_29_1, e_30;
                                                var e_29, _g;
                                                return __generator(this, function (_h) {
                                                    switch (_h.label) {
                                                        case 0:
                                                            b = queue.shift();
                                                            _h.label = 1;
                                                        case 1:
                                                            _h.trys.push([1, 11, , 12]);
                                                            return [4 /*yield*/, labelFor(b)];
                                                        case 2:
                                                            r = _h.sent();
                                                            if (!r.url) {
                                                                fails.push({ b: b, error: r.error });
                                                                onProgress && onProgress(done, fails.length);
                                                                return [2 /*return*/, "continue"];
                                                            }
                                                            _h.label = 3;
                                                        case 3:
                                                            _h.trys.push([3, 8, 9, 10]);
                                                            _e = (e_29 = void 0, __values(items().filter(function (x) { return !x.photo_url && labelQuery(x) === labelQuery(b); }))), _f = _e.next();
                                                            _h.label = 4;
                                                        case 4:
                                                            if (!!_f.done) return [3 /*break*/, 7];
                                                            same = _f.value;
                                                            return [4 /*yield*/, db.patch("cellar_items", same.id, { photo_url: r.url })];
                                                        case 5:
                                                            _h.sent();
                                                            _h.label = 6;
                                                        case 6:
                                                            _f = _e.next();
                                                            return [3 /*break*/, 4];
                                                        case 7: return [3 /*break*/, 10];
                                                        case 8:
                                                            e_29_1 = _h.sent();
                                                            e_29 = { error: e_29_1 };
                                                            return [3 /*break*/, 10];
                                                        case 9:
                                                            try {
                                                                if (_f && !_f.done && (_g = _e.return)) _g.call(_e);
                                                            }
                                                            finally { if (e_29) throw e_29.error; }
                                                            return [7 /*endfinally*/];
                                                        case 10:
                                                            done++;
                                                            return [3 /*break*/, 12];
                                                        case 11:
                                                            e_30 = _h.sent();
                                                            fails.push({ b: b, error: e_30.message || "erreur" });
                                                            return [3 /*break*/, 12];
                                                        case 12:
                                                            onProgress && onProgress(done, fails.length);
                                                            return [2 /*return*/];
                                                    }
                                                });
                                            };
                                            _d.label = 1;
                                        case 1:
                                            if (!queue.length) return [3 /*break*/, 3];
                                            return [5 /*yield**/, _loop_8()];
                                        case 2:
                                            _d.sent();
                                            return [3 /*break*/, 1];
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            }); };
                            return [4 /*yield*/, Promise.all([worker(), worker()])];
                        case 1:
                            _d.sent();
                            return [2 /*return*/, { done: done, fails: fails }];
                    }
                });
            });
        }
        function labelsSheet() {
            return __awaiter(this, void 0, void 0, function () {
                var seen, todo, paint, _d, done, fails, why;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            seen = new Set(), todo = items().filter(function (b) { return !b.photo_url && !seen.has(labelQuery(b)) && seen.add(labelQuery(b)); });
                            if (!todo.length)
                                return [2 /*return*/, toast("Toutes les bouteilles ont d\xE9j\xE0 une \xE9tiquette")];
                            paint = function (d, f) {
                                var el = $("#lblProg");
                                if (el)
                                    el.textContent = "".concat(d + f, " / ").concat(todo.length, " trait\u00E9es \u00B7 ").concat(d, " \u00E9tiquette").concat(d > 1 ? "s" : "", " trouv\u00E9e").concat(d > 1 ? "s" : "", " \u00B7 ").concat(f, " introuvable").concat(f > 1 ? "s" : "");
                            };
                            openModal("<div class=\"ideabox\"><h2 class=\"script\">Recherche des \u00E9tiquettes</h2><div class=\"loading\"><span class=\"spinner\"></span> <span id=\"lblProg\">0 / ".concat(todo.length, " trait\u00E9es</span></div><p class=\"muted small\">Cela peut prendre une minute ; vous pouvez fermer cette fen\u00EAtre, la recherche continue.</p></div>"));
                            return [4 /*yield*/, fetchLabels(todo, paint)];
                        case 1:
                            _d = _e.sent(), done = _d.done, fails = _d.fails;
                            why = {};
                            fails.forEach(function (f) { return why[f.error] = (why[f.error] || 0) + 1; });
                            openModal("<h2 class=\"script\">".concat(done, " \u00E9tiquette").concat(done > 1 ? "s" : "", " r\u00E9cup\u00E9r\u00E9e").concat(done > 1 ? "s" : "", "</h2>").concat(fails.length ? "<p class=\"muted\">".concat(fails.length, " bouteille").concat(fails.length > 1 ? "s" : "", " sans \u00E9tiquette. Raisons :</p>\n    ").concat(Object.entries(why).map(function (_d) {
                                var _e = __read(_d, 2), k = _e[0], n = _e[1];
                                return "<p><b>".concat(n, "</b> \u00D7 ").concat(esc(k), "</p>");
                            }).join(""), "<p class=\"muted small\">Vous pouvez ajouter la photo \u00E0 la main (fiche de la bouteille \u203A Photo).</p><ul class=\"plain\">").concat(fails.slice(0, 40).map(function (f) { return "<li>".concat(esc(f.b.name), " ").concat(f.b.vintage || "", "</li>"); }).join(""), "</ul>") : "", "<div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn primary\" data-close>OK</button></div>"), { onMount: function (r) {
                                    $("[data-close]", r).onclick = closeModal;
                                } });
                            return [2 /*return*/];
                    }
                });
            });
        }
        function drinkCard() {
            var sum2 = drinkSummary(items().filter(function (b) { return b.category !== "Spiritueux" && b.wine_type !== "Spiritueux"; }));
            var li = function (k) { return "<div class=\"drinkline\"><i style=\"background:".concat(STATES[k].color, "\"></i><b>").concat(sum2[k], "</b> ").concat(STATES[k].label.toLowerCase(), "</div>"); };
            return "<div class=\"card glass\"><h3>Maturit\u00E9 des bouteilles</h3>".concat(li("drink")).concat(li("keep")).concat(li("past")).concat(sum2.unknown ? li("unknown") : "", "\n    <p class=\"muted small\">Vert : \u00E0 boire maintenant. Orange : \u00E0 garder, pas encore pr\u00EAte. Rouge : apog\u00E9e d\u00E9pass\u00E9e, \u00E0 boire sans attendre. Estimation selon le type de vin, l\u2019appellation et le mill\u00E9sime ; une fen\u00EAtre saisie sur la fiche (ex. 2025\u20132032) est prioritaire.</p></div>");
        }
        function caveView() {
            var placed = inCave().filter(function (b) { return b.slot; }), loose = inCave().filter(function (b) { return !b.slot; });
            return "<div class=\"cave-layout\"><div class=\"cabinetwrap\">".concat(cabinetSVG(), "</div>\n   <div class=\"cave-side\"><div class=\"card glass\"><h3 class=\"script\">Ma cave \u00E0 vin</h3><p class=\"muted\">28 emplacements \u00B7 ").concat(placed.length, " occup\u00E9s \u00B7 ").concat(28 - placed.length, " libres. Touchez une bouteille pour voir sa fiche, ou un emplacement libre pour y ranger une bouteille.</p>\n     <p class=\"cavetemp\"><b>").concat(CAVE_TEMP, " \u00B0C</b> \u00B7 temp\u00E9rature de la cave</p>\n     <div class=\"legend\">").concat(TYPES.slice(0, 6).map(function (t) { return "<span><i style=\"background:".concat(GLASS[t][0], "\"></i>").concat(t, "</span>"); }).join(""), "</div></div>\n     ").concat(drinkCard(), "\n     <div class=\"card glass\"><h3>\u00C0 placer dans la cave (").concat(loose.length, ")</h3>").concat(loose.map(rowHTML).join("") || '<p class="muted">Toutes les bouteilles de la cave ont un emplacement.</p>', "</div></div></div>");
        }
        function groupedList(kind) {
            var list = items().filter(function (b) { return b.location_kind === kind; });
            var groups = {};
            list.forEach(function (b) {
                var _a;
                return (groups[_a = b.place_label || "Sans pr\xE9cision"] || (groups[_a] = [])).push(b);
            });
            var note = kind === "exterieur" ? "Indiquez la position pr\xE9cise (ex. \xAB 2e rack \xE0 gauche, dans la remise \xBB)." : "Rangement sans position pr\xE9cise : on note seulement le placard ou le carton.";
            return "<div class=\"card glass\"><h3 class=\"script\">".concat(kind === "placard" ? "Placards" : "Ext\xE9rieur", "</h3><p class=\"muted\">").concat(note, "</p>\n    <button class=\"btn primary\" data-add=\"").concat(kind, "\">\uFF0B Ajouter dans ").concat(kind === "placard" ? "un placard" : "l\u2019ext\xE9rieur", "</button></div>\n    ").concat(Object.entries(groups).map(function (_d) {
                var _e = __read(_d, 2), g = _e[0], l = _e[1];
                return "<div class=\"card glass\"><h3>".concat(esc(g), " <span class=\"chip\">").concat(sum(l), " bouteille").concat(sum(l) > 1 ? "s" : "", "</span></h3>").concat(l.map(rowHTML).join(""), "</div>");
            }).join("") || "<div class=\"empty\">Rien ici pour le moment.</div>");
        }
        function filtered() {
            var q = query.toLowerCase();
            return items().filter(function (b) { return (!typeFilter || b.wine_type === typeFilter) && (!q || [b.name, b.producer, b.country, b.region, b.vintage, b.place_label].join(" ").toLowerCase().includes(q)); }).sort(function (a, b) { return (a.producer || a.name).localeCompare(b.producer || b.name, "fr"); });
        }
        var listHTML = function () { return filtered().map(rowHTML).join("") || '<div class="empty">Aucune bouteille.</div>'; };
        function inventoryView() {
            var value = items().reduce(function (t, b) { return t + (Number(b.estimated_value) || 0) * qty(b); }, 0);
            return "<div class=\"card glass\"><div class=\"toolbar\"><input type=\"search\" id=\"cq\" placeholder=\"Rechercher (domaine, cuv\u00E9e, r\u00E9gion\u2026)\" value=\"".concat(esc(query), "\">\n    <select id=\"ctype\"><option value=\"\">Tous les types</option>").concat(TYPES.map(function (t) { return "<option ".concat(t === typeFilter ? "selected" : "", ">").concat(t, "</option>"); }).join(""), "</select></div>\n    <p class=\"muted small\">").concat(filtered().length, " r\u00E9f\u00E9rence").concat(filtered().length > 1 ? "s" : "").concat(value ? " \u00B7 valeur estim\u00E9e totale ".concat(value.toLocaleString("fr-FR"), " \u20AC") : "", "</p>\n    <div id=\"clist\">").concat(listHTML(), "</div></div>");
        }
        var recapSort = "pos", recapFilter = "";
        var posRank = function (b) { return b.location_kind === "cave" ? b.slot || 99 : b.location_kind === "placard" ? 200 : 300; };
        var posText = function (b) { return b.location_kind === "cave" ? b.slot ? "".concat(slotInfo(b.slot), " (n\u00B0").concat(b.slot, ")") : "Cave \xB7 \xE0 placer" : [KIND_LABEL[b.location_kind], b.place_label].filter(Boolean).join(" \xB7 "); };
        var MAT_RANK = { drink: 0, keep: 1, past: 2, unknown: 3 };
        function recapView() {
            var rows = items().map(function (b) { return ({ b: b, d: drinkStatus(b) }); });
            if (recapFilter)
                rows = rows.filter(function (x) { return x.d.state === recapFilter; });
            var cmp = {
                pos: function (x, y) { return posRank(x.b) - posRank(y.b) || String(x.b.place_label || "").localeCompare(String(y.b.place_label || ""), "fr"); },
                mat: function (x, y) { return MAT_RANK[x.d.state] - MAT_RANK[y.d.state] || posRank(x.b) - posRank(y.b); },
                name: function (x, y) { return bottleTitle(x.b).localeCompare(bottleTitle(y.b), "fr"); },
                year: function (x, y) { return (x.b.vintage || 9999) - (y.b.vintage || 9999); }
            }[recapSort];
            rows.sort(cmp);
            var opt = function (v, l, cur) { return "<option value=\"".concat(v, "\" ").concat(v === cur ? "selected" : "", ">").concat(l, "</option>"); };
            return "<div class=\"card glass\"><div class=\"toolbar\"><label class=\"muted small\">Trier par <select id=\"rsort\">".concat(opt("pos", "Position", recapSort)).concat(opt("mat", "\xC0 boire d\u2019abord", recapSort)).concat(opt("name", "Nom", recapSort)).concat(opt("year", "Ann\xE9e", recapSort), "</select></label>\n    <label class=\"muted small\">Afficher <select id=\"rfilter\">").concat(opt("", "Tout", recapFilter)).concat(opt("drink", "\xC0 consommer", recapFilter)).concat(opt("keep", "\xC0 conserver", recapFilter)).concat(opt("past", "Apr\xE8s apog\xE9e", recapFilter), "</select></label>\n    <span class=\"grow\"></span><button class=\"btn\" id=\"rprint\">Imprimer</button></div>\n    <div class=\"recap\"><table class=\"rtable\"><thead><tr><th>Position</th><th>Vin</th><th>Ann\u00E9e</th><th>Maturit\u00E9</th></tr></thead><tbody>").concat(rows.map(function (_d) {
                var b = _d.b, d = _d.d;
                return "<tr data-id=\"".concat(b.id, "\"><td>").concat(esc(posText(b)), "</td><td><b>").concat(esc(b.name), "</b>").concat(b.producer ? "<br><small class=\"muted\">".concat(esc(b.producer), "</small>") : "").concat(qty(b) > 1 ? " <small class=\"muted\">\u00D7 ".concat(qty(b), "</small>") : "", "</td><td>").concat(b.vintage || "\u2014", "</td><td>").concat(d.state === "unknown" ? '<span class="muted">\u2014</span>' : "<span class=\"chip drink\" title=\"".concat(esc(d.detail || d.why || ""), "\"><i style=\"background:").concat(d.color, "\"></i>").concat(d.label, "</span>"), "</td></tr>");
            }).join("") || '<tr><td colspan="4" class="muted">Aucune bouteille</td></tr>', "</tbody></table></div>\n    <p class=\"muted small\">").concat(rows.length, " ligne").concat(rows.length > 1 ? "s" : "", "</p></div>");
        }
        function html() {
            var all = items();
            var imp = all.length === 0 ? "<div class=\"card glass accent\"><h3 class=\"script\">Premier d\u00E9marrage</h3><p>Votre export Vivino (36 lignes : 30 bouteilles en cave, le reste en placard) est pr\u00EAt \u00E0 \u00EAtre import\u00E9.</p><button class=\"btn primary\" id=\"impCellar\">Importer ma cave Vivino</button></div>" : "";
            return "<div class=\"stats\">".concat(stat(sum(all), "bouteilles")).concat(stat(inCave().filter(function (b) { return b.slot; }).length + "/28", "cave \xE0 vin")).concat(stat(sum(all.filter(function (b) { return b.location_kind === "placard"; })), "en placard")).concat(stat(sum(all.filter(function (b) { return b.location_kind === "exterieur"; })), "\xE0 l\u2019ext\xE9rieur")).concat(stat(CAVE_TEMP + " \xB0C", "temp\xE9rature de la cave")).concat(stat(totalValue() ? totalValue().toLocaleString("fr-FR") + " \u20AC" : "\u2014", "valeur estim\xE9e"), "</div>\n  ").concat(imp, "\n  <div class=\"bar\"><div class=\"seg\" id=\"cseg\">").concat([["cave", "Cave \xE0 vin"], ["placard", "Placards"], ["exterieur", "Ext\xE9rieur"], ["liste", "R\xE9capitulatif"], ["tout", "Inventaire"]].map(function (_d) {
                var _e = __read(_d, 2), k = _e[0], l = _e[1];
                return "<button data-v=\"".concat(k, "\" class=\"").concat(view === k ? "on" : "", "\">").concat(l, "</button>");
            }).join(""), "</div>\n   <span class=\"grow\"></span><button class=\"btn\" id=\"scanBtn\">Scanner une bouteille</button><button class=\"btn\" id=\"vivSync\">Mettre \u00E0 jour depuis Vivino</button><button class=\"btn\" id=\"labelBtn\">\u00C9tiquettes</button><button class=\"btn\" id=\"priceBtn\">Prix des bouteilles</button><button class=\"btn\" id=\"cocktailBtn\">Id\u00E9e de cocktail</button><button class=\"btn primary\" data-add=\"").concat(view === "placard" || view === "exterieur" ? view : "cave", "\">\uFF0B Bouteille</button></div>\n  <div id=\"cview\">").concat(view === "cave" ? caveView() : view === "tout" ? inventoryView() : view === "liste" ? recapView() : groupedList(view), "</div>");
        }
        function bottleFields(b) {
            var taken = new Set(inCave().filter(function (x) { return x.slot && x.id !== b.id; }).map(function (x) { return x.slot; }));
            var slots = [["", "\u2014 \xE0 placer plus tard \u2014"]];
            for (var n = 1; n <= 28; n++)
                if (!taken.has(n))
                    slots.push([n, "n\u00B0".concat(n, " \u00B7 ").concat(slotInfo(n))]);
            var places = __spreadArray([], __read(new Set(items().filter(function (x) { return x.place_label; }).map(function (x) { return x.place_label; }))), false);
            return {
                datalist: "<datalist id=\"placelist\">".concat(__spreadArray(["Placard", "Carton placard", "En vrac placard de gauche", "Garage", "Cellier"], __read(places), false).filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (p) { return "<option value=\"".concat(esc(p), "\">"); }).join(""), "</datalist>"),
                fields: [
                    { name: "name", label: "Nom / cuv\xE9e", required: true, full: true },
                    { name: "producer", label: "Domaine / producteur" },
                    { name: "vintage", label: "Mill\xE9sime", type: "number", placeholder: "2020" },
                    { name: "wine_type", label: "Type", type: "select", options: TYPES },
                    { name: "category", label: "Cat\xE9gorie", type: "select", options: CATS },
                    { name: "country", label: "Pays" },
                    { name: "region", label: "R\xE9gion / appellation" },
                    { name: "bottle_size", label: "Format", placeholder: "75 cl" },
                    { name: "quantity", label: "Quantit\xE9", type: "number", step: 1 },
                    { name: "location_kind", label: "Lieu de rangement", type: "select", options: [["cave", "Cave \xE0 vin (28 emplacements)"], ["placard", "Placard"], ["exterieur", "Ext\xE9rieur"]] },
                    { name: "slot", label: "Emplacement dans la cave", type: "select", options: slots },
                    { name: "place_label", label: "Placard / lieu", list: "placelist", placeholder: "ex. Carton placard" },
                    { name: "position_note", label: "Position pr\xE9cise (annotation)", placeholder: "ex. 2e rack \xE0 gauche, en bas", full: true },
                    { name: "purchase_price", label: "Prix d\u2019achat (\u20AC)", type: "number", step: "0.01" },
                    { name: "estimated_value", label: "Valeur estim\xE9e (\u20AC)", type: "number", step: "0.01" },
                    { name: "acquired_on", label: "Date d\u2019achat", type: "date" },
                    { name: "drinking_window", label: "Fen\xEAtre de d\xE9gustation", placeholder: "2025\u20132032" },
                    { name: "serving_temperature", label: "Temp\xE9rature de service", placeholder: "16\u201318 \xB0C" },
                    { name: "food_pairing", label: "Accords mets-vins" },
                    { name: "notes", label: "Notes de d\xE9gustation", type: "textarea", full: true },
                    { name: "vivino_url", label: "Lien Vivino", full: true },
                    { name: "photo", label: "Photo (\xE9tiquette, bouteille)", type: "file", full: true }
                ]
            };
        }
        function editBottle(b, preset, opts) {
            var _this = this;
            if (b === void 0) { b = {}; }
            if (preset === void 0) { preset = {}; }
            if (opts === void 0) { opts = {}; }
            var scanned = null;
            var base = __spreadValues(__spreadValues({ wine_type: "Rouge", category: "Vin", bottle_size: "75 cl", quantity: 1, location_kind: "cave" }, b), preset);
            var _d = bottleFields(b), fields = _d.fields, datalist = _d.datalist;
            formDialog({
                title: b.id ? "Modifier la bouteille" : "Ajouter une bouteille",
                fields: fields,
                values: base,
                extra: (b.id ? "" : scanBox("Remplir depuis une photo de l\u2019\xE9tiquette")) + datalist,
                wide: true,
                danger: b.id ? { label: "Supprimer", confirm: "Supprimer cette bouteille ?", run: function () { return db.del("cellar_items", b.id); } } : null,
                onMount: function (root, form) {
                    var sync = function () {
                        var k = form.elements.location_kind.value;
                        var show = function (name, on) { return form.elements[name].closest("label").classList.toggle("hidden", !on); };
                        show("slot", k === "cave");
                        show("place_label", k !== "cave");
                        show("position_note", k !== "placard");
                    };
                    form.elements.location_kind.onchange = sync;
                    sync();
                    bindScan(root, function (file, msg) { return __awaiter(_this, void 0, void 0, function () {
                        var text, p;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    scanned = file;
                                    return [4 /*yield*/, ocr(file, msg)];
                                case 1:
                                    text = _d.sent();
                                    p = parseWine(text);
                                    if (p.wine_type)
                                        form.elements.wine_type.value = p.wine_type;
                                    delete p.wine_type;
                                    return [2 /*return*/, fillForm(form, p) + (p.wine_type ? 0 : 0)];
                            }
                        });
                    }); });
                    if (opts.scan) {
                        var cam = root.querySelector("#scanCam");
                        if (cam)
                            cam.click();
                    }
                },
                onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                    var photo, _d, _e, _f, saved;
                    return __generator(this, function (_g) {
                        switch (_g.label) {
                            case 0:
                                photo = v.photo || scanned;
                                delete v.photo;
                                if (v.location_kind !== "cave")
                                    v.slot = null;
                                else
                                    v.slot = v.slot ? Number(v.slot) : null;
                                if (v.location_kind === "cave")
                                    v.place_label = null;
                                if (!photo) return [3 /*break*/, 3];
                                _d = v;
                                _f = (_e = db).uploadPhoto;
                                return [4 /*yield*/, compressImage(photo)];
                            case 1: return [4 /*yield*/, _f.apply(_e, [_g.sent(), "bottles"])];
                            case 2:
                                _d.photo_url = _g.sent();
                                _g.label = 3;
                            case 3:
                                v.quantity = v.quantity || 1;
                                if (Number(v.estimated_value || 0) !== Number(b.estimated_value || 0)) {
                                    v.price_source = v.estimated_value ? "manual" : null;
                                    v.price_updated_at = ( /* @__PURE__ */new Date()).toISOString();
                                }
                                if (!b.id) return [3 /*break*/, 5];
                                return [4 /*yield*/, db.patch("cellar_items", b.id, v)];
                            case 4:
                                _g.sent();
                                saved = __spreadValues(__spreadValues({}, b), v);
                                return [3 /*break*/, 7];
                            case 5: return [4 /*yield*/, db.add("cellar_items", v)];
                            case 6:
                                saved = _g.sent();
                                _g.label = 7;
                            case 7:
                                toast("Enregistr\xE9 \u2014 synchronis\xE9 sur tous les appareils");
                                if (!saved.photo_url && saved.name)
                                    fetchLabels([saved]).catch(function () {
                                    });
                                return [2 /*return*/];
                        }
                    });
                }); }
            });
        }
        var drinkRowHTML = function (b) {
            var d = drinkStatus(b);
            return "<div class=\"kv\"><span>Maturit\u00E9</span><b><i class=\"ddot\" style=\"background:".concat(d.color, "\"></i>").concat(esc(d.label), "</b></div><p class=\"muted small\">").concat(esc(d.detail || ""), " ").concat(esc(d.why || ""), "</p>");
        };
        function detail(b) {
            var _this = this;
            var row = function (l, v) { return v ? "<div class=\"kv\"><span>".concat(l, "</span><b>").concat(esc(v), "</b></div>") : ""; };
            var where = b.location_kind === "cave" ? b.slot ? "Cave \u00E0 vin \u00B7 ".concat(slotInfo(b.slot), " (n\u00B0").concat(b.slot, ")") : "Cave \xE0 vin \xB7 \xE0 placer" : [KIND_LABEL[b.location_kind], b.place_label].filter(Boolean).join(" \xB7 ");
            openModal("<div class=\"detail\">\n    <div class=\"detailhead\">".concat(b.photo_url ? "<img src=\"".concat(esc(b.photo_url), "\" alt=\"\">") : "<div class=\"bigdot\" style=\"background:".concat((GLASS[b.wine_type] || GLASS.Rouge)[0], "\"></div>"), "\n      <div><span class=\"chip\">").concat(esc(b.wine_type), " \u00B7 ").concat(esc(b.category || ""), "</span><h2 class=\"script\">").concat(esc(b.name), "</h2><p class=\"muted\">").concat(esc([b.producer, b.vintage].filter(Boolean).join(" \xB7 ")), "</p></div></div>\n    ").concat(row("Emplacement", where)).concat(row("Position pr\xE9cise", b.position_note)).concat(row("Quantit\xE9", qty(b) > 1 ? qty(b) : "")).concat(row("Pays / r\xE9gion", [b.country, b.region].filter(Boolean).join(" \xB7 "))).concat(row("Format", b.bottle_size), "\n    ").concat(row("Prix d\u2019achat", b.purchase_price ? b.purchase_price + " \u20AC" : "")).concat(row("Source du prix", b.price_note)).concat(row("Valeur estim\xE9e (par bouteille)", b.estimated_value ? "".concat(b.estimated_value, " \u20AC").concat(b.price_updated_at ? " \u00B7 ".concat(b.price_source === "web" ? "estimation web" : "saisi", " le ").concat(new Date(b.price_updated_at).toLocaleDateString("fr-FR")) : "") : "")).concat(row("Date d\u2019achat", b.acquired_on), "\n    ").concat(drinkRowHTML(b)).concat(row("\xC0 boire", b.drinking_window)).concat(row("Service", b.serving_temperature)).concat(row("Accords", b.food_pairing)).concat(row("Notes", b.notes)).concat(row("Source du prix", b.price_note), "\n    ").concat(b.vivino_url ? "<p><a href=\"".concat(esc(b.vivino_url), "\" target=\"_blank\" rel=\"noopener\">Voir sur Vivino \u2197</a></p>") : "", "\n    <div class=\"formactions wrap\"><button class=\"btn\" data-act=\"meal\">Id\u00E9e de plat</button><button class=\"btn\" data-act=\"cocktail\">Id\u00E9e de cocktail</button><span class=\"grow\"></span>\n      <button class=\"btn\" data-act=\"drunk\">Bue / sortie</button><button class=\"btn\" data-act=\"edit\">Modifier</button><button class=\"btn ghost\" data-close>Fermer</button></div></div>"), {
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    root.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var _a, a;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    a = (_a = e.target.closest("[data-act]")) == null ? void 0 : _a.dataset.act;
                                    if (!a)
                                        return [2 /*return*/];
                                    if (a === "edit")
                                        editBottle(b);
                                    if (a === "meal")
                                        openIdea(function () { return randomMeal(PAIRING[b.wine_type] || ["Beef"]); }, { title: "Un plat pour \u00AB ".concat(b.name, " \u00BB"), saveCategory: "Plat" });
                                    if (a === "cocktail")
                                        openIdea(function () { return randomCocktail({ ingredient: spiritOf(b) }); }, { title: "Un cocktail avec \u00AB ".concat(b.name, " \u00BB") });
                                    if (!(a === "drunk")) return [3 /*break*/, 5];
                                    if (!confirm(qty(b) > 1 ? "Retirer une bouteille ?" : "Retirer cette bouteille de la cave ?"))
                                        return [2 /*return*/];
                                    if (!(qty(b) > 1)) return [3 /*break*/, 2];
                                    return [4 /*yield*/, db.patch("cellar_items", b.id, { quantity: qty(b) - 1 })];
                                case 1:
                                    _d.sent();
                                    return [3 /*break*/, 4];
                                case 2: return [4 /*yield*/, db.del("cellar_items", b.id)];
                                case 3:
                                    _d.sent();
                                    _d.label = 4;
                                case 4:
                                    closeModal();
                                    toast("Sant\xE9 ! Bouteille retir\xE9e");
                                    _d.label = 5;
                                case 5: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        function spiritOf(b) {
            var txt = [b.category, b.name, b.producer].join(" ").toLowerCase();
            var k = Object.keys(SPIRIT_MAP).find(function (k2) { return txt.includes(k2); });
            return k ? SPIRIT_MAP[k] : b.wine_type === "Effervescent" ? "Champagne" : null;
        }
        function pickSlot(n) {
            var _this = this;
            var loose = inCave().filter(function (b) { return !b.slot; });
            openModal("<div class=\"detail\"><h2 class=\"script\">Emplacement ".concat(n, "</h2><p class=\"muted\">").concat(slotInfo(n), "</p>\n    ").concat(loose.length ? "<h4>Ranger une bouteille existante</h4>".concat(loose.map(rowHTML).join("")) : "", "\n    <div class=\"formactions\"><button class=\"btn ghost\" data-close>Annuler</button><span class=\"grow\"></span><button class=\"btn primary\" id=\"newHere\">\uFF0B Nouvelle bouteille ici</button></div></div>"), {
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    $("#newHere", root).onclick = function () { return editBottle({}, { location_kind: "cave", slot: n }); };
                    $$(".bottle", root).forEach(function (el) { return el.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0: return [4 /*yield*/, db.patch("cellar_items", el.dataset.id, { slot: n })];
                                case 1:
                                    _d.sent();
                                    closeModal();
                                    toast("Bouteille rang\xE9e");
                                    return [2 /*return*/];
                            }
                        });
                    }); }; });
                }
            });
        }
        var readText = function (f) { return new Promise(function (res, rej) {
            var r = new FileReader();
            r.onload = function () { return res(String(r.result)); };
            r.onerror = function () { return rej(new Error("lecture impossible")); };
            r.readAsText(f);
        }); };
        function vivinoSync() {
            var _this = this;
            var files = [], plan = null;
            openModal("<div class=\"detail\"><h2 class=\"script\">Mettre \u00E0 jour depuis Vivino</h2>\n    <p class=\"muted\">Vivino ne permet pas de relier un compte \u00E0 un autre site : on utilise ses exports. Dans l\u2019application Vivino, ouvrez votre cave puis \u00AB Exporter la cave \u00BB (fichier CSV), et si vous voulez vos notes et commentaires, demandez \u00AB Exporter mes donn\u00E9es \u00BB dans les r\u00E9glages du compte, puis d\u00E9zippez le fichier re\u00E7u. Choisissez ensuite ici les fichiers <b>.csv</b> (vous pouvez en s\u00E9lectionner plusieurs). <b>Les emplacements des bouteilles d\u00E9j\u00E0 rang\u00E9es ne sont jamais modifi\u00E9s</b> (Vivino ne les conna\u00EEt pas).</p>\n    <input type=\"file\" id=\"vivFiles\" accept=\".csv,text/csv,text/plain\" multiple>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"vivSlots\" checked> <span>Ranger les nouvelles bouteilles dans les emplacements libres de la cave</span></label>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"vivRemove\"> <span>Retirer les bouteilles en trop ou absentes de l\u2019export (bues)</span></label>\n    <div id=\"vivOut\" class=\"muted small\"></div>\n    <div class=\"formactions\"><button class=\"btn ghost\" data-close>Fermer</button><span class=\"grow\"></span><button class=\"btn primary\" id=\"vivApply\" disabled>Appliquer</button></div></div>", {
                wide: true,
                onMount: function (root) {
                    var out = $("#vivOut", root), apply = $("#vivApply", root);
                    var wh = function (b) { return b.slot ? slotInfo(b.slot) : b.location_kind === "cave" ? "cave, \xE0 placer" : KIND_LABEL[b.location_kind] || ""; };
                    var compute = function () { return __awaiter(_this, void 0, void 0, function () {
                        var msgs, useSlots, taken, free, n, files_1, files_1_1, f, csv, rows, cellarFile, _d, base, p, e_31_1, det, err_12;
                        var e_31, _e;
                        return __generator(this, function (_f) {
                            switch (_f.label) {
                                case 0:
                                    if (!files.length)
                                        return [2 /*return*/];
                                    out.textContent = "Lecture\u2026";
                                    apply.disabled = true;
                                    plan = { add: [], update: [], remove: [], same: 0, unmatched: 0, missing: 0 };
                                    msgs = [], useSlots = $("#vivSlots", root).checked;
                                    _f.label = 1;
                                case 1:
                                    _f.trys.push([1, 10, , 11]);
                                    taken = new Set(inCave().filter(function (x) { return x.slot; }).map(function (x) { return x.slot; }));
                                    free = [];
                                    if (useSlots) {
                                        for (n = 1; n <= 28; n++)
                                            if (!taken.has(n))
                                                free.push(n);
                                    }
                                    _f.label = 2;
                                case 2:
                                    _f.trys.push([2, 7, 8, 9]);
                                    files_1 = __values(files), files_1_1 = files_1.next();
                                    _f.label = 3;
                                case 3:
                                    if (!!files_1_1.done) return [3 /*break*/, 6];
                                    f = files_1_1.value;
                                    _d = parseCSV;
                                    return [4 /*yield*/, readText(f)];
                                case 4:
                                    csv = _d.apply(void 0, [_f.sent()]), rows = readRows(csv), cellarFile = isCellarFile(csv, f.name);
                                    if (!rows.length) {
                                        msgs.push(esc("".concat(f.name, " : aucune bouteille reconnue (colonnes : ").concat(csv[0] ? Object.keys(csv[0]).slice(0, 8).join(", ") : "vide", ")")));
                                        return [3 /*break*/, 5];
                                    }
                                    base = items().concat(plan.add.map(function (a) { return __spreadProps(__spreadValues({}, a), { id: "new-" + plan.add.indexOf(a) }); }));
                                    p = planSync(rows, base, { cellarFile: cellarFile, freeSlots: free.filter(function (n) { return !plan.add.some(function (a) { return a.slot === n; }); }) });
                                    plan.add = plan.add.concat(p.add);
                                    plan.update = plan.update.concat(p.update);
                                    plan.same += p.same;
                                    plan.unmatched += p.unmatched;
                                    if (cellarFile) {
                                        plan.remove = p.remove.filter(function (x) { return String(x.id).indexOf("new-") !== 0; });
                                        plan.missing = p.missing;
                                    }
                                    msgs.push(esc("".concat(f.name, " : ").concat(rows.length, " lignes (").concat(cellarFile ? "cave" : "notes / commentaires", ")")));
                                    _f.label = 5;
                                case 5:
                                    files_1_1 = files_1.next();
                                    return [3 /*break*/, 3];
                                case 6: return [3 /*break*/, 9];
                                case 7:
                                    e_31_1 = _f.sent();
                                    e_31 = { error: e_31_1 };
                                    return [3 /*break*/, 9];
                                case 8:
                                    try {
                                        if (files_1_1 && !files_1_1.done && (_e = files_1.return)) _e.call(files_1);
                                    }
                                    finally { if (e_31) throw e_31.error; }
                                    return [7 /*endfinally*/];
                                case 9:
                                    det = function (t, arr, fn) { return arr.length ? "<details><summary>".concat(t, " (").concat(arr.length, ")</summary><ul>").concat(arr.map(function (x) { return "<li>".concat(fn(x), "</li>"); }).join(""), "</ul></details>") : ""; };
                                    out.innerHTML = msgs.map(function (m) { return "<div>".concat(m, "</div>"); }).join("") + det("Nouvelles bouteilles", plan.add, function (a) { return "".concat(esc(a.name), " ").concat(a.vintage || "", " \u2192 ").concat(a.slot ? slotInfo(a.slot) : "Placard \xB7 \xC0 ranger"); }) + det("Notes / liens mis \xE0 jour", plan.update, function (u) { return esc(u.name); }) + det("\xC0 retirer (cochez l\u2019option ci-dessus pour les appliquer)", plan.remove, function (x) { return "".concat(esc(x.name), " ").concat(x.vintage || "").concat(x.slot ? " (" + slotInfo(x.slot) + ")" : "", " \u2014 ").concat(x.absent ? "absente de l\u2019export" : "quantit\xE9 Vivino plus faible : " + x.newQty + " restante(s)"); }) + "<p><b>".concat(plan.add.length, "</b> nouvelle(s), <b>").concat(plan.update.length, "</b> mise(s) \u00E0 jour, <b>").concat(plan.remove.length, "</b> \u00E0 retirer, ").concat(plan.same, " inchang\u00E9e(s).</p>");
                                    apply.disabled = !(plan.add.length || plan.update.length || plan.remove.length && $("#vivRemove", root).checked);
                                    return [3 /*break*/, 11];
                                case 10:
                                    err_12 = _f.sent();
                                    out.textContent = "Erreur : " + err_12.message;
                                    return [3 /*break*/, 11];
                                case 11: return [2 /*return*/];
                            }
                        });
                    }); };
                    $("[data-close]", root).onclick = closeModal;
                    $("#vivFiles", root).onchange = function (e) {
                        files = __spreadArray([], __read(e.target.files), false);
                        compute();
                    };
                    $("#vivSlots", root).onchange = compute;
                    $("#vivRemove", root).onchange = function () {
                        if (plan)
                            apply.disabled = !(plan.add.length || plan.update.length || plan.remove.length && $("#vivRemove", root).checked);
                    };
                    apply.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var doRemove, _d, _e, u, e_32_1, removed, del, _f, _g, x, e_33_1, err_13;
                        var e_32, _h, e_33, _j;
                        return __generator(this, function (_k) {
                            switch (_k.label) {
                                case 0:
                                    e.target.disabled = true;
                                    _k.label = 1;
                                case 1:
                                    _k.trys.push([1, 21, , 22]);
                                    doRemove = $("#vivRemove", root).checked;
                                    if (!plan.add.length) return [3 /*break*/, 3];
                                    return [4 /*yield*/, db.addMany("cellar_items", plan.add.map(function (a) {
                                            var r = __spreadValues({}, a);
                                            if (!r.external_id)
                                                delete r.external_id;
                                            return r;
                                        }))];
                                case 2:
                                    _k.sent();
                                    _k.label = 3;
                                case 3:
                                    _k.trys.push([3, 8, 9, 10]);
                                    _d = __values(plan.update), _e = _d.next();
                                    _k.label = 4;
                                case 4:
                                    if (!!_e.done) return [3 /*break*/, 7];
                                    u = _e.value;
                                    return [4 /*yield*/, db.patch("cellar_items", u.id, u.patch)];
                                case 5:
                                    _k.sent();
                                    _k.label = 6;
                                case 6:
                                    _e = _d.next();
                                    return [3 /*break*/, 4];
                                case 7: return [3 /*break*/, 10];
                                case 8:
                                    e_32_1 = _k.sent();
                                    e_32 = { error: e_32_1 };
                                    return [3 /*break*/, 10];
                                case 9:
                                    try {
                                        if (_e && !_e.done && (_h = _d.return)) _h.call(_d);
                                    }
                                    finally { if (e_32) throw e_32.error; }
                                    return [7 /*endfinally*/];
                                case 10:
                                    removed = 0;
                                    if (!doRemove) return [3 /*break*/, 20];
                                    del = plan.remove.filter(function (x) { return x.newQty <= 0; }).map(function (x) { return x.id; });
                                    _k.label = 11;
                                case 11:
                                    _k.trys.push([11, 16, 17, 18]);
                                    _f = __values(plan.remove.filter(function (x2) { return x2.newQty > 0; })), _g = _f.next();
                                    _k.label = 12;
                                case 12:
                                    if (!!_g.done) return [3 /*break*/, 15];
                                    x = _g.value;
                                    return [4 /*yield*/, db.patch("cellar_items", x.id, { quantity: x.newQty })];
                                case 13:
                                    _k.sent();
                                    removed++;
                                    _k.label = 14;
                                case 14:
                                    _g = _f.next();
                                    return [3 /*break*/, 12];
                                case 15: return [3 /*break*/, 18];
                                case 16:
                                    e_33_1 = _k.sent();
                                    e_33 = { error: e_33_1 };
                                    return [3 /*break*/, 18];
                                case 17:
                                    try {
                                        if (_g && !_g.done && (_j = _f.return)) _j.call(_f);
                                    }
                                    finally { if (e_33) throw e_33.error; }
                                    return [7 /*endfinally*/];
                                case 18:
                                    if (!del.length) return [3 /*break*/, 20];
                                    return [4 /*yield*/, db.delMany("cellar_items", del)];
                                case 19:
                                    _k.sent();
                                    removed += del.length;
                                    _k.label = 20;
                                case 20:
                                    toast("".concat(plan.add.length, " ajout\u00E9e(s), ").concat(plan.update.length, " mise(s) \u00E0 jour").concat(doRemove ? ", " + removed + " retir\xE9e(s)" : ""));
                                    closeModal();
                                    return [3 /*break*/, 22];
                                case 21:
                                    err_13 = _k.sent();
                                    toast(err_13.message, "err");
                                    e.target.disabled = false;
                                    return [3 /*break*/, 22];
                                case 22: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        var priceKey = function (b) { return [b.producer, b.name, b.vintage, b.bottle_size].join("|"); };
        var searchUrl = function (b) { return "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(["vin", b.producer, b.name, b.vintage].filter(Boolean).join(" ")); };
        function priceSheet() {
            var _this = this;
            var groups = /* @__PURE__ */ new Map();
            items().forEach(function (b) {
                var k = priceKey(b);
                if (!groups.has(k))
                    groups.set(k, { b: b, ids: [] });
                groups.get(k).ids.push(b.id);
            });
            var rows = __spreadArray([], __read(groups.values()), false).sort(function (x, y) { return (x.b.producer || x.b.name).localeCompare(y.b.producer || y.b.name, "fr"); });
            openModal("<div class=\"detail\"><h2 class=\"script\">Prix des bouteilles</h2>\n    <p class=\"muted\">Prix moyen d\u2019<b>une</b> bouteille, en euros. Le lien \u00AB Prix \u00BB ouvre une recherche (Google Shopping) et \u00AB Vivino \u00BB la page Vivino : notez ce que vous trouvez, puis enregistrez. La valeur totale de la cave se recalcule aussit\u00F4t.</p>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"onlyMissing\"> <span>Afficher seulement les bouteilles sans prix</span></label>\n    <div class=\"pricelist\">".concat(rows.map(function (_d) {
                var b = _d.b;
                var _a;
                return "<div class=\"prow2\" data-has=\"".concat(b.estimated_value ? 1 : 0, "\"><span class=\"grow\"><b>").concat(esc(b.name), "</b> ").concat(b.vintage ? "<span class=\"muted\">".concat(b.vintage, "</span>") : "", "<br><small>").concat(esc([b.producer, b.price_updated_at && "prix du " + new Date(b.price_updated_at).toLocaleDateString("fr-FR")].filter(Boolean).join(" \xB7 ")), "</small></span>\n      <a class=\"iconbtn\" href=\"").concat(esc(searchUrl(b)), "\" target=\"_blank\" rel=\"noopener\" title=\"Chercher le prix\">Prix</a>").concat(b.vivino_url ? "<a class=\"iconbtn\" href=\"".concat(esc(b.vivino_url), "\" target=\"_blank\" rel=\"noopener\" title=\"Page Vivino\">Vivino</a>") : "", "<a class=\"iconbtn\" href=\"").concat(esc("https://www.wine-searcher.com/find/" + encodeURIComponent([b.producer, b.name].filter(Boolean).join(" ").toLowerCase()).replace(/%20/g, "+") + (b.vintage ? "/" + b.vintage : "")), "\" target=\"_blank\" rel=\"noopener\" title=\"Wine-Searcher\">WS</a>\n      <input type=\"number\" min=\"0\" step=\"0.5\" inputmode=\"decimal\" data-k=\"").concat(esc(priceKey(b)), "\" value=\"").concat((_a = b.estimated_value) != null ? _a : "", "\" placeholder=\"\u2014\" aria-label=\"Prix\"><span>\u20AC</span></div>");
            }).join(""), "</div>\n    <p id=\"pstat\" class=\"muted small\"></p><div class=\"formactions wrap\"><button class=\"btn ghost\" data-close>Annuler</button><button class=\"btn\" id=\"vivPrices\">Chercher les prix (Vivino, Wine-Searcher)</button><span class=\"grow\"></span><button class=\"btn primary\" id=\"savePrices\">Enregistrer les prix</button></div></div>"), {
                wide: true,
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    $("#onlyMissing", root).onchange = function (e) { return $$(".prow2", root).forEach(function (r) { return r.classList.toggle("hidden", e.target.checked && r.dataset.has === "1"); }); };
                    $("#vivPrices", root).onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var btn, st, only, todo, ok, fail, last, src, i, part, _d, data, error, _loop_9, _e, _f, r, x_6, cnt_1;
                        var e_34, _g;
                        return __generator(this, function (_h) {
                            switch (_h.label) {
                                case 0:
                                    btn = e.target, st = $("#pstat", root), only = $("#onlyMissing", root).checked;
                                    todo = __spreadArray([], __read(groups.entries()), false).filter(function (_d) {
                                        var _e = __read(_d, 2), k = _e[0], g = _e[1];
                                        return !only || !g.b.estimated_value;
                                    });
                                    btn.disabled = true;
                                    ok = 0, fail = 0, last = "";
                                    src = {};
                                    i = 0;
                                    _h.label = 1;
                                case 1:
                                    if (!(i < todo.length)) return [3 /*break*/, 6];
                                    part = todo.slice(i, i + 3);
                                    st.textContent = "Recherche sur Vivino puis Wine-Searcher\u2026 ".concat(Math.min(i + 3, todo.length), " / ").concat(todo.length);
                                    _h.label = 2;
                                case 2:
                                    _h.trys.push([2, 4, , 5]);
                                    return [4 /*yield*/, Promise.race([db.store.sb.functions.invoke(window.FN_LABELS || "wine-labels", { body: { prices: part.map(function (_d) {
                                                        var _e = __read(_d, 2), k = _e[0], g = _e[1];
                                                        return ({ key: k, vintage: g.b.vintage ? String(g.b.vintage) : void 0, url: g.b.vivino_url || void 0, query: [g.b.producer, g.b.name, g.b.vintage].filter(Boolean).join(" ") });
                                                    }) } }), new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("pas de r\xE9ponse en 40 s")); }, 4e4); })])];
                                case 3:
                                    _d = _h.sent(), data = _d.data, error = _d.error;
                                    if (error)
                                        throw new Error(error.message || "erreur");
                                    _loop_9 = function (r) {
                                        if (r.ok) {
                                            var inp = $$("input[data-k]", root).find(function (x) { return x.dataset.k === r.key; });
                                            if (inp) {
                                                inp.value = r.price;
                                                inp.classList.add("found");
                                            }
                                            ok++;
                                            src[r.source || "Vivino"] = (src[r.source || "Vivino"] || 0) + 1;
                                        }
                                        else {
                                            fail++;
                                            last = r.error || last;
                                        }
                                    };
                                    try {
                                        for (_e = (e_34 = void 0, __values(data && data.results || [])), _f = _e.next(); !_f.done; _f = _e.next()) {
                                            r = _f.value;
                                            _loop_9(r);
                                        }
                                    }
                                    catch (e_34_1) { e_34 = { error: e_34_1 }; }
                                    finally {
                                        try {
                                            if (_f && !_f.done && (_g = _e.return)) _g.call(_e);
                                        }
                                        finally { if (e_34) throw e_34.error; }
                                    }
                                    return [3 /*break*/, 5];
                                case 4:
                                    x_6 = _h.sent();
                                    fail += part.length;
                                    last = x_6.message || String(x_6);
                                    return [3 /*break*/, 5];
                                case 5:
                                    i += 3;
                                    return [3 /*break*/, 1];
                                case 6:
                                    btn.disabled = false;
                                    {
                                        cnt_1 = {};
                                        $$("input.found", root).forEach(function (x) {
                                            cnt_1[x.value] = (cnt_1[x.value] || 0) + 1;
                                        });
                                        $$("input.found", root).forEach(function (x) {
                                            if (cnt_1[x.value] >= 4) {
                                                x.value = "";
                                                x.classList.remove("found");
                                                ok--;
                                                fail++;
                                            }
                                        });
                                    }
                                    st.textContent = "".concat(ok, " prix trouv\u00E9").concat(ok > 1 ? "s" : "", " (").concat(Object.keys(src).map(function (k) { return src[k] + " " + k; }).join(", ") || "aucun", ")").concat(fail ? ", ".concat(fail, " introuvable").concat(fail > 1 ? "s" : "").concat(last ? " (" + last.slice(0, 90) + ")" : "") : "", ". V\u00E9rifiez puis cliquez sur \u00AB Enregistrer les prix \u00BB.");
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    $("#savePrices", root).onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var n, _d, _e, inp, g, val, _f, _g, id, e_35_1, e_36_1, err_14;
                        var e_36, _h, e_35, _j;
                        return __generator(this, function (_k) {
                            switch (_k.label) {
                                case 0:
                                    e.target.disabled = true;
                                    n = 0;
                                    _k.label = 1;
                                case 1:
                                    _k.trys.push([1, 17, , 18]);
                                    _k.label = 2;
                                case 2:
                                    _k.trys.push([2, 14, 15, 16]);
                                    _d = __values($$("input[data-k]", root)), _e = _d.next();
                                    _k.label = 3;
                                case 3:
                                    if (!!_e.done) return [3 /*break*/, 13];
                                    inp = _e.value;
                                    g = groups.get(inp.dataset.k), val = inp.value === "" ? null : Number(inp.value);
                                    if (Number(g.b.estimated_value || 0) === Number(val || 0))
                                        return [3 /*break*/, 12];
                                    _k.label = 4;
                                case 4:
                                    _k.trys.push([4, 9, 10, 11]);
                                    _f = (e_35 = void 0, __values(g.ids)), _g = _f.next();
                                    _k.label = 5;
                                case 5:
                                    if (!!_g.done) return [3 /*break*/, 8];
                                    id = _g.value;
                                    return [4 /*yield*/, db.patch("cellar_items", id, { estimated_value: val, price_source: val ? "manual" : null, price_updated_at: ( /* @__PURE__ */new Date()).toISOString() })];
                                case 6:
                                    _k.sent();
                                    _k.label = 7;
                                case 7:
                                    _g = _f.next();
                                    return [3 /*break*/, 5];
                                case 8: return [3 /*break*/, 11];
                                case 9:
                                    e_35_1 = _k.sent();
                                    e_35 = { error: e_35_1 };
                                    return [3 /*break*/, 11];
                                case 10:
                                    try {
                                        if (_g && !_g.done && (_j = _f.return)) _j.call(_f);
                                    }
                                    finally { if (e_35) throw e_35.error; }
                                    return [7 /*endfinally*/];
                                case 11:
                                    n++;
                                    _k.label = 12;
                                case 12:
                                    _e = _d.next();
                                    return [3 /*break*/, 3];
                                case 13: return [3 /*break*/, 16];
                                case 14:
                                    e_36_1 = _k.sent();
                                    e_36 = { error: e_36_1 };
                                    return [3 /*break*/, 16];
                                case 15:
                                    try {
                                        if (_e && !_e.done && (_h = _d.return)) _h.call(_d);
                                    }
                                    finally { if (e_36) throw e_36.error; }
                                    return [7 /*endfinally*/];
                                case 16:
                                    closeModal();
                                    toast(n ? "".concat(n, " prix enregistr\u00E9").concat(n > 1 ? "s" : "", " \u2014 synchronis\u00E9") : "Aucun changement");
                                    return [3 /*break*/, 18];
                                case 17:
                                    err_14 = _k.sent();
                                    toast(err_14.message, "err");
                                    e.target.disabled = false;
                                    return [3 /*break*/, 18];
                                case 18: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        function bind(root, rerender) {
            var _this = this;
            var by = function (id) { return items().find(function (b) { return b.id === id; }); };
            var rs = $("#rsort", root);
            if (rs)
                rs.onchange = function () {
                    recapSort = rs.value;
                    rerender();
                };
            var rf = $("#rfilter", root);
            if (rf)
                rf.onchange = function () {
                    recapFilter = rf.value;
                    rerender();
                };
            var rp = $("#rprint", root);
            if (rp)
                rp.onclick = function () { return window.print(); };
            $$(".rtable tr[data-id]", root).forEach(function (tr) {
                tr.style.cursor = "pointer";
                tr.onclick = function () {
                    var b = items().find(function (x) { return x.id === tr.dataset.id; });
                    if (b)
                        detail(b);
                };
            });
            $("#cseg", root).onclick = function (e) {
                var _a;
                var v = (_a = e.target.closest("[data-v]")) == null ? void 0 : _a.dataset.v;
                if (v) {
                    view = v;
                    rerender();
                }
            };
            root.onclick = function (e) {
                var slot = e.target.closest("[data-slot]");
                if (slot) {
                    var n_1 = +slot.dataset.slot, b = inCave().find(function (x) { return x.slot === n_1; });
                    return b ? detail(b) : pickSlot(n_1);
                }
                var row = e.target.closest(".bottle");
                if (row)
                    return detail(by(row.dataset.id));
                var add = e.target.closest("[data-add]");
                if (add)
                    return editBottle({}, { location_kind: add.dataset.add });
            };
            root.onkeydown = function (e) {
                var _a;
                if ((e.key === "Enter" || e.key === " ") && ((_a = e.target.dataset) == null ? void 0 : _a.slot)) {
                    e.preventDefault();
                    e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
                }
            };
            $("#priceBtn", root).onclick = priceSheet;
            $("#vivSync", root).onclick = vivinoSync;
            $("#scanBtn", root).onclick = function () { return editBottle({}, { location_kind: view === "placard" || view === "exterieur" ? view : "cave" }, { scan: true }); };
            $("#labelBtn", root).onclick = labelsSheet;
            $("#cocktailBtn", root).onclick = function () {
                var spirits = items().map(spiritOf).filter(Boolean);
                openIdea(function () { return randomCocktail({ ingredient: spirits.length ? pick(spirits) : null }); }, { title: "Un cocktail pour ce soir" });
            };
            var imp = $("#impCellar", root);
            if (imp)
                imp.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var n, e_37;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                imp.disabled = true;
                                imp.textContent = "Import en cours\u2026";
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, importCellar()];
                            case 2:
                                n = _d.sent();
                                toast("".concat(n, " lignes import\u00E9es"));
                                return [3 /*break*/, 4];
                            case 3:
                                e_37 = _d.sent();
                                toast(e_37.message, "err");
                                imp.disabled = false;
                                return [3 /*break*/, 4];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
            var q = $("#cq", root);
            if (q)
                q.oninput = function () {
                    query = q.value;
                    $("#clist", root).innerHTML = listHTML();
                };
            var t = $("#ctype", root);
            if (t)
                t.onchange = function () {
                    typeFilter = t.value;
                    rerender();
                };
        }
        return { TYPES: TYPES, html: html, editBottle: editBottle, bind: bind };
    })();
    __m.menus = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, formDialog = _d.formDialog, ymd = _d.ymd, parseYmd = _d.parseYmd, addDays = _d.addDays, weekStartSaturday = _d.weekStartSaturday, fmtLong = _d.fmtLong, fmtShort = _d.fmtShort, shuffle = _d.shuffle, pick = _d.pick, DAYS = _d.DAYS, guessShop = _d.guessShop;
        var db = __m.db;
        var _e = __m.ext, marmitonMeal = _e.marmitonMeal, translateIdea = _e.translateIdea;
        var _f = __m.shopping, addIngredients = _f.addIngredients, scaleIngredients = _f.scaleIngredients;
        var _g = __m.season, scoreRecipe = _g.scoreRecipe, seasonalNames = _g.seasonalNames, MONTHS = _g.MONTHS;
        var openRecipe = __m.recipes.openRecipe;
        var winePairModal = __m.pairing.winePairModal;
        var _h = __m.ideas, openIdea = _h.openIdea, saveIdeaAsRecipe = _h.saveIdeaAsRecipe, ratingHTML = _h.ratingHTML;
        var today = /* @__PURE__ */ new Date();
        var weekStart = weekStartSaturday(today.getDay() === 5 ? addDays(today, 1) : today);
        var plans = function () { return db.store.t.meal_plans; };
        var recipes = function () { return db.store.t.recipes; };
        var recipeById = function (id) { return recipes().find(function (r) { return r.id === id; }); };
        var TYPE_LABEL = { midi: "D\xE9jeuner", soir: "D\xEEner" };
        var weekDays = function (ws) { return Array.from({ length: 7 }, function (_, i) { return addDays(ws, i); }); };
        var typesOf = function (d) { return d.getDay() === 6 || d.getDay() === 0 ? ["midi", "soir"] : ["soir"]; };
        var planAt = function (date, type) { return plans().find(function (p) { return p.meal_date === date && p.meal_type === type; }); };
        function mealCell(d, type) {
            var _a;
            var p = planAt(ymd(d), type), r = (p == null ? void 0 : p.recipe_id) ? recipeById(p.recipe_id) : null;
            return "<div class=\"meal ".concat(p ? "filled" : "", "\" data-date=\"").concat(ymd(d), "\" data-type=\"").concat(type, "\">\n    <small class=\"mtype\">").concat(TYPE_LABEL[type], "</small>\n    ").concat(p ? "<div class=\"mrow\">".concat((r == null ? void 0 : r.photo_url) ? "<img src=\"".concat(esc(r.photo_url), "\" alt=\"\" loading=\"lazy\">") : "", "<span><b>").concat(esc(p.title || (r == null ? void 0 : r.title) || "Repas"), "</b><small>").concat(p.servings || 3, " pers. \u00B7 <a href=\"#\" data-wine data-wt=\"").concat(esc(p.title || (r == null ? void 0 : r.title) || ""), "\" data-wi=\"").concat(esc((r == null ? void 0 : r.ingredients) || ""), "\">Vin</a></small></span></div>") : (SECOND_EVENING.includes(d.getDay()) && type === "soir" && (((_a = planAt(ymd(addDays(d, -1)), "soir")) == null ? void 0 : _a.servings) || 0) >= 6 ? '<small class="muted">\u21B3 suite du repas de la veille</small>' : "") + '<span class="plus">\uFF0B</span>', "</div>");
        }
        function html() {
            var days = weekDays(weekStart);
            var empty = !days.some(function (d) { return planAt(ymd(d), "soir"); });
            var banner = today.getDay() === 5 && ymd(weekStart) === ymd(weekStartSaturday(addDays(today, 1))) && empty ? "<div class=\"card glass accent\"><b>C\u2019est vendredi !</b> On pr\u00E9pare les menus de la semaine qui commence demain ? <button class=\"btn primary\" data-propose>Proposer les menus</button></div>" : "";
            return "".concat(banner, "<div class=\"bar\"><div class=\"seg\"><button id=\"wprev\" aria-label=\"Semaine pr\u00E9c\u00E9dente\">\u2039</button><button id=\"wnow\">Cette semaine</button><button id=\"wnext\" aria-label=\"Semaine suivante\">\u203A</button></div>\n    <b class=\"weeklabel\">").concat(fmtShort(weekStart), " \u2192 ").concat(fmtShort(addDays(weekStart, 6)), "</b><span class=\"grow\"></span>\n    <button class=\"btn\" id=\"weekShop\">Ajouter les courses de la semaine</button><button class=\"btn\" id=\"toList\">Voir la liste de courses</button><button class=\"btn danger\" id=\"clearPlan\">Supprimer tous les repas</button><button class=\"btn primary\" data-propose>Proposer les menus</button></div>\n  <div class=\"week\">").concat(days.map(function (d) { return "<div class=\"daycard glass ".concat(ymd(d) === ymd(today) ? "today" : "", "\"><h4>").concat(esc(fmtLong(d)), "</h4>").concat(typesOf(d).map(function (t) { return mealCell(d, t); }).join(""), "</div>"); }).join(""), "</div>\n  <p class=\"muted small\">De saison en ").concat(MONTHS[seasonMonth() - 1], " : ").concat(esc(seasonalNames(seasonMonth()).join(", ")), ".</p>\n  <p class=\"muted small\">Un d\u00EEner suffit pour deux soirs : la proposition automatique pr\u00E9voit un repas le dimanche (dimanche + lundi), le mardi (mardi + mercredi) et le jeudi (jeudi + vendredi), pour 6 portions, et un d\u00EEner le samedi. Vous pouvez planifier n\u2019importe quel soir \u00E0 la main en touchant la case. Novembre \u00E0 mars : soupe le dimanche et le lundi soir. Les propositions utilisent d\u2019abord votre carnet, en \u00E9vitant ce que vous avez cuisin\u00E9 ces trois derni\u00E8res semaines.</p>");
        }
        function editSlot(date, type) {
            var _this = this;
            var p = planAt(date, type);
            formDialog({
                title: "".concat(TYPE_LABEL[type], " \u2014 ").concat(fmtLong(parseYmd(date))),
                fields: [
                    { name: "recipe_id", label: "Recette du carnet", type: "select", full: true, options: __spreadArray([["", "\u2014 titre libre \u2014"]], __read(__spreadArray([], __read(recipes()), false).sort(function (a, b) { return a.title.localeCompare(b.title, "fr"); }).map(function (r) { return [r.id, r.title]; })), false) },
                    { name: "title", label: "Ou titre libre", placeholder: "ex. Restaurant, restes, pizza\u2026", full: true },
                    { name: "servings", label: "Portions", type: "number" }
                ],
                values: { recipe_id: (p == null ? void 0 : p.recipe_id) || "", title: (p == null ? void 0 : p.recipe_id) ? "" : p == null ? void 0 : p.title, servings: (p == null ? void 0 : p.servings) || 3 },
                extra: (p == null ? void 0 : p.recipe_id) ? '<p><button type="button" class="btn small" id="openR">Voir la recette</button></p>' : "",
                onMount: function (root) {
                    var b = $("#openR", root);
                    if (b)
                        b.onclick = function () { return openRecipe(p.recipe_id); };
                },
                danger: p ? { label: "Retirer ce repas", confirm: "Retirer ce repas du menu ?", run: function () { return db.del("meal_plans", p.id); } } : null,
                onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                    var r, row;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                r = v.recipe_id ? recipeById(v.recipe_id) : null;
                                row = { recipe_id: (r == null ? void 0 : r.id) || null, title: (r == null ? void 0 : r.title) || v.title, servings: v.servings || 3 };
                                if (!row.title)
                                    throw new Error("Choisissez une recette ou saisissez un titre");
                                if (!p) return [3 /*break*/, 2];
                                return [4 /*yield*/, db.patch("meal_plans", p.id, row)];
                            case 1:
                                _d.sent();
                                return [3 /*break*/, 4];
                            case 2: return [4 /*yield*/, db.add("meal_plans", __spreadProps(__spreadValues({}, row), { meal_date: date, meal_type: type }))];
                            case 3:
                                _d.sent();
                                _d.label = 4;
                            case 4: return [2 /*return*/];
                        }
                    });
                }); }
            });
        }
        var SWEET = /(?:^|[^a-zà-ÿ])(dessert|g[âa]teau|mousse (?:au|aux|de)|tiramisu|cr[èe]me br[ûu]l[ée]e|panna cotta|brownie|cookie|muffin|cupcake|clafoutis|fondant au|moelleux au chocolat|charlotte|pudding|financier|madeleine|[ée]clair|macaron|sorbet|glace|milkshake|smoothie|compote|confiture|pancake|cr[êe]pes? (?:sucr|suzette)|gaufre|beignet|tarte (?:aux|au) (?:pomme|poire|fraise|citron|chocolat|framboise|abricot|noix|praline|myrtille|cerise|banane|mirabelle|prune|rhubarbe|figue|caramel|amande)s?|pain perdu|tarte tatin|cheesecake|forêt noire|baba|pavlova|flan (?:p[âa]tissier|coco|au caramel)|riz au lait|[ée]ponge|brioche|biscuit|sabl[ée]s?|speculoos|nougat|crumble (?:aux|au) (?:pomme|poire|fruits|fraise|rhubarbe))(?![a-zà-ÿ])/i;
        var isDessert = function (x) { return !!x && (/dessert|p[âa]tisserie|g[âa]teau/i.test(String(x.category || "") + " " + String(x.area || "")) || SWEET.test(String(x.title || ""))); };
        var isSoup = function (r) { return /soupe|velout|potage|bouillon/i.test(r.title); };
        var prop = [], propWebN = 2, webError = "";
        function pools() {
            var mine = recipes().filter(function (r) { return !/^cocktail/i.test(r.category || "") && !isDessert(r); });
            var recent = new Set(plans().filter(function (p) { return p.recipe_id && parseYmd(p.meal_date) >= addDays(weekStart, -21) && parseYmd(p.meal_date) < weekStart; }).map(function (p) { return p.recipe_id; }));
            return {
                recent: recent,
                soups: mine.filter(isSoup),
                dinners: mine.filter(function (r) { return (r.category === "Plat" || !r.category) && !isSoup(r); }),
                lunches: mine.filter(function (r) { return ["Brunch", "Ap\xE9ro", "Entr\xE9e"].includes(r.category) || r.category === "Plat" && r.total_minutes && r.total_minutes <= 30 && !isSoup(r); })
            };
        }
        var seasonMonth = function () { return addDays(weekStart, 3).getMonth() + 1; };
        function pickFrom(pool, used, recent) {
            var free = pool.filter(function (r) { return !used.has(r.id); });
            var fresh = free.filter(function (r) { return !recent.has(r.id); });
            var base = fresh.length ? fresh : free;
            if (!base.length)
                return null;
            var m = seasonMonth();
            var w = base.map(function (r) { return Math.max(0.15, 1 + 0.7 * scoreRecipe(r, m).score + (r.favorite ? 0.5 : 0)); });
            var x = Math.random() * w.reduce(function (a, b) { return a + b; }, 0);
            for (var i = 0; i < base.length; i++) {
                x -= w[i];
                if (x <= 0)
                    return base[i];
            }
            return base[base.length - 1];
        }
        var SECOND_EVENING = [1, 3, 5];
        var fromRecipe = function (date, type, r, servings) {
            if (servings === void 0) { servings = 3; }
            return ({ date: date, type: type, servings: servings, covers: servings >= 6 ? 2 : 1, recipe_id: (r == null ? void 0 : r.id) || null, title: (r == null ? void 0 : r.title) || "", photo_url: (r == null ? void 0 : r.photo_url) || null, web: null, seasonal: r ? scoreRecipe(r, seasonMonth()).hits : [] });
        };
        function buildProposal(withWeb) {
            return __awaiter(this, void 0, void 0, function () {
                var _d, recent, soups, dinners, lunches, used, out, winter, soup, _e, _f, d, _g, _h, type, date, dow, pool, r, pref_1, rank_1, soir, midi, targets, i, err_15;
                var e_38, _j, e_39, _k;
                return __generator(this, function (_l) {
                    switch (_l.label) {
                        case 0:
                            _d = pools(), recent = _d.recent, soups = _d.soups, dinners = _d.dinners, lunches = _d.lunches;
                            used = new Set(), out = [];
                            winter = [10, 11, 0, 1, 2].includes(weekStart.getMonth()) || [10, 11, 0, 1, 2].includes(addDays(weekStart, 6).getMonth());
                            soup = winter ? pickFrom(soups, /* @__PURE__ */ new Set(), recent) : null;
                            try {
                                for (_e = __values(weekDays(weekStart)), _f = _e.next(); !_f.done; _f = _e.next()) {
                                    d = _f.value;
                                    try {
                                        for (_g = (e_39 = void 0, __values(typesOf(d))), _h = _g.next(); !_h.done; _h = _g.next()) {
                                            type = _h.value;
                                            date = ymd(d), dow = d.getDay();
                                            if (type === "soir" && SECOND_EVENING.includes(dow))
                                                continue;
                                            if (winter && type === "soir" && dow === 0) {
                                                out.push(soup ? fromRecipe(date, type, soup, 6) : { date: date, type: type, servings: 6, covers: 2, recipe_id: null, title: "Soupe maison", photo_url: null, web: null });
                                                continue;
                                            }
                                            pool = type === "midi" ? lunches.length ? lunches : dinners : dinners;
                                            r = pickFrom(pool, used, recent);
                                            if (r)
                                                used.add(r.id);
                                            out.push(fromRecipe(date, type, r, type === "soir" && dow !== 6 ? 6 : 3));
                                        }
                                    }
                                    catch (e_39_1) { e_39 = { error: e_39_1 }; }
                                    finally {
                                        try {
                                            if (_h && !_h.done && (_k = _g.return)) _k.call(_g);
                                        }
                                        finally { if (e_39) throw e_39.error; }
                                    }
                                }
                            }
                            catch (e_38_1) { e_38 = { error: e_38_1 }; }
                            finally {
                                try {
                                    if (_f && !_f.done && (_j = _e.return)) _j.call(_e);
                                }
                                finally { if (e_38) throw e_38.error; }
                            }
                            webError = "";
                            if (!(withWeb > 0)) return [3 /*break*/, 6];
                            pref_1 = [3, 5, 2, 4, 6, 0, 1], rank_1 = function (e) { return pref_1.indexOf(parseYmd(e.date).getDay()); };
                            soir = out.filter(function (e) { return e.type === "soir" && !(e.recipe_id === null && e.title === "Soupe maison") && !(winter && soup && e.recipe_id === soup.id); }).sort(function (x, y) { return rank_1(x) - rank_1(y); });
                            midi = out.filter(function (e) { return e.type === "midi"; }).sort(function (x, y) { return rank_1(x) - rank_1(y); });
                            targets = soir.concat(midi).slice(0, withWeb);
                            i = 0;
                            _l.label = 1;
                        case 1:
                            if (!(i < targets.length)) return [3 /*break*/, 6];
                            _l.label = 2;
                        case 2:
                            _l.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, setWeb(targets[i], out)];
                        case 3:
                            _l.sent();
                            return [3 /*break*/, 5];
                        case 4:
                            err_15 = _l.sent();
                            console.warn(err_15);
                            webError = err_15.message || String(err_15);
                            return [3 /*break*/, 6];
                        case 5:
                            i++;
                            return [3 /*break*/, 1];
                        case 6: return [2 /*return*/, out];
                    }
                });
            });
        }
        function setWeb(e_40) {
            return __awaiter(this, arguments, void 0, function (e, list) {
                var skip, idea, k, cand, _d;
                if (list === void 0) { list = prop; }
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            skip = list.filter(function (x) { return x.web; }).map(function (x) { return x.web.id; });
                            idea = null;
                            k = 0;
                            _e.label = 1;
                        case 1:
                            if (!(k < 4 && !idea)) return [3 /*break*/, 5];
                            _d = translateIdea;
                            return [4 /*yield*/, marmitonMeal(pick(seasonalNames(( /* @__PURE__ */new Date()).getMonth() + 1)) + (k ? " plat" : ""), skip)];
                        case 2: return [4 /*yield*/, _d.apply(void 0, [_e.sent()])];
                        case 3:
                            cand = _e.sent();
                            if (isDessert(cand)) {
                                skip.push(cand.id);
                                return [3 /*break*/, 4];
                            }
                            idea = cand;
                            _e.label = 4;
                        case 4:
                            k++;
                            return [3 /*break*/, 1];
                        case 5:
                            if (!idea)
                                throw new Error("Marmiton n\u2019a renvoy\xE9 que des desserts, r\xE9essayez.");
                            Object.assign(e, { web: idea, recipe_id: null, title: idea.title, photo_url: idea.photo_url });
                            return [2 /*return*/];
                    }
                });
            });
        }
        var entryRow = function (e, i) {
            var _a;
            return "<div class=\"prow\"><span class=\"pday\">".concat(esc(fmtShort(parseYmd(e.date))), "<small>").concat(TYPE_LABEL[e.type]).concat(e.covers === 2 ? " \xB7 2 soirs" : "", "</small></span>\n  ").concat(e.photo_url ? "<img src=\"".concat(esc(e.photo_url), "\" alt=\"\">") : '<span class="thumb"></span>', "\n  <span class=\"grow\"><b>").concat(esc(e.title || "\u2014 rien de trouv\xE9 \u2014"), "</b>").concat(e.web ? "<small><span class=\"chip\">".concat(e.web.source === "Marmiton" ? "Marmiton" : "id\xE9e internet", "</span>").concat(ratingHTML(e.web), "</small>") : e.recipe_id ? "<small>de votre carnet".concat(((_a = e.seasonal) == null ? void 0 : _a.length) ? " \u00B7 de saison : ".concat(esc(e.seasonal.slice(0, 3).join(", "))) : "", "</small>") : "", "</span>\n  <button class=\"iconbtn\" data-reroll=\"").concat(i, "\" aria-label=\"Autre proposition\">\u21BB</button><button class=\"iconbtn\" data-drop=\"").concat(i, "\" aria-label=\"Retirer\">\u00D7</button></div>");
        };
        function showProposal() {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            openModal("<div class=\"detail\"><h2 class=\"script\">Menus de la semaine</h2><div class=\"loading\"><span class=\"spinner\"></span> Je pr\u00E9pare des propositions\u2026".concat(propWebN ? " (recherche de ".concat(propWebN, " recette").concat(propWebN > 1 ? "s" : "", " sur Marmiton, cela peut prendre un moment)") : "", "</div></div>"), { wide: true });
                            prop = [];
                            return [4 /*yield*/, buildProposal(propWebN)];
                        case 1:
                            prop = _d.sent();
                            paintProposal();
                            return [2 /*return*/];
                    }
                });
            });
        }
        function paintProposal() {
            var _this = this;
            openModal("<div class=\"detail\"><h2 class=\"script\">Menus de la semaine</h2><p class=\"muted\">Du ".concat(esc(fmtShort(weekStart)), " au ").concat(esc(fmtShort(addDays(weekStart, 6))), " Changez ce qui ne vous pla\u00EEt pas avec \u21BB, puis validez.</p>\n    ").concat(prop.map(entryRow).join(""), "\n    <label class=\"field\"><span>Recettes trouv\u00E9es sur Marmiton</span><select id=\"pWebN\">").concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (n) { return "<option value=\"".concat(n, "\" ").concat(n === propWebN ? "selected" : "", ">").concat(n === 0 ? "Aucune (uniquement mon carnet)" : n, "</option>"); }).join(""), "</select></label>\n    ").concat(webError ? "<p class=\"muted small\">Marmiton n\u2019a pas r\u00E9pondu (".concat(esc(webError.slice(0, 120)), ") : le reste vient de votre carnet.</p>") : "", "\n    <label class=\"field check\"><input type=\"checkbox\" id=\"pOver\"> <span>Remplacer les repas d\u00E9j\u00E0 planifi\u00E9s</span></label>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"pShop\" checked> <span>Ajouter les ingr\u00E9dients \u00E0 la liste de courses</span></label>\n    <div class=\"formactions wrap\"><button class=\"btn ghost\" data-close>Annuler</button><span class=\"grow\"></span><button class=\"btn\" id=\"pAgain\">\u21BB Tout r\u00E9g\u00E9n\u00E9rer</button><button class=\"btn primary\" id=\"pOk\">Valider ces menus</button></div></div>"), {
                wide: true,
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    $("#pWebN", root).onchange = function (e) {
                        propWebN = Number(e.target.value);
                        showProposal();
                    };
                    $("#pAgain", root).onclick = showProposal;
                    root.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var rr, dr, en, _d, recent, dinners, lunches, used, r, err_16;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0:
                                    rr = e.target.closest("[data-reroll]"), dr = e.target.closest("[data-drop]");
                                    if (dr) {
                                        prop.splice(+dr.dataset.drop, 1);
                                        return [2 /*return*/, paintProposal()];
                                    }
                                    if (!rr)
                                        return [2 /*return*/];
                                    en = prop[+rr.dataset.reroll];
                                    rr.disabled = true;
                                    _e.label = 1;
                                case 1:
                                    _e.trys.push([1, 5, , 6]);
                                    if (!en.web) return [3 /*break*/, 3];
                                    return [4 /*yield*/, setWeb(en)];
                                case 2:
                                    _e.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    _d = pools(), recent = _d.recent, dinners = _d.dinners, lunches = _d.lunches;
                                    used = new Set(prop.map(function (x) { return x.recipe_id; }).filter(Boolean));
                                    r = pickFrom(en.type === "midi" && lunches.length ? lunches : dinners, used, recent);
                                    if (r)
                                        Object.assign(en, fromRecipe(en.date, en.type, r, en.servings));
                                    _e.label = 4;
                                case 4: return [3 /*break*/, 6];
                                case 5:
                                    err_16 = _e.sent();
                                    toast(err_16.message, "err");
                                    return [3 /*break*/, 6];
                                case 6:
                                    paintProposal();
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    $("#pOk", root).onclick = function (ev) { return __awaiter(_this, void 0, void 0, function () {
                        var err_17;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    ev.target.disabled = true;
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, validateProposal($("#pOver", root).checked, $("#pShop", root).checked)];
                                case 2:
                                    _d.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    err_17 = _d.sent();
                                    toast(err_17.message, "err");
                                    ev.target.disabled = false;
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        function validateProposal(overwrite, shop) {
            return __awaiter(this, void 0, void 0, function () {
                var added, ingredients, rows, prop_1, prop_1_1, e, ex, recipe, _d, e_40_1;
                var e_40, _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            added = 0, ingredients = 0;
                            rows = [];
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 10, 11, 12]);
                            prop_1 = __values(prop), prop_1_1 = prop_1.next();
                            _f.label = 2;
                        case 2:
                            if (!!prop_1_1.done) return [3 /*break*/, 9];
                            e = prop_1_1.value;
                            if (!e.title)
                                return [3 /*break*/, 8];
                            ex = planAt(e.date, e.type);
                            if (ex && !overwrite)
                                return [3 /*break*/, 8];
                            if (!ex) return [3 /*break*/, 4];
                            return [4 /*yield*/, db.del("meal_plans", ex.id)];
                        case 3:
                            _f.sent();
                            _f.label = 4;
                        case 4:
                            recipe = e.recipe_id ? recipeById(e.recipe_id) : null;
                            if (!e.web) return [3 /*break*/, 6];
                            return [4 /*yield*/, saveIdeaAsRecipe(e.web, "Plat")];
                        case 5:
                            recipe = _f.sent();
                            _f.label = 6;
                        case 6:
                            rows.push({ meal_date: e.date, meal_type: e.type, recipe_id: (recipe == null ? void 0 : recipe.id) || null, title: (recipe == null ? void 0 : recipe.title) || e.title, servings: e.servings });
                            if (!(shop && recipe)) return [3 /*break*/, 8];
                            _d = ingredients;
                            return [4 /*yield*/, addIngredients(e.covers === 2 ? __spreadProps(__spreadValues({}, recipe), { ingredients: scaleIngredients(recipe.ingredients, recipe.servings || 4, e.servings) }) : recipe)];
                        case 7:
                            ingredients = _d + _f.sent();
                            _f.label = 8;
                        case 8:
                            prop_1_1 = prop_1.next();
                            return [3 /*break*/, 2];
                        case 9: return [3 /*break*/, 12];
                        case 10:
                            e_40_1 = _f.sent();
                            e_40 = { error: e_40_1 };
                            return [3 /*break*/, 12];
                        case 11:
                            try {
                                if (prop_1_1 && !prop_1_1.done && (_e = prop_1.return)) _e.call(prop_1);
                            }
                            finally { if (e_40) throw e_40.error; }
                            return [7 /*endfinally*/];
                        case 12: return [4 /*yield*/, db.addMany("meal_plans", rows)];
                        case 13:
                            added = (_f.sent()).length;
                            closeModal();
                            toast("".concat(added, " repas planifi\u00E9s").concat(shop ? " \u00B7 ".concat(ingredients, " ingr\u00E9dients ajout\u00E9s aux courses") : ""));
                            return [2 /*return*/];
                    }
                });
            });
        }
        function bind(root, rerender, go) {
            var _this = this;
            $("#toList", root).onclick = function () { return go("courses"); };
            $("#clearPlan", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                var all, err_18;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            all = db.store.t.meal_plans;
                            if (!all.length)
                                return [2 /*return*/, toast("Aucun repas planifi\xE9")];
                            if (!confirm("Supprimer les ".concat(all.length, " repas planifi\u00E9s (toutes les semaines) ? Vos recettes ne sont pas supprim\u00E9es.")))
                                return [2 /*return*/];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, db.delMany("meal_plans", all.map(function (p) { return p.id; }))];
                        case 2:
                            _d.sent();
                            toast("Planning vid\xE9");
                            return [3 /*break*/, 4];
                        case 3:
                            err_18 = _d.sent();
                            toast(err_18.message, "err");
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            }); };
            $("#wprev", root).onclick = function () {
                weekStart = addDays(weekStart, -7);
                rerender();
            };
            $("#wnext", root).onclick = function () {
                weekStart = addDays(weekStart, 7);
                rerender();
            };
            $("#wnow", root).onclick = function () {
                weekStart = weekStartSaturday(today.getDay() === 5 ? addDays(today, 1) : today);
                rerender();
            };
            $$("[data-propose]", root).forEach(function (b) { return b.onclick = function () { return showProposal(); }; });
            $("#weekShop", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                var n, ids, ids_1, ids_1_1, id, r, _d, e_41_1;
                var e_41, _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            n = 0;
                            ids = new Set(weekDays(weekStart).flatMap(function (d) { return plans().filter(function (p) { return p.meal_date === ymd(d) && p.recipe_id; }).map(function (p) { return p.recipe_id; }); }));
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 6, 7, 8]);
                            ids_1 = __values(ids), ids_1_1 = ids_1.next();
                            _f.label = 2;
                        case 2:
                            if (!!ids_1_1.done) return [3 /*break*/, 5];
                            id = ids_1_1.value;
                            r = recipeById(id);
                            if (!r) return [3 /*break*/, 4];
                            _d = n;
                            return [4 /*yield*/, addIngredients(r)];
                        case 3:
                            n = _d + _f.sent();
                            _f.label = 4;
                        case 4:
                            ids_1_1 = ids_1.next();
                            return [3 /*break*/, 2];
                        case 5: return [3 /*break*/, 8];
                        case 6:
                            e_41_1 = _f.sent();
                            e_41 = { error: e_41_1 };
                            return [3 /*break*/, 8];
                        case 7:
                            try {
                                if (ids_1_1 && !ids_1_1.done && (_e = ids_1.return)) _e.call(ids_1);
                            }
                            finally { if (e_41) throw e_41.error; }
                            return [7 /*endfinally*/];
                        case 8:
                            toast(ids.size ? "".concat(n, " ingr\u00E9dient").concat(n > 1 ? "s" : "", " ajout\u00E9").concat(n > 1 ? "s" : "", " \u00E0 la liste de courses") : "Aucune recette planifi\xE9e cette semaine");
                            return [2 /*return*/];
                    }
                });
            }); };
            root.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var m;
                return __generator(this, function (_d) {
                    m = e.target.closest(".meal");
                    if (m)
                        return [2 /*return*/, editSlot(m.dataset.date, m.dataset.type)];
                    return [2 /*return*/];
                });
            }); };
        }
        return { html: html, isDessert: isDessert, bind: bind };
    })();
    __m.courses = (function () {
        var _d = __m.util, $ = _d.$, esc = _d.esc, toast = _d.toast;
        var db = __m.db;
        var _e = __m.shopping, addLines = _e.addLines, itemLabel = _e.itemLabel, tidyList = _e.tidyList;
        function html() {
            var list = __spreadArray([], __read(db.store.t.shopping_items), false).sort(function (a, b) { return (a.shop || "").localeCompare(b.shop || "") || a.name.localeCompare(b.name, "fr"); });
            var shops = __spreadArray([], __read(new Set(list.map(function (i) { return i.shop || "Supermarch\xE9"; }))), false);
            var checked = list.filter(function (i) { return i.checked; }).length;
            return "<div class=\"card glass\"><div class=\"sectionhead\"><h3 class=\"script\">Liste de courses</h3><span><button class=\"btn small\" id=\"reshop\">Ranger la liste (fusion, sans sel/poivre)</button> ".concat(list.length ? '<button class="btn small danger" id="clearAll">Tout supprimer</button> ' : "").concat(checked ? "<button class=\"btn small\" id=\"clearChecked\">Retirer les ".concat(checked, " coch\u00E9s</button>") : "", "</span></div>\n    <form id=\"shopForm\" class=\"inlineform\"><input name=\"name\" placeholder=\"Ajouter un article\u2026\" required><select name=\"shop\"><option>March\u00E9</option><option selected>Supermarch\u00E9</option></select><button class=\"btn primary\">Ajouter</button></form>\n    ").concat(shops.map(function (s) { return "<h4>".concat(s === "March\xE9" ? "" : "", " ").concat(esc(s), "</h4>").concat(list.filter(function (i) { return (i.shop || "Supermarch\xE9") === s; }).map(function (i) { return "<div class=\"shopitem ".concat(i.checked ? "done" : "", "\"><button class=\"tick\" data-check=\"").concat(i.id, "\" aria-label=\"Cocher\">").concat(i.checked ? "\u2713" : "", "</button><span class=\"grow\">").concat(esc(itemLabel(i))).concat(i.recipe_title ? "<small> \u00B7 ".concat(esc(i.recipe_title), "</small>") : "", "</span><button class=\"x\" data-rm=\"").concat(i.id, "\" aria-label=\"Supprimer\">\u00D7</button></div>"); }).join("")); }).join("") || '<div class="empty">La liste est vide.</div>', "</div>");
        }
        var autoDone = false;
        function bind(root, rerender, go) {
            var _this = this;
            if (!autoDone) {
                autoDone = true;
                tidyList({ auto: true }).then(function (r) {
                    if (r.merged)
                        toast("".concat(r.merged, " doublon").concat(r.merged > 1 ? "s" : "", " fusionn\u00E9").concat(r.merged > 1 ? "s" : "", " dans la liste"));
                }).catch(function () {
                });
            }
            root.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var c, it, x, r, t, _d, _e, i, e_42_1;
                var e_42, _f;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            c = e.target.closest("[data-check]");
                            if (c) {
                                it = db.store.t.shopping_items.find(function (i) { return i.id === c.dataset.check; });
                                return [2 /*return*/, db.patch("shopping_items", it.id, { checked: !it.checked })];
                            }
                            x = e.target.closest("[data-rm]");
                            if (x)
                                return [2 /*return*/, db.del("shopping_items", x.dataset.rm)];
                            if (!(e.target.id === "reshop")) return [3 /*break*/, 2];
                            return [4 /*yield*/, tidyList()];
                        case 1:
                            r = _g.sent();
                            t = [];
                            if (r.removed)
                                t.push("".concat(r.removed, " sel/poivre/eau retir\u00E9").concat(r.removed > 1 ? "s" : ""));
                            if (r.merged)
                                t.push("".concat(r.merged, " doublon").concat(r.merged > 1 ? "s" : "", " fusionn\u00E9").concat(r.merged > 1 ? "s" : ""));
                            if (r.moved)
                                t.push("".concat(r.moved, " reclass\u00E9").concat(r.moved > 1 ? "s" : ""));
                            return [2 /*return*/, toast(t.length ? t.join(" \xB7 ") : "La liste est d\xE9j\xE0 bien rang\xE9e")];
                        case 2:
                            if (!(e.target.id === "clearAll")) return [3 /*break*/, 5];
                            if (!confirm("Supprimer les ".concat(db.store.t.shopping_items.length, " articles de la liste de courses ?"))) return [3 /*break*/, 4];
                            return [4 /*yield*/, db.delMany("shopping_items", db.store.t.shopping_items.map(function (i) { return i.id; }))];
                        case 3:
                            _g.sent();
                            toast("Liste de courses vid\xE9e");
                            _g.label = 4;
                        case 4: return [2 /*return*/];
                        case 5:
                            if (!(e.target.id === "clearChecked")) return [3 /*break*/, 13];
                            _g.label = 6;
                        case 6:
                            _g.trys.push([6, 11, 12, 13]);
                            _d = __values(db.store.t.shopping_items.filter(function (i2) { return i2.checked; })), _e = _d.next();
                            _g.label = 7;
                        case 7:
                            if (!!_e.done) return [3 /*break*/, 10];
                            i = _e.value;
                            return [4 /*yield*/, db.del("shopping_items", i.id)];
                        case 8:
                            _g.sent();
                            _g.label = 9;
                        case 9:
                            _e = _d.next();
                            return [3 /*break*/, 7];
                        case 10: return [3 /*break*/, 13];
                        case 11:
                            e_42_1 = _g.sent();
                            e_42 = { error: e_42_1 };
                            return [3 /*break*/, 13];
                        case 12:
                            try {
                                if (_e && !_e.done && (_f = _d.return)) _f.call(_d);
                            }
                            finally { if (e_42) throw e_42.error; }
                            return [7 /*endfinally*/];
                        case 13: return [2 /*return*/];
                    }
                });
            }); };
            $("#shopForm", root).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var f, txt;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            e.preventDefault();
                            f = e.target;
                            txt = f.elements.name.value.trim();
                            if (!txt) return [3 /*break*/, 2];
                            return [4 /*yield*/, addLines([txt], null, { dropSaltPepper: false, shop: f.elements.shop.value })];
                        case 1:
                            _d.sent();
                            _d.label = 2;
                        case 2:
                            f.reset();
                            f.elements.name.focus();
                            return [2 /*return*/];
                    }
                });
            }); };
        }
        return { html: html, bind: bind };
    })();
    __m.ics = (function () {
        var db = __m.db;
        var CAL_KEY = "family-calendars", DATA_KEY = "family-cal-data";
        var COLORS = ["#7b61c9", "#2a9d8f", "#e07a5f", "#3d85c6", "#c9a227", "#c2528b"];
        var jget = function (k) {
            try {
                return JSON.parse(localStorage.getItem(k));
            }
            catch (e) {
                return null;
            }
        };
        var jset = function (k, v) {
            try {
                localStorage.setItem(k, JSON.stringify(v));
            }
            catch (e) {
            }
        };
        var dbList = function () { return (db.store.t.family_calendars || []).map(function (c) { return ({ id: c.id, name: c.name, url: c.url, color: c.color || COLORS[0] }); }); };
        var calendars = function () {
            var d = dbList(), seen = {};
            d.forEach(function (c) {
                seen[c.url] = 1;
            });
            return d.concat((jget(CAL_KEY) || []).filter(function (c) { return !seen[normUrl(c.url)]; }));
        };
        function addCalendar(name, url) {
            return __awaiter(this, void 0, void 0, function () {
                var u, n, color, row, e_43, l, c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            u = normUrl(url), n = calendars().length, color = COLORS[n % COLORS.length];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, db.add("family_calendars", { name: name, url: u, color: color })];
                        case 2:
                            row = _d.sent();
                            return [2 /*return*/, { id: row.id, name: name, url: u, color: color }];
                        case 3:
                            e_43 = _d.sent();
                            l = jget(CAL_KEY) || [];
                            c = { id: "c" + Date.now().toString(36), name: name, url: u, color: color };
                            l.push(c);
                            jset(CAL_KEY, l);
                            return [2 /*return*/, c];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        }
        function removeCalendar(id) {
            return __awaiter(this, void 0, void 0, function () {
                var e_44, d;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!(/^c[a-z0-9]+$/.test(id) && (jget(CAL_KEY) || []).some(function (c) { return c.id === id; }))) return [3 /*break*/, 1];
                            jset(CAL_KEY, (jget(CAL_KEY) || []).filter(function (c) { return c.id !== id; }));
                            return [3 /*break*/, 4];
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, db.del("family_calendars", id)];
                        case 2:
                            _d.sent();
                            return [3 /*break*/, 4];
                        case 3:
                            e_44 = _d.sent();
                            return [3 /*break*/, 4];
                        case 4:
                            d = jget(DATA_KEY) || {};
                            delete d[id];
                            jset(DATA_KEY, d);
                            return [2 /*return*/];
                    }
                });
            });
        }
        var migrated = false;
        function migrateLocal() {
            return __awaiter(this, void 0, void 0, function () {
                var loc, have, keep, loc_1, loc_1_1, c, e_45, e_46_1;
                var e_46, _d;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (migrated || !db.store.sb)
                                return [2 /*return*/];
                            migrated = true;
                            loc = jget(CAL_KEY) || [];
                            if (!loc.length)
                                return [2 /*return*/];
                            have = {};
                            dbList().forEach(function (c) {
                                have[c.url] = 1;
                            });
                            keep = [];
                            _e.label = 1;
                        case 1:
                            _e.trys.push([1, 8, 9, 10]);
                            loc_1 = __values(loc), loc_1_1 = loc_1.next();
                            _e.label = 2;
                        case 2:
                            if (!!loc_1_1.done) return [3 /*break*/, 7];
                            c = loc_1_1.value;
                            if (have[normUrl(c.url)])
                                return [3 /*break*/, 6];
                            _e.label = 3;
                        case 3:
                            _e.trys.push([3, 5, , 6]);
                            return [4 /*yield*/, db.add("family_calendars", { name: c.name, url: normUrl(c.url), color: c.color })];
                        case 4:
                            _e.sent();
                            return [3 /*break*/, 6];
                        case 5:
                            e_45 = _e.sent();
                            keep.push(c);
                            return [3 /*break*/, 6];
                        case 6:
                            loc_1_1 = loc_1.next();
                            return [3 /*break*/, 2];
                        case 7: return [3 /*break*/, 10];
                        case 8:
                            e_46_1 = _e.sent();
                            e_46 = { error: e_46_1 };
                            return [3 /*break*/, 10];
                        case 9:
                            try {
                                if (loc_1_1 && !loc_1_1.done && (_d = loc_1.return)) _d.call(loc_1);
                            }
                            finally { if (e_46) throw e_46.error; }
                            return [7 /*endfinally*/];
                        case 10:
                            jset(CAL_KEY, keep);
                            return [2 /*return*/];
                    }
                });
            });
        }
        var normUrl = function (u) { return String(u || "").trim().replace(/^webcal:\/\//i, "https://"); };
        var unfold = function (s) { return s.replace(/\r?\n[ \t]/g, "").split(/\r?\n/); };
        var unesc = function (v) { return String(v || "").replace(/\\n/gi, " ").replace(/\\([,;\\])/g, "$1"); };
        function pDate(val, params) {
            var m = String(val).match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
            if (!m)
                return null;
            var allDay = m[4] === void 0 || /VALUE=DATE(?!-)/i.test(params || "");
            if (allDay)
                return { d: new Date(+m[1], +m[2] - 1, +m[3]), allDay: true };
            return { d: m[7] ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6])) : new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]), allDay: false };
        }
        function parseICS(text) {
            var out = [];
            var cur = null;
            unfold(String(text)).forEach(function (line) {
                if (line === "BEGIN:VEVENT") {
                    cur = { ex: [] };
                    return;
                }
                if (line === "END:VEVENT") {
                    if (cur && cur.start)
                        out.push(cur);
                    cur = null;
                    return;
                }
                if (!cur)
                    return;
                var i = line.indexOf(":");
                if (i < 0)
                    return;
                var head = line.slice(0, i), val = line.slice(i + 1), semi = head.indexOf(";"), name = (semi < 0 ? head : head.slice(0, semi)).toUpperCase(), params = semi < 0 ? "" : head.slice(semi + 1);
                if (name === "SUMMARY")
                    cur.title = unesc(val);
                else if (name === "LOCATION")
                    cur.place = unesc(val);
                else if (name === "UID")
                    cur.uid = val;
                else if (name === "DTSTART") {
                    var p = pDate(val, params);
                    if (p) {
                        cur.start = p.d;
                        cur.allDay = p.allDay;
                    }
                }
                else if (name === "DTEND") {
                    var p = pDate(val, params);
                    if (p)
                        cur.end = p.d;
                }
                else if (name === "RRULE")
                    cur.rrule = val;
                else if (name === "EXDATE")
                    val.split(",").forEach(function (x) {
                        var p = pDate(x, params);
                        if (p)
                            cur.ex.push(p.d.getTime());
                    });
                else if (name === "STATUS" && /CANCELLED/i.test(val))
                    cur.cancelled = true;
            });
            return out.filter(function (e) { return !e.cancelled; });
        }
        var DAYS = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
        function occurrences(e, from, to) {
            var res = [], dur = e.end ? e.end.getTime() - e.start.getTime() : 0;
            var push = function (d) {
                if (e.ex.indexOf(d.getTime()) >= 0)
                    return;
                var end = new Date(d.getTime() + dur);
                if ((dur ? end > from : d >= from) && d < to)
                    res.push({ start: d, end: dur ? end : null });
            };
            if (!e.rrule) {
                push(e.start);
                return res;
            }
            var r = {};
            e.rrule.split(";").forEach(function (p) {
                var kv = p.split("=");
                r[kv[0]] = kv[1];
            });
            var step = Math.max(1, parseInt(r.INTERVAL || "1", 10)), max = r.COUNT ? parseInt(r.COUNT, 10) : 1e9;
            var until = null;
            if (r.UNTIL) {
                var p = pDate(r.UNTIL.replace(/Z$/, ""), "");
                if (p)
                    until = new Date(p.d.getTime() + 86399e3);
            }
            var s = e.start;
            var n = 0, k = 0;
            var hms = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate(), s.getHours(), s.getMinutes(), s.getSeconds()); };
            var _loop_10 = function () {
                var cands = [];
                if (r.FREQ === "DAILY")
                    cands = [new Date(s.getFullYear(), s.getMonth(), s.getDate() + k * step, s.getHours(), s.getMinutes(), s.getSeconds())];
                else if (r.FREQ === "WEEKLY") {
                    var days = r.BYDAY ? r.BYDAY.split(",").map(function (x) { return DAYS[x.slice(-2)]; }).filter(function (x) { return x !== void 0; }) : [s.getDay()];
                    var monday_1 = new Date(s.getFullYear(), s.getMonth(), s.getDate() - (s.getDay() + 6) % 7 + k * 7 * step);
                    cands = days.map(function (wd) { return hms(new Date(monday_1.getFullYear(), monday_1.getMonth(), monday_1.getDate() + (wd + 6) % 7)); }).sort(function (a, b) { return a - b; });
                }
                else if (r.FREQ === "MONTHLY")
                    cands = [new Date(s.getFullYear(), s.getMonth() + k * step, s.getDate(), s.getHours(), s.getMinutes(), s.getSeconds())];
                else if (r.FREQ === "YEARLY")
                    cands = [new Date(s.getFullYear() + k * step, s.getMonth(), s.getDate(), s.getHours(), s.getMinutes(), s.getSeconds())];
                else {
                    push(s);
                    return { value: res };
                }
                var stop = false;
                for (var j = 0; j < cands.length; j++) {
                    var d = cands[j];
                    if (d < s)
                        continue;
                    if (until && d > until) {
                        stop = true;
                        break;
                    }
                    if (++n > max) {
                        stop = true;
                        break;
                    }
                    if (d >= to) {
                        stop = true;
                        break;
                    }
                    push(d);
                }
                if (stop)
                    return "break";
                k++;
            };
            while (k < 4e3) {
                var state_3 = _loop_10();
                if (typeof state_3 === "object")
                    return state_3.value;
                if (state_3 === "break")
                    break;
            }
            return res;
        }
        function expand(events, from, to, cal) {
            var out = [];
            events.forEach(function (e) { return occurrences(e, from, to).forEach(function (o) {
                if (e.allDay && o.end && o.end - o.start > 864e5) {
                    for (var d = new Date(o.start), n = 0; d < o.end && n < 31; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), n++)
                        if (d >= from && d < to)
                            out.push({ title: e.title || "(sans titre)", place: e.place, start: d, end: null, allDay: true, cal: cal });
                }
                else
                    out.push({ title: e.title || "(sans titre)", place: e.place, start: o.start, end: o.end, allDay: e.allDay, cal: cal });
            }); });
            return out;
        }
        function fetchText(url) {
            return __awaiter(this, void 0, void 0, function () {
                var to, r, t, e_47, sb, _d, data, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            to = function (p, ms) { return Promise.race([p, new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("d\xE9lai d\xE9pass\xE9")); }, ms); })]); };
                            _e.label = 1;
                        case 1:
                            _e.trys.push([1, 5, , 6]);
                            return [4 /*yield*/, to(fetch(url), 1e4)];
                        case 2:
                            r = _e.sent();
                            if (!r.ok) return [3 /*break*/, 4];
                            return [4 /*yield*/, r.text()];
                        case 3:
                            t = _e.sent();
                            if (/BEGIN:VCALENDAR/.test(t))
                                return [2 /*return*/, t];
                            _e.label = 4;
                        case 4: return [3 /*break*/, 6];
                        case 5:
                            e_47 = _e.sent();
                            return [3 /*break*/, 6];
                        case 6:
                            sb = db.store.sb;
                            if (!sb)
                                throw new Error("Failed to fetch");
                            return [4 /*yield*/, to(sb.functions.invoke(window.FN_LABELS || "wine-labels", { body: { ics: url } }), 25e3)];
                        case 7:
                            _d = _e.sent(), data = _d.data, error = _d.error;
                            if (error || !data || data.error || !data.text)
                                throw new Error("lecture impossible (" + (error && error.message || data && data.error || "vide") + ") : mettez \xE0 jour la fonction " + (window.FN_LABELS || "wine-labels"));
                            return [2 /*return*/, data.text];
                    }
                });
            });
        }
        function refreshAll(force) {
            return __awaiter(this, void 0, void 0, function () {
                var list, data, changed, list_1, list_1_1, c, old, text, evs, err_19, e_48_1;
                var e_48, _d;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0: return [4 /*yield*/, migrateLocal()];
                        case 1:
                            _e.sent();
                            list = calendars(), data = jget(DATA_KEY) || {};
                            changed = false;
                            _e.label = 2;
                        case 2:
                            _e.trys.push([2, 9, 10, 11]);
                            list_1 = __values(list), list_1_1 = list_1.next();
                            _e.label = 3;
                        case 3:
                            if (!!list_1_1.done) return [3 /*break*/, 8];
                            c = list_1_1.value;
                            old = data[c.id];
                            if (!force && old && Date.now() - old.at < 30 * 60 * 1e3)
                                return [3 /*break*/, 7];
                            _e.label = 4;
                        case 4:
                            _e.trys.push([4, 6, , 7]);
                            return [4 /*yield*/, fetchText(c.url)];
                        case 5:
                            text = _e.sent(), evs = parseICS(text);
                            data[c.id] = { at: Date.now(), events: evs.map(function (e) { return ({ t: e.title, p: e.place, s: e.start.getTime(), e: e.end ? e.end.getTime() : null, a: e.allDay, r: e.rrule, x: e.ex }); }) };
                            changed = true;
                            return [3 /*break*/, 7];
                        case 6:
                            err_19 = _e.sent();
                            data[c.id] = { at: Date.now(), events: old ? old.events : [], error: err_19.message };
                            changed = true;
                            return [3 /*break*/, 7];
                        case 7:
                            list_1_1 = list_1.next();
                            return [3 /*break*/, 3];
                        case 8: return [3 /*break*/, 11];
                        case 9:
                            e_48_1 = _e.sent();
                            e_48 = { error: e_48_1 };
                            return [3 /*break*/, 11];
                        case 10:
                            try {
                                if (list_1_1 && !list_1_1.done && (_d = list_1.return)) _d.call(list_1);
                            }
                            finally { if (e_48) throw e_48.error; }
                            return [7 /*endfinally*/];
                        case 11:
                            jset(DATA_KEY, data);
                            return [2 /*return*/, changed];
                    }
                });
            });
        }
        var calError = function (id) {
            var d = (jget(DATA_KEY) || {})[id];
            return d && d.error || "";
        };
        function externalEvents(from, to) {
            var data = jget(DATA_KEY) || {}, out = [];
            calendars().forEach(function (c) {
                var d = data[c.id];
                if (!d)
                    return;
                var evs = d.events.map(function (x) { return ({ title: x.t, place: x.p, start: new Date(x.s), end: x.e ? new Date(x.e) : null, allDay: x.a, rrule: x.r, ex: x.x || [] }); });
                expand(evs, from, to, c).forEach(function (o) { return out.push(o); });
            });
            return out;
        }
        return { COLORS: COLORS, calendars: calendars, addCalendar: addCalendar, removeCalendar: removeCalendar, migrateLocal: migrateLocal, normUrl: normUrl, unfold: unfold, unesc: unesc, pDate: pDate, parseICS: parseICS, expand: expand, fetchText: fetchText, refreshAll: refreshAll, calError: calError, externalEvents: externalEvents };
    })();
    __m.news = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, ymd = _d.ymd, addDays = _d.addDays;
        var API = "https://api.rss2json.com/v1/api.json?count=12&rss_url=";
        var FEEDS = {
            "\xC0 la une": ["https://www.francetvinfo.fr/titres.rss", "https://www.lemonde.fr/rss/une.xml"],
            "Politique": ["https://www.francetvinfo.fr/politique.rss"],
            "Monde": ["https://www.francetvinfo.fr/monde.rss"],
            "\xC9conomie": ["https://www.francetvinfo.fr/economie.rss"],
            "Sport": ["https://www.francetvinfo.fr/sports.rss"],
            "Culture": ["https://www.francetvinfo.fr/culture.rss"]
        };
        var KEY = "family-news";
        var sec = "\xC0 la une", loading = false, error = "", mem = null, reading = -1, paused = false, queue = [];
        var slotOf = function (d) {
            var h = d.getHours();
            return h >= 18 ? ymd(d) + "-18" : h >= 6 ? ymd(d) + "-06" : ymd(addDays(d, -1)) + "-18";
        };
        var read = function () {
            try {
                return JSON.parse(localStorage.getItem(KEY)) || mem;
            }
            catch (e) {
                return mem;
            }
        };
        var write = function (v) {
            mem = v;
            try {
                localStorage.setItem(KEY, JSON.stringify(v));
            }
            catch (e) {
            }
        };
        var dec = function (s) {
            var t = document.createElement("textarea");
            t.innerHTML = s;
            return t.value;
        };
        var clean = function (s) { return dec(String(s || "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").replace(/\s*(Lire la suite|Lire l’article|Read more|\[…\]|\.\.\.)\s*$/i, "").trim(); };
        var blurb = function (desc, title) {
            var t = clean(desc);
            if (!t || t === title)
                return "";
            if (t.length > 240) {
                var cut = t.slice(0, 240), i = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(" "));
                t = cut.slice(0, i > 120 ? i : 240).replace(/[,;:]$/, "") + (cut.lastIndexOf(". ") > 120 ? "." : "\u2026");
            }
            return t;
        };
        var timeout = function (p, ms) { return Promise.race([p, new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("d\xE9lai d\xE9pass\xE9")); }, ms); })]); };
        function getFeed(url) {
            return __awaiter(this, void 0, void 0, function () {
                var r, j, src;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0: return [4 /*yield*/, timeout(fetch(API + encodeURIComponent(url)), 12e3)];
                        case 1:
                            r = _d.sent();
                            if (!r.ok)
                                throw new Error("service de flux " + r.status);
                            return [4 /*yield*/, r.json()];
                        case 2:
                            j = _d.sent();
                            if (j.status && j.status !== "ok")
                                throw new Error(j.message || "flux indisponible");
                            src = /lemonde/.test(url) ? "Le Monde" : "France Info";
                            return [2 /*return*/, (j.items || []).map(function (i) { return ({ title: clean(i.title), text: blurb(i.description || i.content, clean(i.title)), link: i.link, date: i.pubDate, src: src, img: i.thumbnail || i.enclosure && i.enclosure.link || "" }); }).filter(function (i) { return i.title; })];
                    }
                });
            });
        }
        function build() {
            return __awaiter(this, void 0, void 0, function () {
                var out, ok, last;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            out = {};
                            ok = 0, last = "";
                            return [4 /*yield*/, Promise.all(Object.entries(FEEDS).map(function (_d) { return __awaiter(_this, [_d], void 0, function (_e) {
                                    var lists, seen, items, _loop_11, out_k_1, inc_1, k, state_4;
                                    var _f = __read(_e, 2), name = _f[0], urls = _f[1];
                                    return __generator(this, function (_g) {
                                        switch (_g.label) {
                                            case 0: return [4 /*yield*/, Promise.all(urls.map(function (u) { return getFeed(u).catch(function (e) {
                                                    last = e.message;
                                                    return [];
                                                }); }))];
                                            case 1:
                                                lists = (_g.sent()).filter(function (l) { return l.length; });
                                                seen = {}, items = [];
                                                _loop_11 = function (k) {
                                                    if (inc_1)
                                                        k++;
                                                    else
                                                        inc_1 = true;
                                                    if (!(items.length < (name === "\xC0 la une" ? 8 : 5) && lists.some(function (l) { return k < l.length; })))
                                                        return out_k_1 = k, "break";
                                                    lists.forEach(function (l) {
                                                        var i = l[k];
                                                        if (i && !seen[i.title.toLowerCase()] && items.length < (name === "\xC0 la une" ? 8 : 5)) {
                                                            seen[i.title.toLowerCase()] = 1;
                                                            items.push(i);
                                                        }
                                                    });
                                                    out_k_1 = k;
                                                };
                                                inc_1 = false;
                                                for (k = 0;;) {
                                                    state_4 = _loop_11(k);
                                                    k = out_k_1;
                                                    if (state_4 === "break")
                                                        break;
                                                }
                                                if (items.length) {
                                                    out[name] = items;
                                                    ok++;
                                                }
                                                return [2 /*return*/];
                                        }
                                    });
                                }); }))];
                        case 1:
                            _d.sent();
                            if (!ok)
                                throw new Error(last || "aucun flux disponible");
                            return [2 /*return*/, out];
                    }
                });
            });
        }
        var liveItems = [], liveAt = 0;
        var URGENT = /(urgent|en direct|\bdirect\b|alerte|flash|dernière minute|breaking|attentat|séisme|tempête|vigilance)/i;
        var ageMin = function (d) {
            var m = String(d || "").match(/^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/);
            return m ? (Date.now() - Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5])) / 6e4 : 99999;
        };
        var isUrgent = function (i) { return URGENT.test(i.title + " " + (i.text || "")) && ageMin(i.date) <= 240; };
        var liveCache = function () { return liveItems; };
        function live(force) {
            return __awaiter(this, void 0, void 0, function () {
                var l, e_49, c;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!force && liveItems.length && Date.now() - liveAt < 4 * 60 * 1e3)
                                return [2 /*return*/, liveItems];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, getFeed(FEEDS["\xC0 la une"][0])];
                        case 2:
                            l = _d.sent();
                            if (l.length) {
                                liveItems = l.slice(0, 10);
                                liveAt = Date.now();
                            }
                            return [3 /*break*/, 4];
                        case 3:
                            e_49 = _d.sent();
                            if (!liveItems.length) {
                                c = read();
                                liveItems = c && c.sections && c.sections["\xC0 la une"] || [];
                            }
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/, liveItems];
                    }
                });
            });
        }
        function refresh(force) {
            return __awaiter(this, void 0, void 0, function () {
                var now, c, _d, e_50;
                var _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            now = new Date(), c = read();
                            if (loading || !force && c && c.slot === slotOf(now))
                                return [2 /*return*/, false];
                            loading = true;
                            error = "";
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 3, 4, 5]);
                            _d = write;
                            _e = { slot: slotOf(now), at: now.toISOString() };
                            return [4 /*yield*/, build()];
                        case 2:
                            _d.apply(void 0, [(_e.sections = _f.sent(), _e)]);
                            return [2 /*return*/, true];
                        case 3:
                            e_50 = _f.sent();
                            error = e_50.message || "erreur";
                            return [2 /*return*/, false];
                        case 4:
                            loading = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        var tts = function () { return typeof window !== "undefined" && window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null; };
        function stopReading() {
            queue = [];
            reading = -1;
            paused = false;
            var s = tts();
            if (s)
                try {
                    s.cancel();
                }
                catch (e) {
                }
        }
        function frVoice() {
            var s = tts();
            var v = s && s.getVoices && s.getVoices() || [];
            return v.find(function (x) { return /^fr[-_]FR/i.test(x.lang) && /(thomas|amelie|audrey|marie|google)/i.test(x.name); }) || v.find(function (x) { return /^fr[-_]FR/i.test(x.lang); }) || v.find(function (x) { return /^fr/i.test(x.lang); }) || null;
        }
        function speakQueue(parts, onStep) {
            var s = tts();
            if (!s)
                return toast("La lecture vocale n\u2019est pas disponible sur cet appareil", "err");
            stopReading();
            queue = parts.slice();
            var next = function () {
                if (!queue.length) {
                    reading = -1;
                    onStep(-1);
                    return;
                }
                var p = queue.shift();
                reading = p.idx;
                onStep(p.idx);
                var u = new window.SpeechSynthesisUtterance(p.text);
                u.lang = "fr-FR";
                u.rate = 1;
                var v = frVoice();
                if (v)
                    u.voice = v;
                u.onend = next;
                u.onerror = function () {
                    reading = -1;
                    onStep(-1);
                };
                s.speak(u);
            };
            next();
        }
        var longDate = function (d) {
            var t = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
            return t;
        };
        function scriptFor(c) {
            var parts = [], when = new Date(c.at);
            parts.push({ idx: -1, text: "Voici l\u2019actualit\u00E9 du ".concat(longDate(when), ", \u00E9dition de ").concat(when.getHours() >= 18 || when.getHours() < 6 ? "dix-huit" : "six", " heures.") });
            (c.sections["\xC0 la une"] || []).slice(0, 6).forEach(function (i, k) { return parts.push({ idx: k, text: "".concat(i.title, ". ").concat(i.text || "") }); });
            Object.entries(c.sections).filter(function (_d) {
                var _e = __read(_d, 1), k = _e[0];
                return k !== "\xC0 la une";
            }).forEach(function (_d) {
                var _e = __read(_d, 2), k = _e[0], items = _e[1];
                parts.push({ idx: -1, text: k + "." });
                items.slice(0, 3).forEach(function (i) { return parts.push({ idx: -1, text: i.title + "." }); });
            });
            parts.push({ idx: -1, text: "C\u2019\xE9tait l\u2019essentiel de l\u2019actualit\xE9." });
            return parts;
        }
        var ago = function (iso) {
            var m = Math.round((Date.now() - new Date(iso)) / 6e4);
            return m < 1 ? "\xE0 l\u2019instant" : m < 60 ? "il y a ".concat(m, " min") : m < 1440 ? "il y a ".concat(Math.round(m / 60), " h") : new Date(iso).toLocaleDateString("fr-FR");
        };
        var RADIOS = [
            ["franceinfo", "France Info", "https://icecast.radiofrance.fr/franceinfo-midfi.mp3", "https://www.franceinfo.fr/en-direct/radio.html", "news"],
            ["franceinter", "France Inter", "https://icecast.radiofrance.fr/franceinter-midfi.mp3", "https://www.radiofrance.fr/franceinter", "news"],
            ["mradio", "M Radio", "https://mfm.ice.infomaniak.ch/mfm-128.mp3", "https://www.mradio.fr/", "music"],
            ["rfm", "RFM", "https://rfm.lmn.fm/rfm.mp3", "https://rfm.fr/", "music"],
            ["nostalgie", "Nostalgie", "https://streaming.nrjaudio.fm/oug7girb92oc", "https://www.nostalgie.fr/", "music"],
            ["cheriefm", "Ch\xE9rie FM", "https://streaming.nrjaudio.fm/ou2n2epw5hs7", "https://www.cheriefm.fr/", "music"]
        ];
        var HLS = { franceinfo: "https://stream.radiofrance.fr/franceinfo/franceinfo.m3u8?id=radiofrance", franceinter: "https://stream.radiofrance.fr/franceinter/franceinter.m3u8?id=radiofrance" };
        var radioEl = null, radioKey = "", radioState = "", radioStep = 0, radioChain = [], radioTimer = 0, radioErr = 0;
        function radioChainFor(r) {
            var c = [r[2]];
            if (/^https:/.test(r[2]))
                c.push("http:" + r[2].slice(6));
            if (HLS[r[0]])
                c.push(HLS[r[0]]);
            if (window.SUPABASE_URL)
                c.push(window.SUPABASE_URL + "/functions/v1/" + (window.FN_LABELS || "wine-labels") + "?stream=" + encodeURIComponent(r[2]));
            return c;
        }
        function radioTry(i) {
            clearTimeout(radioTimer);
            if (i >= radioChain.length) {
                radioState = "err";
                radioUi();
                return;
            }
            radioStep = i;
            radioState = "load";
            radioUi();
            radioEl.src = radioChain[i];
            radioEl.load();
            var q = radioEl.play();
            if (q && q.catch)
                q.catch(function () {
                });
            var mine = radioKey;
            radioTimer = setTimeout(function () {
                if (radioKey === mine && radioState === "load" && radioStep === i)
                    radioTry(i + 1);
            }, i === radioChain.length - 1 ? 2e4 : 7e3);
        }
        var radioUi = function () {
            $$(".radiobtn").forEach(function (b) {
                var on = b.dataset.radio === radioKey;
                if (on && radioState !== "err")
                    b.classList.add("on");
                else
                    b.classList.remove("on");
                var st = on ? radioState : "";
                b.querySelector("small").textContent = st === "load" ? "Connexion\u2026" : st === "play" ? "En direct \xB7 toucher pour arr\xEAter" : st === "err" ? "Flux inaccessible (code " + radioErr + ")" : "\xC9couter";
            });
            var r = RADIOS.filter(function (x) { return x[0] === radioKey; })[0];
            $$(".radioLink").forEach(function (l) {
                l.hidden = !(r && radioState === "err");
                if (r)
                    l.href = r[3];
            });
        };
        var radioCard = function (group, keys) {
            if (group === void 0) { group = "news"; }
            return "<div class=\"card glass radiocard\"><h3 class=\"script\">Radio en direct</h3>\n  <div class=\"radiolist\">".concat(RADIOS.filter(function (r) { return keys ? keys.indexOf(r[0]) >= 0 : r[4] === group; }).map(function (r) { return "<button class=\"btn radiobtn ".concat(radioKey === r[0] && radioState !== "err" && radioState ? "on" : "", "\" data-radio=\"").concat(r[0], "\"><b>").concat(esc(r[1]), "</b><small>").concat(radioKey === r[0] && radioState === "play" ? "En direct \xB7 toucher pour arr\xEAter" : "\xC9couter", "</small></button>"); }).join(""), "</div>\n  <p class=\"muted small\"><a class=\"radioLink\" href=\"#\" target=\"_blank\" rel=\"noopener\" hidden>Ouvrir le direct sur le site de la radio</a></p></div>");
        };
        function bindRadio(root) {
            $$("[data-radio]", root).forEach(function (b) { return b.onclick = function () {
                var r = RADIOS.filter(function (x) { return x[0] === b.dataset.radio; })[0];
                if (!r)
                    return;
                if (!radioEl) {
                    radioEl = new Audio();
                    radioEl.preload = "none";
                    radioEl.onplaying = function () {
                        clearTimeout(radioTimer);
                        radioState = "play";
                        radioUi();
                    };
                    radioEl.onerror = function () {
                        if (radioState === "load" || radioState === "play") {
                            radioErr = radioEl.error ? radioEl.error.code : 0;
                            radioTry(radioStep + 1);
                        }
                    };
                    radioEl.onended = function () {
                        if (radioKey && radioState === "play" && radioStep === radioChain.length - 1) {
                            radioEl.load();
                            var q = radioEl.play();
                            if (q && q.catch)
                                q.catch(function () {
                                });
                        }
                    };
                    radioEl.onwaiting = function () {
                        if (radioState === "play") {
                            radioState = "load";
                            radioUi();
                        }
                    };
                }
                if (radioKey === r[0] && (radioState === "play" || radioState === "load")) {
                    clearTimeout(radioTimer);
                    radioEl.pause();
                    radioKey = "";
                    radioState = "";
                    radioUi();
                    return;
                }
                stopReading();
                radioKey = r[0];
                radioChain = radioChainFor(r);
                radioErr = 0;
                radioTry(0);
            }; });
            radioUi();
        }
        var news = {
            html: function () {
                var c = read();
                var head = "<div class=\"bar newsbar\"><div class=\"grow\"><b>".concat(c ? "\u00C9dition de ".concat(new Date(c.at).getHours() >= 18 || new Date(c.at).getHours() < 6 ? "18 h" : "6 h") : "Actualit\xE9s", "</b><br><small class=\"muted\">").concat(loading ? "Mise \xE0 jour\u2026" : c ? "Mis \u00E0 jour ".concat(esc(ago(c.at)), " \u00B7 prochaine \u00E9dition \u00E0 ").concat(( /* @__PURE__ */new Date()).getHours() >= 6 && ( /* @__PURE__ */new Date()).getHours() < 18 ? "18 h" : "6 h") : "Pas encore de r\xE9sum\xE9", "</small></div>\n      <button class=\"btn primary\" id=\"nRead\">").concat(queue.length || reading >= 0 ? "Arr\xEAter" : "\xC9couter le r\xE9sum\xE9", "</button><button class=\"btn\" id=\"nPause\" ").concat(queue.length ? "" : "hidden", ">").concat(paused ? "Reprendre" : "Pause", "</button><button class=\"btn\" id=\"nRefresh\">\u21BB Actualiser</button></div>");
                var warn = error ? "<div class=\"card glass warn\">Impossible de mettre \u00E0 jour : ".concat(esc(error), ". ").concat(c ? "Le dernier r\xE9sum\xE9 reste affich\xE9." : "R\xE9essayez dans un instant.", "</div>") : "";
                if (!c)
                    return head + warn + "<div class=\"empty\">".concat(loading ? "Chargement des titres du jour\u2026" : "Appuyez sur \xAB Actualiser \xBB pour charger l\u2019actualit\xE9.", "</div>");
                var first = c.sections["\xC0 la une"] || [];
                var brief = "<div class=\"card glass newsbrief\"><h3 class=\"script\">En bref</h3><ol>".concat(first.slice(0, 5).map(function (i) { return "<li>".concat(esc(i.title), "</li>"); }).join(""), "</ol></div>");
                var secs = Object.keys(c.sections);
                var items = c.sections[sec] || [];
                return head + radioCard() + warn + brief + "<div class=\"chips\">".concat(secs.map(function (k) { return "<button data-sec=\"".concat(esc(k), "\" class=\"").concat(k === sec ? "on" : "", "\">").concat(esc(k), "</button>"); }).join(""), "</div>\n      <div class=\"newslist\">").concat(items.map(function (i, k) { return "<article class=\"card glass news ".concat(sec === "\xC0 la une" && k === reading ? "reading" : "", "\" data-k=\"").concat(k, "\">").concat(i.img ? "<img src=\"".concat(esc(i.img), "\" alt=\"\" loading=\"lazy\" onerror=\"this.remove()\">") : "", "<div class=\"grow\"><b>").concat(esc(i.title), "</b>").concat(i.text ? "<p>".concat(esc(i.text), "</p>") : "", "<small class=\"muted\">").concat(esc(i.src)).concat(i.date ? " \xB7 " + esc(new Date(String(i.date).replace(" ", "T")).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })) : "", " \u00B7 <a href=\"").concat(esc(i.link), "\" target=\"_blank\" rel=\"noopener\">Lire \u2197</a></small></div><button class=\"iconbtn\" data-say=\"").concat(k, "\" aria-label=\"Lire cet article\"></button></article>"); }).join(""), "</div>\n      <p class=\"muted small\">R\u00E9sum\u00E9 automatique des titres et chap\u00F4s publi\u00E9s par France Info et Le Monde. Mis \u00E0 jour \u00E0 chaque \u00E9dition (6 h et 18 h) \u00E0 l\u2019ouverture de la page.</p>");
            },
            bind: function (root, rerender) {
                var redraw = function () {
                    var y = window.pageYOffset;
                    rerender();
                    window.scrollTo(0, y);
                };
                bindRadio(root);
                var c = read();
                if (!loading && (!c || c.slot !== slotOf(/* @__PURE__ */ new Date()))) {
                    var p = refresh(false);
                    redraw();
                    p.then(redraw);
                }
                $("#nRefresh", root).onclick = function () {
                    stopReading();
                    var p = refresh(true);
                    redraw();
                    p.then(function (ok) {
                        redraw();
                        if (ok)
                            toast("Actualit\xE9 mise \xE0 jour");
                    });
                };
                $("#nRead", root).onclick = function () {
                    if (queue.length || reading >= 0) {
                        stopReading();
                        return redraw();
                    }
                    var cur = read();
                    if (!cur)
                        return toast("Rien \xE0 lire pour le moment", "err");
                    speakQueue(scriptFor(cur), function (idx) {
                        $$("#content .news.reading").forEach(function (e) { return e.classList.remove("reading"); });
                        var el = idx >= 0 && sec === "\xC0 la une" ? $("#content .news[data-k=\"".concat(idx, "\"]")) : null;
                        if (el)
                            el.classList.add("reading");
                        if (idx === -1 && !queue.length)
                            redraw();
                    });
                    redraw();
                };
                var pz = $("#nPause", root);
                pz.onclick = function () {
                    var s = tts();
                    if (!s)
                        return;
                    if (paused) {
                        s.resume();
                        paused = false;
                    }
                    else {
                        s.pause();
                        paused = true;
                    }
                    pz.textContent = paused ? "Reprendre" : "Pause";
                };
                $$("[data-sec]", root).forEach(function (b) { return b.onclick = function () {
                    sec = b.dataset.sec;
                    redraw();
                }; });
                $$("[data-say]", root).forEach(function (b) { return b.onclick = function () {
                    var i = (read().sections[sec] || [])[+b.dataset.say];
                    if (i)
                        speakQueue([{ idx: -1, text: "".concat(i.title, ". ").concat(i.text || "") }], function () {
                        });
                }; });
            }
        };
        return { slotOf: slotOf, read: read, isUrgent: isUrgent, liveCache: liveCache, live: live, refresh: refresh, stopReading: stopReading, radioCard: radioCard, bindRadio: bindRadio, news: news };
    })();
    __m.mp3 = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast;
        var db = __m.db;
        var tracks = function () { return (db.store.t.family_tracks || []).slice().sort(function (a, b) { return (a.album || "").localeCompare(b.album || "", "fr") || (a.title || "").localeCompare(b.title || "", "fr", { numeric: true }); }); };
        var MARK = "/object/public/photos/";
        var pathOf = function (u) {
            var i = String(u || "").indexOf(MARK);
            return i < 0 ? null : decodeURIComponent(String(u).slice(i + MARK.length));
        };
        var AUDIO = /\.(mp3|m4a|aac|wav|ogg|flac)$/i;
        var audio = null, queue = [], idx = -1, shuffle = false, repeat = false, playing = false, album = "", uiRefresh = null;
        var fmt = function (s) {
            s = Math.max(0, Math.floor(s || 0));
            return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2);
        };
        var cleanName = function (n) { return n.replace(/\.[a-z0-9]+$/i, "").replace(/^\d+[\s._-]+(?=\D)/, "").replace(/[_]+/g, " ").trim() || n; };
        function ensure() {
            if (audio)
                return audio;
            audio = new Audio();
            audio.preload = "none";
            audio.onended = function () { return next(true); };
            audio.onerror = function () {
                playing = false;
                toast("Lecture impossible pour ce morceau", "err");
                if (uiRefresh)
                    uiRefresh();
            };
            audio.onplay = function () {
                playing = true;
                if (uiRefresh)
                    uiRefresh();
            };
            audio.onpause = function () {
                playing = false;
                if (uiRefresh)
                    uiRefresh();
            };
            audio.ontimeupdate = function () {
                if (uiRefresh)
                    uiRefresh(true);
            };
            return audio;
        }
        function playAt(i) {
            if (!queue.length)
                return;
            idx = (i + queue.length) % queue.length;
            var a = ensure();
            a.src = queue[idx].url;
            var p = a.play();
            if (p && p.then)
                p.then(null, function () {
                    playing = false;
                    if (uiRefresh)
                        uiRefresh();
                });
            if (uiRefresh)
                uiRefresh();
        }
        function next(auto) {
            if (!queue.length)
                return;
            if (auto && repeat === "one") {
                playAt(idx);
                return;
            }
            if (shuffle) {
                var j = Math.floor(Math.random() * queue.length);
                if (queue.length > 1 && j === idx)
                    j = (j + 1) % queue.length;
                playAt(j);
                return;
            }
            if (auto && idx === queue.length - 1 && !repeat) {
                playing = false;
                if (uiRefresh)
                    uiRefresh();
                return;
            }
            playAt(idx + 1);
        }
        var current = function () { return idx >= 0 ? queue[idx] : null; };
        function mp3Card() {
            var all = tracks(), names = Object.keys(all.reduce(function (m, x) {
                m[x.album || "Ma musique"] = 1;
                return m;
            }, {})).sort();
            var list = all.filter(function (x) { return !album || (x.album || "Ma musique") === album; }), cur = current();
            return "<div class=\"card glass\" id=\"mp3box\"><h3 class=\"script\">Ma musique (MP3)</h3>\n    <div class=\"mp3now\"><div class=\"grow\"><b id=\"mp3title\">".concat(cur ? esc(cur.title) : "Aucun morceau en lecture", "</b><br><small class=\"muted\" id=\"mp3sub\">").concat(cur ? esc(cur.album || "") : "Touchez un morceau pour le lire", "</small></div></div>\n    <div class=\"mp3ctl\"><button class=\"btn\" id=\"mp3prev\" aria-label=\"Pr\u00E9c\u00E9dent\">\u2039\u2039</button><button class=\"btn primary\" id=\"mp3play\">").concat(playing ? "Pause" : "Lecture", "</button><button class=\"btn\" id=\"mp3next\" aria-label=\"Suivant\">\u203A\u203A</button><button class=\"btn ").concat(shuffle ? "primary" : "", "\" id=\"mp3shuf\">Al\u00E9atoire</button><button class=\"btn ").concat(repeat ? "primary" : "", "\" id=\"mp3rep\">").concat(repeat === "one" ? "R\xE9p\xE9ter 1" : "R\xE9p\xE9ter", "</button></div>\n    <div class=\"mp3bar\"><span id=\"mp3cur\">0:00</span><input type=\"range\" id=\"mp3seek\" min=\"0\" max=\"1000\" value=\"0\" aria-label=\"Position\"><span id=\"mp3dur\">0:00</span></div>\n    ").concat(names.length > 1 ? "<div class=\"chips\"><button class=\"chip ".concat(!album ? "on" : "", "\" data-malb=\"\">Tout (").concat(all.length, ")</button>").concat(names.map(function (n) { return "<button class=\"chip ".concat(album === n ? "on" : "", "\" data-malb=\"").concat(esc(n), "\">").concat(esc(n), "</button>"); }).join(""), "</div>") : "", "\n    <div class=\"mp3list\">").concat(list.map(function (x) { return "<div class=\"mp3row ".concat(cur && cur.id === x.id ? "on" : "", "\" data-tid=\"").concat(x.id, "\"><button class=\"mp3t\" data-tp=\"").concat(x.id, "\">").concat(esc(x.title), "</button><small class=\"muted\">").concat(esc(x.album || ""), "</small><button class=\"iconbtn\" data-td=\"").concat(x.id, "\" aria-label=\"Supprimer\">\u00D7</button></div>"); }).join("") || '<div class="empty">Aucun morceau. Ajoutez vos MP3 ci-dessous.</div>', "</div>\n    <div class=\"bar\"><input id=\"malbum\" list=\"malbums\" placeholder=\"Album (ex. Rock)\" value=\"").concat(esc(album), "\" aria-label=\"Album d\u2019envoi\"><datalist id=\"malbums\">").concat(names.map(function (n) { return "<option value=\"".concat(esc(n), "\">"); }).join(""), "</datalist>\n      <label class=\"btn primary filebtn\">\uFF0B Ajouter des MP3<input type=\"file\" id=\"mp3files\" accept=\"audio/*,.mp3,.m4a,.aac\" multiple hidden></label></div>\n    <p class=\"muted small\">Envoyez vos fichiers depuis un ordinateur ou un t\u00E9l\u00E9phone r\u00E9cent ; l\u2019iPad les lit ensuite en continu. Stockage gratuit : 1 Go (environ 200 morceaux). Gardez l\u2019\u00E9cran de l\u2019iPad allum\u00E9 pendant l\u2019\u00E9coute.</p></div>");
        }
        function bindMp3(root, rerender) {
            var _this = this;
            var box = $("#mp3box", root);
            if (!box)
                return;
            var all = function () { return tracks().filter(function (x) { return !album || (x.album || "Ma musique") === album; }); };
            var sync = function (light) {
                if (!document.getElementById("mp3box")) {
                    uiRefresh = null;
                    return;
                }
                var a = audio, seek2 = $("#mp3seek"), seeking = seek2 && seek2.__drag;
                if (a && seek2 && !seeking) {
                    var d = a.duration || 0;
                    seek2.value = d ? Math.round(a.currentTime / d * 1e3) : 0;
                    $("#mp3cur").textContent = fmt(a.currentTime);
                    $("#mp3dur").textContent = d && isFinite(d) ? fmt(d) : "0:00";
                }
                if (light)
                    return;
                var c = current();
                $("#mp3title").textContent = c ? c.title : "Aucun morceau en lecture";
                $("#mp3sub").textContent = c ? c.album || "" : "Touchez un morceau pour le lire";
                $("#mp3play").textContent = playing ? "Pause" : "Lecture";
                $$(".mp3row", box).forEach(function (r) {
                    r.className = "mp3row" + (c && r.dataset.tid === c.id ? " on" : "");
                });
            };
            uiRefresh = sync;
            sync();
            $$("[data-malb]", box).forEach(function (b) { return b.onclick = function () {
                album = b.dataset.malb;
                rerender();
            }; });
            $$("[data-tp]", box).forEach(function (b) { return b.onclick = function () {
                queue = all();
                var i = queue.findIndex(function (x) { return x.id === b.dataset.tp; });
                playAt(i < 0 ? 0 : i);
            }; });
            $$("[data-td]", box).forEach(function (b) { return b.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                var x, e_51;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            x = tracks().find(function (t) { return t.id === b.dataset.td; });
                            if (!x || !window.confirm("Supprimer \xAB " + x.title + " \xBB pour toute la famille ?"))
                                return [2 /*return*/];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            if (current() && current().id === x.id && audio) {
                                audio.pause();
                                idx = -1;
                                queue = [];
                            }
                            return [4 /*yield*/, db.del("family_tracks", x.id)];
                        case 2:
                            _d.sent();
                            if (x.path)
                                db.store.sb.storage.from("photos").remove([x.path]).then(null, function () {
                                });
                            rerender();
                            return [3 /*break*/, 4];
                        case 3:
                            e_51 = _d.sent();
                            toast(e_51.message || String(e_51), "err");
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            }); }; });
            $("#mp3play", box).onclick = function () {
                if (!audio || idx < 0) {
                    queue = all();
                    if (queue.length)
                        playAt(0);
                    return;
                }
                if (audio.paused) {
                    var p = audio.play();
                    if (p && p.then)
                        p.then(null, function () {
                        });
                }
                else
                    audio.pause();
            };
            $("#mp3next", box).onclick = function () {
                if (!queue.length)
                    queue = all();
                if (queue.length) {
                    if (idx < 0)
                        playAt(0);
                    else
                        next(false);
                }
            };
            $("#mp3prev", box).onclick = function () {
                if (audio && audio.currentTime > 3) {
                    audio.currentTime = 0;
                    return;
                }
                if (!queue.length)
                    queue = all();
                if (queue.length)
                    playAt(idx < 0 ? 0 : idx - 1);
            };
            $("#mp3shuf", box).onclick = function (e) {
                shuffle = !shuffle;
                e.target.className = "btn" + (shuffle ? " primary" : "");
            };
            $("#mp3rep", box).onclick = function (e) {
                repeat = !repeat ? true : repeat === true ? "one" : false;
                e.target.className = "btn" + (repeat ? " primary" : "");
                e.target.textContent = repeat === "one" ? "R\xE9p\xE9ter 1" : "R\xE9p\xE9ter";
            };
            var seek = $("#mp3seek", box);
            var go = function () {
                seek.__drag = false;
                if (audio && audio.duration && isFinite(audio.duration))
                    audio.currentTime = seek.value / 1e3 * audio.duration;
            };
            seek.oninput = function () {
                seek.__drag = true;
                if (audio && audio.duration)
                    $("#mp3cur").textContent = fmt(seek.value / 1e3 * audio.duration);
            };
            seek.onchange = go;
            seek.ontouchend = function () { return setTimeout(go, 0); };
            seek.onmouseup = go;
            $("#mp3files", box).onchange = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var files, alb, ok, fail, i, ext, mime, path, error, url, err_20;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            files = [].slice.call(e.target.files || []).filter(function (f) { return /^audio\//.test(f.type) || AUDIO.test(f.name); });
                            e.target.value = "";
                            if (!files.length)
                                return [2 /*return*/];
                            alb = ($("#malbum", box).value || "").trim() || "Ma musique";
                            ok = 0, fail = "";
                            i = 0;
                            _d.label = 1;
                        case 1:
                            if (!(i < files.length)) return [3 /*break*/, 7];
                            toast("Envoi ".concat(i + 1, "/").concat(files.length, " : ").concat(cleanName(files[i].name), "\u2026"));
                            _d.label = 2;
                        case 2:
                            _d.trys.push([2, 5, , 6]);
                            ext = (files[i].name.match(/\.([a-z0-9]+)$/i) || [0, "mp3"])[1].toLowerCase(), mime = files[i].type || ({ m4a: "audio/mp4", aac: "audio/aac", wav: "audio/wav", ogg: "audio/ogg", flac: "audio/flac" }[ext] || "audio/mpeg");
                            path = "music/".concat(crypto.randomUUID(), ".").concat(ext);
                            return [4 /*yield*/, db.store.sb.storage.from("photos").upload(path, files[i], { contentType: mime, cacheControl: "31536000" })];
                        case 3:
                            error = (_d.sent()).error;
                            if (error)
                                throw error;
                            url = db.store.sb.storage.from("photos").getPublicUrl(path).data.publicUrl;
                            return [4 /*yield*/, db.add("family_tracks", { title: cleanName(files[i].name), album: alb, url: url, path: pathOf(url) || path, size: files[i].size, uploader: db.store.displayName || "" })];
                        case 4:
                            _d.sent();
                            ok++;
                            return [3 /*break*/, 6];
                        case 5:
                            err_20 = _d.sent();
                            fail = err_20.message || String(err_20);
                            return [3 /*break*/, 6];
                        case 6:
                            i++;
                            return [3 /*break*/, 1];
                        case 7:
                            toast(ok ? "".concat(ok, " morceau").concat(ok > 1 ? "x" : "", " ajout\u00E9").concat(ok > 1 ? "s" : "").concat(fail ? " (erreur : " + fail + ")" : "") : "Envoi impossible : " + fail, ok ? void 0 : "err");
                            album = alb;
                            rerender();
                            return [2 /*return*/];
                    }
                });
            }); };
        }
        return { mp3Card: mp3Card, bindMp3: bindMp3 };
    })();
    __m.daily = (function () {
        var SAINTS = [
            "Marie, M\xE8re de Dieu|Basile|Genevi\xE8ve|Odilon|\xC9douard|M\xE9laine|Raymond|Lucien|Alix|Guillaume|Paulin|Tatiana|Yvette|Nina|R\xE9mi|Marcel|Roseline|Prisca|Marius|S\xE9bastien|Agn\xE8s|Vincent|Barnard|Fran\xE7ois de Sales|Paul|Timoth\xE9e|Ang\xE8le|Thomas d\u2019Aquin|Gildas|Martine|Marcelle",
            "Ella|Th\xE9ophane|Blaise|V\xE9ronique|Agathe|Gaston|Eug\xE9nie|Jacqueline|Apolline|Arnaud|Notre-Dame de Lourdes|F\xE9lix|B\xE9atrice|Valentin|Claude|Julienne|Alexis|Bernadette|Gabin|Aim\xE9e|Pierre-Damien|Isabelle|Lazare|Modeste|Rom\xE9o|Nestor|Honorine|Romain|Auguste",
            "Aubin|Charles le Bon|Gu\xE9nol\xE9|Casimir|Olive|Colette|F\xE9licit\xE9|Jean de Dieu|Fran\xE7oise|Vivien|Rosine|Justine|Rodrigue|Mathilde|Louise|B\xE9n\xE9dicte|Patrick|Cyrille|Joseph|Herbert|Cl\xE9mence|L\xE9a|Victorien|Karine|Humbert|Larissa|Habib|Gontran|Gladys|Am\xE9d\xE9e|Benjamin",
            "Hugues|Sandrine|Richard|Isidore|Ir\xE8ne|Marcellin|Jean-Baptiste de la Salle|Julie|Gautier|Fulbert|Stanislas|Jules|Ida|Maxime|Paterne|Beno\xEEt-Joseph|Anicet|Parfait|Emma|Odette|Anselme|Alexandre|Georges|Fid\xE8le|Marc|Alida|Zita|Val\xE9rie|Catherine de Sienne|Robert",
            "J\xE9r\xE9mie|Boris|Philippe et Jacques|Sylvain|Judith|Prudence|Gis\xE8le|D\xE9sir\xE9|Pac\xF4me|Solange|Estelle|Achille|Rolande|Matthias|Denise|Honor\xE9|Pascal|\xC9ric|Yves|Bernardin|Constantin|\xC9mile|Didier|Donatien|Sophie|B\xE9renger|Augustin de Cantorb\xE9ry|Germain|Aymar|Ferdinand|Visitation de la Vierge",
            "Justin|Blandine|K\xE9vin|Clotilde|Igor|Norbert|Gilbert|M\xE9dard|Diane|Landry|Barnab\xE9|Guy|Antoine de Padoue|\xC9lis\xE9e|Germaine|Jean-Fran\xE7ois R\xE9gis|Herv\xE9|L\xE9once|Romuald|Silv\xE8re|Rodolphe|Alban|Audrey|Jean-Baptiste|Prosper|Anthelme|Fernand|Ir\xE9n\xE9e|Pierre et Paul|Martial",
            "Thierry|Martinien|Thomas|Florent|Antoine-Marie|Mariette|Raoul|Thibaut|Amandine|Ulrich|Beno\xEEt|Olivier|Henri et Jo\xEBl|Camille|Donald|Notre-Dame du Mont-Carmel|Charlotte|Fr\xE9d\xE9ric|Ars\xE8ne|Marina|Victor|Marie-Madeleine|Brigitte|Christine|Jacques|Anne et Joachim|Nathalie|Samson|Marthe|Juliette|Ignace de Loyola",
            "Alphonse|Julien Eymard|Lydie|Jean-Marie Vianney|Abel|Transfiguration|Ga\xE9tan|Dominique|Amour|Laurent|Claire|Clarisse|Hippolyte|Evrard|Assomption|Armel|Hyacinthe|H\xE9l\xE8ne|Jean Eudes|Bernard|Christophe|Fabrice|Rose de Lima|Barth\xE9lemy|Louis|Natacha|Monique|Augustin|Sabine|Fiacre|Aristide",
            "Gilles|Ingrid|Gr\xE9goire|Rosalie|Ra\xEFssa|Bertrand|Reine|Nativit\xE9 de Marie|Alain|In\xE8s|Adelphe|Apollinaire|Aim\xE9|Croix glorieuse|Roland|\xC9dith|Renaud|Nad\xE8ge|\xC9milie|Davy|Matthieu|Maurice|Constant|Th\xE8cle|Hermann|C\xF4me et Damien|Vincent de Paul|Venceslas|Michel, Gabriel et Rapha\xEBl|J\xE9r\xF4me",
            "Th\xE9r\xE8se de l\u2019Enfant-J\xE9sus|L\xE9ger|G\xE9rard|Fran\xE7ois d\u2019Assise|Fleur|Bruno|Serge|P\xE9lagie|Denis|Ghislain|Firmin|Wilfried|G\xE9raud|Juste|Th\xE9r\xE8se d\u2019Avila|Edwige|Baudouin|Luc|Ren\xE9|Adeline|C\xE9line|\xC9lodie|Jean de Capistran|Florentin|Cr\xE9pin|Dimitri|\xC9meline|Simon et Jude|Narcisse|Bienvenue|Quentin",
            "Toussaint|D\xE9funts|Hubert|Charles|Sylvie|Bertille|Carine|Geoffroy|Th\xE9odore|L\xE9on|Martin|Christian|Brice|Sidoine|Albert|Marguerite|\xC9lisabeth|Aude|Tanguy|Edmond|Pr\xE9sentation de Marie|C\xE9cile|Cl\xE9ment|Flora|Catherine|Delphine|S\xE9verin|Jacques de la Marche|Saturnin|Andr\xE9",
            "Florence|Viviane|Fran\xE7ois-Xavier|Barbara|G\xE9rald|Nicolas|Ambroise|Immacul\xE9e Conception|Pierre Fourier|Romaric|Daniel|Jeanne de Chantal|Lucie|Odile|Ninon|Alice|Ga\xEBl|Gatien|Urbain|Th\xE9ophile|Pierre Canisius|Fran\xE7oise-Xavi\xE8re|Armand|Ad\xE8le|No\xEBl|\xC9tienne|Jean|Innocents|David|Roger|Sylvestre"
        ].map(function (m) { return m.split("|"); });
        function saintOf(d) {
            var m = SAINTS[d.getMonth()];
            return m && m[d.getDate() - 1] || "";
        }
        var Q = [
            ["On ne voit bien qu\u2019avec le c\u0153ur. L\u2019essentiel est invisible pour les yeux.", "Antoine de Saint-Exup\xE9ry"],
            ["Ce n\u2019est pas parce que les choses sont difficiles que nous n\u2019osons pas, c\u2019est parce que nous n\u2019osons pas qu\u2019elles sont difficiles.", "S\xE9n\xE8que"],
            ["Au milieu de l\u2019hiver, j\u2019apprenais enfin qu\u2019il y avait en moi un \xE9t\xE9 invincible.", "Albert Camus"],
            ["Le v\xE9ritable voyage de d\xE9couverte ne consiste pas \xE0 chercher de nouveaux paysages, mais \xE0 avoir de nouveaux yeux.", "Marcel Proust"],
            ["Patience et longueur de temps font plus que force ni que rage.", "Jean de La Fontaine"],
            ["Un voyage de mille lieues commence toujours par un premier pas.", "Lao Tseu"],
            ["La vie, c\u2019est comme faire du v\xE9lo : pour garder l\u2019\xE9quilibre, il faut continuer d\u2019avancer.", "Albert Einstein"],
            ["Cela semble toujours impossible, jusqu\u2019\xE0 ce que ce soit fait.", "Nelson Mandela"],
            ["Pour ce qui est de l\u2019avenir, il ne s\u2019agit pas de le pr\xE9voir, mais de le rendre possible.", "Antoine de Saint-Exup\xE9ry"],
            ["Le pessimisme est d\u2019humeur ; l\u2019optimisme est de volont\xE9.", "Alain"],
            ["J\u2019ai d\xE9cid\xE9 d\u2019\xEAtre heureux parce que c\u2019est bon pour la sant\xE9.", "Voltaire"],
            ["Il faut cultiver notre jardin.", "Voltaire"],
            ["Dans la vie, rien n\u2019est \xE0 craindre, tout est \xE0 comprendre.", "Marie Curie"],
            ["La plus grande chose du monde, c\u2019est de savoir \xEAtre \xE0 soi.", "Montaigne"],
            ["Le plus manifeste signe de la sagesse, c\u2019est une constante r\xE9jouissance.", "Montaigne"],
            ["Il faut avoir du chaos en soi pour accoucher d\u2019une \xE9toile dansante.", "Friedrich Nietzsche"],
            ["Rien de grand ne s\u2019est jamais accompli sans enthousiasme.", "Ralph Waldo Emerson"],
            ["Soyons reconnaissants aux personnes qui nous donnent du bonheur ; elles sont les charmants jardiniers par qui nos \xE2mes sont fleuries.", "Marcel Proust"],
            ["Ceux qui vivent, ce sont ceux qui luttent.", "Victor Hugo"],
            ["Le bonheur, c\u2019est de chercher le bonheur.", "Jules Renard"],
            ["Tu deviens responsable pour toujours de ce que tu as apprivois\xE9.", "Antoine de Saint-Exup\xE9ry"],
            ["Quiconque est heureux rendra les autres heureux aussi.", "Anne Frank"],
            ["Seul, nous pouvons faire si peu ; ensemble, nous pouvons faire beaucoup.", "Helen Keller"],
            ["Si vous n\u2019aimez pas quelque chose, changez-le. Si vous ne pouvez pas le changer, changez votre attitude.", "Maya Angelou"],
            ["Aime-toi toi-m\xEAme : c\u2019est le d\xE9but d\u2019une histoire d\u2019amour qui durera toute la vie.", "Oscar Wilde"],
            ["La seule fa\xE7on de faire du bon travail est d\u2019aimer ce que vous faites.", "Steve Jobs"],
            ["Quand on veut vraiment quelque chose, tout l\u2019univers conspire \xE0 nous permettre de r\xE9aliser notre r\xEAve.", "Paulo Coelho"],
            ["Le vent se l\xE8ve !\u2026 Il faut tenter de vivre !", "Paul Val\xE9ry"],
            ["Le talent, c\u2019est d\u2019avoir envie.", "Jacques Brel"],
            ["Il faut aller \xE0 l\u2019id\xE9al et comprendre le r\xE9el.", "Jean Jaur\xE8s"],
            ["Ce qui ne me tue pas me rend plus fort.", "Friedrich Nietzsche"],
            ["Il faut imaginer Sisyphe heureux.", "Albert Camus"],
            ["Il y a un autre monde mais il est dans celui-ci.", "Paul \xC9luard"],
            ["La plus perdue de toutes les journ\xE9es est celle o\xF9 l\u2019on n\u2019a pas ri.", "Chamfort"],
            ["Le meilleur moment pour planter un arbre \xE9tait il y a vingt ans. Le deuxi\xE8me meilleur moment, c\u2019est maintenant.", "Proverbe chinois"],
            ["Seul on va plus vite, ensemble on va plus loin.", "Proverbe africain"],
            ["Le futur appartient \xE0 ceux qui croient \xE0 la beaut\xE9 de leurs r\xEAves.", "Eleanor Roosevelt"],
            ["Ce ne sont pas les choses qui troublent les hommes, mais les jugements qu\u2019ils portent sur les choses.", "\xC9pict\xE8te"],
            ["La joie est le passage de l\u2019homme d\u2019une moindre \xE0 une plus grande perfection.", "Spinoza"],
            ["Je ne perds jamais : soit je gagne, soit j\u2019apprends.", "Nelson Mandela"],
            ["Que vous pensiez pouvoir le faire ou que vous pensiez ne pas pouvoir, dans les deux cas vous avez raison.", "Henry Ford"],
            ["Je n\u2019ai pas \xE9chou\xE9. J\u2019ai simplement trouv\xE9 10 000 solutions qui ne fonctionnent pas.", "Thomas Edison"],
            ["Si vous voulez \xEAtre heureux, pratiquez la compassion.", "Dala\xEF-Lama"],
            ["Le bonheur d\xE9pend de nous.", "Aristote"],
            ["Le rire est le soleil qui chasse l\u2019hiver du visage humain.", "Victor Hugo"],
            ["Je me presse de rire de tout, de peur d\u2019\xEAtre oblig\xE9 d\u2019en pleurer.", "Beaumarchais"],
            ["L\u2019important n\u2019est pas de gagner mais de participer.", "Pierre de Coubertin"],
            ["Dans les moments de crise, l\u2019imagination est plus importante que le savoir.", "Albert Einstein"]
        ];
        function quoteOf(d) {
            var n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
            return Q[(n % Q.length + Q.length) % Q.length];
        }
        return { saintOf: saintOf, quoteOf: quoteOf };
    })();
    __m.reminders = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, ymd = _d.ymd, parseYmd = _d.parseYmd, addDays = _d.addDays, fmtShort = _d.fmtShort;
        var db = __m.db;
        var ics = __m.ics;
        var rows = function () { return db.store.t.family_reminders || []; };
        var REP = { "": "Une fois", daily: "Chaque jour", weekly: "Chaque semaine", monthly: "Chaque mois", yearly: "Chaque ann\xE9e" };
        var today = function () { return ymd(/* @__PURE__ */ new Date()); };
        var nextDue = function (d, rep) {
            var x = parseYmd(d), t = today();
            var n = 0;
            do {
                if (rep === "daily")
                    x.setDate(x.getDate() + 1);
                else if (rep === "weekly")
                    x.setDate(x.getDate() + 7);
                else if (rep === "monthly")
                    x.setMonth(x.getMonth() + 1);
                else
                    x.setFullYear(x.getFullYear() + 1);
            } while (ymd(x) <= t && ++n < 800);
            return ymd(x);
        };
        var label = function (r) { return (r.due_date ? fmtShort(parseYmd(r.due_date)) : "Sans date") + (r.due_time ? " \xB7 " + r.due_time : "") + (r.repeat ? " \xB7 " + REP[r.repeat].toLowerCase() : ""); };
        var byDue = function (a, b) { return (a.due_date || "9999").localeCompare(b.due_date || "9999") || (a.due_time || "").localeCompare(b.due_time || "") || (a.title || "").localeCompare(b.title || ""); };
        var dueToday = function () { return rows().filter(function (r) { return !r.done && r.due_date && r.due_date <= today(); }).sort(byDue); };
        function complete(id, done) {
            return __awaiter(this, void 0, void 0, function () {
                var r;
                return __generator(this, function (_d) {
                    r = rows().find(function (x) { return x.id === id; });
                    if (!r)
                        return [2 /*return*/];
                    if (done && r.repeat && r.due_date)
                        return [2 /*return*/, db.patch("family_reminders", id, { due_date: nextDue(r.due_date, r.repeat), done: false })];
                    return [2 /*return*/, db.patch("family_reminders", id, { done: done, done_at: done ? ( /* @__PURE__ */new Date()).toISOString() : null })];
                });
            });
        }
        var item = function (r) { return "<div class=\"remrow ".concat(r.done ? "done" : "", " ").concat(!r.done && r.due_date && r.due_date < today() ? "late" : "", "\"><button class=\"tick\" data-rdone=\"").concat(r.id, "\" aria-label=\"Terminer\">").concat(r.done ? "\u2713" : "", "</button><span class=\"grow\"><b>").concat(esc(r.title), "</b><br><small class=\"muted\">").concat(esc(label(r))).concat(r.notes ? " \xB7 " + esc(r.notes) : "", "</small></span><button class=\"iconbtn\" data-redit=\"").concat(r.id, "\" aria-label=\"Modifier\">\u2026</button></div>"); };
        var cardHTML = function () {
            var l = dueToday();
            return "<div class=\"card glass\"><h3 class=\"script\">Rappels du jour</h3>".concat(l.length ? l.slice(0, 8).map(item).join("") : '<p class="muted">Aucun rappel pour aujourd\u2019hui.</p>', "<button class=\"btn small\" data-go=\"reminders\">Tous les rappels</button></div>");
        };
        function bindCard(root, rerender) {
            var _this = this;
            $$("[data-rdone]", root).forEach(function (b) { return b.onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var err_21;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            e.stopPropagation();
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, complete(b.dataset.rdone, true)];
                        case 2:
                            _d.sent();
                            rerender();
                            return [3 /*break*/, 4];
                        case 3:
                            err_21 = _d.sent();
                            toast(err_21.message, "err");
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            }); }; });
        }
        function editor(r, rerender) {
            var _this = this;
            r = r || {};
            openModal("<h2 class=\"script\">".concat(r.id ? "Modifier le rappel" : "Nouveau rappel", "</h2><form id=\"remForm\" class=\"stack\">\n    <label class=\"field\"><span>Rappel</span><input name=\"title\" required value=\"").concat(esc(r.title || ""), "\" placeholder=\"Ex. Appeler le m\u00E9decin\"></label>\n    <div class=\"row2\"><label class=\"field\"><span>Date</span><input type=\"date\" name=\"due_date\" value=\"").concat(esc(r.due_date || today()), "\"></label><label class=\"field\"><span>Heure (facultatif)</span><input type=\"time\" name=\"due_time\" value=\"").concat(esc(r.due_time || ""), "\"></label></div>\n    <label class=\"field\"><span>R\u00E9p\u00E9tition</span><select name=\"repeat\">").concat(Object.keys(REP).map(function (k) { return "<option value=\"".concat(k, "\" ").concat(k === (r.repeat || "") ? "selected" : "", ">").concat(REP[k], "</option>"); }).join(""), "</select></label>\n    <label class=\"field\"><span>Note</span><input name=\"notes\" value=\"").concat(esc(r.notes || ""), "\"></label>\n    <div class=\"formactions\">").concat(r.id ? '<button type="button" class="btn danger" id="remDel">Supprimer</button>' : "", "<span class=\"grow\"></span><button type=\"button\" class=\"btn\" data-close>Annuler</button><button class=\"btn primary\" type=\"submit\">Enregistrer</button></div></form>"), {
                onMount: function (root) {
                    $("[data-close]", root).onclick = closeModal;
                    if (r.id)
                        $("#remDel", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_d) {
                                switch (_d.label) {
                                    case 0: return [4 /*yield*/, db.del("family_reminders", r.id)];
                                    case 1:
                                        _d.sent();
                                        closeModal();
                                        rerender();
                                        return [2 /*return*/];
                                }
                            });
                        }); };
                    $("#remForm", root).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var f, row, err_22;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.preventDefault();
                                    f = e.target;
                                    row = { title: f.title.value.trim(), due_date: f.due_date.value || null, due_time: f.due_time.value || null, repeat: f.repeat.value, notes: f.notes.value.trim() || null };
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 6, , 7]);
                                    if (!r.id) return [3 /*break*/, 3];
                                    return [4 /*yield*/, db.patch("family_reminders", r.id, row)];
                                case 2:
                                    _d.sent();
                                    return [3 /*break*/, 5];
                                case 3: return [4 /*yield*/, db.add("family_reminders", row)];
                                case 4:
                                    _d.sent();
                                    _d.label = 5;
                                case 5:
                                    closeModal();
                                    rerender();
                                    return [3 /*break*/, 7];
                                case 6:
                                    err_22 = _d.sent();
                                    toast(/family_reminders|relation|schema/i.test(err_22.message) ? "Ex\xE9cutez 006_calendars_reminders.sql dans Supabase" : err_22.message, "err");
                                    return [3 /*break*/, 7];
                                case 7: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        function parseTodos(text) {
            var out = [];
            var cur = null, kind = "";
            ics.unfold(String(text)).forEach(function (line) {
                var m = line.match(/^BEGIN:(VTODO|VEVENT)$/);
                if (m) {
                    cur = {};
                    kind = m[1];
                    return;
                }
                if (/^END:(VTODO|VEVENT)$/.test(line)) {
                    if (cur && cur.title && !cur.done && (cur.date || kind === "VTODO"))
                        out.push(cur);
                    cur = null;
                    return;
                }
                if (!cur)
                    return;
                var i = line.indexOf(":");
                if (i < 0)
                    return;
                var head = line.slice(0, i), val = line.slice(i + 1), semi = head.indexOf(";"), name = (semi < 0 ? head : head.slice(0, semi)).toUpperCase(), params = semi < 0 ? "" : head.slice(semi + 1);
                if (name === "SUMMARY")
                    cur.title = ics.unesc(val);
                else if (name === "UID")
                    cur.uid = val;
                else if (name === "DESCRIPTION")
                    cur.notes = ics.unesc(val).slice(0, 200);
                else if (name === "DUE" || name === "DTSTART" && !cur.date) {
                    var p = ics.pDate(val, params);
                    if (p) {
                        cur.date = ymd(p.d);
                        cur.time = p.allDay ? "" : ("0" + p.d.getHours()).slice(-2) + ":" + ("0" + p.d.getMinutes()).slice(-2);
                    }
                }
                else if (name === "STATUS" && /COMPLETED|CANCELLED/i.test(val))
                    cur.done = true;
                else if (name === "COMPLETED")
                    cur.done = true;
                else if (name === "RRULE") {
                    var f = (val.match(/FREQ=(\w+)/) || [])[1];
                    cur.repeat = { DAILY: "daily", WEEKLY: "weekly", MONTHLY: "monthly", YEARLY: "yearly" }[f] || "";
                }
            });
            return out;
        }
        function parseLines(text) {
            return String(text).split(/\r?\n/).map(function (l) { return l.replace(/^[\s\-•*·–]+/, "").trim(); }).filter(Boolean).map(function (l) {
                var e_52, _d;
                var p = l.split(/\s*[;|\t]\s*/), o = { title: p[0] };
                try {
                    for (var _e = __values(p.slice(1)), _f = _e.next(); !_f.done; _f = _e.next()) {
                        var x = _f.value;
                        var m = x.match(/^(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?$/);
                        if (m) {
                            var y = m[3] ? m[3].length === 2 ? 2e3 + +m[3] : +m[3] : ( /* @__PURE__ */new Date()).getFullYear();
                            o.date = y + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2);
                            continue;
                        }
                        m = x.match(/^(\d{1,2})[h:](\d{2})?$/i);
                        if (m)
                            o.time = ("0" + m[1]).slice(-2) + ":" + (m[2] || "00");
                    }
                }
                catch (e_52_1) { e_52 = { error: e_52_1 }; }
                finally {
                    try {
                        if (_f && !_f.done && (_d = _e.return)) _d.call(_e);
                    }
                    finally { if (e_52) throw e_52.error; }
                }
                return o;
            });
        }
        function save(list, source, rerender) {
            return __awaiter(this, void 0, void 0, function () {
                var have, fresh;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            have = {};
                            rows().forEach(function (r) {
                                have[r.external_id || "t:" + r.title + "|" + r.due_date] = 1;
                            });
                            fresh = list.filter(function (o) { return !have[o.uid || "t:" + o.title + "|" + (o.date || null)]; }).map(function (o) { return ({ title: o.title, due_date: o.date || today(), due_time: o.time || null, notes: o.notes || null, repeat: o.repeat || "", external_id: o.uid || null, source: source }); });
                            if (!fresh.length)
                                return [2 /*return*/, toast("Rien de nouveau \xE0 importer")];
                            return [4 /*yield*/, db.addMany("family_reminders", fresh)];
                        case 1:
                            _d.sent();
                            toast("".concat(fresh.length, " rappel").concat(fresh.length > 1 ? "s" : "", " import\u00E9").concat(fresh.length > 1 ? "s" : ""));
                            closeModal();
                            rerender();
                            return [2 /*return*/];
                    }
                });
            });
        }
        function importDialog(rerender) {
            var _this = this;
            openModal("<h2 class=\"script\">Importer des rappels</h2>\n    <p class=\"muted small\">Les rappels import\u00E9s sont enregistr\u00E9s dans le site : ils ne disparaissent plus lors des mises \u00E0 jour.</p>\n    <label class=\"field\"><span>Fichier .ics (Rappels Apple, Google Agenda, Outlook\u2026)</span><input type=\"file\" id=\"remFile\" accept=\".ics,text/calendar\"></label>\n    <form id=\"remUrl\" class=\"stack\"><label class=\"field\"><span>Ou lien iCal (https:// ou webcal://)</span><input name=\"url\" placeholder=\"https://\u2026\"></label><button class=\"btn\" type=\"submit\">Importer ce lien</button></form>\n    <form id=\"remText\" class=\"stack\"><label class=\"field\"><span>Ou collez une liste (un rappel par ligne, \u00AB titre ; 12/12/2026 ; 09:30 \u00BB)</span><textarea name=\"t\" rows=\"4\"></textarea></label><button class=\"btn\" type=\"submit\">Importer la liste</button></form>\n    <div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn\" data-close>Fermer</button></div>", {
                onMount: function (r) {
                    $("[data-close]", r).onclick = closeModal;
                    $("#remFile", r).onchange = function (e) {
                        var f = e.target.files[0];
                        if (!f)
                            return;
                        var fr = new FileReader();
                        fr.onload = function () { return save(parseTodos(fr.result), "import", rerender).catch(function (err) { return toast(err.message, "err"); }); };
                        fr.readAsText(f);
                    };
                    $("#remUrl", r).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var u, _d, _e, err_23;
                        return __generator(this, function (_f) {
                            switch (_f.label) {
                                case 0:
                                    e.preventDefault();
                                    u = ics.normUrl(e.target.url.value);
                                    if (!u)
                                        return [2 /*return*/];
                                    _f.label = 1;
                                case 1:
                                    _f.trys.push([1, 4, , 5]);
                                    toast("Lecture\u2026");
                                    _d = save;
                                    _e = parseTodos;
                                    return [4 /*yield*/, ics.fetchText(u)];
                                case 2: return [4 /*yield*/, _d.apply(void 0, [_e.apply(void 0, [_f.sent()]), "import", rerender])];
                                case 3:
                                    _f.sent();
                                    return [3 /*break*/, 5];
                                case 4:
                                    err_23 = _f.sent();
                                    toast(err_23.message, "err");
                                    return [3 /*break*/, 5];
                                case 5: return [2 /*return*/];
                            }
                        });
                    }); };
                    $("#remText", r).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var err_24;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.preventDefault();
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, save(parseLines(e.target.t.value), "import", rerender)];
                                case 2:
                                    _d.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    err_24 = _d.sent();
                                    toast(err_24.message, "err");
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                }
            });
        }
        var reminders = {
            html: function () {
                var all = rows().slice().sort(byDue), t = today(), open = all.filter(function (r) { return !r.done; }), done = all.filter(function (r) { return r.done; }).slice(-15).reverse();
                var late = open.filter(function (r) { return r.due_date && r.due_date < t; }), now = open.filter(function (r) { return r.due_date === t; }), later = open.filter(function (r) { return r.due_date && r.due_date > t; }), none = open.filter(function (r) { return !r.due_date; });
                var sec = function (h, l) { return l.length ? "<h4>".concat(h, "</h4>").concat(l.map(item).join("")) : ""; };
                return "<div class=\"card glass\"><div class=\"sectionhead\"><h3 class=\"script\">Rappels</h3><span><button class=\"btn primary\" id=\"remAdd\">\uFF0B Nouveau rappel</button> <button class=\"btn\" id=\"remImp\">Importer</button></span></div>\n      ".concat(open.length ? sec("En retard", late) + sec("Aujourd\u2019hui", now) + sec("\xC0 venir", later) + sec("Sans date", none) : '<div class="empty">Aucun rappel. Ajoutez-en un ou importez ceux de votre agenda.</div>', "\n      ").concat(done.length ? "<h4>Termin\u00E9s</h4>".concat(done.map(item).join("")) : "", "</div>");
            },
            bind: function (root, rerender) {
                var _this = this;
                $("#remAdd", root).onclick = function () { return editor(null, rerender); };
                $("#remImp", root).onclick = function () { return importDialog(rerender); };
                $$("[data-redit]", root).forEach(function (b) { return b.onclick = function () { return editor(rows().find(function (x) { return x.id === b.dataset.redit; }), rerender); }; });
                $$("[data-rdone]", root).forEach(function (b) { return b.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var r, err_25;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                r = rows().find(function (x) { return x.id === b.dataset.rdone; });
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, complete(b.dataset.rdone, !r.done)];
                            case 2:
                                _d.sent();
                                rerender();
                                return [3 /*break*/, 4];
                            case 3:
                                err_25 = _d.sent();
                                toast(err_25.message, "err");
                                return [3 /*break*/, 4];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); }; });
            }
        };
        return { dueToday: dueToday, complete: complete, cardHTML: cardHTML, bindCard: bindCard, reminders: reminders };
    })();
    __m.wxcore = (function () {
        var db = __m.db;
        var jget = function (k) {
            try {
                return JSON.parse(localStorage.getItem(k));
            }
            catch (e) {
                return null;
            }
        };
        var jset = function (k, v) {
            try {
                localStorage.setItem(k, JSON.stringify(v));
            }
            catch (e) {
            }
        };
        var timeout = function (p, ms) { return Promise.race([p, new Promise(function (_, rej) { return setTimeout(function () { return rej(new Error("d\xE9lai d\xE9pass\xE9")); }, ms); })]); };
        var viaProxy = false;
        var via = function () { return viaProxy; };
        var fnName = function () { return window.FN_LABELS || "wine-labels"; };
        function getJSON(url) {
            return __awaiter(this, void 0, void 0, function () {
                var r, e_53, sb, _d, data, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (!!viaProxy) return [3 /*break*/, 6];
                            _e.label = 1;
                        case 1:
                            _e.trys.push([1, 5, , 6]);
                            return [4 /*yield*/, timeout(fetch(url), 1e4)];
                        case 2:
                            r = _e.sent();
                            if (!r.ok) return [3 /*break*/, 4];
                            return [4 /*yield*/, r.json()];
                        case 3: return [2 /*return*/, _e.sent()];
                        case 4: return [3 /*break*/, 6];
                        case 5:
                            e_53 = _e.sent();
                            return [3 /*break*/, 6];
                        case 6:
                            sb = db.store.sb;
                            if (!sb)
                                throw new Error("Failed to fetch");
                            return [4 /*yield*/, timeout(sb.functions.invoke(fnName(), { body: { proxy: url } }), 15e3)];
                        case 7:
                            _d = _e.sent(), data = _d.data, error = _d.error;
                            if (error || !data || data.error)
                                throw new Error("relais indisponible (" + (error && error.message || data && data.error || "vide") + ") : mettez \xE0 jour la fonction " + fnName());
                            viaProxy = true;
                            return [2 /*return*/, data];
                    }
                });
            });
        }
        var KIND = function (c) { return c === 0 ? "sun" : c <= 2 ? "part" : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle" : c <= 67 ? "rain" : c <= 77 ? "snow" : c <= 82 ? "rain" : c <= 86 ? "snow" : "storm"; };
        var LABEL = { sun: "D\xE9gag\xE9", part: "\xC9claircies", cloud: "Nuageux", fog: "Brouillard", drizzle: "Bruine", rain: "Pluie", snow: "Neige", storm: "Orage" };
        var CLOUD = '<path d="M9 26a6 6 0 0 1 1-11.9A8 8 0 0 1 25.4 13 5.5 5.5 0 0 1 25 26z" fill="#c9d3de"/>';
        var ICON = {
            sun: '<circle cx="16" cy="16" r="6" fill="#f6b73c"/><g stroke="#f6b73c" stroke-width="2" stroke-linecap="round"><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></g>',
            part: '<circle cx="12" cy="11" r="5" fill="#f6b73c"/>' + CLOUD.replace("M9 26", "M10 28").replace(/a6 6/, "a6 6"),
            cloud: CLOUD,
            fog: CLOUD + '<g stroke="#9aa7b5" stroke-width="2" stroke-linecap="round"><path d="M6 28h20M9 31h14"/></g>',
            drizzle: CLOUD + '<g stroke="#5b9bd5" stroke-width="2" stroke-linecap="round"><path d="M11 28l-1 3M17 28l-1 3M23 28l-1 3"/></g>',
            rain: CLOUD + '<g stroke="#3f84c9" stroke-width="2.4" stroke-linecap="round"><path d="M11 27.5l-2 4M17 27.5l-2 4M23 27.5l-2 4"/></g>',
            snow: CLOUD + '<g fill="#8fb8e0"><circle cx="11" cy="29" r="1.8"/><circle cx="17" cy="30.5" r="1.8"/><circle cx="23" cy="29" r="1.8"/></g>',
            storm: CLOUD.replace("#c9d3de", "#9aa5b3") + '<path d="M17 24l-4 6h4l-2 5 6-8h-4l2-3z" fill="#f6b73c"/>'
        };
        var icon = function (k, s) {
            if (s === void 0) { s = 34; }
            return "<svg class=\"wxi\" viewBox=\"0 0 32 36\" width=\"".concat(s, "\" height=\"").concat(s, "\" aria-hidden=\"true\">").concat(ICON[k], "</svg>");
        };
        var CITY_KEY = "family-city";
        var DEFAULT_CITY = { name: "Joinville-le-Pont", lat: 48.8225, lon: 2.4733 };
        var city = function () { return jget(CITY_KEY) || DEFAULT_CITY; };
        var setCity = function (c) {
            jset(CITY_KEY, { name: c.name, lat: c.lat, lon: c.lon });
        };
        function geocode(name) {
            return __awaiter(this, void 0, void 0, function () {
                var j;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0: return [4 /*yield*/, getJSON("https://geocoding-api.open-meteo.com/v1/search?count=5&language=fr&name=" + encodeURIComponent(name))];
                        case 1:
                            j = _d.sent();
                            return [2 /*return*/, (j.results || []).map(function (x) { return ({ name: x.name, region: x.admin1 || "", country: x.country || "", lat: x.latitude, lon: x.longitude }); })];
                    }
                });
            });
        }
        return { jget: jget, jset: jset, timeout: timeout, via: via, fnName: fnName, getJSON: getJSON, KIND: KIND, LABEL: LABEL, icon: icon, city: city, setCity: setCity, geocode: geocode };
    })();
    __m.photos = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, compressImage = _d.compressImage;
        var db = __m.db;
        var ext = {}, extAt = 0, extBusy = false, extErr = {};
        var linked = function () { return db.store.t.family_albums || []; };
        var t = function () {
            var l = (db.store.t.family_photos || []).slice();
            linked().forEach(function (a) {
                (ext[a.id] || []).forEach(function (x, i) { return l.push({ id: "x:" + a.id + ":" + i, url: x.u, thumb_url: x.t || x.u, album: a.name, taken_at: x.d || null, created_at: x.d || a.created_at, ext: true, uploader: a.kind === "icloud" ? "iCloud" : "Google Photos" }); });
            });
            return l;
        };
        var photoList = function () { return t(); };
        var loadLinked = function () { return loadExt(false); };
        function loadExt(force) {
            return __awaiter(this, void 0, void 0, function () {
                var changed, _d, _e, a, _f, data, error, e_54, e_55_1;
                var e_55, _g;
                return __generator(this, function (_h) {
                    switch (_h.label) {
                        case 0:
                            if (extBusy || !linked().length || !db.store.sb)
                                return [2 /*return*/, false];
                            if (!force && Date.now() - extAt < 20 * 60 * 1e3 && Object.keys(ext).length)
                                return [2 /*return*/, false];
                            extBusy = true;
                            extAt = Date.now();
                            changed = false;
                            _h.label = 1;
                        case 1:
                            _h.trys.push([1, 8, 9, 10]);
                            _d = __values(linked()), _e = _d.next();
                            _h.label = 2;
                        case 2:
                            if (!!_e.done) return [3 /*break*/, 7];
                            a = _e.value;
                            _h.label = 3;
                        case 3:
                            _h.trys.push([3, 5, , 6]);
                            return [4 /*yield*/, db.store.sb.functions.invoke(window.FN_LABELS || "wine-labels", { body: { album: a.url } })];
                        case 4:
                            _f = _h.sent(), data = _f.data, error = _f.error;
                            if (error || !data)
                                throw new Error(error && error.message || "r\xE9ponse vide");
                            if (data.error)
                                throw new Error(data.error);
                            ext[a.id] = data.photos || [];
                            delete extErr[a.id];
                            changed = true;
                            return [3 /*break*/, 6];
                        case 5:
                            e_54 = _h.sent();
                            extErr[a.id] = e_54.message || String(e_54);
                            return [3 /*break*/, 6];
                        case 6:
                            _e = _d.next();
                            return [3 /*break*/, 2];
                        case 7: return [3 /*break*/, 10];
                        case 8:
                            e_55_1 = _h.sent();
                            e_55 = { error: e_55_1 };
                            return [3 /*break*/, 10];
                        case 9:
                            try {
                                if (_e && !_e.done && (_g = _d.return)) _g.call(_d);
                            }
                            finally { if (e_55) throw e_55.error; }
                            return [7 /*endfinally*/];
                        case 10:
                            extBusy = false;
                            return [2 /*return*/, changed];
                    }
                });
            });
        }
        function albumsDialog(rerender) {
            var _this = this;
            var body = function () { return "<h2 class=\"script\">Albums Google Photos / iCloud</h2>\n    <p class=\"muted small\">Dans Google Photos ou Photos (iCloud), partagez un album puis copiez son lien de partage (Google : \u00AB Partager \u203A Cr\u00E9er un lien \u00BB ; Apple : \u00AB Partager \u203A Lien iCloud \u00BB / \u00AB Site web public \u00BB). Les nouvelles photos ajout\u00E9es \u00E0 l\u2019album apparaissent ensuite ici automatiquement. Les photos restent chez Google ou Apple.</p>\n    ".concat(linked().map(function (a) { return "<div class=\"row\"><span class=\"grow\"><b>".concat(esc(a.name), "</b> <small class=\"muted\">").concat(a.kind === "icloud" ? "iCloud" : "Google Photos", " \u00B7 ").concat((ext[a.id] || []).length, " photo").concat((ext[a.id] || []).length > 1 ? "s" : "", "</small>").concat(extErr[a.id] ? "<br><small class=\"err\">".concat(esc(extErr[a.id]), "</small>") : "", "</span><button class=\"btn small\" data-adel=\"").concat(a.id, "\">Retirer</button></div>"); }).join("") || '<p class="muted">Aucun album li\xE9.</p>', "\n    <form id=\"albForm\" class=\"stack\"><label class=\"field\"><span>Nom</span><input name=\"name\" placeholder=\"Ex. Vacances d\u2019\u00E9t\u00E9\" required></label>\n    <label class=\"field\"><span>Lien de partage</span><input name=\"url\" placeholder=\"https://photos.app.goo.gl/\u2026 ou https://www.icloud.com/sharedalbum/#\u2026\" required></label><button class=\"btn primary\" type=\"submit\">Lier cet album</button></form>\n    <div class=\"formactions\"><button class=\"btn\" id=\"albRefresh\">Actualiser</button><span class=\"grow\"></span><button class=\"btn\" data-close>Fermer</button></div>"); };
            var mount = function (r) {
                $("[data-close]", r).onclick = function () {
                    closeModal();
                    rerender();
                };
                $$("[data-adel]", r).forEach(function (b) { return b.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0: return [4 /*yield*/, db.del("family_albums", b.dataset.adel)];
                            case 1:
                                _d.sent();
                                delete ext[b.dataset.adel];
                                openModal(body(), { onMount: mount });
                                return [2 /*return*/];
                        }
                    });
                }); }; });
                $("#albRefresh", r).onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                e.target.disabled = true;
                                e.target.textContent = "Chargement\u2026";
                                return [4 /*yield*/, loadExt(true)];
                            case 1:
                                _d.sent();
                                openModal(body(), { onMount: mount });
                                return [2 /*return*/];
                        }
                    });
                }); };
                $("#albForm", r).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    var f, u, kind, err_26, b;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                e.preventDefault();
                                f = e.target, u = f.url.value.trim(), kind = /icloud\.com/i.test(u) ? "icloud" : "google";
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, db.add("family_albums", { name: f.name.value.trim(), url: u, kind: kind })];
                            case 2:
                                _d.sent();
                                return [3 /*break*/, 4];
                            case 3:
                                err_26 = _d.sent();
                                toast(/family_albums|relation|schema/i.test(err_26.message) ? "Ex\xE9cutez 006_calendars_reminders.sql dans Supabase" : err_26.message, "err");
                                return [2 /*return*/];
                            case 4:
                                b = f.querySelector("button");
                                b.disabled = true;
                                b.textContent = "Chargement\u2026";
                                return [4 /*yield*/, loadExt(true)];
                            case 5:
                                _d.sent();
                                openModal(body(), { onMount: mount });
                                return [2 /*return*/];
                        }
                    });
                }); };
            };
            openModal(body(), { wide: true, onMount: mount });
        }
        var album = "", limit = 60;
        var MARK = "/object/public/photos/";
        var pathOf = function (u) {
            var i = String(u || "").indexOf(MARK);
            return i < 0 ? null : decodeURIComponent(String(u).slice(i + MARK.length));
        };
        var sorted = function () { return t().slice().sort(function (a, b) { return String(b.taken_at || b.created_at || "").localeCompare(String(a.taken_at || a.created_at || "")); }); };
        var albums = function () {
            var m = {};
            t().forEach(function (p) {
                var a = p.album || "Vrac";
                m[a] = (m[a] || 0) + 1;
            });
            return m;
        };
        var monthLabel = function (s) {
            var d = new Date(s);
            return isNaN(d) ? "Sans date" : d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
        };
        var photos = {
            html: function () {
                var al = albums(), names = Object.keys(al).sort(), list = sorted().filter(function (p) { return !album || (p.album || "Vrac") === album; }), shown = list.slice(0, limit);
                var last = "", body = "";
                shown.forEach(function (p) {
                    var m = monthLabel(p.taken_at || p.created_at);
                    if (m !== last) {
                        body += "".concat(last ? "</div>" : "", "<h4 class=\"pmonth\">").concat(esc(m), "</h4><div class=\"pgrid\">");
                        last = m;
                    }
                    body += "<button class=\"pth\" data-ph=\"".concat(p.id, "\" aria-label=\"Ouvrir la photo\"><span style=\"background-image:url('").concat(esc(p.thumb_url || p.url), "')\"></span></button>");
                });
                if (last)
                    body += "</div>";
                return "<div class=\"card glass accent\"><b>Photos de la famille.</b> Chacun envoie ses photos depuis son t\u00E9l\u00E9phone : le s\u00E9lecteur propose la phototh\u00E8que (Apple Photos, Google Photos, appareil photo\u2026). Elles sont ensuite visibles sur tous vos appareils.</div>\n      <div class=\"bar\"><input id=\"palbum\" list=\"palbums\" placeholder=\"Album (ex. Vacances)\" value=\"".concat(esc(album || ""), "\" aria-label=\"Album d\u2019envoi\"><datalist id=\"palbums\">").concat(names.map(function (n) { return "<option value=\"".concat(esc(n), "\">"); }).join(""), "</datalist>\n        <button class=\"btn\" id=\"palink\">Albums Google / Apple</button><button class=\"btn\" id=\"pshow\">Diaporama</button><label class=\"btn primary filebtn\">\uFF0B Ajouter des photos<input type=\"file\" id=\"pfiles\" accept=\"image/*\" multiple hidden></label></div>\n      <div class=\"chips\"><button class=\"chip ").concat(!album ? "on" : "", "\" data-alb=\"\">Toutes (").concat(t().length, ")</button>").concat(names.map(function (n) { return "<button class=\"chip ".concat(album === n ? "on" : "", "\" data-alb=\"").concat(esc(n), "\">").concat(esc(n), " (").concat(al[n], ")</button>"); }).join(""), "</div>\n      ").concat(body || '<div class="empty">Aucune photo pour le moment.</div>', "\n      ").concat(list.length > limit ? "<p style=\"text-align:center\"><button class=\"btn\" id=\"pmore\">Afficher plus (".concat(list.length - limit, ")</button></p>") : "", "\n      <p class=\"muted small\">Stockage gratuit Supabase (1 Go) : les photos sont r\u00E9duites \u00E0 1600 px pour en garder beaucoup.</p>");
            },
            bind: function (root, rerender) {
                var _this = this;
                $$("[data-alb]", root).forEach(function (b) { return b.onclick = function () {
                    album = b.dataset.alb;
                    limit = 60;
                    rerender();
                }; });
                var more = $("#pmore", root);
                if (more)
                    more.onclick = function () {
                        limit += 60;
                        rerender();
                    };
                $$("[data-ph]", root).forEach(function (b) { return b.onclick = function () { return viewer(b.dataset.ph, rerender); }; });
                $("#pshow", root).onclick = function () { return slideDialog(); };
                $("#palink", root).onclick = function () { return albumsDialog(rerender); };
                loadExt(false).then(function (ch) {
                    if (ch && document.getElementById("palink") && !document.getElementById("dlg").hasAttribute("open"))
                        rerender();
                });
                $("#pfiles", root).onchange = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    var files, alb, ok, fail, i, big, thumb, url, turl, err_27;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                files = [].slice.call(e.target.files || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|heic|webp)$/i.test(f.name); });
                                e.target.value = "";
                                if (!files.length)
                                    return [2 /*return*/];
                                alb = ($("#palbum", root).value || "").trim() || "Vrac";
                                ok = 0, fail = "";
                                i = 0;
                                _d.label = 1;
                            case 1:
                                if (!(i < files.length)) return [3 /*break*/, 10];
                                toast("Envoi ".concat(i + 1, "/").concat(files.length, "\u2026"));
                                _d.label = 2;
                            case 2:
                                _d.trys.push([2, 8, , 9]);
                                return [4 /*yield*/, compressImage(files[i], 1600, 0.8)];
                            case 3:
                                big = _d.sent();
                                return [4 /*yield*/, compressImage(files[i], 420, 0.75)];
                            case 4:
                                thumb = _d.sent();
                                return [4 /*yield*/, db.uploadPhoto(big, "album")];
                            case 5:
                                url = _d.sent();
                                return [4 /*yield*/, db.uploadPhoto(thumb, "album")];
                            case 6:
                                turl = _d.sent();
                                return [4 /*yield*/, db.add("family_photos", { url: url, thumb_url: turl, path: pathOf(url), thumb_path: pathOf(turl), album: alb, uploader: db.store.displayName || "", taken_at: new Date(files[i].lastModified || Date.now()).toISOString() })];
                            case 7:
                                _d.sent();
                                ok++;
                                return [3 /*break*/, 9];
                            case 8:
                                err_27 = _d.sent();
                                fail = err_27.message || String(err_27);
                                return [3 /*break*/, 9];
                            case 9:
                                i++;
                                return [3 /*break*/, 1];
                            case 10:
                                toast(ok ? "".concat(ok, " photo").concat(ok > 1 ? "s" : "", " ajout\u00E9e").concat(ok > 1 ? "s" : "").concat(fail ? " (erreur : " + fail + ")" : "") : "Envoi impossible : " + fail, ok ? void 0 : "err");
                                album = alb;
                                rerender();
                                return [2 /*return*/];
                        }
                    });
                }); };
            }
        };
        function viewer(id, rerender) {
            var _this = this;
            var list = sorted().filter(function (p) { return !album || (p.album || "Vrac") === album; });
            var i = list.findIndex(function (p) { return p.id === id; });
            if (i < 0)
                return;
            var draw = function () {
                var p = list[i];
                openModal("<div class=\"detail pview\"><div class=\"pimg\"><img src=\"".concat(esc(p.url), "\" alt=\"").concat(esc(p.caption || ""), "\"></div>\n      <div class=\"pnav\"><button class=\"btn\" id=\"pprev\" ").concat(i === 0 ? "disabled" : "", ">\u2039</button><span class=\"grow muted small\">").concat(i + 1, " / ").concat(list.length, " \u00B7 ").concat(esc(monthLabel(p.taken_at || p.created_at))).concat(p.uploader ? " \xB7 " + esc(p.uploader) : "", "</span><button class=\"btn\" id=\"pnext\" ").concat(i === list.length - 1 ? "disabled" : "", ">\u203A</button></div>\n      ").concat(p.ext ? "" : "<label class=\"field\"><span>L\u00E9gende</span><input id=\"pcap\" value=\"".concat(esc(p.caption || ""), "\" maxlength=\"200\"></label>\n      <label class=\"field\"><span>Album</span><input id=\"palb\" value=\"").concat(esc(p.album || "Vrac"), "\" maxlength=\"60\"></label>"), "\n      <div class=\"formactions wrap\"><a class=\"btn\" href=\"").concat(esc(p.url), "\" target=\"_blank\" rel=\"noopener\">Ouvrir / enregistrer</a>").concat(p.ext ? "" : '<button class="btn danger" id="pdel">Supprimer</button><span class="grow"></span><button class="btn" id="psave">Enregistrer</button>', "<button class=\"btn ghost\" data-close>Fermer</button></div></div>"), {
                    wide: true,
                    onMount: function (r) {
                        $("[data-close]", r).onclick = function () {
                            closeModal();
                            rerender();
                        };
                        $("#pprev", r).onclick = function () {
                            i--;
                            draw();
                        };
                        $("#pnext", r).onclick = function () {
                            i++;
                            draw();
                        };
                        if ($("#psave", r))
                            $("#psave", r).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                                var err_28;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            _d.trys.push([0, 2, , 3]);
                                            return [4 /*yield*/, db.patch("family_photos", p.id, { caption: $("#pcap", r).value.trim(), album: $("#palb", r).value.trim() || "Vrac" })];
                                        case 1:
                                            _d.sent();
                                            toast("Enregistr\xE9");
                                            return [3 /*break*/, 3];
                                        case 2:
                                            err_28 = _d.sent();
                                            toast(err_28.message, "err");
                                            return [3 /*break*/, 3];
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            }); };
                        if ($("#pdel", r))
                            $("#pdel", r).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                                var paths, err_29;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            if (!window.confirm("Supprimer cette photo pour toute la famille ?"))
                                                return [2 /*return*/];
                                            _d.label = 1;
                                        case 1:
                                            _d.trys.push([1, 3, , 4]);
                                            return [4 /*yield*/, db.del("family_photos", p.id)];
                                        case 2:
                                            _d.sent();
                                            paths = [p.path, p.thumb_path].filter(Boolean);
                                            if (paths.length)
                                                db.store.sb.storage.from("photos").remove(paths).then(null, function () {
                                                });
                                            closeModal();
                                            rerender();
                                            return [3 /*break*/, 4];
                                        case 3:
                                            err_29 = _d.sent();
                                            toast(err_29.message, "err");
                                            return [3 /*break*/, 4];
                                        case 4: return [2 /*return*/];
                                    }
                                });
                            }); };
                    }
                });
            };
            draw();
        }
        var SS_KEY = "family-slideshow";
        var ssGet = function () {
            try {
                return JSON.parse(localStorage.getItem(SS_KEY)) || {};
            }
            catch (e) {
                return {};
            }
        };
        function slideDialog() {
            var o = ssGet(), al = albums(), names = Object.keys(al).sort(), cur = album || o.album || "";
            var opt = function (v, l, c) { return "<option value=\"".concat(esc(v), "\" ").concat(String(v) === String(c) ? "selected" : "", ">").concat(esc(l), "</option>"); };
            openModal("<div class=\"detail\"><h2 class=\"script\">Diaporama</h2>\n    <p class=\"muted small\">Pour utiliser l\u2019iPad comme cadre photo : branchez-le, r\u00E9glez \u00AB Verrouillage automatique \u00BB sur \u00AB Jamais \u00BB (R\u00E9glages \u203A \u00C9cran et luminosit\u00E9), puis lancez le diaporama. Pour un plein \u00E9cran sans barre Safari, ajoutez le site \u00E0 l\u2019\u00E9cran d\u2019accueil.</p>\n    <label class=\"field\"><span>Album</span><select id=\"ssAlb\">".concat(opt("", "Toutes les photos (" + t().length + ")", cur)).concat(names.map(function (n) { return opt(n, n + " (" + al[n] + ")", cur); }).join(""), "</select></label>\n    <label class=\"field\"><span>Dur\u00E9e d\u2019affichage</span><select id=\"ssSec\">").concat([5, 10, 20, 30, 60, 300].map(function (n) { return opt(n, n >= 60 ? n / 60 + " min" : n + " s", o.sec || 10); }).join(""), "</select></label>\n    <label class=\"field\"><span>Ordre</span><select id=\"ssOrd\">").concat(opt("rand", "Al\xE9atoire", o.ord || "rand")).concat(opt("date", "Du plus r\xE9cent au plus ancien", o.ord), "</select></label>\n    <label class=\"field\"><span>Affichage</span><select id=\"ssFit\">").concat(opt("contain", "Photo enti\xE8re", o.fit || "contain")).concat(opt("cover", "Remplir l\u2019\xE9cran (rogner)", o.fit), "</select></label>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"ssClock\" ").concat(o.clock === false ? "" : "checked", "> <span>Afficher l\u2019heure et la date</span></label>\n    <label class=\"field check\"><input type=\"checkbox\" id=\"ssCap\" ").concat(o.cap === false ? "" : "checked", "> <span>Afficher les l\u00E9gendes</span></label>\n    <div class=\"formactions\"><button class=\"btn ghost\" data-close>Annuler</button><span class=\"grow\"></span><button class=\"btn primary\" id=\"ssGo\">Lancer</button></div></div>"), {
                onMount: function (r) {
                    $("[data-close]", r).onclick = closeModal;
                    $("#ssGo", r).onclick = function () {
                        var cfg = { album: $("#ssAlb", r).value, sec: +$("#ssSec", r).value, ord: $("#ssOrd", r).value, fit: $("#ssFit", r).value, clock: $("#ssClock", r).checked, cap: $("#ssCap", r).checked };
                        try {
                            localStorage.setItem(SS_KEY, JSON.stringify(cfg));
                        }
                        catch (e) {
                        }
                        var list = sorted().filter(function (p) { return !cfg.album || (p.album || "Vrac") === cfg.album; });
                        if (!list.length) {
                            toast("Aucune photo dans cet album", "err");
                            return;
                        }
                        closeModal();
                        slideshow(list, cfg);
                    };
                }
            });
        }
        function slideshow(list, cfg) {
            var order = list.slice();
            if (cfg.ord === "rand")
                for (var i2 = order.length - 1; i2 > 0; i2--) {
                    var j = Math.floor(Math.random() * (i2 + 1)), x = order[i2];
                    order[i2] = order[j];
                    order[j] = x;
                }
            var box = document.createElement("div");
            box.id = "slideshow";
            box.innerHTML = '<div class="ssl on"></div><div class="ssl"></div><div class="sscap"></div><div class="ssclock"></div><div class="ssbar"><button id="ssPrev">\u2039</button><button id="ssPlay">Pause</button><button id="ssNext">\u203A</button><button id="ssClose">Fermer</button></div>';
            document.body.appendChild(box);
            var layers = [box.children[0], box.children[1]], cap = box.querySelector(".sscap"), clock = box.querySelector(".ssclock"), bar = box.querySelector(".ssbar");
            var i = -1, top = 0, timer = null, hide = null, playing = true;
            box.setAttribute("data-fit", cfg.fit || "contain");
            var show = function (n) {
                i = (n + order.length) % order.length;
                var p = order[i], img = new Image();
                img.onload = function () {
                    top = 1 - top;
                    layers[top].style.backgroundImage = "url('" + p.url.replace(/'/g, "%27") + "')";
                    layers[top].className = "ssl on";
                    layers[1 - top].className = "ssl";
                };
                img.onerror = function () {
                    if (order.length > 1)
                        show(i + 1);
                };
                img.src = p.url;
                cap.textContent = cfg.cap === false ? "" : p.caption || "";
                var nx = order[(i + 1) % order.length];
                if (nx) {
                    var pre = new Image();
                    pre.src = nx.url;
                }
            };
            var tick = function () {
                if (!document.getElementById("slideshow")) {
                    clearInterval(timer);
                    clearInterval(clk);
                    return;
                }
                if (playing)
                    show(i + 1);
            };
            var clockUpdate = function () {
                if (cfg.clock === false) {
                    clock.style.display = "none";
                    return;
                }
                var d = /* @__PURE__ */ new Date();
                clock.innerHTML = "<b>" + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + "</b><span>" + d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + "</span>";
            };
            var clk = setInterval(clockUpdate, 15e3);
            clockUpdate();
            var close = function () {
                clearInterval(timer);
                clearInterval(clk);
                clearTimeout(hide);
                if (box.parentNode)
                    box.parentNode.removeChild(box);
            };
            var reset = function () {
                clearInterval(timer);
                timer = setInterval(tick, Math.max(3, cfg.sec || 10) * 1e3);
            };
            var wake = function () {
                bar.className = "ssbar vis";
                clearTimeout(hide);
                hide = setTimeout(function () {
                    bar.className = "ssbar";
                }, 4e3);
            };
            box.onclick = function (e) {
                if (e.target.tagName !== "BUTTON")
                    wake();
            };
            $("#ssNext", box).onclick = function () {
                show(i + 1);
                reset();
                wake();
            };
            $("#ssPrev", box).onclick = function () {
                show(i - 1);
                reset();
                wake();
            };
            $("#ssPlay", box).onclick = function () {
                playing = !playing;
                $("#ssPlay", box).textContent = playing ? "Pause" : "Lecture";
                wake();
            };
            $("#ssClose", box).onclick = close;
            show(0);
            reset();
            wake();
        }
        return { photoList: photoList, loadLinked: loadLinked, photos: photos };
    })();
    __m.weather = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, parseYmd = _d.parseYmd;
        var _e = __m.wxcore, jget = _e.jget, jset = _e.jset, getJSON = _e.getJSON, KIND = _e.KIND, LABEL = _e.LABEL, icon = _e.icon, city = _e.city, setCity = _e.setCity, geocode = _e.geocode;
        var KEY = "family-weather-full";
        var data = jget(KEY), loading = false, err = "", lastTry = 0, results = null;
        var DIRS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"];
        var dirOf = function (d) { return DIRS[Math.round((d % 360 + 360) % 360 / 22.5) % 16]; };
        var hh = function (s) { return s.slice(11, 16).replace(":00", " h").replace(/^0/, ""); };
        var dayName = function (s, long) {
            var d = parseYmd(s.slice(0, 10));
            return d.toLocaleDateString("fr-FR", long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric" });
        };
        var UVL = function (u) { return u < 3 ? "faible" : u < 6 ? "mod\xE9r\xE9" : u < 8 ? "\xE9lev\xE9" : u < 11 ? "tr\xE8s \xE9lev\xE9" : "extr\xEAme"; };
        var fullData = function () {
            var c = city();
            return data && data.key === c.lat + "," + c.lon ? data : null;
        };
        var isLoading = function () { return loading; };
        function loadFull(force) {
            return __awaiter(this, void 0, void 0, function () {
                var c, j, e_56;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            c = city();
                            if (loading)
                                return [2 /*return*/, false];
                            if (!force && fullData() && Date.now() - data.at < 30 * 60 * 1e3)
                                return [2 /*return*/, false];
                            loading = true;
                            err = "";
                            lastTry = Date.now();
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, 4, 5]);
                            return [4 /*yield*/, getJSON("https://api.open-meteo.com/v1/forecast?latitude=" + c.lat + "&longitude=" + c.lon + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max&timezone=auto&forecast_days=14")];
                        case 2:
                            j = _d.sent();
                            if (!j.current || !j.hourly || !j.daily)
                                throw new Error("r\xE9ponse m\xE9t\xE9o incompl\xE8te");
                            data = { key: c.lat + "," + c.lon, at: Date.now(), j: j };
                            jset(KEY, data);
                            return [2 /*return*/, true];
                        case 3:
                            e_56 = _d.sent();
                            err = e_56.message || "erreur";
                            return [2 /*return*/, false];
                        case 4:
                            loading = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        function upcoming(j, n) {
            var now = j.current.time.slice(0, 13), out = [];
            for (var i = 0; i < j.hourly.time.length && out.length < n; i++)
                if (j.hourly.time[i].slice(0, 13) >= now)
                    out.push(i);
            return out;
        }
        function alerts(j) {
            var a = [], idx = upcoming(j, 12), h = j.hourly;
            var rain = idx.find(function (i) { return (h.precipitation_probability[i] || 0) >= 60 || (h.precipitation[i] || 0) >= 0.5; });
            if (rain !== void 0) {
                var d = idx.indexOf(rain);
                a.push(d === 0 ? "Pluie en cours ou imminente" : "Pluie probable dans " + d + " h");
            }
            var gust = Math.max.apply(null, idx.map(function (i) { return h.wind_gusts_10m[i] || 0; }));
            if (gust >= 60)
                a.push("Rafales jusqu\u2019\xE0 " + Math.round(gust) + " km/h");
            var t = idx.map(function (i) { return h.temperature_2m[i]; });
            if (Math.min.apply(null, t) <= 0)
                a.push("Risque de gel");
            if (Math.max.apply(null, t) >= 32)
                a.push("Forte chaleur");
            return a;
        }
        function curve(j) {
            var idx = upcoming(j, 48), h = j.hourly, T = idx.map(function (i) { return h.temperature_2m[i]; }), P = idx.map(function (i) { return h.precipitation[i] || 0; });
            var lo = Math.floor(Math.min.apply(null, T)) - 1, hi = Math.ceil(Math.max.apply(null, T)) + 1, W = 480, H = 120, pm = Math.max(2, Math.max.apply(null, P));
            var x = function (i) { return i / (T.length - 1) * (W - 20) + 10; }, y = function (v) { return H - 18 - (v - lo) / (hi - lo) * (H - 38); };
            var pts = T.map(function (v, i) { return x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(" ");
            var bars = P.map(function (v, i) { return v > 0 ? "<rect x=\"".concat((x(i) - 3).toFixed(1), "\" y=\"").concat((H - 16 - v / pm * 30).toFixed(1), "\" width=\"6\" height=\"").concat((v / pm * 30).toFixed(1), "\" fill=\"#8fb7e3\" opacity=\".75\"/>") : ""; }).join("");
            var labs = idx.map(function (ix, i) { return i % 6 === 0 ? "<text x=\"".concat(x(i).toFixed(1), "\" y=\"").concat(H - 3, "\" class=\"wxl\" text-anchor=\"middle\">").concat(esc(hh(h.time[ix])), "</text>") : ""; }).join("");
            var dots = [0, Math.floor(T.length / 3), Math.floor(2 * T.length / 3), T.length - 1].map(function (i) { return "<text x=\"".concat(x(i).toFixed(1), "\" y=\"").concat((y(T[i]) - 6).toFixed(1), "\" class=\"wxl\" text-anchor=\"middle\">").concat(Math.round(T[i]), "\u00B0</text>"); }).join("");
            return "<svg viewBox=\"0 0 ".concat(W, " ").concat(H, "\" width=\"100%\" class=\"wxcurve\" role=\"img\" aria-label=\"Temp\u00E9rature et pr\u00E9cipitations sur 48 heures\">").concat(bars, "<polyline points=\"").concat(pts, "\" fill=\"none\" stroke=\"#e07a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>").concat(dots).concat(labs, "</svg>");
        }
        function html() {
            var c = city();
            var search = "<form id=\"wcForm\" class=\"inlineform\"><input type=\"search\" id=\"wcQ\" placeholder=\"Ville (ex. Lyon)\" aria-label=\"Ville\"><button class=\"btn primary\" type=\"submit\">Chercher</button></form>";
            if (results)
                return "<div class=\"card glass\"><h3 class=\"script\">Choisir la ville</h3>".concat(search).concat(results.map(function (r, i) { return "<button class=\"row evrow\" data-wc=\"".concat(i, "\"><span class=\"grow\"><b>").concat(esc(r.name), "</b><br><small>").concat(esc([r.region, r.country].filter(Boolean).join(", ")), "</small></span></button>"); }).join("") || '<p class="muted">Aucune ville trouv\xE9e.</p>', "<button class=\"btn ghost\" id=\"wcCancel\">Annuler</button></div>");
            var d = fullData();
            if (!d)
                return "<div class=\"card glass\"><h3 class=\"script\">M\u00E9t\u00E9o \u00B7 ".concat(esc(c.name), "</h3><p class=\"muted\">").concat(loading ? "Chargement\u2026" : esc(err ? "M\xE9t\xE9o indisponible : " + err : "\u2026"), "</p><button class=\"btn\" id=\"wcRefresh\">R\u00E9essayer</button> <button class=\"btn\" id=\"wcCity\">Changer de ville</button></div>");
            var j = d.j, cur = j.current, dl = j.daily, k = KIND(cur.weather_code), age = Math.round((Date.now() - d.at) / 6e4), al = alerts(j), hrs = upcoming(j, 48);
            var tile = function (t, v, s) { return "<div class=\"wxtile\"><small class=\"muted\">".concat(t, "</small><b>").concat(v, "</b>").concat(s ? "<small>".concat(s, "</small>") : "", "</div>"); };
            var min = Math.min.apply(null, dl.temperature_2m_min), max = Math.max.apply(null, dl.temperature_2m_max), span = Math.max(1, max - min);
            return "<div class=\"card glass wxfull\"><div class=\"wxhead\"><h3 class=\"script\">".concat(esc(c.name), "</h3><span class=\"grow\"></span><button class=\"btn small\" id=\"wcCity\">Changer de ville</button><button class=\"btn small\" id=\"wcRefresh\">Actualiser</button><button class=\"btn small primary\" id=\"wcAmb\">Mode \u00E9cran</button></div>\n    <div class=\"wxnow\">").concat(icon(k, 84), "<div><b class=\"wxtemp big\">").concat(Math.round(cur.temperature_2m), "\u00B0</b><br><span>").concat(LABEL[k], " \u00B7 ressenti ").concat(Math.round(cur.apparent_temperature), "\u00B0 \u00B7 min ").concat(Math.round(dl.temperature_2m_min[0]), "\u00B0 / max ").concat(Math.round(dl.temperature_2m_max[0]), "\u00B0</span></div></div>\n    ").concat(al.length ? "<div class=\"wxalert\">".concat(al.map(esc).join(" \xB7 "), "</div>") : "", "\n    <div class=\"wxtiles\">").concat(tile("Vent", Math.round(cur.wind_speed_10m) + " km/h", dirOf(cur.wind_direction_10m) + " \xB7 rafales " + Math.round(cur.wind_gusts_10m))).concat(tile("Humidit\xE9", Math.round(cur.relative_humidity_2m) + " %", "nuages " + Math.round(cur.cloud_cover) + " %")).concat(tile("Pression", Math.round(cur.pressure_msl) + " hPa", "")).concat(tile("Indice UV", Math.round(dl.uv_index_max[0]), UVL(dl.uv_index_max[0]))).concat(tile("Pluie aujourd\u2019hui", (dl.precipitation_sum[0] || 0).toFixed(1).replace(".", ",") + " mm", "probabilit\xE9 " + Math.round(dl.precipitation_probability_max[0] || 0) + " %")).concat(tile("Soleil", dl.sunrise[0].slice(11, 16) + " \u2192 " + dl.sunset[0].slice(11, 16), ""), "</div></div>\n    <div class=\"card glass\"><h3 class=\"script\">Prochaines heures</h3><div class=\"wxhours scroll\">").concat(hrs.slice(0, 24).map(function (i) {
                var kk = KIND(j.hourly.weather_code[i]);
                return "<div class=\"wxh\"><small>".concat(esc(hh(j.hourly.time[i])), "</small>").concat(icon(kk, 28), "<b>").concat(Math.round(j.hourly.temperature_2m[i]), "\u00B0</b><small>").concat(Math.round(j.hourly.precipitation_probability[i] || 0), " %</small></div>");
            }).join(""), "</div>\n    <h4 class=\"subh\">Temp\u00E9rature et pluie sur 48 h</h4>").concat(curve(j), "</div>\n    <div class=\"card glass\"><h3 class=\"script\">14 jours</h3>").concat(dl.time.map(function (t, i) {
                var kk = KIND(dl.weather_code[i]), l = (dl.temperature_2m_min[i] - min) / span * 100, w = Math.max(6, (dl.temperature_2m_max[i] - dl.temperature_2m_min[i]) / span * 100);
                return "<div class=\"wxday\"><span class=\"dn\">".concat(esc(i === 0 ? "Aujourd\u2019hui" : dayName(t)), "</span>").concat(icon(kk, 26), "<small class=\"dl muted\">").concat(LABEL[kk], "</small><span class=\"rg\"><small>").concat(Math.round(dl.temperature_2m_min[i]), "\u00B0</small><i class=\"wxbar\"><i style=\"left:").concat(l.toFixed(0), "%;width:").concat(w.toFixed(0), "%\"></i></i><small>").concat(Math.round(dl.temperature_2m_max[i]), "\u00B0</small></span><small class=\"muted dp\">").concat((dl.precipitation_sum[i] || 0) >= 0.1 ? dl.precipitation_sum[i].toFixed(1).replace(".", ",") + " mm" : "\u2014", "</small><small class=\"muted dw\">").concat(Math.round(dl.wind_speed_10m_max[i]), " km/h</small></div>");
            }).join(""), "\n    <p class=\"muted small\">").concat(loading ? "Mise \xE0 jour\u2026" : err ? esc("Mise \xE0 jour impossible (" + err + "), derni\xE8res donn\xE9es affich\xE9es.") : "Mis \xE0 jour il y a " + age + " min", " \u00B7 donn\u00E9es Open-Meteo</p></div>");
        }
        var weather = {
            html: html,
            bind: function (root, rerender, go) {
                var _this = this;
                var redraw = function () {
                    var y = window.pageYOffset;
                    rerender();
                    window.scrollTo(0, y);
                };
                var f = $("#wcForm", root);
                if (f)
                    f.onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var q, e2_1;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.preventDefault();
                                    q = $("#wcQ", root).value.trim();
                                    if (!q)
                                        return [2 /*return*/];
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, geocode(q)];
                                case 2:
                                    results = _d.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    e2_1 = _d.sent();
                                    toast("Recherche impossible : " + e2_1.message, "err");
                                    return [2 /*return*/];
                                case 4:
                                    redraw();
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                $$("[data-wc]", root).forEach(function (b) { return b.onclick = function () {
                    setCity(results[+b.dataset.wc]);
                    results = null;
                    data = null;
                    var p = loadFull(true);
                    redraw();
                    p.then(redraw);
                }; });
                var cc = $("#wcCity", root);
                if (cc)
                    cc.onclick = function () {
                        results = [];
                        redraw();
                    };
                var cx = $("#wcCancel", root);
                if (cx)
                    cx.onclick = function () {
                        results = null;
                        redraw();
                    };
                var rf = $("#wcRefresh", root);
                if (rf)
                    rf.onclick = function () {
                        var p = loadFull(true);
                        redraw();
                        p.then(redraw);
                    };
                var am = $("#wcAmb", root);
                if (am)
                    am.onclick = function () { return go("dashboard"); };
                if (!results && !loading && !(err && Date.now() - lastTry < 6e4)) {
                    var p = loadFull(false);
                    if (loading) {
                        setTimeout(redraw, 0);
                        p.then(function (ok) {
                            if (ok || err)
                                redraw();
                        });
                    }
                }
            }
        };
        return { fullData: fullData, isLoading: isLoading, loadFull: loadFull, upcoming: upcoming, alerts: alerts, weather: weather };
    })();
    __m.sport = (function () {
        var getJSON = __m.wxcore.getJSON;
        var LEAGUES = [["fra.1", "Ligue 1"], ["uefa.champions", "Ligue des champions"], ["fra.coupe_de_france", "Coupe de France"]];
        var d8 = function (d) { return d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2); };
        var cache = null, at = 0, busy = false;
        var isPsg = function (c) { return /paris saint|^psg$/i.test(c.team && (c.team.displayName || c.team.name || "")) || c.team && /^PSG$/i.test(c.team.abbreviation || ""); };
        function parse(ev, comp) {
            var c = ev.competitions && ev.competitions[0] || {}, cs = c.competitors || [], st = ev.status && ev.status.type || {};
            if (!cs.some(isPsg))
                return null;
            var home = cs.filter(function (x) { return x.homeAway === "home"; })[0] || cs[0], away = cs.filter(function (x) { return x.homeAway === "away"; })[0] || cs[1] || cs[0];
            return {
                state: st.state || "pre",
                done: !!st.completed,
                detail: st.shortDetail || st.detail || "",
                clock: ev.status && ev.status.displayClock || "",
                date: ev.date,
                comp: comp,
                home: home.team && (home.team.shortDisplayName || home.team.displayName) || "",
                away: away.team && (away.team.shortDisplayName || away.team.displayName) || "",
                hs: home.score,
                as: away.score
            };
        }
        function psg(force) {
            return __awaiter(this, void 0, void 0, function () {
                var live2, now_1, from_1, to_1, found_1, t_1, inPlay, recent, next, e_57;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            live2 = cache && cache.state === "in";
                            if (!force && cache !== null && Date.now() - at < (live2 ? 50 * 1e3 : 10 * 60 * 1e3))
                                return [2 /*return*/, cache || null];
                            if (busy)
                                return [2 /*return*/, cache || null];
                            busy = true;
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, 4, 5]);
                            now_1 = new Date(), from_1 = new Date(now_1.getTime() - 864e5), to_1 = new Date(now_1.getTime() + 2 * 864e5), found_1 = [];
                            return [4 /*yield*/, Promise.all(LEAGUES.map(function (l) { return __awaiter(_this, void 0, void 0, function () {
                                    var j, e_58;
                                    return __generator(this, function (_d) {
                                        switch (_d.label) {
                                            case 0:
                                                _d.trys.push([0, 2, , 3]);
                                                return [4 /*yield*/, getJSON("https://site.api.espn.com/apis/site/v2/sports/soccer/" + l[0] + "/scoreboard?dates=" + d8(from_1) + "-" + d8(to_1))];
                                            case 1:
                                                j = _d.sent();
                                                (j.events || []).forEach(function (ev) {
                                                    var m = parse(ev, l[1]);
                                                    if (m)
                                                        found_1.push(m);
                                                });
                                                return [3 /*break*/, 3];
                                            case 2:
                                                e_58 = _d.sent();
                                                return [3 /*break*/, 3];
                                            case 3: return [2 /*return*/];
                                        }
                                    });
                                }); }))];
                        case 2:
                            _d.sent();
                            t_1 = function (x) { return new Date(x.date).getTime(); };
                            inPlay = found_1.filter(function (m) { return m.state === "in"; })[0];
                            recent = found_1.filter(function (m) { return m.state === "post" && now_1.getTime() - t_1(m) < 12 * 3600 * 1e3; }).sort(function (a, b) { return t_1(b) - t_1(a); })[0];
                            next = found_1.filter(function (m) { return m.state === "pre" && t_1(m) - now_1.getTime() < 3600 * 1e3; }).sort(function (a, b) { return t_1(a) - t_1(b); })[0];
                            cache = inPlay || recent || next || false;
                            at = Date.now();
                            return [2 /*return*/, cache || null];
                        case 3:
                            e_57 = _d.sent();
                            return [2 /*return*/, cache || null];
                        case 4:
                            busy = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        var live = function () { return !!(cache && cache.state === "in"); };
        function line(m) {
            if (!m)
                return "";
            var hm = new Date(m.date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
            if (m.state === "pre")
                return { tag: "\xC0 venir", text: m.home + " \u2013 " + m.away, sub: "Coup d\u2019envoi \xE0 " + hm + " \xB7 " + m.comp };
            return { tag: m.state === "in" ? "EN DIRECT" : "Termin\xE9", text: m.home + " " + m.hs + " \u2013 " + m.as + " " + m.away, sub: (m.state === "in" ? (m.clock || m.detail) + " \xB7 " : "") + m.comp };
        }
        return { psg: psg, live: live, line: line };
    })();
    __m.ambiance = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, openModal = _d.openModal, closeModal = _d.closeModal, ymd = _d.ymd;
        var _e = __m.wxcore, jget = _e.jget, jset = _e.jset, icon = _e.icon, KIND = _e.KIND, LABEL = _e.LABEL, city = _e.city;
        var wx = __m.weather;
        var nw = __m.news;
        var ph = __m.photos;
        var sp = __m.sport;
        var KEY = "family-ambient";
        var DEF = { on: { weather: true, news: true, photos: true }, dur: { weather: 15, news: 20, photos: 40 }, every: 8, idle: 0, fit: "cover" };
        var NAMES = { weather: "M\xE9t\xE9o", news: "Actualit\xE9", photos: "Photos" };
        var cfg = function () {
            var c = jget(KEY) || {};
            return { on: Object.assign({}, DEF.on, c.on), dur: Object.assign({}, DEF.dur, c.dur), every: c.every || DEF.every, idle: c.idle || 0, fit: c.fit || DEF.fit };
        };
        var DURS = [5, 8, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300];
        var lab = function (s) { return s >= 60 ? s / 60 + " min" : s + " s"; };
        function ambientDialog() {
            var c = cfg();
            var sel = function (id, vals, cur, f) { return "<select id=\"".concat(id, "\">").concat(vals.map(function (v) { return "<option value=\"".concat(v, "\" ").concat(v === cur ? "selected" : "", ">").concat(f ? f(v) : lab(v), "</option>"); }).join(""), "</select>"); };
            openModal("<h2 class=\"script\">Mode \u00E9cran</h2><p class=\"muted small\">Les \u00E9crans d\u00E9filent tout seuls, comme sur un \u00E9cran d\u2019assistant. Touchez l\u2019\u00E9cran pour afficher les commandes.</p>\n    <form id=\"ambForm\" class=\"stack\">".concat(Object.keys(NAMES).map(function (k) { return "<div class=\"row\"><label class=\"grow\"><input type=\"checkbox\" data-on=\"".concat(k, "\" ").concat(c.on[k] ? "checked" : "", "> <b>").concat(NAMES[k], "</b></label><span class=\"muted small\">dur\u00E9e&nbsp;</span>").concat(sel("d_" + k, DURS, c.dur[k]), "</div>"); }).join(""), "\n    <div class=\"row\"><span class=\"grow\">Changement de photo (dans l\u2019\u00E9cran Photos)</span>").concat(sel("every", [4, 6, 8, 10, 15, 20, 30], c.every), "</div>\n    <div class=\"row\"><span class=\"grow\">Photos</span><select id=\"fit\"><option value=\"cover\" ").concat(c.fit === "cover" ? "selected" : "", ">Plein \u00E9cran (rogn\u00E9)</option><option value=\"contain\" ").concat(c.fit === "contain" ? "selected" : "", ">Enti\u00E8res</option></select></div>\n    <div class=\"row\"><span class=\"grow\">D\u00E9marrer seul apr\u00E8s inactivit\u00E9</span>").concat(sel("idle", [0, 2, 5, 10, 15, 30, 60], c.idle, function (v) { return v ? v + " min" : "jamais"; }), "</div>\n    <p class=\"muted small\">Pour garder l\u2019iPad allum\u00E9 : R\u00E9glages \u203A \u00C9cran et luminosit\u00E9 \u203A Verrouillage automatique \u203A Jamais, et branchez-le.</p>\n    <div class=\"formactions\"><button type=\"button\" class=\"btn\" data-close>Fermer</button><span class=\"grow\"></span><button class=\"btn primary\" type=\"submit\">Enregistrer et lancer</button></div></form>"), {
                onMount: function (r) {
                    $("[data-close]", r).onclick = function () {
                        save(r);
                        closeModal();
                        idleInit();
                    };
                    $("#ambForm", r).onsubmit = function (e) {
                        e.preventDefault();
                        save(r);
                        closeModal();
                        idleInit();
                        start();
                    };
                }
            });
            function save(r) {
                var n = { on: {}, dur: {}, every: +$("#every", r).value, idle: +$("#idle", r).value, fit: $("#fit", r).value };
                Object.keys(NAMES).forEach(function (k) {
                    n.on[k] = $("[data-on=" + k + "]", r).checked;
                    n.dur[k] = +$("#d_" + k, r).value;
                });
                if (!Object.keys(n.on).some(function (k) { return n.on[k]; }))
                    n.on.weather = true;
                jset(KEY, n);
            }
        }
        var psgNow = null, psgT = 0, box = null, timer = 0, tick = 0, clockT = 0, barT = 0, idx = 0, paused = false, shown = "", photoT = 0, urgentSeen = {}, newsT = 0, started = 0, plist = [], pi = 0, layer = 0;
        var pad = function (n) { return ("0" + n).slice(-2); };
        var clock = function () {
            var d = /* @__PURE__ */ new Date();
            return "<b>".concat(pad(d.getHours()), ":").concat(pad(d.getMinutes()), "</b><small>").concat(esc(d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })), "</small>");
        };
        var enabled = function () {
            var c = cfg();
            return Object.keys(NAMES).filter(function (k) { return c.on[k] && (k !== "photos" || ph.photoList().length); });
        };
        function weatherScreen() {
            var d = wx.fullData();
            if (!d)
                return "<div class=\"ambw\"><p class=\"ambmsg\">".concat(wx.isLoading() ? "Chargement de la m\xE9t\xE9o\u2026" : "M\xE9t\xE9o indisponible", "</p></div>");
            var j = d.j, cur = j.current, k = KIND(cur.weather_code), hrs = wx.upcoming(j, 8), dl = j.daily, al = wx.alerts(j);
            return "<div class=\"ambw\"><div class=\"ambnow\">".concat(icon(k, 140), "<div><small class=\"ambcity\">").concat(esc(city().name), "</small><b class=\"ambtemp\">").concat(Math.round(cur.temperature_2m), "\u00B0</b><span>").concat(esc(LABEL[k]), " \u00B7 ressenti ").concat(Math.round(cur.apparent_temperature), "\u00B0</span><small>min ").concat(Math.round(dl.temperature_2m_min[0]), "\u00B0 \u00B7 max ").concat(Math.round(dl.temperature_2m_max[0]), "\u00B0 \u00B7 vent ").concat(Math.round(cur.wind_speed_10m), " km/h \u00B7 humidit\u00E9 ").concat(Math.round(cur.relative_humidity_2m), " %</small></div></div>\n    ").concat(al.length ? "<div class=\"ambalrt\">".concat(al.map(esc).join(" \xB7 "), "</div>") : "", "\n    <div class=\"ambhours\">").concat(hrs.map(function (i) { return "<div><small>".concat(esc(j.hourly.time[i].slice(11, 13).replace(/^0/, "")), " h</small>").concat(icon(KIND(j.hourly.weather_code[i]), 38), "<b>").concat(Math.round(j.hourly.temperature_2m[i]), "\u00B0</b><small>").concat(Math.round(j.hourly.precipitation_probability[i] || 0), " %</small></div>"); }).join(""), "</div>\n    <div class=\"ambdays\">").concat([1, 2, 3].map(function (i) {
                var dd = new Date(dl.time[i].slice(0, 4), +dl.time[i].slice(5, 7) - 1, +dl.time[i].slice(8, 10));
                return "<div><small>".concat(esc(dd.toLocaleDateString("fr-FR", { weekday: "long" })), "</small>").concat(icon(KIND(dl.weather_code[i]), 38), "<b>").concat(Math.round(dl.temperature_2m_max[i]), "\u00B0</b><small>").concat(Math.round(dl.temperature_2m_min[i]), "\u00B0</small></div>");
            }).join(""), "</div></div>");
        }
        function psgBlock() {
            var m = sp.line(psgNow);
            return m ? "<div class=\"ambpsg ".concat(psgNow.state === "in" ? "live" : "", "\"><span class=\"ambtag ").concat(psgNow.state === "in" ? "" : "live", "\">").concat(esc(m.tag), "</span> <b>").concat(esc(m.text), "</b> <small>").concat(esc(m.sub), "</small></div>") : "";
        }
        function newsScreen() {
            var l = nw.liveCache(), u = l.filter(nw.isUrgent), rest = l.filter(function (i) { return u.indexOf(i) < 0; }), list = u.concat(rest).slice(0, 5);
            if (!list.length)
                return '<div class="ambn">' + psgBlock() + '<p class="ambmsg">Actualit\xE9 en cours de chargement\u2026</p></div>';
            var f = list[0];
            return "<div class=\"ambn\">".concat(psgBlock(), "<h2>").concat(u.length ? '<span class="ambtag">URGENT</span>' : '<span class="ambtag live">EN DIRECT</span>', " \u00C0 la une</h2>\n    <div class=\"ambtop\">").concat(f.img ? "<div class=\"ambimg\" style=\"background-image:url('".concat(esc(f.img), "')\"></div>") : "", "<div><h3>").concat(esc(f.title), "</h3>").concat(f.text ? "<p>".concat(esc(f.text), "</p>") : "", "<small>").concat(esc(f.src || ""), "</small></div></div>\n    <ul>").concat(list.slice(1).map(function (i) { return "<li>".concat(nw.isUrgent(i) ? '<span class="ambtag sm">URGENT</span> ' : "").concat(esc(i.title), "</li>"); }).join(""), "</ul></div>");
        }
        function photoScreen() {
            return '<div class="ambp"><div class="ambl on"></div><div class="ambl"></div><div class="ambcap"></div></div>';
        }
        function nextPhoto() {
            if (!box)
                return;
            var c = cfg();
            if (!plist.length) {
                plist = ph.photoList().slice().sort(function () { return Math.random() - 0.5; });
                pi = 0;
            }
            if (!plist.length)
                return;
            var p = plist[pi++ % plist.length], ls = $$(".ambl", box);
            if (!ls.length)
                return;
            var nxt = ls[layer ^ 1], cur = ls[layer];
            var im = new Image();
            im.onload = function () {
                if (!box)
                    return;
                nxt.style.backgroundImage = 'url("' + p.url + '")';
                nxt.style.backgroundSize = c.fit;
                nxt.className = "ambl on";
                cur.className = "ambl";
                layer ^= 1;
                var cp = $(".ambcap", box);
                if (cp)
                    cp.textContent = [p.caption, p.album && p.album !== "Vrac" ? p.album : ""].filter(Boolean).join(" \xB7 ");
            };
            im.onerror = function () {
                if (box) {
                    clearTimeout(photoT);
                    photoT = setTimeout(nextPhoto, 400);
                }
            };
            im.src = p.url;
        }
        function urgentBanner() {
            var l = nw.liveCache().filter(nw.isUrgent);
            if (!l.length && psgNow && psgNow.state === "in") {
                var m = sp.line(psgNow);
                return "<div class=\"ambbanner psg\"><span class=\"ambtag live\">PSG</span> ".concat(esc(m.text), " <small>").concat(esc(m.sub), "</small></div>");
            }
            return l.length ? "<div class=\"ambbanner\"><span class=\"ambtag\">URGENT</span> ".concat(esc(l[0].title), "</div>") : "";
        }
        function show(name) {
            if (!box)
                return;
            shown = name;
            clearTimeout(photoT);
            var body = name === "weather" ? weatherScreen() : name === "news" ? newsScreen() : photoScreen();
            $(".ambscr", box).innerHTML = body;
            box.className = "amb s-" + name;
            $(".ambbn", box).innerHTML = name === "news" ? "" : urgentBanner();
            if (name === "photos") {
                layer = 0;
                plist = [];
                var loop_1 = function () {
                    nextPhoto();
                    photoT = setTimeout(loop_1, cfg().every * 1e3);
                };
                loop_1();
            }
            var d = cfg().dur[name] * 1e3;
            started = Date.now();
            var bar = $(".ambprog i", box);
            if (bar) {
                bar.style.transition = "none";
                bar.style.width = "0";
                setTimeout(function () {
                    if (bar) {
                        bar.style.transition = "width " + d + "ms linear";
                        bar.style.width = "100%";
                    }
                }, 30);
            }
            clearTimeout(timer);
            if (!paused)
                timer = setTimeout(function () { return step(1); }, d);
        }
        function step(dir) {
            var l = enabled();
            if (!l.length)
                return close();
            var at = l.indexOf(shown);
            idx = at < 0 ? 0 : (at + dir + l.length) % l.length;
            show(l[idx]);
        }
        function pollNews() {
            return __awaiter(this, void 0, void 0, function () {
                var l, fresh;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!box)
                                return [2 /*return*/];
                            return [4 /*yield*/, nw.live(false)];
                        case 1:
                            l = _d.sent();
                            if (!box)
                                return [2 /*return*/];
                            fresh = l.filter(nw.isUrgent).filter(function (i) { return !urgentSeen[i.title]; });
                            l.forEach(function (i) {
                                if (nw.isUrgent(i))
                                    urgentSeen[i.title] = 1;
                            });
                            if (fresh.length && cfg().on.news && !paused)
                                show("news");
                            else if (shown === "news")
                                $(".ambscr", box).innerHTML = newsScreen();
                            else
                                $(".ambbn", box).innerHTML = urgentBanner();
                            wx.loadFull(false).then(function (ch) {
                                if (ch && box && shown === "weather")
                                    $(".ambscr", box).innerHTML = weatherScreen();
                            });
                            return [2 /*return*/];
                    }
                });
            });
        }
        function start() {
            var _this = this;
            if (box)
                return;
            var l = enabled();
            if (!l.length)
                return;
            box = document.createElement("div");
            box.id = "ambient";
            box.className = "amb";
            box.innerHTML = "<div class=\"ambscr\"></div><div class=\"ambbn\"></div><div class=\"ambclock\"></div><div class=\"ambprog\"><i></i></div>\n    <div class=\"ambbar\"><button id=\"ambP\" aria-label=\"Pr\u00E9c\u00E9dent\">\u2039\u2039</button><button id=\"ambPl\">".concat(paused ? "Lecture" : "Pause", "</button><button id=\"ambN\" aria-label=\"Suivant\">\u203A\u203A</button><button id=\"ambS\">R\u00E9glages</button><button id=\"ambX\">Fermer</button></div>");
            document.body.appendChild(box);
            document.body.classList.add("ambopen");
            var bar = $(".ambbar", box), hide = function () {
                bar.classList.remove("on");
            };
            box.onclick = function (e) {
                if (e.target.closest(".ambbar"))
                    return;
                bar.classList.add("on");
                clearTimeout(barT);
                barT = setTimeout(hide, 4500);
            };
            $("#ambP", box).onclick = function () { return step(-1); };
            $("#ambN", box).onclick = function () { return step(1); };
            $("#ambX", box).onclick = close;
            $("#ambPl", box).onclick = function (e) {
                paused = !paused;
                e.target.textContent = paused ? "Lecture" : "Pause";
                if (paused)
                    clearTimeout(timer);
                else
                    step(0);
            };
            $("#ambS", box).onclick = function () {
                close();
                ambientDialog();
            };
            var ck = function () {
                var c = $(".ambclock", box);
                if (c)
                    c.innerHTML = clock();
            };
            ck();
            clockT = setInterval(ck, 15e3);
            paused = false;
            urgentSeen = {};
            nw.liveCache().filter(nw.isUrgent).forEach(function (i) {
                urgentSeen[i.title] = 1;
            });
            show(l[0]);
            wx.loadFull(false).then(function (ch) {
                if (ch && box && shown === "weather")
                    $(".ambscr", box).innerHTML = weatherScreen();
            });
            nw.live(false).then(function () {
                if (box && shown === "news")
                    $(".ambscr", box).innerHTML = newsScreen();
                else if (box)
                    $(".ambbn", box).innerHTML = urgentBanner();
            });
            ph.loadLinked();
            newsT = setInterval(pollNews, 5 * 60 * 1e3);
            var pg = function () { return __awaiter(_this, void 0, void 0, function () {
                var was;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            was = psgNow && psgNow.state;
                            return [4 /*yield*/, sp.psg(false)];
                        case 1:
                            psgNow = _d.sent();
                            if (!box)
                                return [2 /*return*/];
                            if (psgNow && psgNow.state === "in" && was !== "in" && cfg().on.news && !paused)
                                show("news");
                            else if (shown === "news")
                                $(".ambscr", box).innerHTML = newsScreen();
                            else
                                $(".ambbn", box).innerHTML = urgentBanner();
                            return [2 /*return*/];
                    }
                });
            }); };
            pg();
            psgT = setInterval(pg, 60 * 1e3);
            if (box.requestFullscreen) {
                try {
                    box.requestFullscreen();
                }
                catch (e) {
                }
            }
            else if (box.webkitRequestFullscreen) {
                try {
                    box.webkitRequestFullscreen();
                }
                catch (e) {
                }
            }
        }
        function close() {
            clearTimeout(timer);
            clearTimeout(photoT);
            clearInterval(clockT);
            clearInterval(newsT);
            clearInterval(psgT);
            clearTimeout(barT);
            try {
                if (document.fullscreenElement && document.exitFullscreen)
                    document.exitFullscreen();
                else if (document.webkitFullscreenElement && document.webkitExitFullscreen)
                    document.webkitExitFullscreen();
            }
            catch (e) {
            }
            if (box) {
                box.remove();
                box = null;
            }
            document.body.classList.remove("ambopen");
            resetIdle();
        }
        var isOpen = function () { return !!box; };
        var idleT = 0, idleOn = false;
        function resetIdle() {
            clearTimeout(idleT);
            var m = cfg().idle;
            if (!m || box)
                return;
            idleT = setTimeout(function () {
                var dlg = document.getElementById("dlg");
                if (!box && !(dlg && dlg.hasAttribute("open")) && !document.getElementById("slideshow"))
                    start();
                else
                    resetIdle();
            }, m * 60 * 1e3);
        }
        function idleInit() {
            if (!idleOn) {
                idleOn = true;
                ["touchstart", "mousedown", "keydown", "scroll"].forEach(function (ev) { return document.addEventListener(ev, function () {
                    if (!box)
                        resetIdle();
                }, true); });
            }
            resetIdle();
        }
        return { cfg: cfg, ambientDialog: ambientDialog, start: start, close: close, isOpen: isOpen, idleInit: idleInit };
    })();
    __m.dashboard = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, ymd = _d.ymd, fmtLong = _d.fmtLong, fmtTime = _d.fmtTime, PEOPLE = _d.PEOPLE;
        var db = __m.db;
        var nw = __m.news;
        var ics = __m.ics;
        var _e = __m.daily, saintOf = _e.saintOf, quoteOf = _e.quoteOf;
        var rem = __m.reminders;
        var amb = __m.ambiance;
        var _f = __m.wxcore, jget = _f.jget, jset = _f.jset, timeout = _f.timeout, via = _f.via, fnName = _f.fnName, getJSON = _f.getJSON, KIND = _f.KIND, LABEL = _f.LABEL, icon = _f.icon, city = _f.city, geocode = _f.geocode;
        var t = function (k) { return db.store.t[k]; };
        var pIndex = function (o) { return Math.max(0, PEOPLE.indexOf(o)); };
        var CITY_KEY = "family-city", WX_KEY = "family-weather";
        var tileCache = {};
        function proxyTiles(urls) {
            return __awaiter(this, void 0, void 0, function () {
                var need, _d, data_1, error;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            need = urls.filter(function (u) { return !tileCache[u]; });
                            if (!need.length) return [3 /*break*/, 2];
                            return [4 /*yield*/, timeout(db.store.sb.functions.invoke(fnName(), { body: { tiles: need } }), 25e3)];
                        case 1:
                            _d = _e.sent(), data_1 = _d.data, error = _d.error;
                            if (error || !data_1 || !data_1.tiles)
                                throw new Error("tuiles indisponibles");
                            need.forEach(function (u, i) {
                                if (data_1.tiles[i])
                                    tileCache[u] = data_1.tiles[i];
                            });
                            _e.label = 2;
                        case 2: return [2 /*return*/, urls.map(function (u) { return tileCache[u] || ""; })];
                    }
                });
            });
        }
        var lastTry = 0, wx = jget(WX_KEY), wxLoading = false, wxError = "", cityResults = null;
        function loadWeather(force) {
            return __awaiter(this, void 0, void 0, function () {
                var c, url, j, e_59;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            c = city();
                            if (!c || wxLoading)
                                return [2 /*return*/, false];
                            if (!force && wx && wx.key === c.lat + "," + c.lon && Date.now() - wx.at < 20 * 60 * 1e3)
                                return [2 /*return*/, false];
                            wxLoading = true;
                            wxError = "";
                            lastTry = Date.now();
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, 4, 5]);
                            url = "https://api.open-meteo.com/v1/forecast?latitude=" + c.lat + "&longitude=" + c.lon + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max&timezone=auto&forecast_days=2&wind_speed_unit=kmh";
                            return [4 /*yield*/, getJSON(url)];
                        case 2:
                            j = _d.sent();
                            if (!j.hourly || !j.current)
                                throw new Error("r\xE9ponse m\xE9t\xE9o incompl\xE8te");
                            wx = { key: c.lat + "," + c.lon, at: Date.now(), j: j };
                            jset(WX_KEY, wx);
                            return [2 /*return*/, true];
                        case 3:
                            e_59 = _d.sent();
                            wxError = e_59.message || "erreur";
                            return [2 /*return*/, false];
                        case 4:
                            wxLoading = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        function weatherHTML() {
            var c = city();
            var search = "<form id=\"cityForm\" class=\"inlineform\"><input type=\"search\" id=\"cityQ\" placeholder=\"Ville (ex. Lyon)\" value=\"\" aria-label=\"Ville\"><button class=\"btn primary\" type=\"submit\">Chercher</button></form>";
            if (cityResults) {
                return "<div class=\"card glass\"><h3 class=\"script\">M\u00E9t\u00E9o</h3><p class=\"muted\">".concat(c ? "Choisissez la ville :" : "Indiquez votre ville pour afficher la m\xE9t\xE9o.", "</p>").concat(search, "\n      ").concat((cityResults || []).map(function (r, i) { return "<button class=\"row evrow\" data-city=\"".concat(i, "\"><span class=\"grow\"><b>").concat(esc(r.name), "</b><br><small>").concat(esc([r.region, r.country].filter(Boolean).join(", ")), "</small></span></button>"); }).join(""), "\n      ").concat(cityResults && !cityResults.length ? '<p class="muted">Aucune ville trouv\xE9e.</p>' : "").concat(c ? '<button class="btn ghost" id="cityCancel">Annuler</button>' : "", "</div>");
            }
            if (!wx || wx.key !== c.lat + "," + c.lon)
                return "<div class=\"card glass\"><h3 class=\"script\">M\u00E9t\u00E9o \u00B7 ".concat(esc(c.name), "</h3><p class=\"muted\">").concat(wxLoading ? "Chargement\u2026" : esc(wxError ? "M\xE9t\xE9o indisponible : " + wxError : "\u2026"), "</p><button class=\"btn\" id=\"wxRefresh\">R\u00E9essayer</button> <button class=\"btn ghost\" id=\"cityChange\">Changer de ville</button></div>");
            var j = wx.j, cur = j.current, today = cur.time.slice(0, 10), nowH = parseInt(cur.time.slice(11, 13), 10);
            var hrs = [];
            j.hourly.time.forEach(function (tm, i) {
                if (tm.slice(0, 10) === today && parseInt(tm.slice(11, 13), 10) >= nowH)
                    hrs.push(i);
            });
            var rest = hrs.slice();
            if (rest.length < 24)
                j.hourly.time.forEach(function (tm, i) {
                    if (tm.slice(0, 10) > today && rest.length < 24)
                        rest.push(i);
                });
            var k = KIND(cur.weather_code), dMax = Math.round(j.daily.temperature_2m_max[0]), dMin = Math.round(j.daily.temperature_2m_min[0]);
            var age = Math.round((Date.now() - wx.at) / 6e4);
            return "<div class=\"card glass wxcard\"><div class=\"wxhead\"><h3 class=\"script\">M\u00E9t\u00E9o \u00B7 ".concat(esc(c.name), "</h3><span class=\"grow\"></span><button class=\"btn small\" id=\"cityChange\">Changer de ville</button><button class=\"btn small\" id=\"wxRefresh\">Actualiser</button><button class=\"btn small\" data-go=\"weather\">M\u00E9t\u00E9o compl\u00E8te</button></div>\n    <div class=\"wxnow\">").concat(icon(k, 64), "<div><b class=\"wxtemp\">").concat(Math.round(cur.temperature_2m), "\u00B0</b><br><span>").concat(LABEL[k], " \u00B7 ressenti ").concat(Math.round(cur.apparent_temperature), "\u00B0 \u00B7 humidit\u00E9 ").concat(cur.relative_humidity_2m != null ? Math.round(cur.relative_humidity_2m) + " %" : "\u2014", " \u00B7 vent ").concat(Math.round(cur.wind_speed_10m), " km/h</span><br><small class=\"muted\">Min ").concat(dMin, "\u00B0 \u00B7 max ").concat(dMax, "\u00B0 \u00B7 pluie jusqu\u2019\u00E0 ").concat(j.daily.precipitation_probability_max[0] || 0, " % \u00B7 lever ").concat(esc(j.daily.sunrise[0].slice(11, 16)), " \u00B7 coucher ").concat(esc(j.daily.sunset[0].slice(11, 16)), "</small></div></div>\n    <div class=\"wxhours\">").concat(rest.map(function (i) {
                var tm = j.hourly.time[i], kk = KIND(j.hourly.weather_code[i]);
                return "<div class=\"wxh\"><small>".concat(tm.slice(0, 10) === today ? "" : i === rest.filter(function (x) { return j.hourly.time[x].slice(0, 10) > today; })[0] ? "dem. " : "").concat(parseInt(tm.slice(11, 13), 10), " h</small>").concat(icon(kk, 30), "<b>").concat(Math.round(j.hourly.temperature_2m[i]), "\u00B0</b><small class=\"muted\">").concat(j.hourly.precipitation_probability[i] || 0, " %</small></div>");
            }).join(""), "</div>\n    <p class=\"muted small\">").concat(wxLoading ? "Mise \xE0 jour\u2026" : wxError ? esc("Mise \xE0 jour impossible (" + wxError + "), derni\xE8res donn\xE9es affich\xE9es.") : "Mis \xE0 jour il y a " + age + " min", " \u00B7 donn\u00E9es Open-Meteo</p></div>");
        }
        var ZKEY = "family-radar-zoom";
        var Z = +(jget(ZKEY) || 7);
        if ([5, 6, 7].indexOf(Z) < 0)
            Z = 7;
        var ZOOMS = [[7, "R\xE9gion"], [6, "France"], [5, "Europe"]];
        var radarTry = 0, radar = null, radarErr = "", radarIdx = -1, radarTimer = null;
        function loadRadar() {
            return __awaiter(this, void 0, void 0, function () {
                var j, past, e_60;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (radar && Date.now() - radar.at < 5 * 60 * 1e3)
                                return [2 /*return*/, false];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, getJSON("https://api.rainviewer.com/public/weather-maps.json")];
                        case 2:
                            j = _d.sent(), past = j.radar && j.radar.past || [];
                            if (!past.length)
                                throw new Error("aucune image radar");
                            radar = { at: Date.now(), host: j.host || "https://tilecache.rainviewer.com", frames: past.slice(-6) };
                            radarErr = "";
                            radarIdx = radar.frames.length - 1;
                            return [2 /*return*/, true];
                        case 3:
                            e_60 = _d.sent();
                            radarErr = e_60.message || "erreur";
                            radar = radar || null;
                            return [2 /*return*/, false];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        }
        function tileGeo(c) {
            var n = Math.pow(2, Z), la = c.lat * Math.PI / 180;
            var x = (c.lon + 180) / 360 * n, y = (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * n;
            return { cx: Math.floor(x), cy: Math.floor(y), mx: (x - (Math.floor(x) - 1)) / 3 * 100, my: (y - (Math.floor(y) - 1)) / 3 * 100 };
        }
        var radarUrl = function (f, x, y) { return "".concat(radar.host).concat(f.path, "/256/").concat(Z, "/").concat(x, "/").concat(y, "/2/1_0.png"); };
        var baseUrl = function (x, y) { return "https://tile.openstreetmap.org/".concat(Z, "/").concat(x, "/").concat(y, ".png"); };
        function radarHTML() {
            var c = city(), g = tileGeo(c), head = "<h3 class=\"script\">Radar de pr\u00E9cipitations</h3>";
            if (!radar)
                return "<div class=\"card glass\">".concat(head, "<p class=\"muted\">").concat(radarErr ? esc("Radar indisponible : " + radarErr) : "Chargement\u2026", "</p><button class=\"btn small\" id=\"radarRetry\">R\u00E9essayer</button></div>");
            var f = radar.frames[radarIdx < 0 ? radar.frames.length - 1 : radarIdx];
            var base = "", over = "";
            for (var j = 0; j < 3; j++)
                for (var i = 0; i < 3; i++) {
                    var x = g.cx - 1 + i, y = g.cy - 1 + j, st = "left:".concat(i * 33.3333, "%;top:").concat(j * 33.3333, "%");
                    base += "<img class=\"rt rb\" data-x=\"".concat(x, "\" data-y=\"").concat(y, "\" style=\"").concat(st, "\" ").concat(via() ? "" : "src=\"".concat(baseUrl(x, y), "\""), " alt=\"\">");
                    over += "<img class=\"rt ro\" data-x=\"".concat(x, "\" data-y=\"").concat(y, "\" style=\"").concat(st, "\" ").concat(via() ? "" : "src=\"".concat(esc(radarUrl(f, x, y)), "\""), " alt=\"\">");
                }
            var time = new Date(f.time * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
            return "<div class=\"card glass\">".concat(head, "<div class=\"radarbar\"><b id=\"radarTime\">").concat(esc(time), "</b><span class=\"grow\"></span><button class=\"btn small\" id=\"radarPlay\">Animer (2 h)</button></div>\n    <div class=\"chips radarzoom\">").concat(ZOOMS.map(function (z) { return "<button class=\"chip ".concat(z[0] === Z ? "on" : "", "\" data-rz=\"").concat(z[0], "\">").concat(z[1], "</button>"); }).join(""), "</div>\n    <div class=\"radar\"><div class=\"radarmap\">").concat(base).concat(over, "<i class=\"radarpin\" style=\"left:").concat(g.mx, "%;top:").concat(g.my, "%\"></i><span class=\"radarcity ").concat(g.mx > 55 ? "l" : "", "\" style=\"left:").concat(g.mx, "%;top:").concat(g.my, "%\">").concat(esc(c.name), "</span></div></div>\n    <p class=\"muted small\">Pluie en bleu (plus fonc\u00E9 = plus intense) \u00B7 position : ").concat(esc(c.name), " (point rouge) \u00B7 images toutes les 10 minutes \u00B7 \u00A9 RainViewer, \u00A9 les contributeurs d\u2019OpenStreetMap</p></div>");
        }
        function setFrame(i, first) {
            return __awaiter(this, void 0, void 0, function () {
                var f, ims, urls, bases, res_1, e_61, t2;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            radarIdx = i;
                            f = radar.frames[i], ims = $$("#content .ro");
                            if (!via()) return [3 /*break*/, 5];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, , 4]);
                            urls = ims.map(function (im) { return radarUrl(f, +im.dataset.x, +im.dataset.y); }), bases = first ? $$("#content .rb") : [];
                            return [4 /*yield*/, proxyTiles(urls.concat(bases.map(function (im) { return baseUrl(+im.dataset.x, +im.dataset.y); })))];
                        case 2:
                            res_1 = _d.sent();
                            if (radarIdx !== i)
                                return [2 /*return*/];
                            ims.forEach(function (im, k) {
                                if (res_1[k])
                                    im.src = res_1[k];
                            });
                            bases.forEach(function (im, k) {
                                if (res_1[ims.length + k])
                                    im.src = res_1[ims.length + k];
                            });
                            return [3 /*break*/, 4];
                        case 3:
                            e_61 = _d.sent();
                            return [3 /*break*/, 4];
                        case 4: return [3 /*break*/, 6];
                        case 5:
                            ims.forEach(function (im) {
                                im.src = radarUrl(f, +im.dataset.x, +im.dataset.y);
                            });
                            _d.label = 6;
                        case 6:
                            t2 = $("#radarTime");
                            if (t2)
                                t2.textContent = new Date(f.time * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
                            return [2 /*return*/];
                    }
                });
            });
        }
        var PR_KEY = "family-pressure";
        var pr = jget(PR_KEY), prTry = 0, prLoading = false;
        function loadPressure() {
            return __awaiter(this, void 0, void 0, function () {
                var c, j, now, tm, out, i, e_62;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            c = city();
                            if (!c || prLoading)
                                return [2 /*return*/, false];
                            if (pr && pr.key === c.lat + "," + c.lon && Date.now() - pr.at < 30 * 60 * 1e3)
                                return [2 /*return*/, false];
                            prLoading = true;
                            prTry = Date.now();
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 3, 4, 5]);
                            return [4 /*yield*/, getJSON("https://api.open-meteo.com/v1/forecast?latitude=" + c.lat + "&longitude=" + c.lon + "&hourly=pressure_msl&current=pressure_msl&past_days=1&forecast_days=1&timezone=auto")];
                        case 2:
                            j = _d.sent();
                            if (!j.hourly || !j.hourly.pressure_msl)
                                throw new Error("r\xE9ponse incompl\xE8te");
                            now = j.current && j.current.time ? j.current.time : j.hourly.time[j.hourly.time.length - 1], tm = j.hourly.time, out = [];
                            for (i = 0; i < tm.length; i++)
                                if (tm[i] <= now.slice(0, 13) + ":59" && j.hourly.pressure_msl[i] != null)
                                    out.push({ h: parseInt(tm[i].slice(11, 13), 10), v: j.hourly.pressure_msl[i] });
                            pr = { key: c.lat + "," + c.lon, at: Date.now(), pts: out.slice(-12) };
                            jset(PR_KEY, pr);
                            return [2 /*return*/, true];
                        case 3:
                            e_62 = _d.sent();
                            return [2 /*return*/, false];
                        case 4:
                            prLoading = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        function pressureHTML() {
            var pts = pr && pr.pts || [];
            if (pts.length < 3)
                return "<div class=\"card glass\"><h3 class=\"script\">Pression atmosph\u00E9rique</h3><p class=\"muted\">".concat(prLoading ? "Chargement\u2026" : "Donn\xE9es indisponibles pour le moment.", "</p></div>");
            var vs = pts.map(function (p) { return p.v; }), lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs), mid = (lo + hi) / 2, range = Math.max(hi - lo, 4), base = lo - range * 0.4, top = hi;
            var d = vs[vs.length - 1] - vs[0], trend = d > 1 ? "en hausse" : d < -1 ? "en baisse" : "stable";
            var W = 240, H = 70, bw = W / pts.length;
            var bars = pts.map(function (p, i) {
                var h = Math.max(3, (p.v - base) / (top - base) * (H - 4));
                return "<rect x=\"".concat((i * bw + 2).toFixed(1), "\" y=\"").concat((H - h).toFixed(1), "\" width=\"").concat((bw - 4).toFixed(1), "\" height=\"").concat(h.toFixed(1), "\" rx=\"2\" class=\"").concat(i === pts.length - 1 ? "prb now" : "prb", "\"><title>").concat(p.h, " h : ").concat(Math.round(p.v), " hPa</title></rect>");
            }).join("");
            return "<div class=\"card glass\"><h3 class=\"script\">Pression atmosph\u00E9rique</h3>\n    <p class=\"prnow\"><b>".concat(Math.round(vs[vs.length - 1]), " hPa</b> <span class=\"muted\">\u00B7 ").concat(trend, " (").concat(d > 0 ? "+" : "").concat(d.toFixed(1).replace(".", ","), " hPa sur ").concat(pts.length, " h)</span></p>\n    <svg class=\"prsvg\" viewBox=\"0 0 ").concat(W, " ").concat(H + 14, "\" width=\"100%\" role=\"img\" aria-label=\"Pression sur les 12 derni\u00E8res heures\">").concat(bars, "<text x=\"2\" y=\"").concat(H + 12, "\" class=\"prt\">").concat(pts[0].h, " h</text><text x=\"").concat(W - 2, "\" y=\"").concat(H + 12, "\" text-anchor=\"end\" class=\"prt\">").concat(pts[pts.length - 1].h, " h</text></svg>\n    <small class=\"muted\">Min ").concat(Math.round(lo), " \u00B7 max ").concat(Math.round(hi), " hPa \u00B7 12 derni\u00E8res heures</small></div>");
        }
        function dailyHTML() {
            var now = /* @__PURE__ */ new Date(), q = quoteOf(now), s = saintOf(now);
            return "<div class=\"card glass dailybox\"><div class=\"saint\"><small class=\"muted\">".concat(esc(now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })), "</small><br><b>Saint du jour : ").concat(esc(s), "</b></div>\n    <blockquote class=\"dquote\">\u00AB ").concat(esc(q[0]), " \u00BB<footer>").concat(esc(q[1]), "</footer></blockquote></div>");
        }
        function agendaHTML() {
            var now = /* @__PURE__ */ new Date(), day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), day1 = new Date(day0.getTime() + 864e5);
            var xs = ics.externalEvents(day0, day1).map(function (o) { return ({ title: o.title, starts_at: o.start.toISOString(), owner: o.cal.name, allDay: o.allDay, color: o.cal.color }); });
            var evs = t("family_events").filter(function (e) { return e.starts_at && new Date(e.starts_at) >= day0 && new Date(e.starts_at) < day1; }).concat(xs).sort(function (a, b) { return a.starts_at.localeCompare(b.starts_at); });
            return "<div class=\"card glass\"><h3 class=\"script\">Agenda du jour</h3>\n    ".concat(evs.map(function (e) { return "<div class=\"row\"><span class=\"dot p".concat(pIndex(e.owner), "\" ").concat(e.color ? "style=\"background:".concat(e.color, "\"") : "", "></span><span class=\"grow\"><b>").concat(esc(e.title), "</b>").concat(e.owner ? " <small class=\"muted\">".concat(esc(e.owner), "</small>") : "", "<br><small>").concat(e.allDay ? "Journ\xE9e" : esc(fmtTime(e.starts_at))).concat(e.notes ? " \xB7 " + esc(String(e.notes).slice(0, 60)) : "", "</small></span></div>"); }).join("") || '<p class="muted">Aucun rendez-vous aujourd\u2019hui.</p>', "\n    <button class=\"btn small\" data-go=\"agenda\">Ouvrir l\u2019agenda</button></div>");
        }
        function mealsHTML() {
            var key = ymd(/* @__PURE__ */ new Date()), meals = t("meal_plans").filter(function (p) { return p.meal_date === key; }).sort(function (a, b) { return (a.meal_type === "midi" ? -1 : 1) - (b.meal_type === "midi" ? -1 : 1); });
            return "<div class=\"card glass\"><h3 class=\"script\">Au menu aujourd\u2019hui</h3>\n    ".concat(meals.map(function (m) { return "<div class=\"row\"><span class=\"chip\">".concat(m.meal_type === "midi" ? "Midi" : "Soir", "</span><span class=\"grow\"><b>").concat(esc(m.title || ""), "</b></span></div>"); }).join("") || '<p class="muted">Rien de pr\xE9vu au planning.</p>', "\n    <button class=\"btn small\" data-go=\"menus\">Planning de la semaine</button></div>");
        }
        function newsHTML() {
            var c = nw.read(), list = c && c.sections && c.sections["\xC0 la une"] || [];
            return "<div class=\"card glass\"><h3 class=\"script\">Actualit\u00E9</h3>\n    ".concat(list.slice(0, 6).map(function (i) { return "<p class=\"dnews\"><a href=\"".concat(esc(i.link || "#"), "\" target=\"_blank\" rel=\"noopener\"><b>").concat(esc(i.title), "</b></a><br><small class=\"muted\">").concat(esc(i.src || ""), "</small></p>"); }).join("") || '<p class="muted">Chargement des titres du jour\u2026</p>', "\n    <button class=\"btn small\" data-go=\"news\">Toute l\u2019actualit\u00E9</button></div>");
        }
        var dashboard = {
            html: function () {
                return "<div class=\"dashbar\"><button class=\"btn primary\" id=\"ambGo\">Mode \u00E9cran</button><button class=\"btn\" id=\"ambSet\">R\u00E9glages du mode \u00E9cran</button></div><div class=\"dash\"><div class=\"dashwx\">".concat(weatherHTML()).concat(pressureHTML(), "</div><div class=\"dashradar\">").concat(radarHTML()).concat(nw.radioCard("news", ["franceinfo"]), "</div><div class=\"dashside\">").concat(dailyHTML(), "<div class=\"grid2\"><div>").concat(mealsHTML(), "</div><div>").concat(rem.cardHTML(), "</div></div><div class=\"grid2\"><div>").concat(agendaHTML(), "</div><div>").concat(newsHTML(), "</div></div></div></div>");
            },
            bind: function (root, rerender, go) {
                var _this = this;
                var redraw = function () {
                    var y = window.pageYOffset;
                    rerender();
                    window.scrollTo(0, y);
                };
                $$("[data-go]", root).forEach(function (b) { return b.onclick = function () { return go(b.dataset.go); }; });
                nw.bindRadio(root);
                rem.bindCard(root, redraw);
                $("#ambGo", root).onclick = function () { return amb.start(); };
                $("#ambSet", root).onclick = function () { return amb.ambientDialog(); };
                var form = $("#cityForm", root);
                if (form) {
                    form.onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                        var q, err_30;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    e.preventDefault();
                                    q = $("#cityQ", root).value.trim();
                                    if (!q)
                                        return [2 /*return*/];
                                    _d.label = 1;
                                case 1:
                                    _d.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, geocode(q)];
                                case 2:
                                    cityResults = _d.sent();
                                    return [3 /*break*/, 4];
                                case 3:
                                    err_30 = _d.sent();
                                    toast("Recherche impossible : " + err_30.message, "err");
                                    return [2 /*return*/];
                                case 4:
                                    redraw();
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    var cq = $("#cityQ", root);
                    if (cq && !cityResults)
                        cq.focus();
                }
                $$("[data-city]", root).forEach(function (b) { return b.onclick = function () {
                    var r = cityResults[+b.dataset.city];
                    jset(CITY_KEY, { name: r.name, lat: r.lat, lon: r.lon });
                    cityResults = null;
                    wx = null;
                    wxError = "";
                    var p = loadWeather(true);
                    redraw();
                    p.then(redraw);
                }; });
                var cc = $("#cityChange", root);
                if (cc)
                    cc.onclick = function () {
                        cityResults = [];
                        redraw();
                    };
                var cx = $("#cityCancel", root);
                if (cx)
                    cx.onclick = function () {
                        cityResults = null;
                        redraw();
                    };
                var rf = $("#wxRefresh", root);
                if (rf)
                    rf.onclick = function () {
                        var p = loadWeather(true);
                        redraw();
                        p.then(redraw);
                    };
                if (city() && !cityResults && !wxLoading && !(wxError && Date.now() - lastTry < 6e4)) {
                    var p = loadWeather(false);
                    if (wxLoading) {
                        var q = p;
                        setTimeout(redraw, 0);
                        q.then(function (ok) {
                            if (ok || wxError)
                                redraw();
                        });
                    }
                }
                clearInterval(radarTimer);
                if (radar && via() && $(".ro", root) && !$(".ro", root).getAttribute("src"))
                    setFrame(radarIdx < 0 ? radar.frames.length - 1 : radarIdx, true);
                $$("[data-rz]", root).forEach(function (b) { return b.onclick = function () {
                    Z = +b.dataset.rz;
                    jset(ZKEY, Z);
                    clearInterval(radarTimer);
                    radarTimer = null;
                    redraw();
                }; });
                var rr = $("#radarRetry", root);
                if (rr)
                    rr.onclick = function () {
                        radar = null;
                        radarErr = "";
                        loadRadar().then(redraw);
                    };
                var rp = $("#radarPlay", root);
                if (rp)
                    rp.onclick = function () {
                        if (radarTimer) {
                            clearInterval(radarTimer);
                            radarTimer = null;
                            rp.textContent = "Animer (2 h)";
                            return;
                        }
                        rp.textContent = "Pause";
                        var i = 0;
                        setFrame(0);
                        radarTimer = setInterval(function () {
                            if (!$("#radarPlay")) {
                                clearInterval(radarTimer);
                                radarTimer = null;
                                return;
                            }
                            i = (i + 1) % radar.frames.length;
                            setFrame(i);
                        }, via() ? 1500 : 800);
                    };
                if ((!radar || Date.now() - radar.at > 5 * 60 * 1e3) && Date.now() - radarTry >= 6e4) {
                    radarTry = Date.now();
                    loadRadar().then(function (ok) {
                        if (ok || radarErr)
                            redraw();
                    });
                }
                if (city() && Date.now() - prTry >= 6e4 && (!pr || Date.now() - pr.at > 30 * 60 * 1e3))
                    loadPressure().then(function (ok) {
                        if (ok)
                            redraw();
                    });
                ics.refreshAll(false).then(function (ch) {
                    if (ch)
                        redraw();
                });
                var nc = nw.read();
                if (!nc || nc.slot !== nw.slotOf(/* @__PURE__ */ new Date()))
                    nw.refresh(false).then(function (ok) {
                        if (ok)
                            redraw();
                    });
            }
        };
        return { dashboard: dashboard };
    })();
    __m.misc = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, formDialog = _d.formDialog, openModal = _d.openModal, closeModal = _d.closeModal, ymd = _d.ymd, parseYmd = _d.parseYmd, addDays = _d.addDays, fmtLong = _d.fmtLong, fmtTime = _d.fmtTime, toLocalInput = _d.toLocalInput, PEOPLE = _d.PEOPLE;
        var db = __m.db;
        var ics = __m.ics;
        var _e = __m.news, radioCard = _e.radioCard, bindRadio = _e.bindRadio;
        var _f = __m.mp3, mp3Card = _f.mp3Card, bindMp3 = _f.bindMp3;
        var t = function (k) { return db.store.t[k]; };
        var pIndex = function (o) { return Math.max(0, PEOPLE.indexOf(o)); };
        var ART = {
            meteo: '<polygon points="20,200 20,150 70,150 70,200" fill="#e9f2fb"/><circle cx="132" cy="70" r="40" fill="#f7c948"/><polygon points="132,14 140,34 124,34" fill="#f7c948"/><polygon points="132,126 140,106 124,106" fill="#e0b132"/><polygon points="76,70 96,78 96,62" fill="#f7c948"/><polygon points="188,70 168,78 168,62" fill="#e0b132"/><circle cx="132" cy="70" r="30" fill="#fbdc7b"/><polygon points="30,150 52,112 90,104 118,120 150,112 182,128 192,160 176,184 40,184" fill="#fdfdfd"/><polygon points="52,112 90,104 84,128 46,134" fill="#e6eef7"/><polygon points="118,120 150,112 182,128 192,160 160,150" fill="#c9d9ea"/><polygon points="40,184 176,184 192,160 150,172 90,172 34,166" fill="#b7cbe0"/><polygon points="72,190 84,190 78,206 66,206" fill="#5b93c9"/><polygon points="106,190 118,190 112,206 100,206" fill="#5b93c9"/>',
            notes: '<polygon points="42,34 170,34 176,196 48,196" fill="#fbf6e4"/><polygon points="170,34 188,44 192,196 176,196" fill="#e2d7b4"/><polygon points="42,34 170,34 176,48 46,48" fill="#c9694d"/><polygon points="58,74 156,74 156,78 58,78" fill="#b9cde0"/><polygon points="58,100 156,100 156,104 58,104" fill="#b9cde0"/><polygon points="58,126 156,126 156,130 58,130" fill="#b9cde0"/><polygon points="58,152 120,152 120,156 58,156" fill="#b9cde0"/><path d="M62 112C80 84 92 130 108 100S130 96 144 110" fill="none" stroke="#2563c9" stroke-width="5" stroke-linecap="round"/><polygon points="150,130 164,126 196,70 182,62" fill="#f2b878"/><polygon points="182,62 196,70 200,58 190,52" fill="#c9694d"/><polygon points="150,130 164,126 146,150" fill="#3b3b3b"/><polygon points="150,130 156,129 146,150" fill="#e8d3a8"/>',
            courses: '<polygon points="40,92 150,92 160,200 30,200" fill="#d4e9dc"/><polygon points="150,92 176,102 186,200 160,200" fill="#a6c9b4"/><polygon points="40,92 150,92 152,108 38,108" fill="#e4f1e8"/><path d="M62 94C62 60 130 60 130 94" fill="none" stroke="#98bda7" stroke-width="7" stroke-linecap="round"/><polygon points="56,94 62,22 76,24 76,94" fill="#8aa68c"/><polygon points="76,94 82,30 98,34 92,94" fill="#a8c0a1"/><polygon points="56,94 59,68 76,72 76,94" fill="#f3f0e1"/><polygon points="76,94 78,72 92,74 92,94" fill="#e4e8d6"/><polygon points="98,94 104,40 124,34 130,94" fill="#ecdeb9"/><polygon points="104,40 124,34 128,56 106,62" fill="#f5ebcf"/><polygon points="132,94 136,58 162,54 164,94" fill="#f1f6ef"/><polygon points="136,58 162,54 152,44 140,46" fill="#d8e8da"/>',
            agenda: '<polygon points="30,60 190,60 190,200 30,200" fill="#fbf0d6"/><polygon points="30,60 190,60 190,96 30,96" fill="#f2b878"/><polygon points="30,96 190,96 190,104 30,104" fill="#e19f5c"/><rect x="58" y="34" width="16" height="44" rx="8" fill="#c9694d"/><rect x="146" y="34" width="16" height="44" rx="8" fill="#c9694d"/><g fill="#e9d6ab"><rect x="48" y="122" width="22" height="18" rx="4"/><rect x="88" y="122" width="22" height="18" rx="4"/><rect x="128" y="122" width="22" height="18" rx="4"/><rect x="48" y="156" width="22" height="18" rx="4"/><rect x="88" y="156" width="22" height="18" rx="4"/></g><rect x="128" y="156" width="22" height="18" rx="4" fill="#e59a6d"/>',
            menu: '<circle cx="118" cy="128" r="76" fill="#f2a493"/><circle cx="118" cy="128" r="60" fill="#f7b9aa"/><polygon points="80,110 100,88 128,92 150,106 156,134 138,156 108,160 86,146" fill="#e7c876"/><polygon points="100,88 128,92 118,110" fill="#cfb865"/><polygon points="138,156 156,134 160,150 146,166" fill="#a9bd9c"/><polygon points="86,146 108,160 96,170 80,160" fill="#a9bd9c"/><polygon points="40,70 48,70 50,110 38,110" fill="#fbf3e6"/><polygon points="38,110 50,110 46,200 42,200" fill="#fbf3e6"/><polygon points="62,70 74,200 66,200 56,114 56,70" fill="#fbf3e6"/>',
            recettes: '<polygon points="46,92 176,92 168,196 54,196" fill="#e3c25c"/><polygon points="120,92 176,92 168,196 130,196" fill="#cfab43"/><polygon points="40,70 182,70 176,92 46,92" fill="#f1d676"/><polygon points="40,70 182,70 170,58 52,58" fill="#f7e49a"/><polygon points="98,58 124,58 118,40 104,40" fill="#fbf1cf"/><polygon points="30,104 46,100 46,120 30,124" fill="#fbf3e2"/><polygon points="182,96 198,92 198,112 182,116" fill="#fbf3e2"/><polygon points="150,60 196,14 204,24 164,70" fill="#b87642"/>',
            cave: '<polygon points="20,40 190,40 190,200 20,200" fill="#ea8b7e"/><polygon points="34,54 176,54 176,110 34,110" fill="#c25a4f"/><polygon points="34,124 176,124 176,200 34,200" fill="#c25a4f"/><polygon points="20,112 190,112 190,122 20,122" fill="#f3b3a8"/><polygon points="10,40 30,28 190,28 190,40" fill="#f3b3a8"/><polygon points="40,70 112,70 130,76 130,94 112,98 40,98" fill="#3e6d55"/><polygon points="40,70 52,70 52,98 40,98" fill="#f0e4c8"/><polygon points="78,70 104,70 104,98 78,98" fill="#e9e3cf"/><polygon points="44,146 116,146 134,152 134,172 116,176 44,176" fill="#3e6d55"/><polygon points="44,146 56,146 56,176 44,176" fill="#f0e4c8"/><polygon points="82,146 108,146 108,176 82,176" fill="#e9e3cf"/>',
            news: '<polygon points="28,40 150,40 150,200 28,200" fill="#f7f3e8"/><polygon points="150,70 190,70 190,200 150,200" fill="#e8e0cc"/><rect x="44" y="56" width="90" height="16" rx="3" fill="#2f5e86"/><rect x="44" y="86" width="42" height="36" rx="3" fill="#9cc3e2"/><g fill="#b9c7d3"><rect x="94" y="86" width="40" height="6" rx="3"/><rect x="94" y="100" width="40" height="6" rx="3"/><rect x="94" y="114" width="40" height="6" rx="3"/><rect x="44" y="134" width="90" height="6" rx="3"/><rect x="44" y="148" width="90" height="6" rx="3"/><rect x="44" y="162" width="60" height="6" rx="3"/></g><circle cx="150" cy="150" r="26" fill="#e9a24f"/><polygon points="142,138 142,162 164,150" fill="#fbf0d6"/>',
            playlists: '<circle cx="108" cy="116" r="88" fill="#3d4272"/><circle cx="108" cy="116" r="70" fill="none" stroke="#5a5f9a" stroke-width="3"/><circle cx="108" cy="116" r="54" fill="none" stroke="#5a5f9a" stroke-width="3"/><circle cx="108" cy="116" r="36" fill="#e9cf7b"/><circle cx="108" cy="116" r="7" fill="#3d4272"/><polygon points="108,116 196,92 196,66" fill="#4d5290" opacity=".55"/><path d="M150 40v46a14 14 0 1 1-8-12.5V34l40-10v40" fill="none" stroke="#f6f0dc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
            maison: '<polygon points="30,98 150,98 150,200 30,200" fill="#f4ecd9"/><polygon points="150,98 190,112 190,200 150,200" fill="#dccfb2"/><polygon points="20,98 90,36 160,98" fill="#2d5b4e"/><polygon points="90,36 160,98 190,112 110,40" fill="#234a3f"/><polygon points="72,36 108,36 108,10 94,10" fill="#2d5b4e" opacity="0"/><rect x="48" y="124" width="26" height="34" rx="3" fill="#e8c76c"/><rect x="104" y="124" width="26" height="34" rx="3" fill="#e8c76c"/><polygon points="74,200 74,158 100,158 100,200" fill="#2d5b4e"/><polygon points="76,62 102,62 102,86 76,86" fill="#e8c76c"/>'
        };
        var TILES = [
            ["dashboard", "Tableau de bord", "agenda", "#cfe3f7", "#8fb7e3"],
            ["photos", "Photos", "news", "#f7dcd2", "#e9a58e"],
            ["recipes", "Recettes", "recettes", "#faf0b0", "#f4e08e"],
            ["menus", "Planning", "menu", "#f3b3a4", "#e5806f"],
            ["courses", "Courses", "courses", "#c6edd8", "#8fc3a6"],
            ["cellar", "Cave \xE0 vin", "cave", "#f1a7a0", "#ee7f72"],
            ["agenda", "Calendrier", "agenda", "#fcf0c8", "#f6cd8b"],
            ["news", "Actualit\xE9", "news", "#d6e9f8", "#9ec8e8"],
            ["reminders", "Rappels", "agenda", "#cfe8e0", "#8fc5b5"],
            ["weather", "M\xE9t\xE9o", "meteo", "#d6e6f5", "#9cc2e6"],
            ["notes", "Notes", "notes", "#f6e3a6", "#eec766"],
            ["music", "Playlists", "playlists", "#e1dcf6", "#aeb0ee"]
        ];
        var home = {
            html: function (user) {
                var now = /* @__PURE__ */ new Date(), key = ymd(now);
                var meals = t("meal_plans").filter(function (p) { return p.meal_date === key; }).sort(function (a, b) { return (a.meal_type === "midi" ? -1 : 1) - (b.meal_type === "midi" ? -1 : 1); });
                var events = t("family_events").filter(function (e) { return e.starts_at && new Date(e.starts_at) >= new Date(now.getFullYear(), now.getMonth(), now.getDate()); }).sort(function (a, b) { return a.starts_at.localeCompare(b.starts_at); }).slice(0, 5);
                var todo = t("shopping_items").filter(function (i) { return !i.checked; }).length;
                var badge = { Courses: todo, Calendrier: events.length };
                var tile = function (_d) {
                    var _e = __read(_d, 5), go = _e[0], title = _e[1], art = _e[2], c1 = _e[3], c2 = _e[4];
                    return "<button class=\"mtile\" data-go=\"".concat(go, "\" style=\"background:linear-gradient(155deg,").concat(c1, ",").concat(c2, ")\"><b>").concat(title, "</b>").concat(badge[title] ? "<span class=\"badge\">".concat(badge[title], "</span>") : "", "<svg class=\"art\" viewBox=\"0 0 200 200\" aria-hidden=\"true\">").concat(ART[art], "</svg></button>");
                };
                return "<div class=\"mtiles\">".concat(TILES.map(tile).join(""), "</div>\n    <div class=\"grid2 homecards\">\n     <div class=\"card glass\"><h3 class=\"script\">Aujourd\u2019hui \u00E0 table</h3>").concat(meals.map(function (m) { return "<div class=\"row\"><span class=\"chip\">".concat(m.meal_type === "midi" ? "D\xE9jeuner" : "D\xEEner", "</span><b class=\"grow\">").concat(esc(m.title || ""), "</b></div>"); }).join("") || '<p class="muted">Rien de planifi\xE9 aujourd\u2019hui.</p>', "<div class=\"bar\" style=\"margin:12px 0 0\"><button class=\"btn primary small\" data-go=\"menus\">Pr\u00E9parer les menus de la semaine</button></div></div>\n     <div class=\"card glass\"><h3 class=\"script\">\u00C0 venir</h3>").concat(events.map(function (e) { return "<div class=\"row\"><span class=\"dot p".concat(pIndex(e.owner), "\"></span><span class=\"grow\"><b>").concat(esc(e.title), "</b><br><small>").concat(esc(fmtLong(new Date(e.starts_at))), " \u00B7 ").concat(esc(fmtTime(e.starts_at)), "</small></span></div>"); }).join("") || '<p class="muted">Aucun rendez-vous \xE0 venir.</p>', "</div>\n    </div>");
            },
            bind: function (root, _rerender, go) {
                $$("[data-go]", root).forEach(function (b) { return b.onclick = function () { return go(b.dataset.go); }; });
            }
        };
        var month = /* @__PURE__ */ new Date();
        month.setDate(1);
        var extList = [];
        var agenda = {
            html: function () {
                var first = new Date(month.getFullYear(), month.getMonth(), 1), pad = (first.getDay() + 6) % 7;
                var start = addDays(first, -pad), key = ymd(/* @__PURE__ */ new Date());
                extList = ics.externalEvents(start, addDays(start, 42)).map(function (o, i) { return ({ id: "x" + i, ext: true, title: o.title, starts_at: o.start.toISOString(), color: o.cal.color, owner: o.cal.name, allDay: o.allDay, place: o.place }); });
                var all = t("family_events").concat(extList);
                var byDay = {};
                all.forEach(function (e) {
                    var _a;
                    if (e.starts_at)
                        (byDay[_a = ymd(new Date(e.starts_at))] || (byDay[_a] = [])).push(e);
                });
                var cells = Array.from({ length: 42 }, function (_, i) { return addDays(start, i); });
                var monthEvents = all.filter(function (e) { return e.starts_at && new Date(e.starts_at).getMonth() === month.getMonth() && new Date(e.starts_at).getFullYear() === month.getFullYear(); }).sort(function (a, b) { return a.starts_at.localeCompare(b.starts_at); });
                return "<div class=\"bar\"><div class=\"seg\"><button id=\"mprev\" aria-label=\"Mois pr\u00E9c\u00E9dent\">\u2039</button><button id=\"mnow\">Aujourd\u2019hui</button><button id=\"mnext\" aria-label=\"Mois suivant\">\u203A</button></div>\n      <b class=\"weeklabel\">".concat(esc(month.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })), "</b><span class=\"grow\"></span><button class=\"btn\" id=\"calBtn\">Calendriers</button><button class=\"btn primary\" id=\"addEv\">\uFF0B Rendez-vous</button></div>\n      <div class=\"legend\">").concat(PEOPLE.map(function (p, i) { return "<span><i class=\"p".concat(i, "\"></i>").concat(p, "</span>"); }).join(""), "</div>\n      <div class=\"month glass\">").concat(["lun", "mar", "mer", "jeu", "ven", "sam", "dim"].map(function (d) { return "<div class=\"dow\">".concat(d, "</div>"); }).join(""), "\n      ").concat(cells.map(function (d) { return "<button class=\"day ".concat(d.getMonth() !== month.getMonth() ? "off" : "", " ").concat(ymd(d) === key ? "today" : "", "\" data-day=\"").concat(ymd(d), "\"><span>").concat(d.getDate(), "</span><div class=\"dots\">").concat((byDay[ymd(d)] || []).slice(0, 4).map(function (e) { return "<i class=\"p".concat(pIndex(e.owner), "\" ").concat(e.ext ? "style=\"background:".concat(e.color, "\"") : "", "></i>"); }).join(""), "</div></button>"); }).join(""), "</div>\n      <div class=\"card glass\"><h3 class=\"script\">Ce mois-ci</h3>").concat(monthEvents.map(function (e) { return "<button class=\"row evrow\" ".concat(e.ext ? "data-xev=\"".concat(e.id, "\"") : "data-ev=\"".concat(e.id, "\""), "><span class=\"dot p").concat(pIndex(e.owner), "\" ").concat(e.ext ? "style=\"background:".concat(e.color, "\"") : "", "></span><span class=\"grow\"><b>").concat(esc(e.title), "</b><br><small>").concat(esc(fmtLong(new Date(e.starts_at))), " \u00B7 ").concat(e.allDay ? "Journ\xE9e" : esc(fmtTime(e.starts_at)), " \u00B7 ").concat(esc(e.owner || ""), "</small></span></button>"); }).join("") || '<p class="muted">Aucun rendez-vous ce mois-ci.</p>', "\n      <p class=\"muted small\">Les rendez-vous saisis ici sont partag\u00E9s entre vos appareils. Les calendriers ajout\u00E9s (Google, iCloud, Outlook\u2026) sont en lecture seule et propres \u00E0 cet appareil.</p></div>");
            },
            bind: function (root, rerender) {
                $("#mprev", root).onclick = function () {
                    month = new Date(month.getFullYear(), month.getMonth() - 1, 1);
                    rerender();
                };
                $("#mnext", root).onclick = function () {
                    month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
                    rerender();
                };
                $("#mnow", root).onclick = function () {
                    month = /* @__PURE__ */ new Date();
                    month.setDate(1);
                    rerender();
                };
                $("#addEv", root).onclick = function () { return editEvent({}, ymd(/* @__PURE__ */ new Date())); };
                $("#calBtn", root).onclick = function () { return calendarsDialog(rerender); };
                ics.refreshAll(false).then(function (ch) {
                    if (ch)
                        rerender();
                });
                root.onclick = function (e) {
                    var d = e.target.closest("[data-day]");
                    if (d)
                        return editEvent({}, d.dataset.day);
                    var xe = e.target.closest("[data-xev]");
                    if (xe) {
                        var x = extList.find(function (q) { return q.id === xe.dataset.xev; });
                        if (x)
                            openModal("<h2 class=\"script\">".concat(esc(x.title), "</h2><p>").concat(esc(fmtLong(new Date(x.starts_at))), " \u00B7 ").concat(x.allDay ? "Journ\xE9e" : esc(fmtTime(x.starts_at)), "</p>").concat(x.place ? "<p>".concat(esc(x.place), "</p>") : "", "<p class=\"muted small\">Calendrier \u00AB ").concat(esc(x.owner), " \u00BB (lecture seule)</p><div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn\" data-close>Fermer</button></div>"), { onMount: function (r) {
                                    $("[data-close]", r).onclick = closeModal;
                                } });
                        return;
                    }
                    var ev = e.target.closest("[data-ev]");
                    if (ev)
                        return editEvent(t("family_events").find(function (x) { return x.id === ev.dataset.ev; }));
                };
            }
        };
        function calendarsDialog(rerender) {
            var _this = this;
            var body = function () {
                var l = ics.calendars();
                return "<h2 class=\"script\">Calendriers</h2>\n    <p class=\"muted small\">Ajoutez le lien d\u2019abonnement iCal (.ics) d\u2019un agenda : Google Agenda (Param\u00E8tres de l\u2019agenda \u203A Adresse secr\u00E8te au format iCal), iCloud (Partager \u203A Calendrier public), Outlook (Publier le calendrier). Les \u00E9v\u00E9nements s\u2019affichent dans l\u2019agenda, en lecture seule.</p>\n    ".concat(l.map(function (c) { return "<div class=\"row\"><span class=\"dot\" style=\"background:".concat(c.color, "\"></span><span class=\"grow\"><b>").concat(esc(c.name), "</b>").concat(ics.calError(c.id) ? "<br><small class=\"err\">".concat(esc(ics.calError(c.id)), "</small>") : "", "</span><button class=\"btn small\" data-del=\"").concat(c.id, "\">Retirer</button></div>"); }).join("") || '<p class="muted">Aucun calendrier ajout\xE9.</p>', "\n    <form id=\"calForm\" class=\"stack\"><label class=\"field\"><span>Nom</span><input name=\"name\" placeholder=\"Ex. Calendrier de l\u2019\u00E9cole\" required></label>\n    <label class=\"field\"><span>Lien iCal</span><input name=\"url\" placeholder=\"https://\u2026 ou webcal://\u2026\" required></label><button class=\"btn primary\" type=\"submit\">Ajouter ce calendrier</button></form>\n    <label class=\"field\"><span>Ou importer un fichier .ics (copie unique dans vos rendez-vous partag\u00E9s)</span><input type=\"file\" id=\"icsFile\" accept=\".ics,text/calendar\"></label>\n    <div class=\"formactions\"><span class=\"grow\"></span><button class=\"btn\" data-close>Fermer</button></div>");
            };
            var mount = function (r) {
                $("[data-close]", r).onclick = function () {
                    closeModal();
                    rerender();
                };
                $$("[data-del]", r).forEach(function (b) { return b.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0: return [4 /*yield*/, ics.removeCalendar(b.dataset.del)];
                            case 1:
                                _d.sent();
                                redraw(r);
                                return [2 /*return*/];
                        }
                    });
                }); }; });
                $("#calForm", r).onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    var f, btn;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                e.preventDefault();
                                f = e.target;
                                btn = f.querySelector("button");
                                btn.disabled = true;
                                btn.textContent = "Chargement\u2026";
                                return [4 /*yield*/, ics.addCalendar(f.name.value.trim(), f.url.value)];
                            case 1:
                                _d.sent();
                                return [4 /*yield*/, ics.refreshAll(true)];
                            case 2:
                                _d.sent();
                                redraw(r);
                                return [2 /*return*/];
                        }
                    });
                }); };
                $("#icsFile", r).onchange = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    var file, text, from, to, rows, err_31;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                file = e.target.files[0];
                                if (!file)
                                    return [2 /*return*/];
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 4, , 5]);
                                return [4 /*yield*/, new Promise(function (res, rej) {
                                        var fr = new FileReader();
                                        fr.onload = function () { return res(fr.result); };
                                        fr.onerror = function () { return rej(new Error("lecture du fichier")); };
                                        fr.readAsText(file);
                                    })];
                            case 2:
                                text = _d.sent();
                                from = addDays(/* @__PURE__ */ new Date(), -31), to = addDays(/* @__PURE__ */ new Date(), 366);
                                rows = ics.expand(ics.parseICS(text), from, to, {}).map(function (o) { return ({ title: o.title, owner: "Famille", starts_at: o.start.toISOString(), ends_at: o.end ? o.end.toISOString() : null }); });
                                if (!rows.length)
                                    throw new Error("aucun \xE9v\xE9nement trouv\xE9");
                                return [4 /*yield*/, db.addMany("family_events", rows)];
                            case 3:
                                _d.sent();
                                toast(rows.length + " rendez-vous import\xE9s");
                                closeModal();
                                rerender();
                                return [3 /*break*/, 5];
                            case 4:
                                err_31 = _d.sent();
                                toast("Import impossible : " + err_31.message, "err");
                                return [3 /*break*/, 5];
                            case 5: return [2 /*return*/];
                        }
                    });
                }); };
            };
            var redraw = function () { return openModal(body(), { onMount: mount }); };
            openModal(body(), { onMount: mount });
        }
        function editEvent(ev, day) {
            var _this = this;
            if (ev === void 0) { ev = {}; }
            formDialog({
                title: ev.id ? "Modifier le rendez-vous" : "Nouveau rendez-vous",
                fields: [
                    { name: "title", label: "Intitul\xE9", required: true, full: true },
                    { name: "owner", label: "Pour", type: "select", options: PEOPLE },
                    { name: "starts_at", label: "D\xE9but", type: "datetime-local", required: true },
                    { name: "ends_at", label: "Fin", type: "datetime-local" }
                ],
                values: __spreadProps(__spreadValues({ owner: "Famille" }, ev), { starts_at: ev.starts_at ? toLocalInput(ev.starts_at) : "".concat(day, "T09:00"), ends_at: ev.ends_at ? toLocalInput(ev.ends_at) : "" }),
                extra: "<div class=\"exportrow\"><span class=\"muted small\">Ajouter ce rendez-vous \u00E0 mon agenda :</span> <button type=\"button\" class=\"btn small\" id=\"toGoogle\">Google Agenda</button> <button type=\"button\" class=\"btn small\" id=\"toIcs\">Apple / Outlook (.ics)</button></div>",
                onMount: function (root, form) {
                    var read = function () {
                        var f = form.elements, s = f.starts_at.value ? new Date(f.starts_at.value) : null;
                        if (!f.title.value.trim() || !s || isNaN(s)) {
                            toast("Renseignez l\u2019intitul\xE9 et le d\xE9but", "err");
                            return null;
                        }
                        var e = f.ends_at.value ? new Date(f.ends_at.value) : new Date(s.getTime() + 36e5);
                        return { title: f.title.value.trim(), s: s, e: e };
                    };
                    var z = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
                    $("#toGoogle", root).onclick = function () {
                        var x = read();
                        if (x)
                            window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(x.title) + "&dates=" + z(x.s) + "/" + z(x.e), "_blank");
                    };
                    $("#toIcs", root).onclick = function () {
                        var x = read();
                        if (!x)
                            return;
                        var text = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Family//FR", "BEGIN:VEVENT", "UID:" + Date.now() + "@family", "DTSTAMP:" + z(/* @__PURE__ */ new Date()), "DTSTART:" + z(x.s), "DTEND:" + z(x.e), "SUMMARY:" + x.title.replace(/([,;\\])/g, "\\$1"), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
                        var a = document.createElement("a");
                        if ("download" in a && window.Blob && window.URL) {
                            a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
                            a.download = "rendez-vous.ics";
                            document.body.appendChild(a);
                            a.click();
                            document.body.removeChild(a);
                        }
                        else
                            window.location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(text);
                    };
                },
                danger: ev.id ? { label: "Supprimer", confirm: "Supprimer ce rendez-vous ?", run: function () { return db.del("family_events", ev.id); } } : null,
                onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                    var row;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                row = { title: v.title, owner: v.owner, starts_at: new Date(v.starts_at).toISOString(), ends_at: v.ends_at ? new Date(v.ends_at).toISOString() : null };
                                if (!ev.id) return [3 /*break*/, 2];
                                return [4 /*yield*/, db.patch("family_events", ev.id, row)];
                            case 1:
                                _d.sent();
                                return [3 /*break*/, 4];
                            case 2: return [4 /*yield*/, db.add("family_events", row)];
                            case 3:
                                _d.sent();
                                _d.label = 4;
                            case 4: return [2 /*return*/];
                        }
                    });
                }); }
            });
        }
        function spotifyInfo(raw) {
            var t2 = String(raw || "").trim();
            if (/youtube\.com|youtu\.be/i.test(t2)) {
                var v = t2.match(/(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/), l = t2.match(/[?&]list=([A-Za-z0-9_-]{10,})/);
                if (v)
                    return { service: "YouTube", type: "video", id: v[1], web: "https://www.youtube.com/watch?v=" + v[1] + (l ? "&list=" + l[1] : ""), embed: "https://www.youtube.com/embed/" + v[1] + (l ? "?list=" + l[1] : "") };
                if (l)
                    return { service: "YouTube", type: "playlist", id: l[1], web: "https://www.youtube.com/playlist?list=" + l[1], embed: "https://www.youtube.com/embed/videoseries?list=" + l[1] };
                return null;
            }
            var m = t2.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(?:embed\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]{10,30})/) || t2.match(/spotify:(playlist|album|track|artist|show|episode):([A-Za-z0-9]{10,30})/);
            if (m)
                return { service: "Spotify", type: m[1], id: m[2], web: "https://open.spotify.com/".concat(m[1], "/").concat(m[2]), embed: "https://open.spotify.com/embed/".concat(m[1], "/").concat(m[2]) };
            if (/^[A-Za-z0-9]{22}$/.test(t2))
                return { service: "Spotify", type: "playlist", id: t2, web: "https://open.spotify.com/playlist/".concat(t2), embed: "https://open.spotify.com/embed/playlist/".concat(t2) };
            m = t2.match(/https?:\/\/(?:spotify\.link|spoti\.fi)\/\S+/);
            return m ? { service: "Spotify", type: "short", web: m[0] } : null;
        }
        var music = {
            html: function () {
                return radioCard("music") + mp3Card() + "<div class=\"bar\"><span class=\"muted\">Collez un lien Spotify ou YouTube. \u00AB \u00C9couter \u00BB lance la playlist ici ; le bouton \u00E0 droite l\u2019ouvre dans l\u2019appli ou le site.</span><span class=\"grow\"></span><button class=\"btn primary\" id=\"addPl\">\uFF0B Playlist</button></div>\n      <div class=\"plgrid\">".concat(t("playlists").map(function (p) {
                    var i = spotifyInfo(p.spotify_url);
                    return "<div class=\"card glass pl\"><span class=\"ico\"></span><div class=\"grow\"><b>".concat(esc(p.title), "</b><br><small>").concat(esc(p.owner || "Famille")).concat(i ? "" : " \xB7 lien non reconnu", "</small></div>").concat(i && i.embed ? "<button class=\"btn primary small\" data-play=\"".concat(p.id, "\">\u00C9couter</button>") : "", "<a class=\"btn small\" href=\"").concat(esc(i ? i.web : p.spotify_url), "\">").concat(i ? i.service : "Lien", " \u2197</a><button class=\"iconbtn\" data-edit=\"").concat(p.id, "\" aria-label=\"Modifier\">\u22EF</button></div>");
                }).join("") || '<div class="empty">Ajoutez le lien de vos playlists Spotify ou YouTube.</div>', "</div>");
            },
            bind: function (root, rerender) {
                var _this = this;
                bindRadio(root);
                bindMp3(root, rerender);
                var edit = function (p) {
                    if (p === void 0) { p = {}; }
                    return formDialog({
                        title: p.id ? "Modifier la playlist" : "Nouvelle playlist",
                        values: __spreadValues({ owner: "Famille" }, p),
                        fields: [{ name: "title", label: "Nom", required: true, full: true }, { name: "spotify_url", label: "Lien Spotify ou YouTube", required: true, full: true, placeholder: "https://open.spotify.com/playlist/\u2026 ou https://www.youtube.com/watch?v=\u2026", hint: "Spotify : \u22EF \u203A Partager \u203A Copier le lien. YouTube : Partager \u203A Copier le lien (vid\xE9o ou playlist)." }, { name: "owner", label: "\xC0 qui", type: "select", options: PEOPLE }],
                        danger: p.id ? { label: "Supprimer", confirm: "Supprimer cette playlist ?", run: function () { return db.del("playlists", p.id); } } : null,
                        onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                            var i, save, e_63, row;
                            return __generator(this, function (_d) {
                                switch (_d.label) {
                                    case 0:
                                        i = spotifyInfo(v.spotify_url);
                                        if (!i)
                                            throw new Error("Lien non reconnu : collez un lien Spotify ou YouTube (vid\xE9o ou playlist).");
                                        v.spotify_url = i.web;
                                        save = function (row) { return p.id ? db.patch("playlists", p.id, row) : db.add("playlists", row); };
                                        _d.label = 1;
                                    case 1:
                                        _d.trys.push([1, 3, , 7]);
                                        return [4 /*yield*/, save(v)];
                                    case 2:
                                        _d.sent();
                                        return [3 /*break*/, 7];
                                    case 3:
                                        e_63 = _d.sent();
                                        if (!/owner/i.test(e_63.message || "")) return [3 /*break*/, 5];
                                        row = __spreadValues({}, v);
                                        delete row.owner;
                                        return [4 /*yield*/, save(row)];
                                    case 4:
                                        _d.sent();
                                        return [3 /*break*/, 6];
                                    case 5: throw e_63;
                                    case 6: return [3 /*break*/, 7];
                                    case 7: return [2 /*return*/];
                                }
                            });
                        }); }
                    });
                };
                var play = function (p) {
                    var i = spotifyInfo(p.spotify_url);
                    openModal("<h2 class=\"script\">".concat(esc(p.title), "</h2><iframe class=\"spframe\" src=\"").concat(esc(i.embed), "\" width=\"100%\" height=\"").concat(i.service === "YouTube" ? 320 : 380, "\" frameborder=\"0\" allow=\"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture\" loading=\"lazy\"></iframe><div class=\"formactions\"><a class=\"btn\" href=\"").concat(esc(i.web), "\">Ouvrir dans ").concat(i.service, " \u2197</a><span class=\"grow\"></span><button class=\"btn primary\" data-close>Fermer</button></div>"), { wide: true, onMount: function (r) {
                            $("[data-close]", r).onclick = closeModal;
                        } });
                };
                $("#addPl", root).onclick = function () { return edit(); };
                root.onclick = function (e) {
                    var b = e.target.closest("[data-edit]");
                    if (b)
                        return edit(t("playlists").find(function (x) { return x.id === b.dataset.edit; }));
                    var pl = e.target.closest("[data-play]");
                    if (pl)
                        play(t("playlists").find(function (x) { return x.id === pl.dataset.play; }));
                };
            }
        };
        var homebook = {
            html: function () {
                return "<div class=\"card glass accent\"><b>Espace de notes partag\u00E9.</b> Pratique pour les garanties, contacts d\u2019artisans, codes d\u2019appareils m\u00E9nagers\u2026 N\u2019y saisissez pas d\u2019informations financi\u00E8res ou tr\u00E8s sensibles (mots de passe, num\u00E9ros de compte).</div>\n      <div class=\"bar\"><span class=\"grow\"></span><button class=\"btn primary\" id=\"addNote\">\uFF0B Note</button></div>\n      <div class=\"notes\">".concat(__spreadArray([], __read(t("family_notes")), false).sort(function (a, b) { return (b.created_at || "").localeCompare(a.created_at || ""); }).map(function (n) { return "<button class=\"note glass\" data-note=\"".concat(n.id, "\"><b class=\"script\">").concat(esc(n.title || "Sans titre"), "</b><p>").concat(esc((n.body || "").slice(0, 220)), "</p></button>"); }).join("") || '<div class="empty">Aucune note pour le moment.</div>', "</div>");
            },
            bind: function (root) {
                var _this = this;
                var edit = function (n) {
                    if (n === void 0) { n = {}; }
                    return formDialog({
                        title: n.id ? "Modifier la note" : "Nouvelle note",
                        values: n,
                        fields: [{ name: "title", label: "Titre", required: true, full: true }, { name: "body", label: "Note", type: "textarea", rows: 8, full: true }],
                        danger: n.id ? { label: "Supprimer", confirm: "Supprimer cette note ?", run: function () { return db.del("family_notes", n.id); } } : null,
                        onSubmit: function (v) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_d) {
                                switch (_d.label) {
                                    case 0:
                                        if (!n.id) return [3 /*break*/, 2];
                                        return [4 /*yield*/, db.patch("family_notes", n.id, v)];
                                    case 1:
                                        _d.sent();
                                        return [3 /*break*/, 4];
                                    case 2: return [4 /*yield*/, db.add("family_notes", v)];
                                    case 3:
                                        _d.sent();
                                        _d.label = 4;
                                    case 4: return [2 /*return*/];
                                }
                            });
                        }); }
                    });
                };
                $("#addNote", root).onclick = function () { return edit(); };
                root.onclick = function (e) {
                    var b = e.target.closest("[data-note]");
                    if (b)
                        edit(t("family_notes").find(function (x) { return x.id === b.dataset.note; }));
                };
            }
        };
        return { home: home, agenda: agenda, spotifyInfo: spotifyInfo, music: music, homebook: homebook };
    })();
    __m.notes = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal, compressImage = _d.compressImage;
        var db = __m.db;
        var t = function (k) { return db.store.t[k] || []; };
        var W = 1200, H = 1560;
        var COLORS = ["#1d2b28", "#2563c9", "#c93b3b", "#2a8a5a", "#e08a1e"];
        var SIZES = [[3, "Fin"], [6, "Moyen"], [13, "Gros"]];
        var COVERS = ["#cfe3f7", "#f7dcd2", "#faf0b0", "#c6edd8", "#e1dcf6", "#f3b3a4"];
        var RULES = [["lines", "Lignes"], ["grid", "Quadrillage"], ["none", "Aucune"]];
        var st = { nb: null, pg: 0, tool: "pen", color: COLORS[0], size: 6 };
        var strokes = [], undone = [], pageId = null, saveT = 0, cv = null, ctx = null, drawing = null;
        var books = function () { return t("family_notebooks").slice().sort(function (a, b) { return String(a.created_at).localeCompare(String(b.created_at)); }); };
        var pagesOf = function (id) { return t("family_pages").filter(function (p) { return p.notebook_id === id; }).sort(function (a, b) { return (a.position || 0) - (b.position || 0); }); };
        var book = function () { return books().find(function (b) { return b.id === st.nb; }); };
        function paint() {
            if (!ctx)
                return;
            ctx.clearRect(0, 0, W, H);
            strokes.forEach(function (s) { return drawStroke(s); });
        }
        function drawStroke(s) {
            var p = s.p;
            if (!p || p.length < 2)
                return;
            ctx.save();
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.lineWidth = s.e ? s.w * 3 : s.w;
            ctx.strokeStyle = s.c;
            ctx.fillStyle = s.c;
            ctx.globalCompositeOperation = s.e ? "destination-out" : "source-over";
            if (p.length === 2) {
                ctx.beginPath();
                ctx.arc(p[0], p[1], ctx.lineWidth / 2, 0, 6.2832);
                ctx.fill();
            }
            else {
                ctx.beginPath();
                ctx.moveTo(p[0], p[1]);
                for (var i = 2; i < p.length - 2; i += 2)
                    ctx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
                ctx.lineTo(p[p.length - 2], p[p.length - 1]);
                ctx.stroke();
            }
            ctx.restore();
        }
        function save(now) {
            clearTimeout(saveT);
            if (!pageId)
                return;
            var id = pageId, data = strokes.slice();
            var run = function () { return db.patch("family_pages", id, { strokes: data, updated_at: ( /* @__PURE__ */new Date()).toISOString() }).catch(function () { return toast("Enregistrement impossible"); }); };
            if (now)
                run();
            else
                saveT = setTimeout(run, 1200);
        }
        function ensurePages() {
            return __awaiter(this, void 0, void 0, function () {
                var b;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            b = book();
                            if (!b)
                                return [2 /*return*/];
                            if (!!pagesOf(b.id).length) return [3 /*break*/, 2];
                            return [4 /*yield*/, db.add("family_pages", { notebook_id: b.id, position: 0, strokes: [] })];
                        case 1:
                            _d.sent();
                            _d.label = 2;
                        case 2: return [2 /*return*/];
                    }
                });
            });
        }
        function loadPage() {
            var ps = pagesOf(st.nb);
            if (st.pg >= ps.length)
                st.pg = ps.length - 1;
            if (st.pg < 0)
                st.pg = 0;
            var p = ps[st.pg];
            pageId = p ? p.id : null;
            strokes = p && Array.isArray(p.strokes) ? p.strokes.slice() : [];
            undone = [];
        }
        var notes = {
            html: function () {
                var b = book();
                if (!b) {
                    var l = books();
                    return "<div class=\"bar wrapbar\"><button class=\"btn primary\" id=\"nbNew\">\uFF0B Nouveau bloc-note</button></div>\n      <div class=\"nbgrid\">".concat(l.map(function (x) { return "<button class=\"nbcover\" data-nb=\"".concat(x.id, "\" style=\"background:").concat(esc(x.cover || COVERS[0]), "\"><span class=\"spiral\"></span><b>").concat(esc(x.title), "</b><small>").concat(pagesOf(x.id).length || 1, " page").concat(pagesOf(x.id).length > 1 ? "s" : "", "</small></button>"); }).join("") || '<div class="empty">Aucun bloc-note. Cr\xE9ez-en un pour \xE9crire avec le stylet ou le doigt.</div>', "</div>");
                }
                var ps = pagesOf(b.id), n = Math.max(1, ps.length);
                return "<div class=\"nbbar\">\n      <button class=\"btn small\" id=\"nbBack\">\u2039 Blocs-notes</button><b class=\"nbtitle\">".concat(esc(b.title), "</b><span class=\"grow\"></span>\n      <button class=\"btn small\" id=\"nbPrev\" ").concat(st.pg <= 0 ? "disabled" : "", ">\u2039</button><span class=\"nbpg\">").concat(st.pg + 1, " / ").concat(n, "</span><button class=\"btn small\" id=\"nbNext\" ").concat(st.pg >= n - 1 ? "disabled" : "", ">\u203A</button><button class=\"btn small\" id=\"nbAdd\">\uFF0B Page</button>\n    </div>\n    <div class=\"nbtools\">\n      <button class=\"chip ").concat(st.tool === "pen" ? "on" : "", "\" data-tool=\"pen\">Stylo</button><button class=\"chip ").concat(st.tool === "eraser" ? "on" : "", "\" data-tool=\"eraser\">Gomme</button>\n      ").concat(COLORS.map(function (c) { return "<button class=\"nbcol ".concat(st.color === c && st.tool === "pen" ? "on" : "", "\" data-col=\"").concat(c, "\" style=\"background:").concat(c, "\" aria-label=\"Couleur\"></button>"); }).join(""), "\n      ").concat(SIZES.map(function (s) { return "<button class=\"chip ".concat(st.size === s[0] ? "on" : "", "\" data-size=\"").concat(s[0], "\">").concat(s[1], "</button>"); }).join(""), "\n      <span class=\"grow\"></span>\n      <button class=\"chip\" id=\"nbUndo\">Annuler</button><button class=\"chip\" id=\"nbRedo\">R\u00E9tablir</button>\n      <button class=\"chip\" id=\"nbRule\">Lignes : ").concat((RULES.filter(function (r) { return r[0] === (b.ruled || "lines"); })[0] || RULES[0])[1], "</button>\n      <label class=\"chip filebtn\">Image<input type=\"file\" id=\"nbImg\" accept=\"image/*\" hidden></label><button class=\"chip\" id=\"nbImgX\" ").concat(ps[st.pg] && ps[st.pg].bg_url ? "" : "hidden", ">Sans image</button>\n      <button class=\"chip\" id=\"nbClear\">Effacer la page</button><button class=\"chip\" id=\"nbMenu\">Bloc-note\u2026</button>\n    </div>\n    <div class=\"nbpaper\" id=\"nbPaper\"><div class=\"nbbg\" ").concat(ps[st.pg] && ps[st.pg].bg_url ? "style=\"background-image:url('".concat(esc(ps[st.pg].bg_url), "')\"") : "", "></div><div class=\"nbrule r-").concat(esc(b.ruled || "lines"), "\"></div><canvas id=\"nbCv\" width=\"").concat(W, "\" height=\"").concat(H, "\"></canvas></div>");
            },
            bind: function (root, rerender) {
                var _this = this;
                var open = function (id) {
                    save(true);
                    st.nb = id;
                    st.pg = 0;
                    ensurePages().then(function () {
                        loadPage();
                        rerender();
                    });
                };
                if (!book()) {
                    $$("[data-nb]", root).forEach(function (b2) {
                        b2.onclick = function () { return open(b2.dataset.nb); };
                    });
                    $("#nbNew", root).onclick = function () { return notebookForm(null, rerender, open); };
                    return;
                }
                var b = book(), cur = pagesOf(b.id)[st.pg];
                if (!cur || cur.id !== pageId)
                    loadPage();
                $("#nbBack", root).onclick = function () {
                    save(true);
                    st.nb = null;
                    pageId = null;
                    cv = null;
                    rerender();
                };
                var move = function (d) {
                    save(true);
                    st.pg += d;
                    loadPage();
                    rerender();
                };
                $("#nbPrev", root).onclick = function () { return move(-1); };
                $("#nbNext", root).onclick = function () { return move(1); };
                $("#nbAdd", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var ps;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                save(true);
                                ps = pagesOf(b.id);
                                return [4 /*yield*/, db.add("family_pages", { notebook_id: b.id, position: ps.length, strokes: [] })];
                            case 1:
                                _d.sent();
                                st.pg = ps.length;
                                loadPage();
                                rerender();
                                return [2 /*return*/];
                        }
                    });
                }); };
                $$("[data-tool]", root).forEach(function (x) {
                    x.onclick = function () {
                        st.tool = x.dataset.tool;
                        rerender();
                    };
                });
                $$("[data-col]", root).forEach(function (x) {
                    x.onclick = function () {
                        st.color = x.dataset.col;
                        st.tool = "pen";
                        rerender();
                    };
                });
                $$("[data-size]", root).forEach(function (x) {
                    x.onclick = function () {
                        st.size = +x.dataset.size;
                        rerender();
                    };
                });
                $("#nbUndo", root).onclick = function () {
                    if (strokes.length) {
                        undone.push(strokes.pop());
                        paint();
                        save();
                    }
                };
                $("#nbRedo", root).onclick = function () {
                    if (undone.length) {
                        strokes.push(undone.pop());
                        paint();
                        save();
                    }
                };
                $("#nbClear", root).onclick = function () {
                    if (strokes.length && confirm("Effacer toute l\u2019\xE9criture de cette page ?")) {
                        strokes = [];
                        undone = [];
                        paint();
                        save(true);
                    }
                };
                $("#nbRule", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var i;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                i = RULES.map(function (r) { return r[0]; }).indexOf(b.ruled || "lines");
                                return [4 /*yield*/, db.patch("family_notebooks", b.id, { ruled: RULES[(i + 1) % RULES.length][0] })];
                            case 1:
                                _d.sent();
                                rerender();
                                return [2 /*return*/];
                        }
                    });
                }); };
                $("#nbImg", root).onchange = function (e) { return __awaiter(_this, void 0, void 0, function () {
                    var f, url, _d, _e, err_32;
                    return __generator(this, function (_f) {
                        switch (_f.label) {
                            case 0:
                                f = e.target.files && e.target.files[0];
                                if (!f || !pageId)
                                    return [2 /*return*/];
                                _f.label = 1;
                            case 1:
                                _f.trys.push([1, 5, , 6]);
                                toast("Ajout de l\u2019image\u2026");
                                _e = (_d = db).uploadPhoto;
                                return [4 /*yield*/, compressImage(f, 1600)];
                            case 2: return [4 /*yield*/, _e.apply(_d, [_f.sent(), "notes"])];
                            case 3:
                                url = _f.sent();
                                return [4 /*yield*/, db.patch("family_pages", pageId, { bg_url: url })];
                            case 4:
                                _f.sent();
                                rerender();
                                return [3 /*break*/, 6];
                            case 5:
                                err_32 = _f.sent();
                                toast("Image impossible");
                                return [3 /*break*/, 6];
                            case 6: return [2 /*return*/];
                        }
                    });
                }); };
                $("#nbImgX", root).onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0: return [4 /*yield*/, db.patch("family_pages", pageId, { bg_url: null })];
                            case 1:
                                _d.sent();
                                rerender();
                                return [2 /*return*/];
                        }
                    });
                }); };
                $("#nbMenu", root).onclick = function () { return notebookForm(b, rerender, open); };
                setupCanvas(root);
            }
        };
        function setupCanvas(root) {
            cv = $("#nbCv", root);
            ctx = cv.getContext("2d");
            paint();
            var pos = function (cx, cy) {
                var r = cv.getBoundingClientRect();
                return [Math.round((cx - r.left) * W / r.width), Math.round((cy - r.top) * H / r.height)];
            };
            var begin = function (x, y) {
                drawing = { c: st.tool === "eraser" ? "#000" : st.color, w: st.size, e: st.tool === "eraser" ? 1 : 0, p: [x, y] };
                undone = [];
            };
            var add = function (x, y) {
                if (!drawing)
                    return;
                var p = drawing.p, lx = p[p.length - 2], ly = p[p.length - 1];
                if (Math.abs(x - lx) + Math.abs(y - ly) < 2)
                    return;
                p.push(x, y);
                paint();
                drawStroke(drawing);
            };
            var end = function () {
                if (!drawing)
                    return;
                strokes.push(drawing);
                drawing = null;
                paint();
                save();
            };
            var stop = function (e) {
                if (e.cancelable)
                    e.preventDefault();
            };
            if (window.PointerEvent) {
                cv.style.touchAction = "none";
                cv.onpointerdown = function (e) {
                    stop(e);
                    try {
                        cv.setPointerCapture(e.pointerId);
                    }
                    catch (er) {
                    }
                    var q = pos(e.clientX, e.clientY);
                    begin(q[0], q[1]);
                };
                cv.onpointermove = function (e) {
                    if (!drawing)
                        return;
                    stop(e);
                    var ev = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
                    (ev && ev.length ? ev : [e]).forEach(function (x) {
                        var q = pos(x.clientX, x.clientY);
                        add(q[0], q[1]);
                    });
                };
                cv.onpointerup = cv.onpointercancel = function (e) {
                    stop(e);
                    end();
                };
            }
            else {
                cv.addEventListener("touchstart", function (e) {
                    if (e.touches.length !== 1)
                        return;
                    stop(e);
                    var q = pos(e.touches[0].clientX, e.touches[0].clientY);
                    begin(q[0], q[1]);
                }, false);
                cv.addEventListener("touchmove", function (e) {
                    if (!drawing)
                        return;
                    stop(e);
                    var q = pos(e.touches[0].clientX, e.touches[0].clientY);
                    add(q[0], q[1]);
                }, false);
                cv.addEventListener("touchend", function (e) {
                    stop(e);
                    end();
                }, false);
                cv.addEventListener("touchcancel", end, false);
                cv.onmousedown = function (e) {
                    var q = pos(e.clientX, e.clientY);
                    begin(q[0], q[1]);
                    document.onmousemove = function (m) {
                        var r = pos(m.clientX, m.clientY);
                        add(r[0], r[1]);
                    };
                    document.onmouseup = function () {
                        document.onmousemove = document.onmouseup = null;
                        end();
                    };
                };
            }
        }
        function notebookForm(b, rerender, open) {
            var _this = this;
            openModal("<h2 class=\"script\">".concat(b ? "Ce bloc-note" : "Nouveau bloc-note", "</h2><form id=\"nbForm\" class=\"stack\">\n    <label class=\"field\"><span>Titre</span><input name=\"title\" required value=\"").concat(esc(b ? b.title : ""), "\" placeholder=\"Ex. Id\u00E9es, Travaux, Liste\"></label>\n    <div class=\"field\"><span>Couleur de couverture</span><div class=\"nbcovers\">").concat(COVERS.map(function (c, i) { return "<label><input type=\"radio\" name=\"cover\" value=\"".concat(c, "\" ").concat((b ? b.cover : COVERS[0]) === c || !b && !i ? "checked" : "", "><i style=\"background:").concat(c, "\"></i></label>"); }).join(""), "</div></div>\n    <label class=\"field\"><span>Lignes sur les pages</span><select name=\"ruled\">").concat(RULES.map(function (r) { return "<option value=\"".concat(r[0], "\" ").concat((b && b.ruled || "lines") === r[0] ? "selected" : "", ">").concat(r[1], "</option>"); }).join(""), "</select></label>\n    <div class=\"actions\">").concat(b ? '<button type="button" class="btn danger" id="nbDel">Supprimer</button>' : "", "<button type=\"button\" class=\"btn\" id=\"nbCancel\">Annuler</button><button class=\"btn primary\" type=\"submit\">Enregistrer</button></div></form>"));
            var f = $("#nbForm");
            $("#nbCancel").onclick = closeModal;
            if (b)
                $("#nbDel").onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                    var e_64;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                if (!confirm("Supprimer ce bloc-note et toutes ses pages ?"))
                                    return [2 /*return*/];
                                _d.label = 1;
                            case 1:
                                _d.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, db.del("family_notebooks", b.id)];
                            case 2:
                                _d.sent();
                                st.nb = null;
                                closeModal();
                                rerender();
                                return [3 /*break*/, 4];
                            case 3:
                                e_64 = _d.sent();
                                toast("Suppression impossible");
                                return [3 /*break*/, 4];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
            f.onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var v, c, row, err_33;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            e.preventDefault();
                            v = { title: f.title.value.trim(), ruled: f.ruled.value }, c = f.querySelector("input[name=cover]:checked");
                            v.cover = c ? c.value : COVERS[0];
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 6, , 7]);
                            if (!b) return [3 /*break*/, 3];
                            return [4 /*yield*/, db.patch("family_notebooks", b.id, v)];
                        case 2:
                            _d.sent();
                            closeModal();
                            rerender();
                            return [3 /*break*/, 5];
                        case 3: return [4 /*yield*/, db.add("family_notebooks", v)];
                        case 4:
                            row = _d.sent();
                            closeModal();
                            open(row.id);
                            _d.label = 5;
                        case 5: return [3 /*break*/, 7];
                        case 6:
                            err_33 = _d.sent();
                            toast(/family_notebooks|relation|schema/i.test(String(err_33.message || err_33)) ? "Ex\xE9cutez 007_notes.sql dans Supabase" : "Enregistrement impossible");
                            return [3 /*break*/, 7];
                        case 7: return [2 /*return*/];
                    }
                });
            }); };
        }
        return { notes: notes };
    })();
    __m.app = (function () {
        var _d = __m.util, $ = _d.$, $$ = _d.$$, esc = _d.esc, toast = _d.toast, openModal = _d.openModal, closeModal = _d.closeModal;
        var db = __m.db;
        var cellar = __m.cellar;
        var recipes = __m.recipes;
        var menus = __m.menus;
        var courses = __m.courses;
        var _e = __m.news, news = _e.news, stopReading = _e.stopReading;
        var _f = __m.misc, home = _f.home, agenda = _f.agenda, music = _f.music;
        var reminders = __m.reminders.reminders;
        var weather = __m.weather.weather;
        var amb = __m.ambiance;
        var dashboard = __m.dashboard.dashboard;
        var photos = __m.photos.photos;
        var notes = __m.notes.notes;
        var PAGES = {
            home: { icon: "", label: "Accueil", title: "Bonjour \xE0 tous", mod: home, tables: ["meal_plans", "family_events", "shopping_items", "recipes", "cellar_items"] },
            dashboard: { icon: "", label: "Tableau de bord", title: "Le tableau de bord", mod: dashboard, tables: ["family_events", "meal_plans", "family_reminders", "family_calendars"] },
            recipes: { icon: "", label: "Recettes", title: "Le carnet de recettes", mod: recipes, tables: ["recipes"] },
            menus: { icon: "", label: "Planning de la semaine", title: "Le planning des repas", mod: menus, tables: ["meal_plans", "recipes"] },
            courses: { icon: "", label: "Liste de courses", title: "La liste de courses", mod: courses, tables: ["shopping_items"] },
            cellar: { icon: "", label: "Cave & spiritueux", title: "Notre cave", mod: cellar, tables: ["cellar_items"] },
            photos: { icon: "", label: "Photos", title: "Les photos", mod: photos, tables: ["family_photos"] },
            agenda: { icon: "", label: "Agenda", title: "L\u2019agenda familial", mod: agenda, tables: ["family_events"] },
            news: { icon: "", label: "Actualit\xE9s", title: "L\u2019actualit\xE9 du jour", mod: news, tables: [] },
            weather: { icon: "", label: "M\xE9t\xE9o", title: "La m\xE9t\xE9o", mod: weather, tables: [] },
            reminders: { icon: "", label: "Rappels", title: "Les rappels", mod: reminders, tables: ["family_reminders"] },
            notes: { icon: "", label: "Notes", title: "Les notes", mod: notes, tables: ["family_notebooks"] },
            music: { icon: "", label: "Playlists", title: "Nos playlists", mod: music, tables: ["playlists", "family_tracks"] }
        };
        var page = "home";
        try {
            var p = localStorage.getItem("family-page");
            if (PAGES[p])
                page = p;
        }
        catch (e) {
        }
        function fullscreen() {
            var el = document.documentElement, on = document.fullscreenElement || document.webkitFullscreenElement;
            try {
                if (on) {
                    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
                    return;
                }
                var f = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen;
                if (f) {
                    f.call(el);
                    return;
                }
            }
            catch (e) {
            }
            openModal("<h2 class=\"script\">Plein \u00E9cran sur iPad et iPhone</h2><p>Safari ne propose pas le plein \u00E9cran pour les sites. Pour faire dispara\u00EEtre la barre d\u2019adresse :</p>\n    <ol class=\"steps\"><li>Dans Safari, touchez le bouton <b>Partager</b> (carr\u00E9 avec une fl\u00E8che).</li><li>Choisissez <b>Sur l\u2019\u00E9cran d\u2019accueil</b>, puis <b>Ajouter</b>.</li><li>Ouvrez d\u00E9sormais Family depuis cette ic\u00F4ne : le site s\u2019affiche sans barre d\u2019adresse.</li></ol>\n    <div class=\"actions\"><button class=\"btn primary\" id=\"fsOk\">Compris</button></div>");
            $("#fsOk").onclick = closeModal;
        }
        function go(p) {
            $("#nav").classList.add("hidden");
            if (p !== page)
                stopReading();
            page = p;
            try {
                localStorage.setItem("family-page", p);
            }
            catch (e) {
            }
            render();
            window.scrollTo(0, 0);
        }
        function render() {
            var P = PAGES[page], root = $("#content");
            $$("#nav button").forEach(function (b) { return b.classList.toggle("active", b.dataset.page === page); });
            if (page === "home") {
                var d = ( /* @__PURE__ */new Date()).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
                $("#heading").textContent = d.charAt(0).toUpperCase() + d.slice(1);
                $("#subheading").textContent = "Emilie \xB7 Alexandre \xB7 Hugo \xB7 Gaspard";
            }
            else {
                $("#heading").textContent = P.title;
                $("#subheading").textContent = "";
            }
            $("#floatnav").classList.toggle("onhome", page === "home");
            var fb = document.getElementById("fsBtn");
            if (fb) {
                if (window.navigator.standalone)
                    fb.style.display = "none";
                fb.onclick = fullscreen;
            }
            var at = document.getElementById("ambTop");
            if (at)
                at.onclick = function () { return amb.start(); };
            amb.idleInit();
            try {
                root.innerHTML = P.mod.html();
                P.mod.bind(root, render, go);
            }
            catch (err) {
                root.innerHTML = '<div class="card glass warn"><h3>Cette page n\u2019a pas pu s\u2019afficher</h3><p>' + String(err && err.message || err).replace(/[<>&]/g, " ") + '</p><p class="muted small">' + String(err && err.stack || "").split("\n").slice(0, 3).join(" | ").replace(/[<>&]/g, " ") + "</p></div>";
            }
        }
        var lastDay = ( /* @__PURE__ */new Date()).toDateString();
        setInterval(function () {
            var d = ( /* @__PURE__ */new Date()).toDateString();
            if (d !== lastDay) {
                lastDay = d;
                scheduleRender("*");
            }
        }, 6e4);
        var renderTimer;
        function scheduleRender(table) {
            if (table === "_sync")
                return paintSync();
            if (table !== "*" && !PAGES[page].tables.includes(table))
                return;
            clearTimeout(renderTimer);
            renderTimer = setTimeout(function () {
                var a = document.activeElement;
                if (a && $("#content").contains(a) && /input|textarea|select/i.test(a.tagName))
                    return;
                if (!$("#appShell").classList.contains("hidden")) {
                    var y = window.pageYOffset;
                    render();
                    window.scrollTo(0, y);
                }
            }, 60);
        }
        function paintSync() {
            var m = { live: ["\u25CF Synchronis\xE9", "live"], connecting: ["\u25CF Connexion\u2026", "wait"], offline: ["\u25CF Hors ligne", "off"] }[db.store.sync];
            ["syncBadge", "syncBadge2"].forEach(function (id) {
                var el = $("#" + id);
                el.textContent = m[0];
                el.className = "sync " + m[1];
            });
        }
        function showLogin(msg) {
            if (msg === void 0) { msg = ""; }
            $("#appShell").classList.add("hidden");
            $("#loginScreen").classList.remove("hidden");
            $("#loginMessage").textContent = msg;
        }
        function enter(user) {
            return __awaiter(this, void 0, void 0, function () {
                var e_65, missing;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            db.store.user = user;
                            $("#loginScreen").classList.add("hidden");
                            $("#appShell").classList.remove("hidden");
                            $("#signedInAs").textContent = user.email || "";
                            $("#banner").innerHTML = "";
                            render();
                            paintSync();
                            _d.label = 1;
                        case 1:
                            _d.trys.push([1, 4, , 5]);
                            return [4 /*yield*/, db.loadFamily()];
                        case 2:
                            if (!(_d.sent())) {
                                $("#banner").innerHTML = "<div class=\"card glass warn\"><b>Votre compte n\u2019est rattach\u00E9 \u00E0 aucune famille.</b> Ex\u00E9cutez le script <code>supabase/002_family_sync.sql</code> dans le SQL Editor de Supabase, puis rechargez la page.</div>";
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, db.loadAll()];
                        case 3:
                            _d.sent();
                            db.startRealtime();
                            return [3 /*break*/, 5];
                        case 4:
                            e_65 = _d.sent();
                            console.error(e_65);
                            missing = /relation|does not exist|schema cache|permission|42P01|PGRST/i.test(e_65.message || "");
                            $("#banner").innerHTML = "<div class=\"card glass warn\"><b>Impossible de charger les donn\u00E9es.</b> ".concat(missing ? "Les tables ne sont pas pr\xEAtes : ex\xE9cutez <code>supabase/002_family_sync.sql</code> dans le SQL Editor de Supabase." : esc(e_65.message || ""), "</div>");
                            db.startRealtime();
                            return [3 /*break*/, 5];
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
        function detectFlexGap() {
            var d = document.createElement("div");
            d.style.cssText = "display:flex;flex-direction:column;gap:1px;position:absolute;visibility:hidden";
            for (var i = 0; i < 2; i++) {
                var c = document.createElement("i");
                c.style.height = "1px";
                d.appendChild(c);
            }
            document.body.appendChild(d);
            var ok = d.scrollHeight === 3;
            document.body.removeChild(d);
            if (!ok)
                document.documentElement.classList.add("no-flexgap");
        }
        function boot() {
            return __awaiter(this, void 0, void 0, function () {
                var sb, logout, session;
                var _this = this;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            detectFlexGap();
                            $("#nav").innerHTML = Object.entries(PAGES).map(function (_d) {
                                var _e = __read(_d, 2), k = _e[0], p = _e[1];
                                return "<button data-page=\"".concat(k, "\"><span>").concat(p.label, "</span></button>");
                            }).join("");
                            $("#nav").onclick = function (e) {
                                var b = e.target.closest("[data-page]");
                                if (b)
                                    go(b.dataset.page);
                            };
                            $("#menuBtn").onclick = function (e) {
                                e.stopPropagation();
                                $("#nav").classList.toggle("hidden");
                            };
                            document.addEventListener("click", function (e) {
                                if (!e.target.closest("#nav") && !e.target.closest("#menuBtn"))
                                    $("#nav").classList.add("hidden");
                            });
                            $("#homeBtn").onclick = $("#homeBtn2").onclick = function () { return go("home"); };
                            $("#familyPill").onclick = function () { return go("home"); };
                            $("#dlg").addEventListener("click", function (e) {
                                if (e.target.id === "dlg")
                                    closeModal();
                            });
                            db.onChange(scheduleRender);
                            sb = db.createClientFromConfig();
                            if (!sb)
                                return [2 /*return*/, showLogin(db.store.configError || "Configuration Supabase \xE0 v\xE9rifier dans config.js")];
                            $("#loginForm").onsubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
                                var _d, data, error;
                                return __generator(this, function (_e) {
                                    switch (_e.label) {
                                        case 0:
                                            e.preventDefault();
                                            $("#loginMessage").textContent = "Connexion\u2026";
                                            return [4 /*yield*/, sb.auth.signInWithPassword({ email: $("#email").value.trim(), password: $("#password").value })];
                                        case 1:
                                            _d = _e.sent(), data = _d.data, error = _d.error;
                                            if (error)
                                                $("#loginMessage").textContent = /invalid login/i.test(error.message) ? "E-mail ou mot de passe incorrect." : error.message;
                                            else
                                                enter(data.user);
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            logout = function () { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0:
                                            closeModal();
                                            db.stopRealtime();
                                            return [4 /*yield*/, sb.auth.signOut()];
                                        case 1:
                                            _d.sent();
                                            db.clearCache();
                                            db.store.user = null;
                                            showLogin();
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            $("#userBtn").onclick = function () { return openModal("<h2 class=\"script\">Mon compte</h2><p class=\"muted\">".concat(esc(db.store.user && db.store.user.email || ""), "</p><p><span id=\"syncBadge3\" class=\"sync ").concat(esc(db.store.sync === "live" ? "live" : db.store.sync === "connecting" ? "wait" : "off"), "\">").concat(db.store.sync === "live" ? "\u25CF Synchronis\xE9 sur tous vos appareils" : db.store.sync === "connecting" ? "\u25CF Connexion\u2026" : "\u25CF Hors ligne", "</span></p><div class=\"formactions\"><button class=\"btn ghost\" data-close>Fermer</button><span class=\"grow\"></span><button class=\"btn danger\" id=\"logoutBtn\">Se d\u00E9connecter</button></div>"), { onMount: function (r) {
                                    $("[data-close]", r).onclick = closeModal;
                                    $("#logoutBtn", r).onclick = logout;
                                } }); };
                            $("#loginMessage").textContent = "";
                            return [4 /*yield*/, sb.auth.getSession()];
                        case 1:
                            session = (_d.sent()).data.session;
                            if (session)
                                enter(session.user);
                            else
                                showLogin();
                            return [2 /*return*/];
                    }
                });
            });
        }
        boot();
    })();
})();
