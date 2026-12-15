'use strict';
const {existsSync} = require('node:fs');
const path = require('node:path');
const pw = path.resolve(path.dirname(process.execPath), '..', 'node_modules', 'playwright');
const {chromium} = require(existsSync(pw) ? pw : 'playwright');

async function openBrowser() {
  const executablePath = [
    chromium.executablePath(),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe'
  ].find(existsSync);
  return chromium.launch({executablePath, headless: true});
}

module.exports = {openBrowser};
