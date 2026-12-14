const menuRow = document.querySelector("#menu .row");
const productCards = menuRow.querySelectorAll(".col");

const orderForm = document.querySelector("#orderForm");
const customerName = document.querySelector("#customerName");
const emailInput = document.querySelector("#email");
const nameMsg = document.querySelector("#nameMsg");
const emailMsg = document.querySelector("#emailMsg");
const deliveryMsg = document.querySelector("#deliveryMsg");
const deliveryOptions = document.querySelectorAll("input[name='delivery']");
const oldMeal = document.querySelector("#meal");

const products = [];

for (let i = 0; i < productCards.length; i++) {
  const card = productCards[i];

  const name = card.querySelector("img").alt;
  const priceText = card.querySelector(".text-success").textContent;
  const price = parseFloat(priceText);

  const product = {
    id: i,
    name: name,
    price: price,
    category: i < 5 ? "meal" : "drink",
    card: card,
  };

  products.push(product);
}

const filterArea = document.createElement("div");

filterArea.className = "text-center mb-4";

filterArea.innerHTML = `
    <button class="btn btn-success m-1" id="allBtn">الكل</button>
    <button class="btn btn-outline-success m-1" id="mealBtn">الوجبات</button>
    <button class="btn btn-outline-success m-1" id="drinkBtn">المشروبات</button>
`;

menuRow.parentElement.insertBefore(filterArea, menuRow);

const filterProducts = (category) => {
  const result =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  for (let i = 0; i < products.length; i++) {
    products[i].card.style.display = "none";
  }

  for (let i = 0; i < result.length; i++) {
    result[i].card.style.display = "";
  }
};

document.querySelector("#allBtn").addEventListener("click", () => {
  filterProducts("all");
});

document.querySelector("#mealBtn").addEventListener("click", () => {
  filterProducts("meal");
});

document.querySelector("#drinkBtn").addEventListener("click", () => {
  filterProducts("drink");
});

const oldMealContainer = oldMeal.parentElement;
orderForm.removeChild(oldMealContainer);

const cartArea = document.createElement("div");

cartArea.className = "mb-3";

cartArea.innerHTML = `
    <h5>سلة الطلبات</h5>
    <div id="cartItems"></div>
    <p class="fw-bold mt-2">
        الإجمالي: <span id="cartTotal">0</span> ريال
    </p>
`;

const submitButton = orderForm.querySelector("button[type='submit']");

orderForm.insertBefore(cartArea, submitButton);

const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");

const cart = [];

