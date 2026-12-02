
function daysFromNow(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export const routes = {
  sydneyToMelbourne: { from: 'SYD', to: 'MEL' }
};

export const dates = {
  searchDepart: daysFromNow(7),
  searchBack: daysFromNow(14),
};


export const patterns = {
  price: /\$\s?\d/,
  time: /\d{1,2}:\d{2}/g,
  resultsUrl: /\/flights\//,
};

export const expected = {
  timesPerFlight: 2, 
};

export const timeouts = {
  searchNavigation: 30_000,
};
