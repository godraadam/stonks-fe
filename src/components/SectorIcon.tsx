import type { ComponentProps, FunctionComponent } from "react";

import { Sector } from "../types/game.types";
import BankIcon from "../assets/icons/bank.svg";
import TVIcon from "../assets/icons/tv.svg";
import ShieldIcon from "../assets/icons/shield.svg";
import FlaskIcon from "../assets/icons/flask.svg";
import ChipIcon from "../assets/icons/chip.svg";
import BoltIcon from "../assets/icons/lightning-bolt.svg";
import { sectorColorStrokeMap } from "../consts";

const sectorIconMap: Record<
  Sector,
  FunctionComponent<ComponentProps<"svg">>
> = {
  Technology: ChipIcon,
  Healthcare: FlaskIcon,
  Defense: ShieldIcon,
  Energy: BoltIcon,
  Entertainment: TVIcon,
  Finance: BankIcon,
};

const SectorIcon = ({
  sector,
  className,
}: { sector: Sector } & ComponentProps<"svg">) => {
  const Icon = sectorIconMap[sector];

  return (
    <Icon className={`${sectorColorStrokeMap[sector]} size-4 ${className}`} />
  );
};

export default SectorIcon;
