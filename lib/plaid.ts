import { Configuration, PlaidApi, PlaidEnvironments, Products, CountryCode } from 'plaid';

const config = new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
});

export const plaidClient = new PlaidApi(config);

export const PLAID_PRODUCTS: Products[] = [
  Products.Transactions,
  Products.Investments,
  Products.Balance,
];

export const PLAID_COUNTRY_CODES: CountryCode[] = [
  CountryCode.Fr,
  CountryCode.Us,
];
