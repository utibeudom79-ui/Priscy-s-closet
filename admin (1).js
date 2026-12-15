/* admin.js: the owner's dashboard. It only loads when she opens the dashboard. */

const CLOUDINARY = {
  cloudName: "pjokqgcs",
  uploadPreset: "priscys_unsigned" // ← change this if your preset has a different name
};

const MAX_TOP_PICKS = 6;
const MAX_PHOTOS = 6;

const EDIT_ICON = "M4 20h4l10-10-4-4L4 16v4zM13 7l4 4";
const CLOSE_ICON = "M6 6l12 12M18 6L6 18";

// the products already in your store (used by the Import button)

// her categories (saved to Firebase the first time you open "Rename categories")
const DEFAULT_CATEGORIES = [
  ["plain-basic-tops", "Plain Basic Tops"],
  ["striped-shirts", "Striped Shirts"],
  ["sweatshirts", "Sweatshirts"],
  ["ring-halter-neck-tops", "Ring Halter Neck Tops"],
  ["woolen-tops", "Woolen Tops"],
  ["collar-neck-basic-tops", "Collar Neck Basic Tops"],
  ["tank-tops", "Tank Tops"],
  ["long-sleeve-basic-tops", "Long Sleeve Basic Tops"],
  ["basic-crop-shirts", "Basic Crop Shirts"]
];

// the 50 products (category, name, how many, description)
const IMPORT_PLAN = [
  ["plain-basic-tops", "Plain Basic Top", 7, "A simple plain top that goes with everything. Easy to dress up or down."],
  ["striped-shirts", "Striped Shirt", 7, "A classic striped shirt for a neat, put-together look."],
  ["sweatshirts", "Sweatshirt", 8, "A cosy sweatshirt for relaxed days and cooler weather."],
  ["ring-halter-neck-tops", "Ring Halter Neck Top", 4, "A halter neck top with a ring detail at the neck."],
  ["woolen-tops", "Woolen Top", 7, "A warm woolen top for cooler days."],
  ["collar-neck-basic-tops", "Collar Neck Basic Top", 4, "A basic top with a neat collar neckline."],
  ["tank-tops", "Tank Top", 5, "A light sleeveless tank top for warm days and easy layering."],
  ["long-sleeve-basic-tops", "Long Sleeve Basic Top", 4, "A simple long sleeve top that is easy to wear every day."],
  ["basic-crop-shirts", "Basic Crop Shirt", 4, "A basic cropped shirt that pairs well with high-waisted bottoms."]
];

const SAMPLE_IMPORT = IMPORT_PLAN.flatMap(([category, label, count, description]) =>
  Array.from({ length: count }, (_, i) => ({
    name: `${label} ${i + 1}`,
    price: 0,
    oldPrice: null,
    category,
    description,
    topPick: false
  }))
);


const OLD_SAMPLE_IMPORT = [
  ["Basic Ribbed Tee", 7500, 8000, "basic-tops", true],
  ["Classic Crop Top", 6500, null, "crop-tops", true],
  ["Corporate Shirt", 12000, 13500, "corporate-wears", true],
  ["Puff Sleeve Top", 9000, null, "sleeves", true],
  ["Girls Casual Tee", 5500, 6000, "girls-tops", true],
  ["Everyday Tank Top", 4800, null, "tops", true],
  ["Everyday Cotton Tee", 6000, null, "basic-tops", false],
  ["Soft Knit Tee", 7000, 7500, "basic-tops", false],
  ["Classic White Tee", 5500, null, "basic-tops", false],
  ["Relaxed Basic Tee", 6500, null, "basic-tops", false],
  ["Ribbed Crop Tee", 5800, null, "crop-tops", false],
  ["Fitted Crop Top", 6200, 7000, "crop-tops", false],
  ["Cropped Halter Top", 7200, null, "crop-tops", false],
  ["Tailored Blouse", 13500, null, "corporate-wears", false],
  ["Office Wrap Top", 11000, 12000, "corporate-wears", false],
  ["Bell Sleeve Blouse", 9500, null, "sleeves", false],
  ["Long Sleeve Tee", 7800, null, "sleeves", false],
  ["Balloon Sleeve Top", 10000, 11000, "sleeves", false],
  ["Girls Frill Top", 5000, null, "girls-tops", false],
  ["Girls Sweet Tee", 4500, 5000, "girls-tops", false],
  ["Girls Everyday Top", 4800, null, "girls-tops", false],
  ["Strappy Top", 4200, null, "tops", false],
  ["Tie-Front Top", 6800, 7500, "tops", false],
  ["Square Neck Top", 6000, null, "tops", false]
].map(([name, price, oldPrice, category, topPick]) => ({ name, price, oldPrice, category, topPick }));

