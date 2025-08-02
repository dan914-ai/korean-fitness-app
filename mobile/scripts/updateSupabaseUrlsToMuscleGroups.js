const fs = require('fs');
const path = require('path');

function updateSupabaseUrlsToMuscleGroups() {
  console.log('=== Updating Supabase URLs to Use Muscle Group Structure ===\n');
  
  // Load the corrected muscle groups mapping
  const planPath = path.join(__dirname, 'corrected-muscle-groups-plan.json');
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
  
  // Create a mapping from filename to muscle group
  const fileToMuscleGroup = {};
  Object.entries(plan.correctedMuscleGroups).forEach(([muscleGroup, files]) => {
    files.forEach(file => {
      const baseName = file.replace('.gif', '');
      fileToMuscleGroup[baseName] = muscleGroup;
    });
  });
  
  // Read the current database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');
  
  // Pattern to match Supabase URLs
  const supabaseUrlPattern = /supabaseGifUrl:\s*['"]https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/([^'"]+)\.gif['"]/g;
  const matches = [...dbContent.matchAll(supabaseUrlPattern)];
  
  console.log(`Found ${matches.length} Supabase GIF URLs to update\n`);
  
  let updateCount = 0;
  const changes = [];
  
  // Process each Supabase URL
  matches.forEach((match, index) => {
    const fullMatch = match[0];
    const currentFileName = match[1]; // e.g., "dumbbell-row" or "barbell-squat"
    
    // Find the correct muscle group for this file
    const correctMuscleGroup = fileToMuscleGroup[currentFileName];
    
    if (correctMuscleGroup) {
      const newUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${correctMuscleGroup}/${currentFileName}.gif`;
      const oldUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${currentFileName}.gif`;
      
      // Update the URL
      dbContent = dbContent.replace(oldUrl, newUrl);
      updateCount++;
      
      if (changes.length < 10) {
        changes.push(`  ${currentFileName}.gif → ${correctMuscleGroup}/${currentFileName}.gif`);
      }
    } else {
      console.log(`⚠️  No muscle group found for Supabase file: ${currentFileName}.gif`);
    }
  });
  
  // Write the updated database
  fs.writeFileSync(dbPath, dbContent);
  
  // Display results
  console.log('=== Supabase URL Update Results ===\n');
  console.log(`Total Supabase URLs found: ${matches.length}`);
  console.log(`URLs updated: ${updateCount}`);
  
  if (changes.length > 0) {
    console.log('\nSample Supabase URL changes:');
    changes.forEach(change => console.log(change));
    if (updateCount > changes.length) {
      console.log(`  ... and ${updateCount - changes.length} more updates`);
    }
  }
  
  // Verify the updates
  console.log('\n=== Verification ===\n');
  
  // Check for flat Supabase URLs (without muscle group folders)
  const flatUrlPattern = /https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/[^\/]+\.gif/g;
  const flatUrls = dbContent.match(flatUrlPattern);
  
  // Check for muscle group Supabase URLs
  const muscleGroupUrlPattern = /https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/[^\/]+\/[^\/]+\.gif/g;
  const muscleGroupUrls = dbContent.match(muscleGroupUrlPattern);
  
  console.log(`Flat Supabase URLs (no folders): ${flatUrls ? flatUrls.length : 0}`);
  console.log(`Muscle group Supabase URLs (with folders): ${muscleGroupUrls ? muscleGroupUrls.length : 0}`);
  
  if (flatUrls && flatUrls.length > 0) {
    console.log('\nRemaining flat URLs (first 5):');
    flatUrls.slice(0, 5).forEach(url => {
      const fileName = url.split('/').pop();
      console.log(`  - ${fileName}`);
    });
  }
  
  // Sample of new muscle group URLs
  if (muscleGroupUrls && muscleGroupUrls.length > 0) {
    console.log('\nSample muscle group URLs:');
    const sampleUrls = muscleGroupUrls.slice(0, 5);
    sampleUrls.forEach(url => {
      const parts = url.split('/');
      const fileName = parts.pop();
      const muscleGroup = parts.pop();
      console.log(`  - ${muscleGroup}/${fileName}`);
    });
  }
  
  console.log('\n=== Summary ===');
  if (updateCount > 0) {
    console.log(`✅ SUCCESS! Updated ${updateCount} Supabase URLs to use muscle group structure`);
    console.log('\nDatabase is now ready for the new Supabase organization!');
    console.log('\nNext step: Upload GIFs to Supabase with muscle group folder structure');
  } else {
    console.log('ℹ️  No Supabase URL updates were needed');
  }
  
  return {
    updateCount,
    totalUrls: matches.length,
    flatUrls: flatUrls ? flatUrls.length : 0,
    muscleGroupUrls: muscleGroupUrls ? muscleGroupUrls.length : 0
  };
}

// Run the update
updateSupabaseUrlsToMuscleGroups();