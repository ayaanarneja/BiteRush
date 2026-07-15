import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  // Utilizing an Object/Map hybrid configuration for O(1) lookups and updates
  const itemsMap = ref(JSON.parse(localStorage.getItem('biterush-cart') || '{}'));

  const items = computed(() => {
    return Object.values(itemsMap.value);
  });

  const cartCount = computed(() => {
    return Object.values(itemsMap.value).reduce((sum, item) => sum + item.quantity, 0);
  });

  const subtotal = computed(() => {
    return Object.values(itemsMap.value).reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  const deliveryFee = computed(() => {
    return subtotal.value > 0 ? 3.99 : 0.00;
  });

  const taxes = computed(() => {
    return subtotal.value * 0.08; // 8% average tax
  });

  const total = computed(() => {
    return subtotal.value + deliveryFee.value + taxes.value;
  });

  function saveToLocalStorage() {
    localStorage.setItem('biterush-cart', JSON.stringify(itemsMap.value));
  }

  function addToCart(foodItem, restaurantId, restaurantName) {
    const key = `${restaurantId}-${foodItem.id}`;
    
    if (itemsMap.value[key]) {
      itemsMap.value[key].quantity += 1;
    } else {
      itemsMap.value[key] = {
        key,
        id: foodItem.id,
        name: foodItem.name,
        price: foodItem.price,
        image: foodItem.image,
        description: foodItem.description,
        restaurantId,
        restaurantName,
        quantity: 1
      };
    }
    saveToLocalStorage();
  }

  function updateQuantity(key, quantity) {
    if (!itemsMap.value[key]) return;
    
    if (quantity <= 0) {
      delete itemsMap.value[key];
    } else {
      itemsMap.value[key].quantity = quantity;
    }
    saveToLocalStorage();
  }

  function removeFromCart(key) {
    if (itemsMap.value[key]) {
      delete itemsMap.value[key];
      saveToLocalStorage();
    }
  }

  function clearCart() {
    itemsMap.value = {};
    saveToLocalStorage();
  }

  return {
    itemsMap,
    items,
    cartCount,
    subtotal,
    deliveryFee,
    taxes,
    total,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  };
});