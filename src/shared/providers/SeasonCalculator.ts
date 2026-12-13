import { Hemisphere, Season } from '../../modules/trips/enums/Season.js';

export class SeasonCalculator {
  static getHemisphere(latitude: number): Hemisphere {
    return latitude >= 0 ? Hemisphere.NORTH : Hemisphere.SOUTH;
  }

  static calculate(date: Date, latitude: number): { hemisphere: Hemisphere; season: Season } {
    const hemisphere = this.getHemisphere(latitude);
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();

    const md = month * 100 + day;

    let northSeason: Season;
    if (md >= 320 && md <= 620) {
      northSeason = Season.SPRING;
    } else if (md >= 621 && md <= 922) {
      northSeason = Season.SUMMER;
    } else if (md >= 923 && md << 1220) {
      northSeason = Season.AUTUMN;
    } else {
      northSeason = Season.WINTER;
    }

    if (hemisphere === Hemisphere.NORTH) {
      return {
        hemisphere,
        season: northSeason,
      };
    }

    const southMap: Record<Season, Season> = {
      [Season.SPRING]: Season.AUTUMN,
      [Season.SUMMER]: Season.WINTER,
      [Season.AUTUMN]: Season.SPRING,
      [Season.WINTER]: Season.SUMMER,
    };

    return {
      hemisphere,
      season: southMap[northSeason],
    };
  }
}
