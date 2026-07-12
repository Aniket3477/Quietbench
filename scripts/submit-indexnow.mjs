/**
 * IndexNow URL submission script for quietbench.dev
 *
 * Sends a list of site URLs to IndexNow search engines to request instant crawling.
 * URLs are derived from the shared routes module — no manual list to maintain.
 */

import { ROUTE_PATHS, SITE_URL } from './routes.mjs';

const KEY = 'eac180c866929c68c4604b88cdb0141e';
const HOST = 'quietbench.dev';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URLS = ROUTE_PATHS.map(p => p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);

async function submitToIndexNow() {
  console.log('🚀 Submitting URLs to IndexNow...');
  console.log(`Host: ${HOST}`);
  console.log(`Key Location: ${KEY_LOCATION}`);
  console.log(`URLs to submit: ${URLS.length}`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URLS,
  };

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const bodyText = await response.text();
    console.log(`\nResponse Status: ${response.status} ${response.statusText}`);
    console.log(`Response Body: ${bodyText || '(empty)'}`);

    if (response.ok) {
      console.log('✅ IndexNow submission successful!');
    } else {
      console.error('❌ IndexNow submission failed. Please verify that the key file is deployed and accessible.');
    }
  } catch (error) {
    console.error('❌ Fetch error during submission:', error);
  }
}

submitToIndexNow();
