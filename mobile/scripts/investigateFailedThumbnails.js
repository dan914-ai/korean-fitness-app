const { createClient } = require('@supabase/supabase-js');
const https = require('https');
const fs = require('fs').promises;

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Files that had errors from the log
const knownErrors = {
  'Input buffer contains unsupported image format': [
    'close-grip-pull-up.gif',
    'scapular-pull-up.gif',
    'donkey-calf-raise.gif',
    'leg-press-calf-raise.gif',
    'barbell-power-clean.gif',
    'forearm-push-up.gif',
    'hercules_hold.gif',
    'reverse-curl.gif',
    'dumbbell-hip-thrust.gif',
    'dumbbell-sumo-deadlift.gif',
    'mixed_grip_deadlift.gif',
    'assisted-push-up.gif',
    'deck_of_cards_pushups.gif',
    'negative-push-up.gif',
    'suicide_grip_bench_press.gif'
  ],
  'Input buffer has corrupt header': [
    'rack_pull.gif',
    'block_pull_deadlift.gif',
    'kettlebell_deadlift.gif',
    'sumo_deadlift.gif',
    'barbell_bench_press.gif',
    'barbell_squat.gif',
    'hack_squat.gif'
  ],
  'Other errors': [
    'single-arm-landmine-row.gif', // getaddrinfo EAI_AGAIN
    'machine-rear-delt-fly.gif', // Unexpected token < in JSON
    'knuckle_pushups.gif' // Failed to download: 504
  ]
};

async function downloadAndCheck(url, fileName) {
  return new Promise((resolve) => {
    const chunks = [];
    https.get(url, (response) => {
      console.log(`  Status: ${response.statusCode}`);
      console.log(`  Content-Type: ${response.headers['content-type']}`);
      console.log(`  Content-Length: ${response.headers['content-length']}`);
      
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        console.log(`  Downloaded: ${buffer.length} bytes`);
        
        // Check file signature
        const signature = buffer.slice(0, 10).toString('hex');
        console.log(`  File signature: ${signature}`);
        
        // GIF should start with 474946383761 (GIF87a) or 474946383961 (GIF89a)
        // JPEG should start with ffd8ff
        // PNG should start with 89504e470d0a1a0a
        // HTML often starts with 3c21444f43545950 (<!DOCTYPE) or 3c68746d6c (<html)
        
        if (signature.startsWith('474946')) {
          console.log(`  ✅ Valid GIF signature`);
        } else if (signature.startsWith('3c')) {
          console.log(`  ❌ HTML content (not an image)`);
        } else {
          console.log(`  ❓ Unknown format`);
        }
        
        resolve({ buffer, signature, isHtml: signature.startsWith('3c') });
      });
      response.on('error', (err) => {
        console.log(`  ❌ Download error: ${err.message}`);
        resolve(null);
      });
    }).on('error', (err) => {
      console.log(`  ❌ Request error: ${err.message}`);
      resolve(null);
    });
  });
}

async function investigateFailures() {
  console.log('🔍 Investigating failed thumbnails...\n');
  
  // Test a few problematic files
  const testFiles = [
    { folder: 'back', file: 'close-grip-pull-up.gif' },
    { folder: 'back', file: 'rack_pull.gif' },
    { folder: 'pectorals', file: 'barbell_bench_press.gif' },
    { folder: 'calves', file: 'donkey-calf-raise.gif' },
    { folder: 'quadriceps', file: 'barbell_squat.gif' }
  ];
  
  for (const { folder, file } of testFiles) {
    console.log(`\n📁 Testing ${folder}/${file}`);
    const url = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${folder}/${file}`;
    console.log(`  URL: ${url}`);
    
    const result = await downloadAndCheck(url, file);
    
    if (result && result.isHtml) {
      // Try to read HTML content
      const htmlContent = result.buffer.toString('utf8').slice(0, 500);
      console.log(`  HTML Preview: ${htmlContent.replace(/\n/g, ' ').slice(0, 200)}...`);
      
      // Check if it's a 404 or error page
      if (htmlContent.includes('404') || htmlContent.includes('Not Found')) {
        console.log(`  ⚠️  File not found (404)`);
      } else if (htmlContent.includes('error') || htmlContent.includes('Error')) {
        console.log(`  ⚠️  Server error page`);
      }
    }
    
    // Small delay
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  // Check if these files exist in storage
  console.log('\n\n📂 Checking file existence in Supabase...');
  
  for (const { folder, file } of testFiles) {
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list(folder, {
        search: file
      });
    
    if (error) {
      console.log(`\n❌ Error checking ${folder}/${file}: ${error.message}`);
    } else if (data && data.length > 0) {
      const foundFile = data.find(f => f.name === file);
      if (foundFile) {
        console.log(`\n✅ ${folder}/${file} exists`);
        console.log(`  Size: ${foundFile.metadata?.size || 'unknown'}`);
        console.log(`  Created: ${foundFile.created_at}`);
      } else {
        console.log(`\n❌ ${folder}/${file} NOT FOUND`);
      }
    } else {
      console.log(`\n❌ ${folder}/${file} NOT FOUND`);
    }
  }
}

investigateFailures();