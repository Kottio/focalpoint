import { getCategoryColor } from "@/utils/map-constants";
import { Spot } from "@/types/spot";
import { track } from "@/lib/analytics";

interface MapMarkerProps {
  selectedLocId: number | null;
  spot: Spot;
  onSpotSelect: (spotId: number) => void;
}

export function createMarkerElement({
  selectedLocId,
  spot,
  onSpotSelect,
}: MapMarkerProps): HTMLDivElement {
  const isSelected = spot.id === selectedLocId;
  const markerEl = document.createElement("div");
  markerEl.className = "custom-marker";
  markerEl.innerHTML = `
  <div >
  <img 
    src="${spot.mediumPhotos[0].url || "/mainPhotos/65060003.jpg"}"
    alt="${spot.title}"
    style="
      width: ${isSelected ? "55px" : "35px"};
      height: ${isSelected ? "55px" : "35px"};
      border:  ${isSelected ? " 5px solid white" : ` 3px solid ${getCategoryColor(spot.category)}`};
      border-radius: 50%;
      object-fit: cover;
      cursor: pointer;
            z-index: ${isSelected ? "50" : "10"};

    "/>
    </div>`;
  markerEl.addEventListener("click", () => {
    onSpotSelect(spot.id);
    track("selected_spot", {
      spotId: spot.id,
      origin: "map",
    });
  });
  return markerEl;
}
