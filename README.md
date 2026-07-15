# BiteRush — Elite Food Delivery SaaS Web Application

BiteRush is a modern, high-performance, responsive food delivery storefront UI engineered with **Vue 3 (Composition API)**, **Vuetify 3 (Material Design)**, and **Pinia 2** state orchestration.

---

## Technical Features
* **Theme Switching Engine:** Complete light and dark mode integration persisted in LocalStorage.
* **Refined Cart Engine:** Built utilizing a high-efficiency key-lookup architecture mapping items dynamically.
* **Synchronized Filters:** Category searching, cuisine chipping, and responsive order-by options synced across routes.
* **LIFO Browsing Tracker:** Tracking users' history stack for continuous discovery patterns.
* **Sophisticated Responsive Design:** Custom-tailored touch layouts targeting modern tablets and smartphones.

---

## Complex Data Structure Architecture

### 1. Restaurant List Array Matrix (Array of Objects)
* **Design Choice:** Arrays provide efficient linear iteration matching modern layout mapping requirements perfectly.
* **Where It Is Used:** Standard restaurant catalogs, route filtering pipelines, and main menu rendering loops.
* **Computational Time Complexity:**
  * **Search Filtering:** $O(n)$ where $n$ represents total database record scale.
  * **Cuisine Segregation:** $O(n)$ linear sweep.
  * **Rating/Time Sorts:** $O(n \log n)$ leveraging JavaScript's adaptive sorting algorithm (Timsort).

### 2. High-Speed Cart Dictionary Mapping (Object-Based Hash Map)
* **Design Choice:** Instead of processing nested arrays which require $O(n)$ operations to update item counts or check duplicates, BiteRush implements an object mapping hash layout using restaurant and dish compound keys.
* **Where It Is Used:** Primary Pinia cart store (`src/stores/cart.js`).
* **Computational Time Complexity:**
  * **Adding New Item:** $O(1)$ flat lookup.
  * **Quantity Adjustments:** $O(1)$ instant execution.
  * **Dynamic Removal:** $O(1)$ key deletion.

### 3. Recently Viewed Restaurant History Stack (LIFO Stack Concept)
* **Design Choice:** Keeping track of navigation history where users can quickly review their five most recently viewed pages using Last-In, First-Out layout rules.
* **Where It Is Used:** Pinia browsing store (`src/stores/recentlyViewed.js`) and the custom view tracker component.
* **Computational Time Complexity:**
  * **Push Item:** $O(1)$ array manipulation operations.
  * **Rendering List:** $O(1)$ since stack size limits are strictly capped at 5 records maximum.

---

## Comprehensive Complexity Matrix

| Operation | Data Structure | Time Complexity |
| :--- | :--- | :--- |
| **Restaurant Search** | Array of Objects | $O(n)$ |
| **Category Filter** | Array of Objects | $O(n)$ |
| **Restaurant Sorting** | Array of Objects | $O(n \log n)$ |
| **Cart Lookup** | Object/Hash Map | $O(1)$ |
| **Cart Update** | Object/Hash Map | $O(1)$ |
| **Recently Viewed Push** | Stack | $O(1)$ |

---

## Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the Repository:**
   ```bash
   cd biterush