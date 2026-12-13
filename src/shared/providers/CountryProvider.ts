import { AppError } from '../../middlewares/errorHandler.js';
import { env } from '../../config/env.js';

export interface CountryInfo {
  name: string;
  code: string;
  region: string;
  currency: string;
}

interface RawCountryV5 {
  names?: {
    common?: string;
    official?: string;
  };
  codes?: {
    alpha_2?: string;
    alpha_3?: string;
  };
  region?: string;
  currencies?: Array<{
    code?: string;
    name?: string;
    symbol?: string;
  }>;
}

interface RestCountriesV5Response {
  data?: {
    objects?: RawCountryV5[];
  };
}

export class CountryProvider {
  async getByName(countryName: string): Promise<CountryInfo> {
    const encoded = encodeURIComponent(countryName.trim());
    const url = `https://api.restcountries.com/countries/v5?q=${encoded}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${env.COUNTRY_API_KEY}`,
        Accept: 'application/json',
      },
    });

    if (response.status === 401 || response.status === 403) {
      throw new AppError('Invalid or unauthorized Country API key.', 502);
    }

    if (!response.ok) {
      throw new AppError(`Country "${countryName}" not found`, 404);
    }

    const body = (await response.json()) as RestCountriesV5Response;

    const country = body.data?.objects?.[0];
    if (!country) {
      throw new AppError(`Country "${countryName}" not found`, 404);
    }

    const currencyCode = country.currencies ? (Object.keys(country.currencies)[0] ?? 'N/A') : 'N/A';

    const code = country.codes?.alpha_2;
    if (!code) {
      throw new AppError('Country ISO code not available for ${countryName}', 502);
    }

    return {
      name: country.names?.common ?? countryName.trim(),
      code,
      region: country.region ?? 'Unknown',
      currency: country.currencies?.[0]?.code ?? 'N/A',
    };
  }
}
