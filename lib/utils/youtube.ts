/**
 * YouTube動画IDの検証
 * @param videoId YouTube動画ID
 * @returns 有効な場合はtrue、無効な場合はfalse
 */
export function validateYouTubeVideoId(videoId: string): boolean {
  // YouTube動画IDは11文字の英数字（ハイフン、アンダースコアを含む場合もある）
  if (!videoId || videoId.length !== 11) {
    return false;
  }
  
  // 基本的な検証（英数字、ハイフン、アンダースコアのみ）
  const pattern = /^[a-zA-Z0-9_-]{11}$/;
  return pattern.test(videoId);
}

/**
 * YouTube埋め込みURLを生成
 * @param videoId YouTube動画ID
 * @returns YouTube埋め込みURL
 */
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}`;
}

/**
 * YouTube動画のURLから動画IDを抽出
 * @param url YouTube動画のURL
 * @returns 動画ID、見つからない場合はnull
 */
export function extractYouTubeVideoId(url: string): string | null {
  // 様々なYouTube URL形式に対応
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  return null;
}

