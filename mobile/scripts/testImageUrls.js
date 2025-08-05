// Test if the image URLs are accessible
const https = require('https');

const testUrls = [
  'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell_bench_press.gif',
  'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat_pulldown.gif',
  'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell_squat.gif'
];

console.log('Testing Supabase image URLs...\n');

testUrls.forEach(url => {
  https.get(url, (res) => {
    console.log(`URL: ${url}`);
    console.log(`Status: ${res.statusCode}`);
    console.log(`Content-Type: ${res.headers['content-type']}`);
    console.log('---');
  }).on('error', (err) => {
    console.log(`Error testing ${url}: ${err.message}`);
  });
});