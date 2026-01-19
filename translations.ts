
export type Language = 'ru' | 'kg';

export const translations = {
  ru: {
    nav: {
      menu: 'Меню',
      delivery: 'Доставка',
      about: 'О нас',
      reviews: 'Отзывы',
      phone: 'Позвонить',
      orderOnline: 'Заказать онлайн'
    },
    hero: {
      title: 'DONER BAR',
      subtitle: 'Самый сочный вкус на Дордое',
      orderNow: 'Заказать онлайн',
      call: 'Позвонить'
    },
    menu: {
      title: 'Наше Меню',
      order: 'В корзину',
      ingredients: 'Состав:',
      categories: {
        All: 'Все',
        Burgers: 'Бургеры',
        HotDogs: 'Гриль',
        Snacks: 'Закуски',
        Drinks: 'Напитки'
      }
    },
    cart: {
      title: 'Ваша корзина',
      empty: 'Корзина пуста',
      findFood: 'К меню',
      total: 'Итого',
      subtotal: 'Сумма',
      deliveryFee: 'Доставка',
      free: 'Бесплатно',
      placeOrder: 'Оформить заказ',
      deliveryDetails: 'Детали доставки',
      row: 'Ряд',
      container: 'Контейнер',
      phone: 'Телефон',
      paymentNote: 'Оплата при получении (наличные/Mbank)'
    },
    assistant: {
      title: 'AI Шеф Дордоя',
      welcome: 'Привет! Я помогу выбрать самый вкусный перекус. Что ты любишь?',
      loading: 'Думаю над рецептом...',
      placeholder: 'Напр: хочу что-то острое...',
      example: 'Попробуй спросить: "Что посоветуешь к чаю?"',
    },
    success: {
      title: 'Заказ принят!',
      subtitle: 'Приготовим за 10 минут.'
    }
  },
  kg: {
    nav: {
      menu: 'Меню',
      delivery: 'Жеткирүү',
      about: 'Биз жөнүндө',
      reviews: 'Пикирлер',
      phone: 'Чалуу',
      orderOnline: 'Онлайн заказ'
    },
    hero: {
      title: 'DONER BAR',
      subtitle: 'Дордойдун эң ширелүү даамы',
      orderNow: 'Онлайн заказ',
      call: 'Чалуу'
    },
    menu: {
      title: 'Биздин Меню',
      order: 'Себетке',
      ingredients: 'Курамы:',
      categories: {
        All: 'Баары',
        Burgers: 'Бургерлер',
        HotDogs: 'Гриль',
        Snacks: 'Закускалар',
        Drinks: 'Суусундуктар'
      }
    },
    cart: {
      title: 'Сиздин корзинаңыз',
      empty: 'Корзина бош',
      findFood: 'Менюга',
      total: 'Жалпы',
      subtotal: 'Сумма',
      deliveryFee: 'Жеткирүү',
      free: 'Акысыз',
      placeOrder: 'Заказ кылуу',
      deliveryDetails: 'Жеткирүү маалыматы',
      row: 'Катар',
      container: 'Контейнер',
      phone: 'Телефон',
      paymentNote: 'Төлөм алганда (накталай/Mbank)'
    },
    assistant: {
      title: 'AI Дордой Шефи',
      welcome: 'Салам! Эң даамдуу тамакты тандоого жардам берем. Эмнени жакшы көрөсүз?',
      loading: 'Ойлонуп жатам...',
      placeholder: 'Мисалы: ачуу бир нерсе каалайм...',
      example: 'Сурап көрүңүз: "Чайга эмне сунуштайсыз?"',
    },
    success: {
      title: 'Заказ кабыл алынды!',
      subtitle: '10 мүнөттө даяр болот.'
    }
  }
};
