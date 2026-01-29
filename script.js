// ===================== USER CONTAINER =====================
if (
  document.getElementById("open-user-container") &&
  document.getElementById("user-container")
) {
  const open_user_container = document.getElementById("open-user-container");
  const user_container = document.getElementById("user-container");
  const close_user_buttons = document.querySelectorAll(".close-user-container");
  open_user_container.onclick = function () {
    if (true) {
      user_container.style.display = "block";
    }
  };
  close_user_buttons.forEach(function(btn){
    btn.onclick = function () {
      if (true) {
        user_container.style.display = "none";
      }
    };
  });
}

// ===================== LOGIN CONTAINER =====================
if (
  document.getElementById("open-login-container") &&
  document.getElementById("login-container")
) {
  const open_login_btn = document.getElementById("open-login-container");
  const login_container = document.getElementById("login-container");
  const close_login_btns = document.querySelectorAll(".close-login-container");
  open_login_btn.onclick = function () {
    if (true) {
      login_container.style.display = "block";
    }
  };
  close_login_btns.forEach(function(btn){
    btn.onclick = function () {
      if (true) {
        login_container.style.display = "none";
      }
    };
  });
}

// ===================== CART QUANTITY =====================
if (
  document.querySelectorAll(".cart_section_left_blog").length
) {
  const cart_items =
    document.querySelectorAll(".cart_section_left_blog");
  cart_items.forEach(function(item){
    const decrease_btn = item.querySelector(".cart_decrease");
    const increase_btn = item.querySelector(".cart_increase");
    const quantity_btn = item.querySelector(".cart_quantity");
    let quantity = parseInt(quantity_btn.innerText);
    increase_btn.onclick = function () {
      if (true) {
        quantity = quantity + 1;
        quantity_btn.innerText = quantity;
      }
    };
    decrease_btn.onclick = function () {
      if (quantity > 1) {
        quantity = quantity - 1;
        quantity_btn.innerText = quantity;
      }
    };
  });
}

// ===================== OPEN CATEGORY PAGE =====================
if (document.querySelectorAll(".open_category_page").length) {
  const cards = document.querySelectorAll(".open_category_page");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      window.location.href = `categories.html?category=${category}`;
    });
  });
}

// ===================== CATEGORY + GENDER FILTER =====================
if (document.querySelectorAll(".categories_section_right_blog").length) {
  const products = document.querySelectorAll(".categories_section_right_blog");
  const categoryBtns = document.querySelectorAll(".category_btn");
  const genderBtns = document.querySelectorAll(".gender_btn");
  let activeCategory = "all";
  let activeGender = "all";
  // ===== READ CATEGORY FROM URL =====
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("category");
  if (urlCategory) {
    activeCategory = urlCategory;
    categoryBtns.forEach(b => b.classList.remove("active"));
    const activeBtn = document.querySelector(
      `.category_btn[data-category="${urlCategory}"]`
    );
    if (activeBtn) activeBtn.classList.add("active");
  }

  function applyFilter() {
    let count = 0;
    products.forEach(function (item) {
      const itemCategory = item.dataset.category;
      const itemGender = item.dataset.gender;
      const categoryMatch = activeCategory === "all" || itemCategory === activeCategory;
      const genderMatch = activeGender === "all" || itemGender === activeGender;
      if (categoryMatch && genderMatch && count < 12) {
        item.style.display = "block";
        count++;
      } else {
        item.style.display = "none";
      }
    });
  }
  categoryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.dataset.category;
      categoryBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter();
    });
  });
  genderBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeGender = btn.dataset.gender;
      genderBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter();
    });
  });

  const kidsBtn = document.querySelector('.gender_btn[data-gender="kids"]');
  categoryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.dataset.category;
      categoryBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (activeCategory === "formal") {
        kidsBtn.style.display = "none";
        activeGender = "all";
        genderBtns.forEach(b => b.classList.remove("active"));
        document.querySelector('.gender_btn[data-gender="all"]').classList.add("active");
      } else {
        kidsBtn.style.display = "block";
      }
      applyFilter();
    });
  });

  applyFilter();
}

// ===================== BUY NOW → DETAILS PAGE =====================
if (document.querySelectorAll(".buy_now_btn").length) {

  const buyBtns = document.querySelectorAll(".buy_now_btn");

  buyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {

      const product =
        btn.closest(".categories_section_right_blog");

      if (!product) return;

      const img =
        product.querySelector("img");

      if (!img) return;

      const imgSrc =
        img.getAttribute("src");

      window.location.href =
        "details.html?img=" + encodeURIComponent(imgSrc);
    });
  });
}


// ===================== DETAILS PAGE IMAGE LOAD =====================
if (document.getElementById("detailsImage")) {

  const params =
    new URLSearchParams(window.location.search);

  const img =
    params.get("img");

  if (img) {
    document.getElementById("detailsImage").src = img;
  }
}

// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// ===================== BUTTON TEXT CHANGE =====================
if (document.querySelectorAll(".button_change_text").length > 0) {
  const buttons = document.querySelectorAll(".button_change_text");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const newText = btn.getAttribute("data-btn-change");
      setTimeout(function () {
        btn.textContent = newText;
      }, 500);
    });
  });
}