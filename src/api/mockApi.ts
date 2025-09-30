// Мок API для работы с заказами
export interface Order {
  id: string;
  title: string;
  city: string;
  deadline: string;
  paymentType: string;
  weight: number;
  description: string;
  features: string[];
  isAdvance: boolean;
  isDesign: boolean;
  isB2B: boolean;
  createdAt: string;
  updatedAt: string;
}

// Мок данные для демонстрации
const mockOrders: Order[] = [
  {
    id: '1',
    title: 'Полное название заказа',
    city: 'Москва',
    deadline: '2025-06-04',
    paymentType: 'Материал',
    weight: 200,
    description: 'Необходимо создать фирменный стиль компании — полностью новый или на основе существующих наработок, логотипа, цветовых предпочтений или корпоративных материалов. Стиль должен отражать позиционирование бренда и включать все необходимые элементы: логотип, цветовую палитру, типографику, паттерны и макеты основных носителей с учётом специфики отрасли.',
    features: ['Дизайн', 'B2B'],
    isAdvance: true,
    isDesign: true,
    isB2B: true,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  }
];

// Имитация задержки сети
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MockApi {
  static async getOrderById(id: string): Promise<Order | null> {
    await delay(300); // Имитация запроса к серверу

    const order = mockOrders.find(order => order.id === id);
    if (!order) {
      throw new Error(`Заказ с ID ${id} не найден`);
    }

    return { ...order }; // Возвращаем копию
  }

  static async updateOrder(id: string, updates: Partial<Order>): Promise<Order> {
    await delay(500);

    const orderIndex = mockOrders.findIndex(order => order.id === id);
    if (orderIndex === -1) {
      throw new Error(`Заказ с ID ${id} не найден`);
    }

    const updatedOrder: Order = {
      ...mockOrders[orderIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    mockOrders[orderIndex] = updatedOrder;
    return { ...updatedOrder };
  }

  static async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    await delay(400);

    const newOrder: Order = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...orderData
    };

    mockOrders.push(newOrder);
    return { ...newOrder };
  }
}
