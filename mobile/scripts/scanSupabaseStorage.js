const { createClient } = require('@supabase/supabase-js');
const path = require('path');
const fs = require('fs');

// Load environment variables if available
const envPath = path.join(__dirname, '../../.env');
if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath });
}

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL || 'https://nwpyliujuimufkfjolsj.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials. Please set SUPABASE_URL and SUPABASE_SERVICE_KEY or SUPABASE_ANON_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function scanSupabaseStorage() {
  console.log('=== Scanning Supabase Storage ===\n');
  console.log(`URL: ${supabaseUrl}`);
  console.log(`Bucket: exercise-gifs\n`);

  try {
    // List all files in the exercise-gifs bucket
    const { data: files, error } = await supabase.storage
      .from('exercise-gifs')
      .list('', {
        limit: 1000,
        offset: 0
      });

    if (error) {
      console.error('❌ Error listing files:', error.message);
      return;
    }

    if (!files || files.length === 0) {
      console.log('No files found in exercise-gifs bucket');
      return;
    }

    // Organize files by type
    const fileStats = {
      total: files.length,
      byExtension: {},
      koreanFiles: [],
      englishFiles: [],
      duplicates: {},
      sizeStats: {
        totalSize: 0,
        largest: null,
        smallest: null
      }
    };

    // Analyze each file
    files.forEach(file => {
      // Skip folders
      if (!file.name || file.metadata?.mimetype === 'application/octet-stream') return;

      // File extension
      const ext = path.extname(file.name).toLowerCase();
      fileStats.byExtension[ext] = (fileStats.byExtension[ext] || 0) + 1;

      // Check for Korean characters
      if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(file.name)) {
        fileStats.koreanFiles.push(file.name);
      } else {
        fileStats.englishFiles.push(file.name);
      }

      // Check for duplicates (files with -2 suffix)
      if (file.name.includes('-2.')) {
        const baseName = file.name.replace('-2.', '.');
        fileStats.duplicates[baseName] = fileStats.duplicates[baseName] || [];
        fileStats.duplicates[baseName].push(file.name);
      }

      // Size stats
      if (file.metadata?.size) {
        const sizeInKB = file.metadata.size / 1024;
        fileStats.sizeStats.totalSize += sizeInKB;

        if (!fileStats.sizeStats.largest || sizeInKB > fileStats.sizeStats.largest.size) {
          fileStats.sizeStats.largest = { name: file.name, size: sizeInKB };
        }
        if (!fileStats.sizeStats.smallest || sizeInKB < fileStats.sizeStats.smallest.size) {
          fileStats.sizeStats.smallest = { name: file.name, size: sizeInKB };
        }
      }
    });

    // Display results
    console.log(`Total files: ${fileStats.total}\n`);

    console.log('Files by extension:');
    Object.entries(fileStats.byExtension).forEach(([ext, count]) => {
      console.log(`  ${ext}: ${count} files`);
    });

    console.log(`\nLanguage breakdown:`);
    console.log(`  English filenames: ${fileStats.englishFiles.length}`);
    console.log(`  Korean filenames: ${fileStats.koreanFiles.length}`);

    if (fileStats.koreanFiles.length > 0) {
      console.log('\nSample Korean files:');
      fileStats.koreanFiles.slice(0, 5).forEach(f => console.log(`  - ${f}`));
      if (fileStats.koreanFiles.length > 5) {
        console.log(`  ... and ${fileStats.koreanFiles.length - 5} more`);
      }
    }

    const duplicateCount = Object.keys(fileStats.duplicates).length;
    if (duplicateCount > 0) {
      console.log(`\nFound ${duplicateCount} potential duplicate sets:`);
      Object.entries(fileStats.duplicates).slice(0, 5).forEach(([base, dupes]) => {
        console.log(`  ${base} has duplicates: ${dupes.join(', ')}`);
      });
    }

    if (fileStats.sizeStats.totalSize > 0) {
      console.log('\nSize statistics:');
      console.log(`  Total size: ${(fileStats.sizeStats.totalSize / 1024).toFixed(2)} MB`);
      if (fileStats.sizeStats.largest) {
        console.log(`  Largest: ${fileStats.sizeStats.largest.name} (${fileStats.sizeStats.largest.size.toFixed(2)} KB)`);
      }
      if (fileStats.sizeStats.smallest) {
        console.log(`  Smallest: ${fileStats.sizeStats.smallest.name} (${fileStats.sizeStats.smallest.size.toFixed(2)} KB)`);
      }
    }

    // Save file list for reference
    const fileList = files.map(f => ({
      name: f.name,
      size: f.metadata?.size || 0,
      lastModified: f.metadata?.lastModified || f.updated_at
    })).filter(f => f.name);

    fs.writeFileSync(
      path.join(__dirname, 'supabase-current-files.json'),
      JSON.stringify(fileList, null, 2)
    );

    console.log('\n✅ File list saved to supabase-current-files.json');

    // Check which local files are missing from Supabase
    console.log('\n=== Checking Local vs Supabase ===\n');
    
    const localGifsPath = path.join(__dirname, '../assets/exercise-gifs');
    const categories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
    let localFiles = [];

    categories.forEach(cat => {
      const catPath = path.join(localGifsPath, cat);
      if (fs.existsSync(catPath)) {
        const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
        localFiles = localFiles.concat(files);
      }
    });

    const uniqueLocalFiles = [...new Set(localFiles)];
    const supabaseFileNames = files.map(f => f.name);
    
    const missingInSupabase = uniqueLocalFiles.filter(f => !supabaseFileNames.includes(f));
    const extraInSupabase = supabaseFileNames.filter(f => !uniqueLocalFiles.includes(f) && f.endsWith('.gif'));

    console.log(`Local GIF files: ${uniqueLocalFiles.length}`);
    console.log(`Supabase GIF files: ${fileStats.byExtension['.gif'] || 0}`);
    console.log(`\nMissing in Supabase: ${missingInSupabase.length}`);
    if (missingInSupabase.length > 0 && missingInSupabase.length <= 10) {
      missingInSupabase.forEach(f => console.log(`  - ${f}`));
    }
    
    console.log(`\nExtra in Supabase (not in local): ${extraInSupabase.length}`);
    if (extraInSupabase.length > 0 && extraInSupabase.length <= 10) {
      extraInSupabase.forEach(f => console.log(`  - ${f}`));
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Run the scan
scanSupabaseStorage();