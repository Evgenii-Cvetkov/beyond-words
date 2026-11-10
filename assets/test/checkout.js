const get = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const product = params.get('product');
const fromTest = params.get('from') === 'test';
const courseNames = {
  course: 'Онлайн-марафон для начинающих',
  beginner: 'Марафон Beginner',
  elementary: 'Марафон Elementary'
};
const coursePlans = [
  { key: 'self', label: 'Самостоятельно', price: '5 000 ₽' },
  { key: 'mentor', label: 'С куратором', price: '7 000 ₽' }
];
const clubPlans = [
  { key: '1', label: '1 встреча', price: '1 000 ₽' },
  { key: '4', label: '4 встречи', price: '3 500 ₽' },
  { key: '8', label: '8 встреч', price: '6 000 ₽' }
];

let order;
if (Object.hasOwn(courseNames, product)) {
  order = { title: courseNames[product], plans: coursePlans, anchor: 'course', next: 'После реальной оплаты откроется доступ к материалам курса.' };
} else if (['a2', 'b1', 'b2'].includes(product)) {
  const level = product.toUpperCase();
  const amount = product === 'b2' ? '16 000' : '12 000';
  order = { title: `Группа ${level}`, plans: [{ key: product, label: `Уровень ${level}`, price: `от ${amount} ₽ / мес.` }], anchor: 'groups', next: 'После реальной оплаты школа свяжется с вами для короткого собеседования. На созвоне преподаватель уточнит ваш уровень и подберёт конкретную группу.' };
} else if (product === 'clubs') {
  order = { title: 'Разговорный клуб', plans: clubPlans, anchor: 'clubs', next: 'Выберите пакет встреч.' };
}

if (order) {
  get('empty-order').hidden = true;
  get('order').hidden = false;
  get('order-title').textContent = order.title;
  get('order-next').textContent = order.next;
  get('order-back').href = fromTest ? 'test.html' : `./#${order.anchor}`;
  get('order-back').textContent = fromTest ? 'Вернуться к результату' : 'Вернуться к форматам';
  const questionParams = new URLSearchParams({ question: product });
  if (fromTest) questionParams.set('from', 'test');
  get('order-question').href = `./?${questionParams}#apply`;
  const plans = order.plans;
  let selected = plans.find(plan => plan.key === params.get('plan')) ?? plans[0];
  const showPrice = () => {
    get('order-price').textContent = selected.price;
    get('order-summary').textContent = selected.label;
  };
  if (plans.length > 1) {
    get('order-options').hidden = false;
    for (const plan of plans) {
      const label = document.createElement('label');
      label.className = 'choice';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'plan';
      radio.checked = plan === selected;
      radio.addEventListener('change', () => {
        selected = plan;
        showPrice();
        const url = new URL(location.href);
        url.searchParams.set('plan', plan.key);
        history.replaceState(null, '', url);
      });
      const text = document.createElement('span');
      text.textContent = `${plan.label} — ${plan.price}`;
      label.append(radio, text);
      get('plan-choices').append(label);
    }
  }
  showPrice();
  get('simulate').addEventListener('click', () => {
    get('confirmation').hidden = false;
    get('simulate').hidden = true;
    get('order-options').disabled = true;
    get('confirmation').focus();
  });
}
