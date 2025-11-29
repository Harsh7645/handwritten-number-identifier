// Configuration
const USE_MOCK = true;
const API_ENDPOINT = "<PUT_YOUR_DIGIT_API_URL_HERE>";
const API_KEY = "<PUT_YOUR_API_KEY_HERE>";

/**
 * Converts a File to base64 string (without data URL prefix)
 * 
 * @param file - The image file to convert
 * @returns Promise with the base64 string
 */
export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      try {
        const result = reader.result as string;
        // Remove data URL prefix (e.g., "data:image/png;base64,")
        const base64 = result.split(',')[1];
        if (!base64) {
          throw new Error('Failed to extract base64 data from file');
        }
        resolve(base64);
      } catch (error) {
        reject(new Error('Failed to convert file to base64'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('FileReader error: Failed to read file'));
    };
    
    reader.readAsDataURL(file);
  });
}

/**
 * Detects a handwritten digit from an image file
 * 
 * @param file - The uploaded image file
 * @returns Promise with detected digit, confidence score, and raw API response
 */
export async function detectDigitFromImage(
  file: File
): Promise<{ digit: number; confidence: number; rawResponse: any }> {
  try {
    const base64Image = await fileToBase64(file);

    if (USE_MOCK) {
      // Mock implementation - simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      const digit = Math.floor(Math.random() * 10); // 0-9
      const confidence = 0.7 + Math.random() * 0.29; // 0.7-0.99

      return {
        digit,
        confidence,
        rawResponse: {
          mock: true,
          digit,
          confidence,
          timestamp: new Date().toISOString(),
        },
      };
    }

    // Real API implementation
    if (!API_ENDPOINT || API_ENDPOINT === "<PUT_YOUR_DIGIT_API_URL_HERE>") {
      throw new Error('API endpoint not configured');
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add authorization header if API key is provided
    if (API_KEY && API_KEY !== "<PUT_YOUR_API_KEY_HERE>") {
      headers['Authorization'] = `Bearer ${API_KEY}`;
    }

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        image_base64: base64Image,
        task: 'handwritten_digit',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API error (${response.status}): ${errorText}`);
    }

    const rawResponse = await response.json();

    // Map API response to our format
    // Adjust these field names based on your actual API response structure
    const digit = rawResponse.digit ?? rawResponse.predicted_digit ?? rawResponse.result;
    const confidence = rawResponse.confidence ?? rawResponse.score ?? 0;

    if (typeof digit !== 'number' || digit < 0 || digit > 9) {
      throw new Error('Invalid digit in API response');
    }

    if (typeof confidence !== 'number' || confidence < 0 || confidence > 1) {
      throw new Error('Invalid confidence score in API response');
    }

    return {
      digit,
      confidence,
      rawResponse,
    };
  } catch (error) {
    console.error('Error detecting digit:', error);
    
    // Provide user-friendly error message
    if (error instanceof Error) {
      throw new Error(`Failed to detect digit from image: ${error.message}`);
    }
    
    throw new Error('Failed to detect digit from image. Please try again.');
  }
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use detectDigitFromImage instead
 */
export async function detectDigit(imageFile: File): Promise<{
  digit: number;
  confidence: number;
}> {
  const result = await detectDigitFromImage(imageFile);
  return {
    digit: result.digit,
    confidence: result.confidence,
  };
}

/**
 * Converts a File to a data URL for preview
 * 
 * @param file - The image file
 * @returns Promise with the data URL
 */
export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
