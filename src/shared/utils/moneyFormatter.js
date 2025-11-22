function moneyFormatter(money) {
    let amount = money ? +money : 0;
    return new Intl.NumberFormat("ar-IQ-u-nu-latn", {
      style: "currency",
      currency: "IQD",
      currencyDisplay: "symbol"
    }).format(amount);
  }
  
  export { moneyFormatter };
  