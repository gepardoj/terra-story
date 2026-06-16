import { BacteriaIcon } from "@/icons/BacteriaIcon";
import { FireIcon } from "@/icons/FireIcon";
import { FossilIcon } from "@/icons/FossilIcon";
import { GrassIcon } from "@/icons/GrassIcon";
import { JellfishIcon } from "@/icons/JellyfishIcon";
import { MoonIcon } from "@/icons/MoonIcon";
import { OxygenIcon } from "@/icons/OxygenIcon";
import { ProkaryoteIcon } from "@/icons/ProkaryoteIcon";
import { SkullIcon } from "@/icons/SkullIcon";
import { VolcanoIcon } from "@/icons/VolcanoIcon";
import { WaterIcon } from "@/icons/WaterIcon";

const HADEAN_EON_START = -4_600_000_000;
const HADEAN_EON_LENGTH_PERC = 13;
const EARTH_FORMATION_START = -4_600_000_000;
const MOON_FORMATION_START = -4_500_000_000;
const OCEAN_FORMATION_START = -4_400_000_000;

const ARCHEAN_EON_START = -4_000_000_000;
const ARCHEAN_EON_LENGTH_PERC = 32.6;
const FIRST_SINGLE_CELL_START = -3_800_000_000;

const PROTEROZOIC_EON_START = -2_500_000_000;
const PROTEROZOIC_EON_LENGTH_PERC = 42.6;
const GREAT_OXIDATION_EVENT_START = -2_400_000_000;
const FIRST_COMPLEX_CELL_START = -2_100_000_000;
const FIRST_ANIMALS_START = -600_000_000;

const PHANEROZOIC_EON_START = -540_000_000;
const PHANEROZOIC_EON_LENGTH_PERC = 11.8;
const PALEOZOIC_ERA_START = -540_000_000;
const PLANTS_MOVE_TO_LAND_START = -475_000_000;
const THE_GREAT_DYING_START = -252_000_000;
const MESOZOIC_ERA_START = -252_000_000;
const DINOSAURS_START = -230_000_000;
const DINOSAURS_EXTINCTION_START = -66_000_000;
const CENOZOIC_ERA_START = -66_000_000;
const HUMANS_START = -2_000_000;
const HOMO_SAPIENS_START = -300_000;

const perc = (event: number) =>
  ((HADEAN_EON_START - event) / HADEAN_EON_START) * 100;

export function TerraTimeline() {
  return (
    <div class="flex flex-col relative">
      <input
        class="terra-slider"
        type="range"
        min={HADEAN_EON_START}
        max="0"
        onInput={(e) => console.log(e.currentTarget.value)}
      />
      {/* Hadean Eon */}
      <span
        class="absolute z-0 bg-red-500 h-1 top-0 text-tiny text-center"
        style={{ left: 0, width: `${HADEAN_EON_LENGTH_PERC}%` }}
        title="Hadean Eon. 4.6 - 4.0 Billion Years Ago"
      >
        Hadean Eon
      </span>
      <FireIcon
        class="absolute top-5 fill-red-500"
        style={{ left: `${perc(EARTH_FORMATION_START)}%` }}
      />
      <MoonIcon
        class="absolute top-5"
        style={{ left: `${perc(MOON_FORMATION_START) + 1}%` }}
      />
      <WaterIcon
        class="absolute top-5 fill-blue-500"
        style={{ left: `${perc(OCEAN_FORMATION_START) + 3}%` }}
      />
      {/* Archean Eon */}
      <span
        class="absolute bg-orange-500 h-1 top-0 text-tiny text-center"
        style={{
          left: `${HADEAN_EON_LENGTH_PERC}%`,
          width: `${ARCHEAN_EON_LENGTH_PERC}%`,
        }}
        title="Archean Eon. 4.0 - 2.5 Billion Years Ago"
      >
        Archean Eon
      </span>
      <ProkaryoteIcon
        class="absolute top-5 fill-green-500"
        style={{ left: `calc(${perc(FIRST_SINGLE_CELL_START)}% - 12px)` }}
      />
      {/* Proterozoic Eon */}
      <span
        class="absolute bg-yellow-500 h-1 top-0 text-tiny text-center"
        style={{
          left: `${HADEAN_EON_LENGTH_PERC + ARCHEAN_EON_LENGTH_PERC}%`,
          width: `${PROTEROZOIC_EON_LENGTH_PERC}%`,
        }}
        title="2.5 - 0.54 Billion Years Ago"
      >
        Proterozoic Eon
      </span>
      <OxygenIcon
        class="absolute top-5 "
        style={{ left: `calc(${perc(GREAT_OXIDATION_EVENT_START)}% - 12px)` }}
      />
      <BacteriaIcon
        class="absolute top-5 stroke-green-500"
        style={{ left: `calc(${perc(FIRST_COMPLEX_CELL_START)}% - 12px)` }}
      />
      <JellfishIcon
        class="absolute top-5 fill-blue-500"
        style={{ left: `calc(${perc(FIRST_ANIMALS_START)}% - 12px)` }}
      />
      {/* Phanerozoic Eon */}
      <span
        class="absolute bg-green-500 h-1 top-0 text-tiny text-center"
        style={{
          left: `${HADEAN_EON_LENGTH_PERC + ARCHEAN_EON_LENGTH_PERC + PROTEROZOIC_EON_LENGTH_PERC}%`,
          width: `${PHANEROZOIC_EON_LENGTH_PERC}%`,
        }}
        title="0.54 - 0.25 Billion Years Ago"
      >
        Phanerozoic Eon
      </span>
      <GrassIcon
        class="absolute top-5 fill-green-500"
        style={{ left: `calc(${perc(PLANTS_MOVE_TO_LAND_START)}% - 12px)` }}
      />
      <VolcanoIcon
        class="absolute top-5"
        style={{ left: `calc(${perc(THE_GREAT_DYING_START)}% - 12px)` }}
      />
      <FossilIcon
        class="absolute top-5 fill-red-800"
        style={{ left: `calc(${perc(DINOSAURS_EXTINCTION_START)}% - 12px)` }}
      />
      <SkullIcon
        class="absolute top-5 stroke-gray-200"
        style={{ left: `calc(${perc(HOMO_SAPIENS_START)}% - 12px)` }}
      />
      {/* <span class="absolute left-[95%] top-0 select-none" title="Present">
        now
      </span> */}
    </div>
  );
}
