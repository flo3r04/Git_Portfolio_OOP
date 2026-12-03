(function (global) {
  "use strict";

  /**
   * 표시 언어(ko/en)와 테마(light/dark) 환경 설정 객체.
   * 허용된 값만 수용하며, 잘못된 요청이 들어와도 기존 유효 상태를 보호합니다.
   */
  class AppPreferences {
    static ALLOWED_LANGS = ["ko", "en"];
    static ALLOWED_THEMES = ["light", "dark"];

    #lang = "ko";
    #theme = "light";
    #storage;

    constructor(storage = null) {
      this.#storage = storage || AppPreferences.resolveDefaultStorage();
      const savedLang = this.#readStorage("portfolio_lang");
      const savedTheme = this.#readStorage("portfolio_theme");

      if (AppPreferences.ALLOWED_LANGS.includes(savedLang)) {
        this.#lang = savedLang;
      }
      if (AppPreferences.ALLOWED_THEMES.includes(savedTheme)) {
        this.#theme = savedTheme;
      }
    }

    static resolveDefaultStorage() {
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    }

    #readStorage(key) {
      try {
        return this.#storage ? this.#storage.getItem(key) : null;
      } catch {
        return null;
      }
    }

    #writeStorage(key, value) {
      try {
        if (this.#storage) this.#storage.setItem(key, value);
      } catch {
        // 스토리지 접근이 제한된 환경에서도 메모리 상태는 정상 유지합니다.
      }
    }

    get lang() {
      return this.#lang;
    }

    get theme() {
      return this.#theme;
    }

    setLanguage(lang) {
      if (!AppPreferences.ALLOWED_LANGS.includes(lang)) {
        throw new Error(`지원하지 않는 언어 코드입니다: ${lang}`);
      }
      this.#lang = lang;
      this.#writeStorage("portfolio_lang", lang);
      return this.#lang;
    }

    toggleLanguage() {
      return this.setLanguage(this.#lang === "ko" ? "en" : "ko");
    }

    setTheme(theme) {
      if (!AppPreferences.ALLOWED_THEMES.includes(theme)) {
        throw new Error(`지원하지 않는 테마입니다: ${theme}`);
      }
      this.#theme = theme;
      this.#writeStorage("portfolio_theme", theme);
      return this.#theme;
    }

    toggleTheme() {
      return this.setTheme(this.#theme === "light" ? "dark" : "light");
    }
  }

  global.PortfolioOOP = global.PortfolioOOP || {};
  global.PortfolioOOP.AppPreferences = AppPreferences;
})(window);
