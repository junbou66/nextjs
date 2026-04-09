/**
 * 本番の公開 URL（OGP・canonical 用）。
 * - Vercel ではビルド時に VERCEL_URL が自動で入る（例: xxx.vercel.app）
 * - 独自ドメインや固定 URL にしたいときは Vercel の Environment Variables に
 *   NEXT_PUBLIC_SITE_URL=https://あなたのドメイン を追加
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) {
    return new URL(explicit.startsWith("http") ? explicit : `https://${explicit}`);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}
