/**
 * Service to provide static thumbnail URLs from GIF URLs
 * Uses various methods to get static images instead of animated GIFs
 */

export class StaticThumbnailService {
  /**
   * Convert a GIF URL to a static thumbnail URL
   */
  getStaticThumbnailUrl(gifUrl: string): string {
    if (!gifUrl || !gifUrl.includes('.gif')) {
      return gifUrl; // Return original if not a GIF
    }

    // Method 1: Use a free image proxy service that can extract first frames
    // Cloudinary free tier can do this with fetch URLs
    if (gifUrl.includes('supabase.co')) {
      // Extract the path after /public/
      const match = gifUrl.match(/\/public\/(.+)/);
      if (match) {
        const imagePath = match[1];
        // Use Cloudinary's fetch API to get first frame as JPG
        // Format: https://res.cloudinary.com/demo/image/fetch/f_jpg,pg_1/[URL]
        // Note: You'd need to sign up for free Cloudinary account and use your cloud name
        // For now, let's use a simpler approach
        
        // Method 2: Try to use Supabase's image transformation API if available
        // Some Supabase instances support ?download=true&transform=format:jpg
        const staticUrl = gifUrl.replace('.gif', '.gif?download=true&transform=format:jpg,frame:1');
        return staticUrl;
      }
    }

    // Method 3: For other GIF URLs, try common CDN parameters
    if (gifUrl.includes('?')) {
      return gifUrl + '&frame=1&format=jpg';
    } else {
      return gifUrl + '?frame=1&format=jpg';
    }
  }

  /**
   * Get a placeholder image URL based on muscle group
   * Uses placeholder.com service for colored squares with text
   */
  getPlaceholderUrl(muscleGroup: string, size: number = 120): string {
    const colorMap: Record<string, string> = {
      '가슴': '1976d2',     // Blue
      '등': '7b1fa2',       // Purple
      '어깨': 'f57c00',     // Orange
      '이두근': '388e3c',   // Green
      '삼두근': 'c2185b',   // Pink
      '대퇴사두근': '00695c', // Teal
      '햄스트링': 'fbc02d',  // Yellow
      '둔근': '689f38',     // Light Green
      '복근': 'd32f2f',     // Red
      '종아리': '512da8',   // Deep Purple
      '팔뚝': '795548',     // Brown
    };
    
    const color = colorMap[muscleGroup] || '757575';
    const text = encodeURIComponent(muscleGroup);
    
    // Using placeholder.com service
    return `https://via.placeholder.com/${size}x${size}/${color}/ffffff?text=${text}`;
  }

  /**
   * Generate a static thumbnail data URL for offline use
   */
  generateOfflineThumbnail(muscleGroup: string): string {
    // Create a simple SVG data URL that works offline
    const colorMap: Record<string, string> = {
      '가슴': '#1976d2',
      '등': '#7b1fa2',
      '어깨': '#f57c00',
      '이두근': '#388e3c',
      '삼두근': '#c2185b',
      '대퇴사두근': '#00695c',
      '햄스트링': '#fbc02d',
      '둔근': '#689f38',
      '복근': '#d32f2f',
      '종아리': '#512da8',
      '팔뚝': '#795548',
    };
    
    const color = colorMap[muscleGroup] || '#757575';
    
    // Create SVG string
    const svg = `<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="${color}"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="16" font-family="Arial, sans-serif" font-weight="bold">${muscleGroup}</text>
    </svg>`;
    
    // Convert to base64 data URL
    const base64 = btoa(unescape(encodeURIComponent(svg)));
    return `data:image/svg+xml;base64,${base64}`;
  }
}

export const staticThumbnailService = new StaticThumbnailService();