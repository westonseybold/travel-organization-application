/**
 * Uploaded image storage in Workers KV (binding IMAGES). The only file that touches KV.
 * Key = file name (`<uuid>.<ext>`); the content type is kept in the key's metadata.
 */

export interface StoredImage {
  body: ReadableStream;
  contentType: string;
}

export function createUploadsRepository(kv: KVNamespace) {
  return {
    async save(key: string, file: File): Promise<void> {
      await kv.put(key, await file.arrayBuffer(), { metadata: { contentType: file.type || 'application/octet-stream' } });
    },

    async get(key: string): Promise<StoredImage | null> {
      const { value, metadata } = await kv.getWithMetadata<{ contentType?: string }>(key, 'stream');
      if (!value) return null;
      return { body: value, contentType: metadata?.contentType ?? 'application/octet-stream' };
    },

    async delete(key: string): Promise<void> {
      await kv.delete(key);
    },
  };
}

export type UploadsRepository = ReturnType<typeof createUploadsRepository>;
