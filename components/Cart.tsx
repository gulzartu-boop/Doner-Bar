
import React from 'react';
import { CartItem, OrderDetails } from '../types';
import { X, Minus, Plus, Trash2, MapPin, Truck } from 'lucide-react';
import { Language, translations } from '../translations';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onOrder: (details: OrderDetails) => void;
  lang: Language;
}

const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onOrder,
  lang
}) => {
  const t = translations[lang].cart;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = total > 0 ? (total > 500 ? 0 : 50) : 0;

  const [details, setDetails] = React.useState<OrderDetails>({
    containerNumber: '',
    rowNumber: '',
    phoneNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOrder(details);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-stone-100 flex justify-between items-center">
          <h2 className="text-2xl font-bebas text-stone-900">{t.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-400">
              <Truck size={64} strokeWidth={1} className="mb-4 opacity-20" />
              <p className="text-lg">{t.empty}</p>
              <button onClick={onClose} className="mt-4 text-red-600 font-bold underline">{t.findFood}</button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-stone-800">{item.name}</h4>
                    <p className="text-stone-500 text-sm">{item.price} с</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-stone-200 rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 hover:bg-stone-50 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 hover:bg-stone-50 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-stone-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="font-bold text-stone-900">
                    {item.price * item.quantity} с
                  </div>
                </div>
              ))}

              <div className="border-t border-stone-100 pt-6 mt-8">
                <h3 className="text-lg font-bebas mb-4 flex items-center gap-2">
                  <MapPin size={20} className="text-red-600" />
                  {t.deliveryDetails}
                </h3>
                <form id="order-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">{t.row}</label>
                      <input 
                        required
                        type="text" 
                        value={details.rowNumber}
                        onChange={e => setDetails({...details, rowNumber: e.target.value})}
                        placeholder="e.g. 15"
                        className="w-full mt-1 px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-red-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">{t.container}</label>
                      <input 
                        required
                        type="text" 
                        value={details.containerNumber}
                        onChange={e => setDetails({...details, containerNumber: e.target.value})}
                        placeholder="e.g. 104"
                        className="w-full mt-1 px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-red-500 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">{t.phone}</label>
                    <input 
                      required
                      type="tel" 
                      value={details.phoneNumber}
                      onChange={e => setDetails({...details, phoneNumber: e.target.value})}
                      placeholder="+996 777 000 000"
                      className="w-full mt-1 px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-stone-100 space-y-4">
            <div className="flex justify-between text-stone-500">
              <span>{t.subtotal}</span>
              <span>{total} с</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>{t.deliveryFee}</span>
              <span>{deliveryFee === 0 ? t.free : `${deliveryFee} с`}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-stone-900 pt-2 border-t border-dashed border-stone-200">
              <span>{t.total}</span>
              <span>{total + deliveryFee} с</span>
            </div>
            <button 
              form="order-form"
              type="submit"
              className="w-full py-4 bg-red-600 text-white font-bold rounded-2xl shadow-xl hover:bg-red-700 transition-all flex items-center justify-center gap-2 text-lg mt-4 active:scale-95"
            >
              {t.placeOrder} <Truck size={20} />
            </button>
            <p className="text-[10px] text-center text-stone-400">
              {t.paymentNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
