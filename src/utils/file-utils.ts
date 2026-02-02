/**
 * Converts a File object to a base64 string
 * @param file - The file to convert to base64
 * @returns Promise with the base64 string (with data URL prefix)
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Validates if a file is an image and meets size constraints
 * @param file - The file to validate
 * @param maxSizeMB - Maximum file size in MB (default: 2MB)
 * @returns Object with isValid and errorMessage
 */
export const validateImageFile = (file: File, maxSizeMB = 2) => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024; // Convert MB to bytes
  
  // Check if file is an image
  if (!file.type.startsWith('image/')) {
    return {
      isValid: false,
      errorMessage: `File must be an image (jpg, png, gif, etc.)`
    };
  }
  
  // Check file size
  if (file.size > maxSizeBytes) {
    return {
      isValid: false,
      errorMessage: `Image size must be less than ${maxSizeMB}MB`
    };
  }
  
  return { isValid: true, errorMessage: '' };
};