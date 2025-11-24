"use client";
import { Spot } from "@/types/spot";
import { Camera, Bookmark } from "lucide-react";
import Image from "next/image";
import { getCategoryColor, getCategoryIcon } from "@/utils/map-constants";
import { track } from "@/lib/analytics";

interface SpotPreviewCardProps {
  spot: Spot;
  onSelect: (spotId: number) => void;
}

export function SpotPreviewCard({ spot, onSelect }: SpotPreviewCardProps) {
  return (
    <div
      className="flex-shrink-0 h-52 w-64 cursor-pointer transition-all duration-200 hover:scale-[1.02]"
      onClick={() => {
        onSelect(spot.id);
        track("selected_spot", { spotId: spot.id, origin: "drawer_small" });
      }}
    >
      <div
        className="relative w-full h-full rounded-xl overflow-hidden border-2 shadow-md"
        style={{
          borderColor: `${getCategoryColor(spot.category)}`,
        }}
      >
        {/* Category Badge */}
        <div className="absolute top-0 left-0 z-20">
          <div
            className="text-white text-sm rounded-br-lg p-1.5"
            style={{ backgroundColor: `${getCategoryColor(spot.category)}` }}
          >
            {getCategoryIcon(spot.category)}
          </div>
        </div>

        {/* Featured Photo */}
        <Image
          src={
            spot.photos?.sort((a, b) => b.likes - a.likes)[0]?.originalUrl ||
            "/placeholder.jpg"
          }
          alt={spot.title}
          fill
          sizes="256px"
          className="object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Stats Row */}
        <div className="absolute bottom-0 left-0 right-0 px-3 py-2 flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-white">
            <Camera size={16} strokeWidth={2} />
            <span className="text-sm font-medium">
              {spot.photos?.length || 0}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white">
            <Bookmark size={16} strokeWidth={2} />
            <span className="text-sm font-medium">
              {spot.SavedSpotCount || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
