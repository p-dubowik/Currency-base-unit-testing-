export const convertPLNToUSD = (PLN) => {

  const PLNtoUSD = PLN / 3.5;
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  });

  if(typeof PLN == 'string' || PLN == null){
    return NaN;
  }

  if(typeof PLN !== 'number' || isNaN(PLN)){
    return 'Error';
  } else if(PLN < 0){
    return '$0.00';
  }

  return formatter.format(PLNtoUSD).replace(/\u00a0/g, ' ');
}