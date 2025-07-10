import { useState, useCallback } from 'react';

export function useFileToBase64() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const convert = useCallback(async (file: File): Promise<string | null> => {
    setLoading(true);
    setError(null);

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        setLoading(false);
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        resolve(base64);
      };

      reader.onerror = () => {
        setLoading(false);
        const err = reader.error || new Error('Erro ao ler o arquivo.');
        setError(err);
        reject(err);
      };

      reader.readAsDataURL(file);
    });
  }, []);

  return { convert, loading, error };
}
