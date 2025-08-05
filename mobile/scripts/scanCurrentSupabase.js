const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function scanCurrentSupabase() {
  console.log('🔍 Scanning current Supabase exercise-gifs bucket...\n');

  const folders = ['back', 'biceps', 'calves', 'deltoids', 'forearms', 'glutes', 'hamstrings', 'pectorals', 'quadriceps', 'traps', 'triceps'];
  const allSupabaseFiles = [];
  const supabaseFilesByFolder = {};

  // Scan all folders in Supabase
  for (const folder of folders) {
    try {
      const { data: files, error } = await supabase.storage
        .from('exercise-gifs')
        .list(folder);
      
      if (error) {
        console.error(`❌ Error listing ${folder}:`, error);
        continue;
      }

      const validFiles = files
        .filter(f => f.name.endsWith('.gif'))
        .map(f => ({
          folder,
          name: f.name,
          size: f.metadata?.size || 0,
          url: `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${folder}/${f.name}`,
          isValid: f.metadata?.size > 50000
        }));
      
      supabaseFilesByFolder[folder] = validFiles;
      allSupabaseFiles.push(...validFiles);
      
      console.log(`📁 ${folder}: ${validFiles.length} files (${validFiles.filter(f => f.isValid).length} valid)`);
    } catch (error) {
      console.error(`❌ Exception for ${folder}:`, error.message);
    }
  }

  console.log(`\n📊 Total Supabase files: ${allSupabaseFiles.length}`);
  console.log(`📊 Valid files (>50KB): ${allSupabaseFiles.filter(f => f.isValid).length}\n`);

  // Read current database to compare
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');
  
  // Extract all supabaseGifUrl references from database
  const urlPattern = /supabaseGifUrl: '([^']+)'/g;
  const databaseUrls = [];
  let match;
  
  while ((match = urlPattern.exec(dbContent)) !== null) {
    databaseUrls.push(match[1]);
  }

  console.log(`📊 Database references: ${databaseUrls.length}\n`);

  // Compare database URLs with Supabase files
  console.log('🔍 COMPARISON ANALYSIS:\n');

  // 1. Database files that DON'T exist in Supabase
  const missingInSupabase = [];
  databaseUrls.forEach(url => {
    const urlParts = url.split('/');
    const folder = urlParts[urlParts.length - 2];
    const filename = urlParts[urlParts.length - 1];
    
    const fileExists = allSupabaseFiles.some(f => 
      f.folder === folder && f.name === filename
    );
    
    if (!fileExists) {
      missingInSupabase.push({ url, folder, filename });
    }
  });

  // 2. Supabase files that DON'T exist in database
  const missingInDatabase = [];
  allSupabaseFiles.forEach(file => {
    const expectedUrl = file.url;
    
    if (!databaseUrls.includes(expectedUrl)) {
      missingInDatabase.push(file);
    }
  });

  // 3. Invalid files in database (referencing files that are too small)
  const invalidReferences = [];
  databaseUrls.forEach(url => {
    const urlParts = url.split('/');
    const folder = urlParts[urlParts.length - 2];
    const filename = urlParts[urlParts.length - 1];
    
    const supabaseFile = allSupabaseFiles.find(f => 
      f.folder === folder && f.name === filename
    );
    
    if (supabaseFile && !supabaseFile.isValid) {
      invalidReferences.push({
        url,
        folder,
        filename,
        size: supabaseFile.size
      });
    }
  });

  // Report findings
  console.log(`❌ DATABASE REFERENCES MISSING IN SUPABASE: ${missingInSupabase.length}`);
  if (missingInSupabase.length > 0) {
    missingInSupabase.slice(0, 10).forEach(item => {
      console.log(`   - ${item.folder}/${item.filename}`);
    });
    if (missingInSupabase.length > 10) {
      console.log(`   ... and ${missingInSupabase.length - 10} more`);
    }
  }

  console.log(`\n📁 SUPABASE FILES NOT IN DATABASE: ${missingInDatabase.length}`);
  if (missingInDatabase.length > 0) {
    missingInDatabase.slice(0, 10).forEach(file => {
      console.log(`   - ${file.folder}/${file.name} (${Math.round(file.size/1024)}KB)`);
    });
    if (missingInDatabase.length > 10) {
      console.log(`   ... and ${missingInDatabase.length - 10} more`);
    }
  }

  console.log(`\n⚠️  INVALID SIZE REFERENCES: ${invalidReferences.length}`);
  if (invalidReferences.length > 0) {
    invalidReferences.forEach(item => {
      console.log(`   - ${item.folder}/${item.filename} (${Math.round(item.size/1024)}KB)`);
    });
  }

  // Save detailed analysis
  const analysis = {
    timestamp: new Date().toISOString(),
    supabase: {
      totalFiles: allSupabaseFiles.length,
      validFiles: allSupabaseFiles.filter(f => f.isValid).length,
      filesByFolder: supabaseFilesByFolder
    },
    database: {
      totalReferences: databaseUrls.length,
      urls: databaseUrls
    },
    issues: {
      missingInSupabase,
      missingInDatabase,
      invalidReferences
    }
  };

  fs.writeFileSync(
    path.join(__dirname, '../current-supabase-analysis.json'),
    JSON.stringify(analysis, null, 2)
  );

  console.log('\n✅ Analysis complete! Saved to current-supabase-analysis.json');
  
  return analysis;
}

if (require.main === module) {
  scanCurrentSupabase()
    .then(results => {
      console.log('\n🎉 Supabase scan complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Scan failed:', error);
      process.exit(1);
    });
}

module.exports = { scanCurrentSupabase };