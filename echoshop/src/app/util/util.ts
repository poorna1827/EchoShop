import { Basket } from "../models/basket";

export function currencyFormat(amount: number) {
    let currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD'}).format(amount);
    return currency;
  }


  interface Productdetails {
    pId: string
    name: string
    price: number
    quantity: number
  }

  interface Paymentdetails {
    creditCardNumber: string
    cvv: string
    expiryYear: string
    nameOnCard: string
  }

  export function orderFormat(basket : Basket|null,addressDetails:any ,cardNumber:string,cvv:string,expiryYear:string,nameOnCard:string){

    const array: Productdetails[] = basket!.items.map(({ pId, name, price,quantity}) => ({pId, name, price,quantity}));

    const address: string = Object.values(addressDetails).join(',    ');

    const payment: Paymentdetails = {
      creditCardNumber: cardNumber,
      cvv: cvv,
      expiryYear: expiryYear,
      nameOnCard: nameOnCard
    };

    return ({Address:address,Orders:array,Payment:payment})

  }