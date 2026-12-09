// HOMECRAFT プライバシーポリシー：i18n/<言語>.js の privacy の欄から、ページを組み立てる（決定 0105）。
// 言語の選び方はガイド（app.js）と同じ（前に選んだもの → ブラウザの言語 → 英語）。日本語版が正本
(function () {
	"use strict";
	var LANGS = ["ja", "en", "es", "pt", "id", "fr", "de", "ru", "ko", "th", "vi", "zh-Hans", "zh-Hant"];
	var ALL = window.WC_I18N || {};
	var available = LANGS.filter(function (code) { return ALL[code] && ALL[code].privacy; });

	function pickLang() {
		var saved = null;
		try { saved = localStorage.getItem("wc-lang"); } catch (e) { /* 使えなくてもよい */ }
		if (saved && available.indexOf(saved) >= 0) return saved;
		var full = (navigator.language || "en").toLowerCase();
		var nav = full.slice(0, 2);
		if (nav === "zh") nav = /hant|tw|hk|mo/.test(full) ? "zh-Hant" : "zh-Hans";
		return available.indexOf(nav) >= 0 ? nav : (available.indexOf("en") >= 0 ? "en" : available[0]);
	}
	var lang = pickLang();

	function el(tag, attrs, children) {
		var e = document.createElement(tag);
		for (var k in attrs || {}) {
			if (k === "text") e.textContent = attrs[k];
			else if (k === "class") e.className = attrs[k];
			else e.setAttribute(k, attrs[k]);
		}
		(children || []).forEach(function (c) { if (c) e.appendChild(c); });
		return e;
	}

	function render() {
		var T = ALL[lang];
		var P = T.privacy;
		document.documentElement.lang = lang;
		document.title = "HOMECRAFT " + P.title;
		document.getElementById("site-title").textContent = T.ui.siteTitle;
		document.getElementById("tagline").textContent = T.ui.tagline;
		document.getElementById("lang-label").textContent = T.ui.language;
		var main = document.getElementById("content");
		main.innerHTML = "";
		var head = el("section", { id: "privacy" }, [
			el("h2", { text: P.title }),
			el("p", { text: P.lead }),
			el("p", { class: "note", text: P.date }),
		]);
		main.appendChild(head);
		P.sections.forEach(function (s) {
			var sec = el("section", {}, [el("h3", { text: s.title })]);
			s.body.forEach(function (p) { sec.appendChild(el("p", { text: p })); });
			main.appendChild(sec);
		});
		main.appendChild(el("p", {}, [el("a", { href: "index.html", text: P.back })]));
	}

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
