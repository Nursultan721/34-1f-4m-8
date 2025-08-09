const form = document.getElementById("uploadForm");
const productsContainer = document.getElementById("products");

// Загружаем список товаров
async function loadProducts() {
  productsContainer.innerHTML = "";
  try {
    const res = await fetch("http://localhost:8000/products");
    const products = await res.json();

    products.forEach(product => {
      const div = document.createElement("div");
      div.innerHTML = `
        <img src="${product.image}" alt="${product.title}" width="150"><br>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <strong>${product.price} ₽</strong><br>
        <button data-id="${product.id}">Удалить</button>
      `;

      // Обработка удаления
      div.querySelector("button").addEventListener("click", async () => {
        await fetch(`http://localhost:8000/products/${product.id}`, { method: "DELETE" });
        div.remove(); // убираем из DOM
      });

      productsContainer.appendChild(div);
    });
  } catch (err) {
    console.error("Ошибка при загрузке товаров", err);
  }
}

// Отправляем новый товар
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  try {
    const res = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: formData
    });

    if (res.ok) {
      form.reset();
      loadProducts();
    } else {
      alert("Ошибка при отправке");
    }
  } catch (err) {
    console.error("Ошибка при добавлении товара", err);
  }
});

// Первая загрузка
loadProducts();
