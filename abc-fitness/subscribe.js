// subscribe.js
function subscribeEmail(email) {
  let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
  subscribers.push(email);
  localStorage.setItem('subscribers', JSON.stringify(subscribers));
}