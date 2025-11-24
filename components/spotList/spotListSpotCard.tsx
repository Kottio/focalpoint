import { Spot } from "@/types/spot";
import Image from "next/image";
import { Camera, Bookmark } from "lucide-react";
import { getCategoryColor, getCategoryIcon } from "@/utils/map-constants";
import { track } from "@/lib/analytics";

interface SpotListSpotCard {
  spot: Spot;
  handleSpotSelect: (spotId: number) => void;
}

export default function SpotListSpotCard({
  spot,
  handleSpotSelect,
}: SpotListSpotCard) {
  const photoCount = spot.photos?.length || 0;

  // Find the most-liked photo for featured display
  const featuredPhoto = spot.photos?.length
    ? [...spot.photos].sort((a, b) => b.likes - a.likes)[0]
    : null;

  return (
    <div
      className="flex gap-4 p-3 bg-white rounded-xl border border-gray-200 shadow-sm
                 transition-all duration-200 cursor-pointer hover:shadow-md mb-3"
      onClick={() => {
        handleSpotSelect(spot.id);
        track("selected_spot", { spotId: spot.id, origin: "drawer_full" });
      }}
    >
      {/* Image */}
      <div className="relative w-32 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
        {featuredPhoto ? (
          <Image
            src={featuredPhoto.originalUrl}
            alt={spot.title}
            fill
            sizes="128px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Camera size={24} className="text-gray-300" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 truncate">
          {spot.title}
        </h3>

        {/* Stats row */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-gray-500">
            <Camera size={14} />
            <span className="text-sm">{photoCount}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Bookmark size={14} />
            <span className="text-sm">{spot.SavedSpotCount || 0}</span>
          </div>
          <div
            className="flex items-center justify-center text-white px-2 py-0.5 rounded-md text-xs ml-auto"
            style={{ backgroundColor: getCategoryColor(spot.category) }}
          >
            {getCategoryIcon(spot.category)}
          </div>
        </div>

        {/* Author and tag */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            by {spot.user?.username || "Anonymous"}
          </span>
          {spot.tags && spot.tags.length > 0 && (
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${spot.tags[0].color}20`,
                color: spot.tags[0].color,
              }}
            >
              {spot.tags[0].name}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
