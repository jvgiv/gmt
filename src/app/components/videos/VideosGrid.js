'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_COUNT = 9;

export default function VideosGrid({ videos }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [announcement, setAnnouncement] = useState('');
  // Index of the first newly loaded video, to move keyboard focus to it.
  const focusIndexRef = useRef(null);
  const cardRefs = useRef([]);
  const visibleVideos = videos.slice(0, visibleCount);
  const hasMore = visibleCount < videos.length;

  function loadMore() {
    const nextCount = Math.min(visibleCount + LOAD_MORE_COUNT, videos.length);
    const added = nextCount - visibleCount;
    focusIndexRef.current = visibleCount;
    setVisibleCount(nextCount);
    setAnnouncement(
      `${added} more video${added === 1 ? '' : 's'} loaded. Showing ${nextCount} of ${videos.length}.`
    );
  }

  // After "Load More", put focus on the first new video so keyboard and screen
  // reader users continue from there instead of staying on a button that may vanish.
  useEffect(() => {
    if (focusIndexRef.current === null) return;
    cardRefs.current[focusIndexRef.current]?.focus();
    focusIndexRef.current = null;
  }, [visibleCount]);

  return (
    <>
      <div className="videos-grid">
        {visibleVideos.map((item, index) => {
          const { snippet } = item;
          const videoId = snippet.resourceId.videoId;
          const thumbnail =
            snippet.thumbnails.maxres?.url ||
            snippet.thumbnails.high?.url ||
            snippet.thumbnails.medium?.url;

          return (
            <a
              key={videoId}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noreferrer"
              className="video-card reveal visible"
            >
              <div className="video-card-media">
                {thumbnail ? (
                  <Image
                    src={thumbnail}
                    alt=""
                    className="video-card-image"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                ) : (
                  <div className="video-card-fallback" aria-hidden="true">GMT Video</div>
                )}
                <div className="video-card-overlay" aria-hidden="true" />
                <div className="video-card-play">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="video-card-tag" aria-hidden="true">Watch on YouTube</div>
              </div>

              <div className="video-card-body">
                <p className="video-card-date">
                  {new Date(snippet.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                <h2 className="video-card-title">{snippet.title}</h2>
                <span className="shop-card-link">Play Video<span className="sr-only"> (opens in new tab)</span></span>
              </div>
            </a>
          );
        })}
      </div>

      {hasMore ? (
        <div className="videos-load-more">
          <button
            type="button"
            className="btn-secondary videos-load-more-button"
            onClick={loadMore}
          >
            Load More
          </button>
        </div>
      ) : null}

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
