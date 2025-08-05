const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function validateDatabaseSupabaseSync() {
  console.log('🔍 Validating all database entries against Supabase...\n');

  // Read the current database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');

  // Extract all exercises with their data
  const exerciseMatches = [...dbContent.matchAll(/{\s*id:\s*['"]([^'"]+)['"],[\s\S]*?supabaseGifUrl:\s*['"]([^'"]+)['"][\s\S]*?}/g)];
  
  console.log(`📊 Found ${exerciseMatches.length} exercises in database\n`);

  const issues = {
    missingFiles: [],
    corruptedFiles: [],
    slowThumbnails: [],
    translationIssues: []
  };

  // Check each exercise
  for (const match of exerciseMatches) {
    const exerciseId = match[1];
    const gifUrl = match[2];
    
    // Extract folder and filename from URL
    const urlParts = gifUrl.split('/');
    const folder = urlParts[urlParts.length - 2];
    const filename = urlParts[urlParts.length - 1];
    
    try {
      // Check if file exists in Supabase
      const { data: files, error } = await supabase.storage
        .from('exercise-gifs')
        .list(folder);
      
      if (error) {
        console.error(`❌ Error checking ${folder}: ${error.message}`);
        continue;
      }
      
      const file = files.find(f => f.name === filename);
      
      if (!file) {
        issues.missingFiles.push({
          id: exerciseId,
          url: gifUrl,
          folder,
          filename
        });
        console.log(`❌ MISSING: ${exerciseId} - ${folder}/${filename}`);
      } else if (file.metadata?.size < 50000) {
        issues.corruptedFiles.push({
          id: exerciseId,
          url: gifUrl,
          folder,
          filename,
          size: file.metadata?.size || 0
        });
        console.log(`⚠️  CORRUPTED: ${exerciseId} - ${folder}/${filename} (${file.metadata?.size} bytes)`);
      }
      
      // Check Korean translation issues
      const exerciseText = match[0];
      const koreanMatch = exerciseText.match(/korean:\s*['"]([^'"]+)['"]/);
      if (koreanMatch) {
        const korean = koreanMatch[1];
        // Check for common translation issues
        if (korean.includes('-') || korean.match(/[a-z]/i)) {
          issues.translationIssues.push({
            id: exerciseId,
            korean,
            issue: 'Contains hyphens or English characters'
          });
        }
      }
      
    } catch (err) {
      console.error(`❌ Exception checking ${exerciseId}: ${err.message}`);
    }
  }

  // Summary
  console.log('\n📋 VALIDATION SUMMARY:');
  console.log(`❌ Missing files: ${issues.missingFiles.length}`);
  console.log(`⚠️  Corrupted files: ${issues.corruptedFiles.length}`);
  console.log(`🌏 Translation issues: ${issues.translationIssues.length}`);

  // Show translation issues
  if (issues.translationIssues.length > 0) {
    console.log('\n🌏 TRANSLATION ISSUES:');
    issues.translationIssues.slice(0, 10).forEach(issue => {
      console.log(`   - ${issue.id}: "${issue.korean}" (${issue.issue})`);
    });
    if (issues.translationIssues.length > 10) {
      console.log(`   ... and ${issues.translationIssues.length - 10} more`);
    }
  }

  // Save detailed report
  fs.writeFileSync(
    path.join(__dirname, '../database-validation-report.json'),
    JSON.stringify(issues, null, 2)
  );

  console.log('\n💾 Saved detailed report to database-validation-report.json');
  
  return issues;
}

if (require.main === module) {
  validateDatabaseSupabaseSync()
    .then(results => {
      console.log('\n✅ Validation complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Validation failed:', error);
      process.exit(1);
    });
}

module.exports = { validateDatabaseSupabaseSync };