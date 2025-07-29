// Service to handle static exercise thumbnails
import { gifService } from './gif.service';

// Import the actual thumbnail mapping
const THUMBNAIL_MAPPING = require('../../scripts/thumbnailMapping.json') as Record<string, string>;

// Enhanced placeholder icons with better muscle group representation
const ENHANCED_ICONS: Record<string, string> = {
  // Korean muscle groups
  '가슴': 'accessibility',           // Chest - person lying flat
  '등': 'rowing',                   // Back - rowing motion
  '어깨': 'accessibility',          // Shoulders - person with arms up
  '팔': 'fitness-center',           // Arms - dumbbell
  '다리': 'directions-run',         // Legs - running person
  '복근': 'pregnant-woman',         // Abs - core area
  '전신': 'accessibility-new',      // Full body - active person
  '엉덩이': 'directions-walk',        // Glutes - walking person
  
  // English muscle groups (fallback)
  'chest': 'accessibility',
  'back': 'rowing',
  'shoulders': 'accessibility',
  'arms': 'fitness-center',
  'legs': 'directions-run',
  'abs': 'pregnant-woman',
  'core': 'pregnant-woman',
  'glutes': 'directions-walk',
  'fullbody': 'accessibility-new',
  
  // Compound movements
  'compound': 'accessibility-new',
  'isolation': 'fitness-center',
};

class ThumbnailService {
  // Get static thumbnail URL
  getStaticThumbnailUrl(exerciseId: string): string {
    // Check if we have a static thumbnail for this exercise
    const thumbnailUrl = THUMBNAIL_MAPPING[exerciseId];
    if (thumbnailUrl) {
      return thumbnailUrl;
    }
    
    // Fallback to empty string to force placeholder
    return '';
  }

  // Get thumbnail URLs with fallback to GIF if no static thumbnail
  getThumbnailUrls(exerciseId: string): string[] {
    // Try static thumbnail first
    const staticUrl = this.getStaticThumbnailUrl(exerciseId);
    if (staticUrl) {
      return [staticUrl];
    }
    
    // For exercises without static thumbnails, return empty array to force placeholder
    // This prevents loading animated GIFs which the user specifically doesn't want
    return [];
  }

  // Check if we have a static thumbnail (not GIF)
  hasThumbnail(exerciseId: string): boolean {
    return !!THUMBNAIL_MAPPING[exerciseId];
  }

  // Get enhanced placeholder icon based on muscle group
  getPlaceholderIcon(muscleGroup: string): string {
    if (!muscleGroup) return 'fitness-center';
    
    // Try exact match first
    const exactMatch = ENHANCED_ICONS[muscleGroup];
    if (exactMatch) return exactMatch;
    
    // Try lowercase match
    const lowerMatch = ENHANCED_ICONS[muscleGroup.toLowerCase()];
    if (lowerMatch) return lowerMatch;
    
    // Try partial matches for compound names
    const muscleGroupLower = muscleGroup.toLowerCase();
    for (const [key, icon] of Object.entries(ENHANCED_ICONS)) {
      if (muscleGroupLower.includes(key) || key.includes(muscleGroupLower)) {
        return icon;
      }
    }
    
    return 'fitness-center'; // Default fallback
  }

  // Get enhanced placeholder with color coding
  getPlaceholderConfig(muscleGroup: string): { icon: string; color: string } {
    const icon = this.getPlaceholderIcon(muscleGroup);
    
    // Color coding for different muscle groups
    const colorMap: Record<string, string> = {
      'accessibility': '#FF6B6B',      // Chest/Shoulders - Red
      'rowing': '#4ECDC4',             // Back - Teal  
      'fitness-center': '#45B7D1',     // Arms/General - Blue
      'directions-run': '#96CEB4',     // Legs - Green
      'pregnant-woman': '#FECA57',     // Abs/Core - Yellow
      'directions-walk': '#FF9FF3',    // Glutes - Pink
      'accessibility-new': '#54A0FF',  // Full body - Light blue
    };
    
    return {
      icon,
      color: colorMap[icon] || '#6C5CE7' // Default purple
    };
  }

  // Get thumbnail statistics
  getStats() {
    return {
      totalStaticThumbnails: Object.keys(THUMBNAIL_MAPPING).length,
      availableExercises: Object.keys(THUMBNAIL_MAPPING),
    };
  }

  // Check if an exercise has a static thumbnail available
  hasStaticThumbnail(exerciseId: string): boolean {
    return !!THUMBNAIL_MAPPING[exerciseId];
  }
}

export const thumbnailService = new ThumbnailService();