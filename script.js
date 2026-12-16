function orderCoffee(name, price) {

const phone = "77785261939";
const message = `Сәлеметсіз бе! ${name} кофесіне тапсырыс бергім келеді. Бағасы: ${price} ₸`;
const link = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
window.location.href = link;

}