/* ---------- photos ---------- */

// shrinks big phone photos before uploading (saves data and storage)
async function compressImage(file, maxSize = 1600, quality = 0.85) {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    return blob || file;
  } catch {
    return file; // if anything goes wrong, upload the original
  }
}

async function uploadImage(file) {
  const blob = await compressImage(file);
  const body = new FormData();
  body.append("file", blob);
  body.append("upload_preset", CLOUDINARY.uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY.cloudName}/image/upload`,
    { method: "POST", body }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Upload failed");
  }
  return data.secure_url;
}

/* ---------- the dashboard ---------- */

export function createAdminView(root, ctx) {
  const { el, icon, ICONS, formatPrice, showToast, imageUrl, categoryLabel, CATEGORIES, DEFAULT_SIZES } = ctx;

  const body = root.querySelector("[data-admin-body]");
  const addBtn = root.querySelector("[data-admin-add]");

  let firebase = null;
  let products = [];
  let saving = false;
  let formSession = 0;

  function scrollToTop() {
    root.querySelector(".cart__scroll")?.scrollTo({ top: 0 });
  }

  function showNotice(message, label, onClick) {
    addBtn.hidden = true;
    const box = el("div", "admin__notice");
    box.append(el("p", "", message));
    if (label) {
      const button = el("button", "btn btn--primary", label);
      button.type = "button";
      button.addEventListener("click", onClick);
      box.append(button);
    }
    body.replaceChildren(box);
  }

  const topPickCount = () => products.filter((product) => product.topPick).length;

  /* ----- product list ----- */
  function buildRow(product) {
    const row = el("li", "admin-item");

    const thumb = el("div", "admin-thumb");
    if (product.image) {
      const img = el("img");
      img.src = imageUrl(product.image, 160);
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", () => { img.style.visibility = "hidden"; });
      thumb.append(img);
    }

    const info = el("div", "admin-info");
    info.append(
      el("p", "admin-name", product.name),
      el("p", "admin-meta", `${formatPrice(product.price)} · ${categoryLabel(product.category)}`)
    );
    if (product.topPick) info.append(el("span", "admin-badge", "Top pick"));

    const edit = el("button", "icon-btn");
    edit.type = "button";
    edit.setAttribute("aria-label", `Edit ${product.name}`);
    edit.append(icon(EDIT_ICON));
    edit.addEventListener("click", () => openForm(product));

    const remove = el("button", "icon-btn");
    remove.type = "button";
    remove.setAttribute("aria-label", `Delete ${product.name}`);
    remove.append(icon(ICONS.trash));
    remove.addEventListener("click", () => removeProduct(product, row));

    const actions = el("div", "admin-buttons");
    actions.append(edit, remove);

    row.append(thumb, info, actions);
    return row;
  }

  function renderList() {
    formSession += 1;
    addBtn.hidden = false;

    if (!products.length) {
      const box = el("div", "admin__notice");
      box.append(el("p", "", "No products yet. Add your first one."));
      const button = el("button", "btn btn--primary", "Add a product");
      button.type = "button";
      button.addEventListener("click", () => openForm());
                  box.append(button, importButton(), categoriesButton());
      body.replaceChildren(box);
      return;
    }

    const count = el(
      "p",
      "admin__count",
      `${products.length} product${products.length === 1 ? "" : "s"} · ${topPickCount()} of ${MAX_TOP_PICKS} Top Picks`
    );
    const list = el("ul", "admin-list");
    products.forEach((product) => list.append(buildRow(product)));
            body.replaceChildren(count, categoriesButton(), list, importButton());
  }

  async function loadList() {
    addBtn.hidden = true;
    body.replaceChildren(el("p", "admin__loading", "Loading products…"));
    try {
      products = await ctx.fetchProducts();
    } catch (error) {
      console.warn(error);
      showNotice("Couldn’t load the products. Check your internet and try again.", "Try again", loadList);
      return;
    }
    renderList();
    scrollToTop();
  }

  async function removeProduct(product, row) {
    if (!window.confirm(`Delete “${product.name}”? This can’t be undone.`)) return;

    row.classList.add("is-busy");
    try {
      await firebase.F.deleteDoc(firebase.F.doc(firebase.db, "products", product.id));
      products = products.filter((item) => item.id !== product.id);
      showToast("Product deleted");
      renderList();
      ctx.refreshStore();
    } catch (error) {
      console.warn(error);
      row.classList.remove("is-busy");
      showToast("Couldn’t delete. Try logging in again.");
    }
  }

    /* ----- import the products that are already in the store ----- */
  function importButton() {
    const have = new Set(products.map((item) => item.name.trim().toLowerCase()));
    const missing = SAMPLE_IMPORT.filter((item) => !have.has(item.name.toLowerCase()));
    if (!missing.length) return el("span");

    const button = el("button", "btn btn--ghost", `Import the ${missing.length} products already in my store`);
    button.type = "button";
    button.addEventListener("click", () => importSamples(missing));
    return button;
  }

  async function importSamples(missing) {
    const ok = window.confirm(
      `Add ${missing.length} products to your store? Afterwards you can add photos to each one, edit them, or delete them.`
    );
    if (!ok) return;

    addBtn.hidden = true;
    body.replaceChildren(el("p", "admin__loading", "Importing products…"));

    try {
      const { F, db } = firebase;
      const batch = F.writeBatch(db);
      const start = Date.now();

      missing.forEach((item, index) => {
        batch.set(F.doc(F.collection(db, "products")), {
          ...item,
          sizes: [...DEFAULT_SIZES],
          images: [],
          createdAt: F.Timestamp.fromMillis(start - index * 1000)
        });
      });

      await batch.commit();
      showToast("Products imported");
      await loadList();
      ctx.refreshStore();
    } catch (error) {
      console.warn(error);
      showNotice("Couldn’t import the products. Check your internet and try again.", "Back", loadList);
    }
  }

  /* ----- rename categories ----- */
  function categoriesButton() {
    const button = el("button", "pill-link admin__cats-btn");
    button.type = "button";
    button.append(el("span", "", "Rename categories"), icon(ICONS.arrow));
    button.addEventListener("click", openCategories);
    return button;
  }

  async function loadCategoryDocs() {
    const { F, db } = firebase;
    const snap = await F.getDocs(F.collection(db, "categories"));
    let list = snap.docs.map((doc) => ({
      id: doc.id,
      name: doc.data().name || doc.id,
      order: Number(doc.data().order) || 0
    }));

    // first time: save her categories so they can be renamed
    if (!list.length) {
      const batch = F.writeBatch(db);
      DEFAULT_CATEGORIES.forEach(([id, name], index) => {
        batch.set(F.doc(db, "categories", id), { name, order: index + 1 });
      });
      await batch.commit();
      list = DEFAULT_CATEGORIES.map(([id, name], index) => ({ id, name, order: index + 1 }));
    }

    return list.sort((a, b) => a.order - b.order);
  }

  async function openCategories() {
    formSession += 1;
    addBtn.hidden = true;
    body.replaceChildren(el("p", "admin__loading", "Loading categories…"));

    try {
      drawCategories(await loadCategoryDocs());
      scrollToTop();
    } catch (error) {
      console.warn(error);
      showNotice("Couldn’t load the categories. Check your internet and try again.", "Back", renderList);
    }
  }

  function drawCategories(list) {
    const { F, db } = firebase;

    const back = el("button", "pill-link admin__back");
    back.type = "button";
    back.append(icon(ICONS.prev), el("span", "", "Back to products"));
    back.addEventListener("click", renderList);

    const rows = el("ul", "admin-cats");
    list.forEach((category) => {
      const row = el("li", "admin-cat");

      const input = el("input");
      input.type = "text";
      input.maxLength = 30;
      input.value = category.name;
      input.setAttribute("aria-label", `Name of the ${category.name} category`);

      const save = el("button", "btn btn--ghost admin-cat__save", "Save");
      save.type = "button";
      save.disabled = true;

      input.addEventListener("input", () => {
        const name = input.value.trim();
        save.disabled = !name || name === category.name;
      });

      save.addEventListener("click", async () => {
        const name = input.value.trim();
        if (!name) return;
        save.disabled = true;
        try {
          await F.updateDoc(F.doc(db, "categories", category.id), { name });
          category.name = name;
          await ctx.refreshStore();
          showToast("Category renamed");
        } catch (error) {
          console.warn(error);
          save.disabled = false;
          showToast("Couldn’t rename it. Try logging in again.");
        }
      });

      row.append(input, save);
      rows.append(row);
    });

    body.replaceChildren(
      back,
      el("h3", "admin-form__title", "Categories"),
      el(
        "p",
        "admin-hint",
        "Change a name and tap Save. Every product in that category follows the new name, and the store’s filter buttons and search words update too."
      ),
      rows
    );
  }




  /* ----- add / edit form ----- */
  function field(labelText, control, hint) {
    const wrap = el("label", "field");
    wrap.append(el("span", "", labelText), control);
    if (hint) wrap.append(el("small", "admin-hint", hint));
    return wrap;
  }

  function openForm(product = null) {
    formSession += 1;
    const session = formSession;
    addBtn.hidden = true;

    let photos = product ? [...product.images] : [];
    let uploading = 0;

    const form = el("form", "admin-form");
    form.noValidate = true;

    /* photos */
    const photoGrid = el("div", "admin-photos");
    const fileInput = el("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.multiple = true;
    fileInput.hidden = true;

    const photoField = el("div", "field");
    photoField.append(
      el("span", "", "Photos"),
      photoGrid,
      fileInput,
      el("small", "admin-hint", "Tap a photo to make it the main one. The main photo is the one shoppers see first.")
    );

    /* other fields */
    const nameInput = el("input");
    nameInput.type = "text";
    nameInput.autocomplete = "off";
    nameInput.value = product?.name ?? "";

    const priceInput = el("input");
    priceInput.type = "number";
    priceInput.inputMode = "numeric";
    priceInput.min = "0";
    priceInput.placeholder = "e.g. 7500";
    priceInput.value = product ? String(product.price) : "";

    const oldInput = el("input");
    oldInput.type = "number";
    oldInput.inputMode = "numeric";
    oldInput.min = "0";
    oldInput.placeholder = "e.g. 9000";
    oldInput.value = product?.oldPrice ? String(product.oldPrice) : "";

    const priceRow = el("div", "admin-pair");
    priceRow.append(field("Price", priceInput), field("Old price (optional)", oldInput));

    const categorySelect = el("select");
    CATEGORIES.forEach((category) => {
      const option = el("option", "", category.label);
      option.value = category.id;
      categorySelect.append(option);
    });
    categorySelect.value = product?.category ?? CATEGORIES[0].id;

    const descInput = el("textarea");
    descInput.rows = 4;
    descInput.value = product?.description ?? "";

    const sizesInput = el("input");
    sizesInput.type = "text";
    sizesInput.autocomplete = "off";
    sizesInput.value = (product ? product.sizes ?? DEFAULT_SIZES : DEFAULT_SIZES).join(", ");

    const topInput = el("input");
    topInput.type = "checkbox";
    topInput.checked = Boolean(product?.topPick);
    const topSwitch = el("label", "admin-switch");
    topSwitch.append(topInput, el("span", "", "Show in Top Picks"));

    const errorEl = el("p", "auth-form__error");
    errorEl.setAttribute("role", "alert");
    errorEl.hidden = true;

    const cancelBtn = el("button", "btn btn--ghost", "Cancel");
    cancelBtn.type = "button";
    const saveBtn = el("button", "btn btn--primary", "Save product");
    saveBtn.type = "submit";
    const actions = el("div", "admin-form__actions");
    actions.append(cancelBtn, saveBtn);

    form.append(
      el("h3", "admin-form__title", product ? "Edit product" : "Add product"),
      photoField,
      field("Name", nameInput),
      priceRow,
      field("Category", categorySelect),
      field("Description", descInput),
      field("Sizes", sizesInput, "Separate with commas. Leave empty for one-size items."),
      topSwitch,
      errorEl,
      actions
    );

    function showFormError(message) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }

    function updateSave() {
      saveBtn.disabled = saving || uploading > 0;
      saveBtn.textContent = uploading > 0 ? "Uploading photos…" : saving ? "Saving…" : "Save product";
    }

    function renderPhotos() {
      const tiles = photos.map((url, index) => {
        const tile = el("div", index === 0 ? "admin-photo is-main" : "admin-photo");

        const makeMain = el("button", "admin-photo__main");
        makeMain.type = "button";
        makeMain.setAttribute("aria-label", index === 0 ? "Main photo" : "Make this the main photo");
        const img = el("img");
        img.src = imageUrl(url, 240);
        img.alt = `Photo ${index + 1}`;
        makeMain.append(img);
        makeMain.addEventListener("click", () => {
          if (index === 0) return;
          photos.unshift(photos.splice(index, 1)[0]);
          renderPhotos();
        });

        const remove = el("button", "admin-photo__remove");
        remove.type = "button";
        remove.setAttribute("aria-label", "Remove this photo");
        remove.append(icon(CLOSE_ICON));
        remove.addEventListener("click", () => {
          photos.splice(index, 1);
          renderPhotos();
        });

        tile.append(makeMain, remove);
        if (index === 0) tile.append(el("span", "admin-photo__tag", "Main"));
        return tile;
      });

      for (let i = 0; i < uploading; i += 1) {
        const tile = el("div", "admin-photo is-uploading");
        tile.append(el("span", "admin-spinner"));
        tiles.push(tile);
      }

      if (photos.length + uploading < MAX_PHOTOS) {
        const add = el("button", "admin-photo admin-photo--add");
        add.type = "button";
        add.append(icon(ICONS.plus), el("span", "", "Add photos"));
        add.addEventListener("click", () => fileInput.click());
        tiles.push(add);
      }

      photoGrid.replaceChildren(...tiles);
    }

    fileInput.addEventListener("change", async () => {
      const room = MAX_PHOTOS - photos.length - uploading;
      const files = [...fileInput.files].slice(0, Math.max(0, room));
      fileInput.value = "";
      if (!files.length) return;

      showFormError("");
      uploading += files.length;
      renderPhotos();
      updateSave();

      await Promise.all(
        files.map(async (file) => {
          try {
            const url = await uploadImage(file);
            if (session === formSession) photos.push(url);
          } catch (error) {
            console.warn(error);
            if (session === formSession) {
              showFormError(`A photo couldn’t be uploaded: ${error.message}`);
            }
          } finally {
            uploading -= 1;
          }
        })
      );

      if (session !== formSession) return;
      renderPhotos();
      updateSave();
    });

    cancelBtn.addEventListener("click", renderList);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (saving || uploading > 0) return;

      const name = nameInput.value.trim();
      const price = Number(priceInput.value);
      const oldPrice = oldInput.value ? Number(oldInput.value) : null;
      const sizes = sizesInput.value.split(",").map((size) => size.trim()).filter(Boolean);
      const otherTopPicks = products.filter((item) => item.topPick && item.id !== product?.id).length;

      if (!photos.length) return showFormError("Please add at least one photo.");
      if (!name) return showFormError("Please enter the product name.");
      if (!(price > 0)) return showFormError("Please enter the price.");
      if (oldPrice !== null && oldPrice <= price) {
        return showFormError("The old price must be higher than the price. Leave it empty if there is no discount.");
      }
      if (topInput.checked && otherTopPicks >= MAX_TOP_PICKS) {
        return showFormError(`You already have ${MAX_TOP_PICKS} Top Picks. Turn one off first.`);
      }

      const data = {
        name,
        price,
        oldPrice,
        category: categorySelect.value,
        description: descInput.value.trim(),
        sizes,
        images: photos,
        topPick: topInput.checked
      };

      saving = true;
      showFormError("");
      updateSave();

      try {
        if (product) {
          await firebase.F.updateDoc(firebase.F.doc(firebase.db, "products", product.id), data);
        } else {
          await firebase.F.addDoc(firebase.F.collection(firebase.db, "products"), {
            ...data,
            createdAt: firebase.F.serverTimestamp()
          });
        }
        saving = false;
        showToast(product ? "Product updated" : "Product added");
        await loadList();
        ctx.refreshStore(); // updates the store itself
      } catch (error) {
        console.warn(error);
        saving = false;
        updateSave();
        showFormError("Couldn’t save. Check your internet, or try logging in again.");
      }
    });

    renderPhotos();
    updateSave();
    body.replaceChildren(form);
    scrollToTop();
  }

  addBtn.addEventListener("click", () => openForm());

  /* ----- opening the dashboard ----- */
  async function show() {
    addBtn.hidden = true;
    body.replaceChildren(el("p", "admin__loading", "Checking your access…"));

    const user = await ctx.waitForUser();
    if (!user) {
      showNotice("Please log in first.", "Go to Profile", ctx.openProfile);
      return;
    }

    firebase = await ctx.getFirebase();
    if (!firebase) {
      showNotice("Can’t reach the server. Check your internet and try again.", "Try again", show);
      return;
    }

    let isAdmin = false;
    try {
      const snap = await firebase.F.getDoc(firebase.F.doc(firebase.db, "admins", user.uid));
      isAdmin = snap.exists();
    } catch (error) {
      console.warn(error);
    }

    if (!isAdmin) {
      showNotice("This account isn’t an admin, so the dashboard is locked.");
      return;
    }

    await loadList();
  }

  function hide() {
    formSession += 1; // ignores any photo uploads still finishing
  }

  return { show, hide };
}