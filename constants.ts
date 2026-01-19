
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // БУРГЕРЫ (ГОВЯДИНА)
  {
    id: 'b0',
    name: 'Гамбургер',
    description: '100% говяжья котлета, фирменный соус, лист салата, красный лук и маринованные огурцы',
    price: 239,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'b1',
    name: 'Чизбургер',
    description: 'Сочная говяжья котлета (1 шт), нежный сыр чеддер, горчичный соус, томаты и красный лук.',
    price: 259,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'b2',
    name: 'Двойной чизбургер',
    description: 'Две мощные 100% говяжьи котлеты, двойной чеддер, фирменный соус и свежие овощи.',
    price: 339,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'b3',
    name: 'Бургер Тарантино',
    description: 'Легендарный вкус: сочная котлета, острый халапеньо, хрустящий бекон и секретный соус "Криминальное чтиво".',
    price: 439,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },

  // КУРИНЫЕ БУРГЕРЫ
  {
    id: 'cb1',
    name: 'Куриный гамбургер',
    description: 'Сытная куриная котлета, фирменный соус, лист салата, красный лук и маринованные огурцы',
    price: 219,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
    isPopular: false
  },
  {
    id: 'cb2',
    name: 'Куриный чизбургер',
    description: 'Сытная куриная котлета, сыр чеддер, фирменный и горчичный соус, лист салата, красный лук и маринованные огурцы',
    price: 239,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c196b89d2?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },

  // ГРИЛЬ
  {
    id: 'h1',
    name: 'Азиатский',
    description: 'Сочная сосиска на гриле, корейская морковь, фирменный соус и кунжут.',
    price: 149,
    category: 'HotDogs',
    image: 'https://images.unsplash.com/photo-1541232399669-e34742e87301?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'h2',
    name: 'Мексиканский',
    description: 'Пикантная сосиска, соус чили, горчица и хрустящий лук.',
    price: 159,
    category: 'HotDogs',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'h3',
    name: 'Мексиканский (Двойной)',
    description: 'Две сосиски гриль, двойная порция соуса и максимум остроты.',
    price: 219,
    category: 'HotDogs',
    image: 'https://images.unsplash.com/photo-1585238341267-1cfec2046a55?auto=format&fit=crop&q=80&w=800'
  },

  // ЗАКУСКИ
  {
    id: 's1',
    name: 'Картофель Фри',
    description: 'Золотистый и хрустящий картофель.',
    price: 120,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 's2',
    name: 'Наггетсы',
    description: '6 штук сочного куриного филе.',
    price: 180,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600'
  },

  // НАПИТКИ
  {
    id: 'd1',
    name: 'Coca-Cola 0.5л',
    description: 'Освежающая газировка.',
    price: 80,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd2',
    name: 'Айран Домашний',
    description: 'Натуральный и холодный.',
    price: 60,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1634005116341-36b1d4734893?auto=format&fit=crop&q=80&w=600'
  }
];
