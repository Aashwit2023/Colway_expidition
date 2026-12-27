import React from 'react';
import toast from 'react-hot-toast';
import { Link2, Share2, MessageCircle } from 'lucide-react';
import { BASE_URL } from '../SEOHead.jsx';

export default function SocialShareBar({ title, slug }) {
  const shareUrl = `${BASE_URL}/blog/${slug}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Article link copied to clipboard');
    } catch {
      toast.error('Unable to copy link automatically');
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-stone-500 font-bold mr-1">
        <Share2 size={13} className="text-[#ff7a18]" />
        <span>Share Guide:</span>
      </span>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-[#ff7a18] text-xs font-semibold text-stone-700 hover:text-[#ff7a18] transition-colors"
      >
        <Link2 size={13} />
        <span>Copy Link</span>
      </button>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20—%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white text-xs font-semibold text-emerald-800 transition-colors"
      >
        <MessageCircle size={13} />
        <span>WhatsApp</span>
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-[#1a365d] text-xs font-semibold text-stone-700 hover:text-[#1a365d] transition-colors"
      >
        <span>LinkedIn</span>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-stone-800 text-xs font-semibold text-stone-700 hover:text-stone-900 transition-colors"
      >
        <span>X / Twitter</span>
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-blue-600 text-xs font-semibold text-stone-700 hover:text-blue-700 transition-colors"
      >
        <span>Facebook</span>
      </a>
    </div>
  );
}
