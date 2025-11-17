import DOMPurify from 'isomorphic-dompurify'

export function sanitizeInput(input: string): string {
  return DOMPurify.sanitize(input, { 
    ALLOWED_TAGS: [],      // No HTML tags allowed
    ALLOWED_ATTR: []       // No HTML attributes allowed
  })
}

// Optional: sanitize multiple fields at once
export function sanitizePlaylistData<T extends { name?: string; description?: string }>(
  data: T
): T {
  return {
    ...data,
    name: data.name ? sanitizeInput(data.name) as T['name'] : data.name,
    description: data.description ? sanitizeInput(data.description) as T['description'] : data.description,
  }
}