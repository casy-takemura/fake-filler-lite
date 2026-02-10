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
    let text = result.join(" ");
    if (maxLength && text.length > maxLength) {
      text = text.substring(0, maxLength).replace(/\s+\S*$/, "");
    }
    return text || result[0].substring(0, maxLength);
  }

  paragraph(sentenceCount) {
    sentenceCount = sentenceCount || 3;
    const sentences = [];
    for (let i = 0; i < sentenceCount; i++) {
      const wordCount = this.randomNumber(5, 12);
      const words = [];
      for (let j = 0; j < wordCount; j++) {
        words.push(this.randomElement(DummyData.wordBank));
      }
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
      sentences.push(words.join(" ") + ".");
    }
    return sentences.join(" ");
  }

  firstName() {
    return this.randomElement(DummyData.firstNames);
  }

  lastName() {
    return this.randomElement(DummyData.lastNames);
  }

  fullName() {
    return this.firstName() + " " + this.lastName();
  }

  username() {
    const first = this.firstName().toLowerCase();
    const last = this.lastName().toLowerCase();
    const num = this.randomNumber(1, 99);
    const formats = [
      first + "." + last,
      first.charAt(0) + last,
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
    const area = this.randomNumber(200, 999);
    const mid = this.randomNumber(200, 999);
    const last = this.randomNumber(1000, 9999);
    return "(" + area + ") " + mid + "-" + last;
  }

  website() {
    const name = this.scrambledWord(4, 10);
    const tld = this.randomElement(DummyData.domains);
    return "https://www." + name + tld;
  }

  address() {
    const num = this.randomNumber(1, 9999);
    const street = this.scrambledWord(5, 10);
    const suffix = this.randomElement(DummyData.streetSuffixes);
    return num + " " + street.charAt(0).toUpperCase() + street.slice(1) + " " + suffix;
  }

  city() {
    return this.randomElement(DummyData.cities);
  }

  state() {
    return this.randomElement(DummyData.states);
  }

  zipCode() {
    return String(this.randomNumber(10000, 99999));
  }

  country() {
    return this.randomElement(DummyData.countries);
  }

  organizationName() {
    const name = this.lastName();
    const suffix = this.randomElement(DummyData.organizationSuffixes);
    return name + " " + suffix;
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
