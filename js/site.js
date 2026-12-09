// HOMECRAFT 書類サイト：言葉のプルダウンと、選んだ言葉の記憶（手で書いたファイル。js/ui.js は build.py が書き出す）
// 選んだ言葉は localStorage の "wc-lang" に入れる。遊び方ガイド（playguide/）と同じ名前なので、どのページを開いても同じ言葉になる。
// 本文があるのは body の data-bodies の言葉だけ（ないときは英語の本文、英語もなければ最初の言葉）。外まわり（[data-ui]）は 13 の言葉。
(function () {
	"use strict";
	var UI = window.HC_UI || {};
	var LANGS = window.HC_LANGS || [];
	var b = document.body;
	var doc = b.getAttribute("data-doc");
	var bodyLang = b.getAttribute("data-lang");
	var bodies = (b.getAttribute("data-bodies") || "").split(",").filter(Boolean);

	function load() { try { return localStorage.getItem("wc-lang"); } catch (e) { return null; } }
	function save(l) { try { localStorage.setItem("wc-lang", l); } catch (e) { /* 使えなくてもよい */ } }
	function detect() {
		var full = (navigator.language || "en").toLowerCase();
		var n = full.slice(0, 2);
		if (n === "zh") n = /hant|tw|hk|mo/.test(full) ? "zh-Hant" : "zh-Hans";
		return UI[n] ? n : "en";
	}
	function bodyFor(list, l) {
		if (list.indexOf(l) >= 0) return l;
		return list.indexOf("en") >= 0 ? "en" : list[0];
	}
	// その言葉の本文のページへ移る（移ったら true）
	function go(l) {
		if (!bodies.length) return false;
		var t = bodyFor(bodies, l);
		if (t === bodyLang) return false;
		location.replace(doc + "-" + t + ".html" + location.hash);
		return true;
	}

	var lang = load();
	if (!UI[lang]) lang = doc === "index" ? detect() : bodyLang;
	if (go(lang)) return;

	function apply(l) {
		var U = UI[l];
		if (!U) return;
		document.documentElement.lang = l;
		Array.prototype.forEach.call(document.querySelectorAll("[data-ui]"), function (e) {
			var v = U[e.getAttribute("data-ui")];
			if (v == null) return;
			var d = e.getAttribute("data-date");
			e.textContent = d ? v.replace("{date}", d) : v;
		});
		document.title = U[doc === "index" ? "index_title" : doc + "_t"] || document.title;
		var note = document.getElementById("lang-note");
		if (note) {
			if (bodyLang && l !== bodyLang) {
				note.textContent = bodies.length === 1 && bodies[0] === "ja" ? U.ja_only : U.in_english;
				note.hidden = false;
			} else {
				note.hidden = true;
			}
		}
		// 一覧のリンクは、選んだ言葉の本文があるページへ
		Array.prototype.forEach.call(document.querySelectorAll("a[data-doc]"), function (a) {
			var list = a.getAttribute("data-bodies").split(",");
			a.setAttribute("href", a.getAttribute("data-doc") + "-" + bodyFor(list, l) + ".html");
		});
	}

	var select = document.getElementById("lang-select");
	if (select) {
		LANGS.forEach(function (code) {
			var o = document.createElement("option");
			o.value = code;
			o.textContent = UI[code].langName;
			select.appendChild(o);
		});
		select.value = lang;
		select.addEventListener("change", function () {
			lang = select.value;
			save(lang);
			if (!go(lang)) apply(lang);
		});
	}
	apply(lang);
})();
