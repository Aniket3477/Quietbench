/**
 * IndexNow URL submission script for quietbench.dev
 *
 * Sends a list of site URLs to IndexNow search engines to request instant crawling.
 */

const KEY = 'eac180c866929c68c4604b88cdb0141e';
const HOST = 'quietbench.dev';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URLS = [
  'https://quietbench.dev/',
  'https://quietbench.dev/json-formatter',
  'https://quietbench.dev/regex-tester',
  'https://quietbench.dev/cron-builder',
  'https://quietbench.dev/contrast-checker',
  'https://quietbench.dev/api-tester',
  'https://quietbench.dev/json-formatter/common-errors',
  'https://quietbench.dev/json-formatter/json-object-must-be-str',
  'https://quietbench.dev/regex-tester/cheat-sheet',
  'https://quietbench.dev/cron-builder/syntax-explained',
  'https://quietbench.dev/contrast-checker/aa-vs-aaa',
  'https://quietbench.dev/api-tester/what-is-cors',
];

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
