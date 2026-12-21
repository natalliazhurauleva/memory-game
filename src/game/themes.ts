import {
  Apple,
  Banana,
  Bike,
  Bird,
  Bus,
  Car,
  Carrot,
  Cat,
  Cherry,
  Citrus,
  Cookie,
  Croissant,
  Dog,
  Fish,
  Grape,
  IceCreamCone,
  type LucideIcon,
  Panda,
  Pizza,
  Plane,
  Rabbit,
  Rocket,
  Sailboat,
  Ship,
  Snail,
  Squirrel,
  Tractor,
  TrainFront,
  Truck,
  Turtle,
  Worm,
} from 'lucide-react';

type SymbolSet = Record<string, LucideIcon>;

export const THEMES = {
  animals: {
    label: 'Animals',
    symbols: {
      cat: Cat,
      dog: Dog,
      bird: Bird,
      fish: Fish,
      rabbit: Rabbit,
      squirrel: Squirrel,
      turtle: Turtle,
      snail: Snail,
      panda: Panda,
      worm: Worm,
    } as SymbolSet,
  },
  food: {
    label: 'Food',
    symbols: {
      apple: Apple,
      banana: Banana,
      cherry: Cherry,
      grapes: Grape,
      orange: Citrus,
      carrot: Carrot,
      pizza: Pizza,
      croissant: Croissant,
      'ice cream': IceCreamCone,
      cookie: Cookie,
    } as SymbolSet,
  },
  transport: {
    label: 'Transport',
    symbols: {
      car: Car,
      bus: Bus,
      truck: Truck,
      bicycle: Bike,
      plane: Plane,
      ship: Ship,
      train: TrainFront,
      tractor: Tractor,
      sailboat: Sailboat,
      rocket: Rocket,
    } as SymbolSet,
  },
};

export type ThemeName = keyof typeof THEMES;
export const THEME_NAMES = Object.keys(THEMES) as ThemeName[];

export const PAIR_COUNTS = [3, 6, 8, 10] as const;
export type PairCount = (typeof PAIR_COUNTS)[number];
