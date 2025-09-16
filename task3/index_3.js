function maskCard(cardNumber, maskChar = "X") {
    const start = cardNumber.slice(0, 6);
    const end = cardNumber.slice(-4);
    const maskLength = cardNumber.length - 10;
    const mask = maskChar.repeat(maskLength);
    return start + mask + end;
}
console.log(maskCard("4815154823541789"));     
console.log(maskCard("4815154823541789", "*"));


