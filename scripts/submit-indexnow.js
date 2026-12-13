#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const HOST = 'designcalculators.co.in';
const KEY = '232707a7e0234f30a8a66e216cfaccd0';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(__dirname, '..', 'sitemap.xml');

async function main() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => m[1].trim());
  if (!urls.length) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  // Verify key file exists locally
  const keyFile = path.join(__dirname, '..', `${KEY}.txt`);
  if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, 'utf8').trim() !== KEY) {
    throw new Error(`Missing or mismatched root key file: ${keyFile}`);
  }

  // Verify live key file is reachable before submitting
  const keyResp = await fetch(KEY_LOCATION);
  const keyBody = (await keyResp.text()).trim();
  if (!keyResp.ok || keyBody !== KEY) {
    console.error(`Live key check failed (${keyResp.status}) at ${KEY_LOCATION}. Deploy/push ${KEY}.txt first, then re-run.`);
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} (${urls.length} URLs submitted)`);
  if (text) console.log(text);
  if (!res.ok && res.status !== 202) process.exit(1);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
