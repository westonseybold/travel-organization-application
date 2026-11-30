/**
 * Uploaded image storage in Workers KV (binding IMAGES). The only file that touches KV.
 * Key = file name (`<uuid>.<ext>`). Metadata holds the content type and the owner (users.id).
 */

export interface StoredImage {
  body: ReadableStream;
  contentType: string;
  /** users.id of whoever uploaded it; undefined for images stored before ownership existed. */
  ownerId?: number;
}

interface ImageMetadata {
  contentType?: string;
  ownerId?: number;
}

export function createUploadsRepository(kv: KVNamespace) {
  return {
    async save(key: string, file: File, ownerId: number): Promise<void> {
      const metadata: ImageMetadata = { contentType: file.type || 'application/octet-stream', ownerId };
      await kv.put(key, await file.arrayBuffer(), { metadata });
    },

    async get(key: string): Promise<StoredImage | null> {
      const { value, metadata } = await kv.getWithMetadata<ImageMetadata>(key, 'stream');
      if (!value) return null;
      return {
        body: value,
        contentType: metadata?.contentType ?? 'application/octet-stream',
        ownerId: metadata?.ownerId,
      };
    },

    async delete(key: string): Promise<void> {
      await kv.delete(key);
    },
  };
}

export type UploadsRepository = ReturnType<typeof createUploadsRepository>;
