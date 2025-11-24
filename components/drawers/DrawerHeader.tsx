"use client";
import { Drawer } from "vaul";
import { Spot } from "@/types/spot";
import { getCategoryColor, getCategoryIcon } from "@/utils/map-constants";
import { useMemo } from "react";
import { MapPin } from "lucide-react";

interface DrawerHeaderProps {
  filteredSpots: Spot[];
}

export function DrawerHeader({ filteredSpots }: DrawerHeaderProps) {
  // Calculate spot count per category and rank by count
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredSpots.forEach((spot) => {
      counts[spot.category] = (counts[spot.category] || 0) + 1;
    });
    return counts;
  }, [filteredSpots]);

  // Get unique categories sorted by spot count (descending)
  const categories = useMemo(() => {
    return Object.keys(categoryCounts).sort(
      (a, b) => categoryCounts[b] - categoryCounts[a]
    );
  }, [categoryCounts]);

  return (
    <>
      <div data-vaul-drag>
        <div className="mx-auto mt-4 w-12 h-1 flex-shrink-0 rounded-full bg-gray-300 mb-2" />
        <div className="flex flex-col w-full px-4 gap-2">
          <Drawer.Title className="text-gray-900 flex mb-2 items-center justify-between">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pointer-events-none">
              {/* Total spot count */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <MapPin size={18} className="text-gray-500" strokeWidth={2} />
                <span className="text-base font-semibold text-gray-600">
                  {filteredSpots.length}
                </span>
              </div>

              {/* Category badges with counts */}
              {categories.map((category) => (
                <div
                  key={category}
                  className="flex items-center gap-1 flex-shrink-0"
                >
                  <div style={{ color: getCategoryColor(category) }}>
                    {getCategoryIcon(category)}
                  </div>
                  <span
                    className="text-base font-semibold"
                    style={{ color: getCategoryColor(category) }}
                  >
                    {categoryCounts[category]}
                  </span>
                </div>
              ))}
            </div>
          </Drawer.Title>
        </div>
      </div>
    </>
  );
}
