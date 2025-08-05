/**
 * Thumbnail service to provide static thumbnails instead of GIFs for better performance
 */

export class ThumbnailService {
  // Return null so Image component shows fallback
  private placeholderUrl = null;
  
  /**
   * Convert GIF URL to static thumbnail URL
   * For now, return null to show fast-loading placeholders instead of animated GIFs
   */
  getStaticThumbnail(gifUrl: string): string | null {
    if (!gifUrl) return null;
    
    // Convert GIF URL to thumbnail JPEG URL
    // Example: .../exercise-gifs/back/assisted-pull-ups.gif
    // Becomes: .../exercise-gifs/back/assisted-pull-ups-thumb.jpg
    const thumbnailUrl = gifUrl.replace('.gif', '-thumb.jpg');
    
    // Log for debugging
    console.log('ThumbnailService: Converting', gifUrl, 'to', thumbnailUrl);
    
    return thumbnailUrl;
  }
  
  /**
   * Extract muscle group from Supabase GIF URL
   */
  private extractMuscleGroupFromUrl(gifUrl: string): string | null {
    // Extract from URLs like: .../exercise-gifs/pectorals/barbell-bench-press.gif
    const match = gifUrl.match(/exercise-gifs\/([^/]+)\//);
    if (!match) return null;
    
    const folder = match[1];
    // Map English folder names to Korean muscle groups
    const folderMap: Record<string, string> = {
      'pectorals': '가슴',
      'back': '등', 
      'shoulders': '어깨',
      'deltoids': '어깨',
      'biceps': '이두근',
      'triceps': '삼두근',
      'quadriceps': '대퇴사두근',
      'hamstrings': '햄스트링',
      'glutes': '둔근',
      'abs': '복근',
      'calves': '종아리',
      'forearms': '팔뚝'
    };
    
    return folderMap[folder] || null;
  }
  
  /**
   * Get muscle group icon - return null to show fallback
   */
  getMuscleGroupIcon(muscleGroup: string): string | null {
    // For now, return null so the Image component shows its fallback
    // This prevents network errors and loads instantly
    return null;
  }
  
  /**
   * Get thumbnail URLs for an exercise (for compatibility with existing components)
   */
  getThumbnailUrls(exerciseId: string): string[] {
    // For now, return empty array - the component should use gifUrl directly
    // This prevents circular dependency issues
    return [];
  }
  
  /**
   * Get placeholder icon (alias for getMuscleGroupIcon for compatibility)
   */
  getPlaceholderIcon(muscleGroup: string): string | null {
    return this.getMuscleGroupIcon(muscleGroup);
  }
}

export const thumbnailService = new ThumbnailService();