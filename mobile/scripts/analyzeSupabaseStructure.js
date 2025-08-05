const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function analyzeSupabaseStructure() {
  console.log('🔍 ANALYZING SUPABASE STRUCTURE\n');
  console.log('================================\n');

  try {
    // Get all items in root directory
    const { data: rootItems, error: rootError } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });

    if (rootError) {
      console.error('Error fetching root items:', rootError);
      return;
    }

    // Separate folders from files
    const folders = [];
    const rootFiles = [];
    
    // Muscle group folders we know exist
    const knownFolders = ['abdominals', 'back', 'biceps', 'calves', 'cardio', 'compound', 
                          'deltoids', 'forearms', 'glutes', 'hamstrings', 'pectorals', 
                          'quadriceps', 'thumbnails', 'traps', 'triceps'];
    
    for (const item of rootItems) {
      if (item.name.endsWith('.gif')) {
        rootFiles.push(item.name);
      } else if (knownFolders.includes(item.name)) {
        folders.push(item.name);
      }
    }

    console.log(`📁 Found ${folders.length} muscle group folders`);
    console.log(`📄 Found ${rootFiles.length} GIF files in root directory\n`);

    // Collect all files from folders
    const allFolderFiles = new Map(); // filename -> folder
    
    for (const folder of folders) {
      const { data: folderFiles, error: folderError } = await supabase.storage
        .from('exercise-gifs')
        .list(folder);
      
      if (!folderError && folderFiles) {
        console.log(`📁 ${folder}: ${folderFiles.length} files`);
        
        for (const file of folderFiles) {
          if (file.name.endsWith('.gif')) {
            allFolderFiles.set(file.name, folder);
          }
        }
      }
    }

    console.log(`\n📊 Total files in organized folders: ${allFolderFiles.size}`);
    console.log(`📊 Total files in root directory: ${rootFiles.length}\n`);

    // Find duplicates (files that exist in both root and folders)
    const duplicates = [];
    const uniqueToRoot = [];
    
    for (const rootFile of rootFiles) {
      if (allFolderFiles.has(rootFile)) {
        duplicates.push({
          file: rootFile,
          folder: allFolderFiles.get(rootFile)
        });
      } else {
        uniqueToRoot.push(rootFile);
      }
    }

    console.log('🔴 DUPLICATES (exist in both root and folders):', duplicates.length);
    if (duplicates.length > 0) {
      console.log('\nFirst 10 duplicates:');
      duplicates.slice(0, 10).forEach(({ file, folder }) => {
        console.log(`  - ${file} (also in ${folder}/)`);
      });
    }

    console.log('\n🟡 UNIQUE TO ROOT (only in root, not in any folder):', uniqueToRoot.length);
    if (uniqueToRoot.length > 0) {
      console.log('\nFirst 10 unique files:');
      uniqueToRoot.slice(0, 10).forEach(file => {
        console.log(`  - ${file}`);
      });
    }

    // Save results for further processing
    const fs = require('fs');
    
    fs.writeFileSync('supabase-duplicates.json', JSON.stringify({
      duplicates,
      uniqueToRoot,
      totalRootFiles: rootFiles.length,
      totalFolderFiles: allFolderFiles.size
    }, null, 2));

    console.log('\n✅ Analysis complete! Results saved to supabase-duplicates.json');

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the analysis
analyzeSupabaseStructure();