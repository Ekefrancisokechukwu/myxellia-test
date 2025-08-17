import { SliderView } from "./SliderView";

const buildings = [
  {
    name: "Skyline Tower",
    tag: "Most CLICKED",
    img: "/img/fig-1.png",
  },

  {
    name: "Greenwood Estate",
    tag: "Most CLICKED",
    img: "/img/fig-3.png",
  },
];

export function MostClicked() {
  return (
    <div>
      <SliderView items={buildings} />
    </div>
  );
}
