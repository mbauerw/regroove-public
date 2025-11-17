/**
 * Sanitizes user input for playlist names and descriptions
 * Removes potentially dangerous characters and normalizes whitespace
 */
export function sanitizeInput(input: string): string {
  if (!input) return '';
  
  return input
    .replace(/\0/g, '') // Remove null bytes
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // Remove control characters
    .replace(/<[^>]*>/g, '') // Remove any HTML-like tags
    .trim() // Remove leading/trailing whitespace
    .replace(/\s+/g, ' '); // Normalize multiple spaces to single space
}

/**
 * Sanitize multiple fields at once
 */
export function sanitizePlaylistData<T extends { name?: string; description?: string }>(
  data: T
): T {
  return {
    ...data,
    name: data.name ? sanitizeInput(data.name) as T['name'] : data.name,
    description: data.description ? sanitizeInput(data.description) as T['description'] : data.description,
  };
}