function addToCart(product) {
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }

  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];

    const row = document.createElement("div");

    row.className = "d-flex justify-content-between align-items-center mb-2";

    row.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <button class="btn btn-sm btn-danger">حذف</button>
        `;

    const deleteButton = row.querySelector("button");

    const deleteItem = function () {
      for (let j = 0; j < cart.length; j++) {
        if (cart[j].id === item.id) {
          cart.splice(j, 1);
          break;
        }
      }

      deleteButton.removeEventListener("click", deleteItem);

      renderCart();
    };

    deleteButton.addEventListener("click", deleteItem);

    cartItems.appendChild(row);
  }

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  cartTotal.textContent = total.toFixed(2);
}

for (let i = 0; i < products.length; i++) {
  const addButton = products[i].card.querySelector("a.btn");

  addButton.addEventListener("click", function (event) {
    event.preventDefault();

    addToCart(products[i]);
  });
}

// ---------- أحداث الفورم ----------

// حدث input: يطلع ترحيب وقت ما نكتب الاسم
const showNameMessage = () => {
  if (customerName.value.trim() === "") {
    nameMsg.textContent = "";
  } else {
    nameMsg.textContent = "أهلاً " + customerName.value;
  }
};

customerName.addEventListener("input", showNameMessage);

// حدث blur: يتأكد من الإيميل لما نطلع من الحقل
const checkEmail = () => {
  if (emailInput.value.includes("@") && emailInput.value.includes(".")) {
    emailMsg.className = "text-success";
    emailMsg.textContent = "الإيميل صحيح";
  } else {
    emailMsg.className = "text-danger";
    emailMsg.textContent = "اكتب إيميل صحيح";
  }
};

emailInput.addEventListener("blur", checkEmail);

// حدث focus: يمسح الرسالة لما نرجع للحقل
emailInput.addEventListener("focus", () => {
  emailMsg.textContent = "";
});

// حدث change: يطلع الخيار المختار (توصيل / استلام)
for (let i = 0; i < deliveryOptions.length; i++) {
  deliveryOptions[i].addEventListener("change", function () {
    deliveryMsg.textContent = "اخترت: " + deliveryOptions[i].value;
  });
}

// حدث submit
orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (
    customerName.value.trim() === "" ||
    emailInput.value.trim() === "" ||
    cart.length === 0
  ) {
    alert("اكتب اسمك وإيميلك وأضف منتجاً واحداً على الأقل.");

    return;
  }

  const delivery = document.querySelector(
    "input[name='delivery']:checked",
  ).value;

  const orderDetails = cart.map((item) => {
    return item.name + " × " + item.quantity;
  });

  const message =
    "شكراً " +
    customerName.value +
    "، طلبك: " +
    orderDetails.join("، ") +
    " | " +
    delivery +
    " | الإجمالي: " +
    cartTotal.textContent +
    " ريال";

  alert(message);

  cart.length = 0;

  renderCart();

  orderForm.reset();

  nameMsg.textContent = "";
  emailMsg.textContent = "";
  deliveryMsg.textContent = "";
});

//  GitHub API 

const githubArea = document.createElement("div");

githubArea.className = "container py-4";

githubArea.innerHTML = `
    <h3>معلومات GitHub</h3>
    <p id="loadingMsg">جاري تحميل المعلومات...</p>
    <div id="githubInfo"></div>
`;

document.querySelector("main").appendChild(githubArea);

//   حق معلومات حساب من gitHub
//

const members = [
  {
    name: "Abdullah Hussain Alnazal",
    id: "224001032",
    username: "lordx-454",
  },
  {
    name: "Alzubayr Albakheet",
    id: "224001733",
    username: "lordx-454", // هنا تكتب  اليوزر حق الجيت هوب مكان يوزري
  },
  {
    name: "Abdulmonem Abdullah ",
    id: "224040995",
    username: "lordx-454", //هنا تكتب  اليوزر حق الجيت هوب مكان يوزري
  },
  {
    name: "Mahdi Almohammedsaleh",
    id: "223012039",
    username: "lordx-454", //هنا تكتب  اليوزر حق الجيت هوب مكان اليوزر حقي
  },
];

function getGithubUser(username) {
  return fetch("https://api.github.com/users/" + username).then((response) =>
    response.json(),
  );
}

async function showGithubUser() {
  const githubInfo = document.querySelector("#githubInfo");
  const loadingMsg = document.querySelector("#loadingMsg");

  for (let i = 0; i < members.length; i++) {
    const memberInfo = document.createElement("div");

    memberInfo.className = "d-flex align-items-center mb-3";

    const user = await getGithubUser(members[i].username);

    if (user.message) {
      memberInfo.textContent = members[i].name + " | المستخدم غير موجود";
      githubInfo.appendChild(memberInfo);
      continue;
    }

    const avatar = document.createElement("img");
    avatar.src = user.avatar_url;
    avatar.alt = user.login;
    avatar.width = 60;
    avatar.height = 60;
    avatar.className = "rounded-circle ms-3";

    const text = document.createElement("p");
    text.className = "mb-0";
    text.textContent =
      "الاسم: " +
      members[i].name +
      " | الرقم الجامعي: " +
      members[i].id +
      " | GitHub: " +
      user.login +
      " | الإيميل: " +
      (user.email ? user.email : "غير متوفر");

    memberInfo.appendChild(avatar);
    memberInfo.appendChild(text);
    githubInfo.appendChild(memberInfo);
  }

  loadingMsg.remove();
}

showGithubUser();