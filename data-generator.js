/* eslint-disable no-unused-vars */

class DataGenerator {
  randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  scrambledWord(minLength, maxLength) {
    minLength = minLength || 4;
    maxLength = maxLength || 8;
    const length = this.randomNumber(minLength, maxLength);
    let word = "";
    for (let i = 0; i < length; i++) {
      word += i % 2 === 0
        ? this.randomElement(DummyData.consonants)
        : this.randomElement(DummyData.vowels);
    }
    return word;
  }

  words(count, maxLength) {
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(this.randomElement(DummyData.wordBank));
    }
    let text = result.join("");
    if (maxLength && text.length > maxLength) {
      text = text.substring(0, maxLength);
    }
    return text || result[0];
  }

  paragraph(sentenceCount) {
    sentenceCount = sentenceCount || 3;
    const sentences = [];
    for (let i = 0; i < sentenceCount; i++) {
      const wordCount = this.randomNumber(3, 8);
      const words = [];
      for (let j = 0; j < wordCount; j++) {
        words.push(this.randomElement(DummyData.wordBank));
      }
      sentences.push(words.join("") + "。");
    }
    return sentences.join("");
  }

  firstName() {
    return this.randomElement(DummyData.firstNames);
  }

  lastName() {
    return this.randomElement(DummyData.lastNames);
  }

  fullName() {
    return this.lastName() + " " + this.firstName();
  }

  username() {
    const first = this.scrambledWord(3, 6);
    const last = this.scrambledWord(3, 6);
    const num = this.randomNumber(1, 99);
    const formats = [
      first + "." + last,
      first + num,
      first + "." + last + num,
      first + "_" + last
    ];
    return this.randomElement(formats);
  }

  title() {
    return this.randomElement(DummyData.titles);
  }

  email() {
    const user = this.scrambledWord(5, 10);
    const domain = this.scrambledWord(4, 8);
    const tld = this.randomElement(DummyData.domains);
    return user + "@" + domain + tld;
  }

  phoneNumber() {
    const formats = [
      function (g) { return "0" + g.randomNumber(1, 9) + "0-" + g.randomNumber(1000, 9999) + "-" + g.randomNumber(1000, 9999); },
      function (g) { return "03-" + g.randomNumber(1000, 9999) + "-" + g.randomNumber(1000, 9999); },
      function (g) { return "06-" + g.randomNumber(1000, 9999) + "-" + g.randomNumber(1000, 9999); },
      function (g) { return "045-" + g.randomNumber(100, 999) + "-" + g.randomNumber(1000, 9999); },
      function (g) { return "048-" + g.randomNumber(100, 999) + "-" + g.randomNumber(1000, 9999); }
    ];
    return this.randomElement(formats)(this);
  }

  mobilePhone() {
    var prefix = this.randomElement(["070", "080", "090"]);
    return prefix + "-" + this.randomNumber(1000, 9999) + "-" + this.randomNumber(1000, 9999);
  }

  website() {
    const name = this.scrambledWord(4, 10);
    const tld = this.randomElement(DummyData.domains);
    return "https://www." + name + tld;
  }

  address() {
    const town = this.randomElement(DummyData.townNames);
    const chome = this.randomNumber(1, 9);
    const ban = this.randomNumber(1, 30);
    const go = this.randomNumber(1, 20);
    return town + chome + "-" + ban + "-" + go;
  }

  city() {
    return this.randomElement(DummyData.cities);
  }

  state() {
    return this.randomElement(DummyData.prefectures);
  }

  zipCode() {
    var first = String(this.randomNumber(100, 999));
    var second = String(this.randomNumber(1000, 9999));
    return first + "-" + second;
  }

  country() {
    return this.randomElement(DummyData.countries);
  }

  organizationName() {
    const style = this.randomNumber(0, 1);
    const name = this.lastName();
    const suffix = this.randomElement(DummyData.organizationSuffixes);
    if (suffix === "株式会社" || suffix === "有限会社" || suffix === "合同会社") {
      return style === 0 ? suffix + name : name + suffix;
    }
    return name + suffix;
  }

  date(minStr, maxStr) {
    const now = new Date();
    const min = minStr ? new Date(minStr) : new Date(now.getFullYear() - 30, 0, 1);
    const max = maxStr ? new Date(maxStr) : now;
    const timestamp = min.getTime() + Math.random() * (max.getTime() - min.getTime());
    const d = new Date(timestamp);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  month() {
    const year = this.randomNumber(2020, new Date().getFullYear());
    const month = String(this.randomNumber(1, 12)).padStart(2, "0");
    return year + "-" + month;
  }

  week() {
    const year = this.randomNumber(2020, new Date().getFullYear());
    const week = String(this.randomNumber(1, 52)).padStart(2, "0");
    return year + "-W" + week;
  }

  time() {
    const hours = String(this.randomNumber(0, 23)).padStart(2, "0");
    const minutes = String(this.randomNumber(0, 59)).padStart(2, "0");
    return hours + ":" + minutes;
  }

  color() {
    const hex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    return "#" + hex;
  }

  age() {
    return this.randomNumber(18, 80);
  }
}
