import { useState } from 'react';
import { FaExternalLinkAlt, FaLinkedinIn } from 'react-icons/fa';
import { LINKEDIN_POSTS, MAX_PHOTOS_PER_POST, type LinkedInPost } from '../data/posts';
import { AssetPlaceholder } from './AssetPlaceholder';
import { Lightbox, type LightboxSlide } from './Lightbox';
import { SlidingTrack } from './SlidingTrack';

interface LinkedInPostRowProps {
  onSelectAchievement?: (achievementId: string) => void;
}

const SLOT_INDICES = Array.from({ length: MAX_PHOTOS_PER_POST }, (_, i) => i);

function PostCards({
  posts,
  onOpenPost,
  onSelectAchievement,
  hidden = false,
}: {
  posts: LinkedInPost[];
  onOpenPost: (post: LinkedInPost, startIndex?: number) => void;
  onSelectAchievement?: (achievementId: string) => void;
  hidden?: boolean;
}) {
  return (
    <>
      {posts.map((post) => {
        const photos = post.images.slice(0, MAX_PHOTOS_PER_POST);
        const cover = photos[0] ? `/assets/posts/${photos[0]}` : null;
        const extraCount = photos.length > 1 ? photos.length - 1 : 0;

        return (
          <article
            key={`${post.id}-${hidden ? 'dup' : 'main'}`}
            className="relative flex h-[430px] w-[310px] shrink-0 flex-col border border-[#ff1e42]/30 bg-[#0d0a0c] sm:w-[340px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-[#ff1e42]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#ff1e42]"
            />

            {/* Cover photo button opening gallery lightbox */}
            <button
              type="button"
              tabIndex={hidden ? -1 : 0}
              onClick={() => onOpenPost(post, 0)}
              aria-label={`Open gallery for ${post.title}`}
              className="group relative h-44 w-full overflow-hidden border-b border-[#ff1e42]/25 text-left"
            >
              {cover ? (
                <img
                  src={cover}
                  alt={`${post.title} — LinkedIn post screenshot by Jayesh Sanjay Jadhav`}
                  width={340}
                  height={176}
                  loading="lazy"
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <AssetPlaceholder
                  title="LinkedIn post gallery (up to 8 photos)"
                  todoPath={post.todoNote ?? 'TODO: public/assets/posts/'}
                  className="h-44 border-0"
                />
              )}

              {extraCount > 0 ? (
                <span className="absolute right-2 bottom-2 border border-[#ff1e42]/60 bg-[#070709]/90 px-2 py-0.5 font-mono text-[11px] text-[#ff526f]">
                  +{extraCount} photos
                </span>
              ) : null}
            </button>

            {/* 8-photo slot strip (supports up to 8 images per card) */}
            <div className="border-b border-[#ff1e42]/20 bg-[#090709] px-3 py-2">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-[#b3a6ab] uppercase">
                <span>Gallery slots</span>
                <span className="text-[#ff526f]">
                  {photos.length} / {MAX_PHOTOS_PER_POST} photos
                </span>
              </div>
              <div className="grid grid-cols-8 gap-1">
                {SLOT_INDICES.map((slotIdx) => {
                  const filename = photos[slotIdx];
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      tabIndex={hidden ? -1 : 0}
                      onClick={() => onOpenPost(post, filename ? slotIdx : 0)}
                      aria-label={`Photo slot ${slotIdx + 1} of ${MAX_PHOTOS_PER_POST} for ${post.title}`}
                      className={`h-6 overflow-hidden border transition-colors ${
                        filename
                          ? 'border-[#ff1e42]/60 hover:border-[#ff1e42]'
                          : 'border-dashed border-[#ff1e42]/25 bg-[#0d0a0c] hover:border-[#ff1e42]/50'
                      }`}
                    >
                      {filename ? (
                        <img
                          src={`/assets/posts/${filename}`}
                          alt={`${post.title} thumbnail ${slotIdx + 1}`}
                          width={36}
                          height={24}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-mono text-[9px] text-[#b3a6ab]/60">
                          {slotIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#ff526f] uppercase">
                  {post.date}
                </p>
                <h3 className="mt-1 line-clamp-2 font-display text-base font-bold text-[#f4eff1]">
                  {post.title}
                </h3>
                {post.caption ? (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#b3a6ab]">
                    {post.caption}
                  </p>
                ) : (
                  <p className="mt-2 font-mono text-[11px] text-[#b3a6ab]">
                    TODO: Add exact caption in src/data/posts.ts
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#ff1e42]/20 pt-3">
                <a
                  href={`#${post.linkedEvent}`}
                  tabIndex={hidden ? -1 : 0}
                  onClick={() => onSelectAchievement?.(post.linkedEvent)}
                  className="font-mono text-[11px] text-[#ff526f] uppercase hover:underline"
                >
                  Jump to milestone
                </a>

                {/* TODO: Show View on LinkedIn button once [CONFIRM post URL] is filled in src/data/posts.ts */}
                {post.postUrl ? (
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="me noopener"
                    tabIndex={hidden ? -1 : 0}
                    className="inline-flex items-center gap-1.5 border border-[#ff1e42]/45 bg-[#130b0f] px-2.5 py-1 font-mono text-[11px] text-[#f4eff1] hover:border-[#ff1e42] hover:text-[#ff526f]"
                  >
                    <FaLinkedinIn className="h-3 w-3" aria-hidden="true" />
                    <span>View on LinkedIn</span>
                    <FaExternalLinkAlt className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}

export function LinkedInPostRow({ onSelectAchievement }: LinkedInPostRowProps) {
  const [activePost, setActivePost] = useState<LinkedInPost | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const openPost = (post: LinkedInPost, startIndex = 0) => {
    setActivePost(post);
    setSlideIndex(startIndex);
  };

  const slides: LightboxSlide[] = activePost
    ? activePost.images.length > 0
      ? activePost.images.slice(0, MAX_PHOTOS_PER_POST).map((filename, idx) => ({
          src: `/assets/posts/${filename}`,
          alt: `${activePost.title} photo ${idx + 1} by Jayesh Sanjay Jadhav`,
          caption: activePost.caption || undefined,
        }))
      : SLOT_INDICES.map((slotIdx) => ({
          src: null,
          alt: `${activePost.title} photo slot ${slotIdx + 1}`,
          caption: activePost.caption || undefined,
          todoNote: `Slot ${slotIdx + 1} of ${MAX_PHOTOS_PER_POST} — add WebP file to public/assets/posts/ and src/data/posts.ts`,
        }))
    : [];

  return (
    <section aria-labelledby="linkedin-posts-heading" className="mt-14">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
            LOG // LINKEDIN POSTS (UP TO {MAX_PHOTOS_PER_POST} PHOTOS / CARD)
          </p>
          <h2
            id="linkedin-posts-heading"
            className="mt-1 font-display text-2xl font-bold text-[#f4eff1]"
          >
            Event Highlights &amp; Screenshots
          </h2>
        </div>
        <p className="font-mono text-xs text-[#b3a6ab]">
          Click any cover or slot to open the 8-photo gallery
        </p>
      </div>

      <SlidingTrack
        durationSeconds={70}
        paused={Boolean(activePost)}
        ariaLabel="LinkedIn post screenshots sliding gallery"
        duplicateChildren={
          <PostCards
            posts={LINKEDIN_POSTS}
            onOpenPost={openPost}
            onSelectAchievement={onSelectAchievement}
            hidden
          />
        }
      >
        <PostCards
          posts={LINKEDIN_POSTS}
          onOpenPost={openPost}
          onSelectAchievement={onSelectAchievement}
        />
      </SlidingTrack>

      <Lightbox
        open={Boolean(activePost)}
        title={activePost?.title ?? ''}
        slides={slides}
        activeIndex={slideIndex}
        onClose={() => setActivePost(null)}
        onIndexChange={setSlideIndex}
      />
    </section>
  );
}
