const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function uploadAllFromList() {
  try {
    // Use the existing upload-list.txt
    const uploadListPath = path.join(__dirname, 'upload-list.txt');
    
    if (!fs.existsSync(uploadListPath)) {
      console.error('upload-list.txt not found');
      return;
    }
    
    const content = fs.readFileSync(uploadListPath, 'utf8');
    const lines = content.split('\n').filter(line => line.trim());
    
    console.log(`Found ${lines.length} files to upload\n`);
    
    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;
    
    // Check existing files
    const { data: existingFiles } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    const existingNames = existingFiles ? existingFiles.map(f => f.name) : [];
    console.log(`${existingNames.length} files already in bucket\n`);
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const [englishName, fullPath] = line.split('\t');
      
      if (!englishName || !fullPath) {
        console.log(`[${i + 1}/${lines.length}] Skipping invalid line: ${line}`);
        skipCount++;
        continue;
      }
      
      // Skip if already exists
      if (existingNames.includes(englishName)) {
        console.log(`[${i + 1}/${lines.length}] Skipping ${englishName} (exists)`);
        skipCount++;
        continue;
      }
      
      console.log(`[${i + 1}/${lines.length}] Uploading ${englishName}...`);
      
      try {
        if (!fs.existsSync(fullPath)) {
          console.error(`❌ File not found: ${fullPath}`);
          failCount++;
          continue;
        }
        
        const fileBuffer = fs.readFileSync(fullPath);
        const { data, error } = await supabase.storage
          .from('exercise-gifs')
          .upload(englishName, fileBuffer, {
            contentType: 'image/gif',
            upsert: true
          });
        
        if (error) {
          console.error(`❌ Failed: ${error.message}`);
          failCount++;
        } else {
          console.log(`✅ Success`);
          successCount++;
        }
      } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        failCount++;
      }
      
      // Small delay
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    console.log('\n=== Upload Complete ===');
    console.log(`✅ Successful: ${successCount}`);
    console.log(`⏭️  Skipped: ${skipCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`Total: ${lines.length}`);
    
  } catch (error) {
    console.error('Fatal error:', error);
  }
}

// Find and add any missing GIFs
async function findMissingGifs() {
  try {
    console.log('\nFinding additional GIFs not in upload-list.txt...');
    
    const baseDir = path.join(__dirname, '../assets/exercise-gifs');
    const allGifs = [];
    
    // Recursively find all GIFs
    function findGifs(dir) {
      try {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          try {
            const stat = fs.statSync(filePath);
            if (stat.isDirectory()) {
              findGifs(filePath);
            } else if (file.endsWith('.gif')) {
              allGifs.push(filePath);
            }
          } catch (err) {
            // Skip files we can't access
          }
        });
      } catch (err) {
        console.error(`Cannot read directory ${dir}`);
      }
    }
    
    findGifs(baseDir);
    console.log(`Found ${allGifs.length} total GIF files`);
    
    // Load upload-list mappings
    const uploadListPath = path.join(__dirname, 'upload-list.txt');
    const existingMappings = new Set();
    
    if (fs.existsSync(uploadListPath)) {
      const content = fs.readFileSync(uploadListPath, 'utf8');
      content.split('\n').forEach(line => {
        const [, fullPath] = line.split('\t');
        if (fullPath) existingMappings.add(fullPath);
      });
    }
    
    // Find missing files
    const missingFiles = allGifs.filter(gif => !existingMappings.has(gif));
    
    if (missingFiles.length > 0) {
      console.log(`\nFound ${missingFiles.length} files not in upload-list.txt:`);
      missingFiles.slice(0, 20).forEach(file => {
        console.log(`  - ${path.relative(baseDir, file)}`);
      });
      
      if (missingFiles.length > 20) {
        console.log(`  ... and ${missingFiles.length - 20} more`);
      }
      
      // Save missing files list
      const missingList = missingFiles.map(file => {
        const filename = path.basename(file);
        // Generate basic English name
        const englishName = filename.replace(/[^\x00-\x7F]/g, '').replace(/\s+/g, '_').toLowerCase() || `file_${Date.now()}.gif`;
        return `${englishName}\t${file}`;
      }).join('\n');
      
      fs.writeFileSync(path.join(__dirname, 'missing-files.txt'), missingList, 'utf8');
      console.log('\nSaved missing files to missing-files.txt');
    } else {
      console.log('\nAll GIFs are already in upload-list.txt');
    }
    
  } catch (error) {
    console.error('Error finding missing GIFs:', error);
  }
}

// Run both
async function main() {
  await uploadAllFromList();
  await findMissingGifs();
}

main();