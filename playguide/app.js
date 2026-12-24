// HOMECRAFT 遊び方ガイド：data.js（ゲームの決まり）と i18n/<言語>.js（文と名前）から、ページを組み立てる
(function () {
	"use strict";
	var LANGS = ["ja", "en", "es", "pt", "id", "fr", "de", "ru", "ko", "th", "vi", "zh-Hans", "zh-Hant"];
	// 全角のかっこ・コロンを使う言語
	var WIDE = { ja: true, "zh-Hans": true, "zh-Hant": true };
	var D = window.WC_DATA;
	var ALL = window.WC_I18N || {};
	var available = LANGS.filter(function (code) { return ALL[code]; });

	var itemById = {};
	D.items.forEach(function (it) { itemById[it.id] = it; });
	// 木の建材（決定 0130）：木 × 形を物の表に足す。楢の床・壁・柱は前からの ID（floor・wall・pillar）
	var woodPieces = {};
	(D.woods || []).forEach(function (w) {
		(D.woodShapes || []).forEach(function (s) {
			var id = (w.id === "oak" && s.legacy) ? s.legacy : w.id + "_" + s.key;
			woodPieces[id] = { wood: w, shape: s };
			itemById[id] = { id: id, category: "building", fuel: 1, color: w.color };
		});
	});

	// ---- 言語を選ぶ（前に選んだもの → ブラウザの言語 → 英語） ----
	function pickLang() {
		var saved = null;
		try { saved = localStorage.getItem("wc-lang"); } catch (e) { /* 使えなくてもよい */ }
		if (saved && ALL[saved]) return saved;
		var full = (navigator.language || "en").toLowerCase();
		var nav = full.slice(0, 2);
		if (nav === "zh") {
			// 台湾・香港・マカオと「繁体字」の指定は繁体字、ほかは簡体字
			nav = /hant|tw|hk|mo/.test(full) ? "zh-Hant" : "zh-Hans";
		}
		return ALL[nav] ? nav : (ALL.en ? "en" : available[0]);
	}
	var lang = pickLang();

	function el(tag, attrs, children) {
		var e = document.createElement(tag);
		for (var k in attrs || {}) {
			if (k === "text") e.textContent = attrs[k];
			else if (k === "class") e.className = attrs[k];
			else e.setAttribute(k, attrs[k]);
		}
		(children || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
		return e;
	}

	function render() {
		var T = ALL[lang];
		var U = T.ui;
		document.documentElement.lang = lang;
		document.title = U.siteTitle;
		document.getElementById("site-title").textContent = U.siteTitle;
		document.getElementById("tagline").textContent = U.tagline;
		document.getElementById("lang-label").textContent = U.language;
		document.getElementById("toc-title").textContent = U.contents;
		document.getElementById("updated").textContent = U.updated + (WIDE[lang] ? "：" : ": ") + D.updated;
		document.getElementById("privacy-link").textContent = U.privacy || "Privacy Policy";

		function name(id) {
			if (T.items && T.items[id]) return T.items[id];
			var wp = woodPieces[id];
			if (wp && T.woodNames && T.woodShapes) return (T.woodFormat || "{wood} {shape}").replace("{wood}", T.woodNames[wp.wood.id]).replace("{shape}", T.woodShapes[wp.shape.key]);
			return id;
		}
		// アイテムのアイコン（決定 0130 の 6 段目）。web/icons/<id>.png があれば絵、なければ色の四角
		var hasIcon = {};
		(window.WC_ICONS || []).forEach(function (id) { hasIcon[id] = true; });
		function mark(id, color) {
			if (id && hasIcon[id]) return el("img", { class: "icon", src: "icons/" + id + ".png", alt: "", loading: "lazy" });
			return el("span", { class: "swatch", style: "background:" + (color || "#999") });
		}
		function chip(id, suffix) {
			var it = itemById[id] || {};
			return el("span", { class: "chip" }, [mark(id, it.color), name(id) + (suffix || "")]);
		}
		// 作り方の格子のマス：アイコンがあれば絵を背景に（名前はマウスを乗せると出る）
		function cell(id, color) {
			if (hasIcon[id]) return el("div", { class: "cell full pic", style: "background-image:url(icons/" + id + ".png)", title: name(id) });
			return el("div", { class: "cell full", style: "background:" + color, title: name(id) }, [name(id)]);
		}
		function table(headers, rows, numericCols) {
			var thead = el("thead", {}, [el("tr", {}, headers.map(function (h) { return el("th", { text: h }); }))]);
			var tbody = el("tbody", {}, rows.map(function (r) {
				return el("tr", {}, r.map(function (cell, i) {
					var td = el("td", (numericCols || []).indexOf(i) >= 0 ? { class: "num" } : {});
					if (cell instanceof Node) td.appendChild(cell); else td.textContent = cell == null ? U.none : String(cell);
					return td;
				}));
			}));
			return el("div", { class: "table-wrap" }, [el("table", {}, [thead, tbody])]);
		}
		// かっこ書き（日本語は全角、ほかは半角）
		function paren(text) { return WIDE[lang] ? "（" + text + "）" : " (" + text + ")"; }
		// 割り切れない分（400 秒など）は小数 1 けたまで、その言語の書き方で
		function minutes(sec) { return sec >= 60 ? (sec / 60).toLocaleString(lang, { maximumFractionDigits: 1 }) + " " + U.minutes : sec + " " + U.seconds; }

		// ---- 表や図（section.extra） ----
		var extras = {
			controls: function () {
				return table([U.key, U.action], D.controls.map(function (k) {
					var c = T.controls[k];
					return [el("kbd", { text: c[0] }), c[1]];
				}));
			},
			gather: function () {
				return table([U.resource, U.drops, U.tool, U.bestPower, U.amount, U.regrow], D.resources.map(function (r) {
					var tool = U[r.tool];
					if (r.bare) tool += paren(U.bareHandsToo);
					if (r.oneSwing) tool += paren(U.oneSwing);
					if (r.fell) tool += paren(U.orAxeFell);
					return [T.resources[r.id], chip(r.item), tool, r.best ? T.powerNames[r.best] : U.none, r.yield ? r.yield[0] + "〜" + r.yield[1] : r.amountRange ? r.amountRange[0] + "〜" + r.amountRange[1] : r.amount, r.endless ? U.endless : minutes(r.regrowSeconds)]; // 倒す木は、倒れたときに出る丸太の数の幅（決定 0130）。湧く数に幅があればその幅（朽ち木の虫・ゴムの木の樹液）
				}), [4]);
			},
			recipes: function () {
				var box = el("div");
				box.appendChild(el("p", { class: "note", text: U.mirrorNote }));
				["hand", "workbench"].forEach(function (station) {
					box.appendChild(el("h3", { text: U[station] }));
					var list = el("div", { class: "recipes" });
					D.recipes.filter(function (r) { return r.station === station; }).forEach(function (r) {
						var w = r.pattern[0].length;
						var grid = el("div", { class: "grid", style: "grid-template-columns: repeat(" + w + ", 34px)" });
						r.pattern.forEach(function (line) {
							for (var i = 0; i < line.length; i++) {
								var ch = line.charAt(i);
								var id = ch === "." ? null : D.key[ch];
								var it = id ? itemById[id] : null;
								grid.appendChild(id ? cell(id, it.color) : el("div", { class: "cell", title: U.emptyCell }));
							}
						});
						list.appendChild(el("div", { class: "recipe" }, [
							grid,
							el("span", { class: "arrow", text: "→" }),
							el("div", { class: "result" }, [chip(r.output), r.amount > 1 ? el("span", { class: "count", text: " × " + r.amount }) : null]),
						]));
					});
					box.appendChild(list);
				});
				// 木の建材（決定 0130）：形ごとに 1 つ。P は好きな木の丸太（その木の建材ができる）
				if (D.woodShapes && T.woodShapes) {
					box.appendChild(el("h3", { text: U.woodRecipes }));
					box.appendChild(el("p", { class: "note", text: U.woodNote }));
					var wl = el("div", { class: "recipes" });
					D.woodShapes.forEach(function (s) {
						var w = s.pattern[0].length;
						var grid = el("div", { class: "grid", style: "grid-template-columns: repeat(" + w + ", 34px)" });
						s.pattern.forEach(function (line) {
							for (var i = 0; i < line.length; i++) {
								var ch = line.charAt(i);
								if (ch === ".") {
									grid.appendChild(el("div", { class: "cell", title: U.emptyCell }));
								} else if (ch === "P") {
									grid.appendChild(el("div", { class: "cell full", style: "background:#9b6a3c", title: U.logAny }, [U.logAny]));
								} else {
									var kid = D.key[ch];
									grid.appendChild(cell(kid, itemById[kid].color));
								}
							}
						});
						var result = el("div", { class: "result" }, [el("span", { class: "chip" }, [mark(s.legacy || "oak_" + s.key, "#c4a06e"), T.woodShapes[s.key]]), s.amount > 1 ? el("span", { class: "count", text: " × " + s.amount }) : null]);
						result.appendChild(el("span", { class: "badge", text: s.station === "hand" ? U.handShort : U.workbenchShort }));
						if (!s.placeable) result.appendChild(el("span", { class: "badge", text: U.notPlaceableYet }));
						if (s.diagonal) result.appendChild(el("span", { class: "badge", text: U.diagonal45 }));
						wl.appendChild(el("div", { class: "recipe" }, [grid, el("span", { class: "arrow", text: "→" }), result]));
					});
					box.appendChild(wl);
				}
				return box;
			},
			smelt: function () {
				var box = el("div");
				box.appendChild(table([U.materials, U.output], D.smelt.map(function (s) {
					var mats = el("span");
					Object.keys(s.inputs).forEach(function (id, i) {
						if (i > 0) mats.appendChild(document.createTextNode(" ＋ "));
						mats.appendChild(chip(id, " × " + s.inputs[id]));
					});
					var out = el("span", {}, [chip(s.output, " × " + s.amount)]);
					if (Object.keys(s.inputs).length > 1) out.appendChild(el("span", { class: "badge", text: U.alloy }));
					return [mats, out];
				})));
				var fuels = D.items.filter(function (it) { return it.fuel; }).sort(function (a, b) { return b.fuel - a.fuel; });
				box.appendChild(el("h3", { text: U.fuel }));
				box.appendChild(table([U.fuel, U.smeltsPerFuel], fuels.map(function (it) { return [chip(it.id), it.fuel]; }), [1]));
				return box;
			},
			magic: function () {
				var box = el("div");
				box.appendChild(table([U.spell, U.effect, U.reach, U.recast], D.spells.map(function (sp) {
					return [T.spells[sp.id].name, T.spells[sp.id].effect, sp.range, sp.cooldown + " " + U.seconds];
				}), [2]));
				box.appendChild(el("h3", { text: U.potion }));
				box.appendChild(table([U.item, U.use, U.effect], D.potions.map(function (p) {
					return [chip(p.id), U[p.use], T.potionEffects[p.id]];
				})));
				return box;
			},
			achievements: function () {
				return table([U.achievement, U.condition], D.achievements.map(function (a) { return [T.achievements[a], T.achievementHints[a]]; }));
			},
			weapons: function () {
				var hands = D.items.filter(function (it) { return it.slot === "hand" && it.attack; }); // 振れる物だけ（懐中電灯など攻撃のない物は出さない。決定 0143）
				var rows = hands.map(function (it) {
					var kinds = (it.gather || []).map(function (k) { return U[k]; }).join(" / ");
					return [chip(it.id), it.power ? T.powerNames[it.power] : U.none, kinds || U.none, it.attack.damage, it.attack.cooldown + " " + U.seconds, it.attack.reach, it.durability];
				});
				return table([U.item, U.power, U.gathers, U.attack, U.interval, U.reach, U.durability], rows, [3, 5, 6]);
			},
			farm: function () {
				// 種（決定 0070）：育つ物・育つまで・採ると落ちる見込み
				return table([U.item, U.grows, U.growTime, U.dropChance], D.seeds.map(function (s) {
					return [chip(s.id), T.resources[s.grows], minutes(s.seconds), s.chance ? Math.round(s.chance * 100) + "%" : U.none];
				}), [3]);
			},
			armor: function () {
				var box = el("div");
				box.appendChild(el("p", { class: "note", text: D.slots.map(function (s) { return T.slots[s]; }).join(" ・ ") }));
				var armors = D.items.filter(function (it) { return it.category === "armor"; });
				box.appendChild(table([U.item, U.slot, U.defense, U.durability], armors.map(function (it) {
					return [chip(it.id), T.slots[it.slot], it.defense == null ? U.none : it.defense, it.durability];
				}), [2, 3]));
				return box;
			},
		};

		// ---- 目次と本文 ----
		var toc = document.getElementById("toc");
		var main = document.getElementById("content");
		toc.innerHTML = "";
		main.innerHTML = "";
		T.sections.forEach(function (s) {
			toc.appendChild(el("li", {}, [el("a", { href: "#" + s.id, text: s.title })]));
			var sec = el("section", { id: s.id }, [el("h2", { text: s.title })]);
			s.body.forEach(function (p) { sec.appendChild(el("p", { text: p })); });
			// ゲーム内の写真（img/shots.js）：1 枚目は節の名前、2 枚目からは決まった説明
			((window.WC_SHOTS || {})[s.id] || []).forEach(function (sh) {
				var cap = sh.cap ? (U[sh.cap] || "") : (U.photo || "") + s.title;
				sec.appendChild(el("figure", { class: "shot" }, [
					el("img", { src: "img/" + sh.img + ".jpg", alt: cap, loading: "lazy" }),
					el("figcaption", { text: cap }),
				]));
			});
			if (s.extra && extras[s.extra]) sec.appendChild(extras[s.extra]());
			main.appendChild(sec);
		});
	}

	// ---- 言語の切り替え ----
	var select = document.getElementById("lang-select");
	available.forEach(function (code) {
		select.appendChild(el("option", { value: code, text: ALL[code].langName }));
	});
	select.value = lang;
	select.addEventListener("change", function () {
		lang = select.value;
		try { localStorage.setItem("wc-lang", lang); } catch (e) { /* 使えなくてもよい */ }
		render();
	});
	render();
})();
