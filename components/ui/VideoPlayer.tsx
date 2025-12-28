'use client';

import { useEffect, useRef, useState } from 'react';

interface VideoPlayerProps {
  youtubeVideoId: string;
  onVideoEnd?: () => void;
}

// YouTube IFrame Player APIの型定義
interface YouTubePlayer {
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
}

interface YouTubePlayerEvents {
  onStateChange: (event: { data: number }) => void;
}

interface YouTubePlayerOptions {
  videoId: string;
  playerVars: {
    enablejsapi: number;
  };
  events: YouTubePlayerEvents;
}

interface YouTubeAPI {
  Player: new (elementId: string | HTMLElement, options: YouTubePlayerOptions) => YouTubePlayer;
  PlayerState: {
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function VideoPlayer({ youtubeVideoId, onVideoEnd }: VideoPlayerProps) {
  const playerRef = useRef<YouTubePlayer | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isApiReady, setIsApiReady] = useState(false);

  useEffect(() => {
    // YouTube IFrame Player APIの読み込み
    if (typeof window === 'undefined') return;

    const loadYouTubeAPI = () => {
      if (window.YT && window.YT.Player) {
        setIsApiReady(true);
        initializePlayer();
        return;
      }

      // APIがまだ読み込まれていない場合
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsApiReady(true);
        initializePlayer();
      };
    };

    const initializePlayer = () => {
      if (!containerRef.current || !window.YT || !window.YT.Player) return;

      // 既存のプレーヤーを破棄
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // 無視
        }
      }

      // 新しいプレーヤーを作成
      if (window.YT) {
        playerRef.current = new window.YT.Player(containerRef.current, {
          videoId: youtubeVideoId,
          playerVars: {
            enablejsapi: 1,
          },
          events: {
            onStateChange: (event) => {
              // 動画が終了した場合（ENDED = 0）
              if (window.YT && event.data === window.YT.PlayerState.ENDED && onVideoEnd) {
                onVideoEnd();
              }
            },
          },
        });
      }
    };

    loadYouTubeAPI();

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // 無視
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 初回マウント時のみ実行

  // 動画IDが変更された場合、動画を切り替え
  useEffect(() => {
    if (playerRef.current && isApiReady && youtubeVideoId) {
      try {
        playerRef.current.loadVideoById(youtubeVideoId);
      } catch {
        // エラーが発生した場合は再初期化
        if (containerRef.current && window.YT && window.YT.Player) {
          playerRef.current = new window.YT.Player(containerRef.current, {
            videoId: youtubeVideoId,
            playerVars: {
              enablejsapi: 1,
            },
            events: {
              onStateChange: (event) => {
                if (window.YT && event.data === window.YT.PlayerState.ENDED && onVideoEnd) {
                  onVideoEnd();
                }
              },
            },
          });
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [youtubeVideoId, isApiReady]);

  return (
    <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
      <div ref={containerRef} className="w-full h-full"></div>
    </div>
  );
}

