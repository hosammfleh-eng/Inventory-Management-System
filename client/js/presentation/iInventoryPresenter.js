export class InventoryPresenter {
  constructor(inventoryService) {
    this.service = inventoryService;

    this.currentEditId = null;

    this.initUI();
    this.bindEvents();
    this.refreshAll();
  }

  initUI() {
    this.productForm = document.getElementById("productForm");
    this.productName = document.getElementById("productName");
    this.productQuantity = document.getElementById("productQuantity");
    this.minQuantity = document.getElementById("minQuantity");
    this.cancelBtn = document.getElementById("cancelEditBtn");
    this.productsTableBody = document.getElementById("productsTableBody");
    this.operationProductSelect = document.getElementById("operationProductId");
    this.operationQty = document.getElementById("operationQty");
    this.operationTypeSelect = document.getElementById("operationTypeSelect");
    this.executeOpBtn = document.getElementById("executeOperationBtn");
    this.movementsContainer = document.getElementById("movementsList");
    this.totalProductsSpan = document.getElementById("totalProducts");
    this.lowStockCountSpan = document.getElementById("lowStockCount");
  }

  bindEvents() {
    this.productForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      await this.handleSaveProduct();
    });

    if (this.executeOpBtn) {
      this.executeOpBtn.addEventListener("click", async () => {
        await this.handleStockOperation();
      });
    }

    if (this.cancelBtn) {
      this.cancelBtn.addEventListener("click", () => {
        this.resetForm();
      });
    }
  }

  async handleSaveProduct() {
    try {
      const name = this.productName.value;
      const quantity = Number(this.productQuantity?.value || 0);
      const minStock = Number(this.minQuantity?.value || 0);

      if (this.currentEditId) {
        await this.service.updateProduct(this.currentEditId, {
          name,
          quantity,
          minStock,
        });
        this.showToast("Product updated");
      } else {
        await this.service.addProduct({
          name,
          quantity,
          minStock,
        });
        this.showToast("Product added");
      }

      this.resetForm();
      await this.refreshAll();
    } catch (err) {
      this.showToast(err.message);
    }
  }

  async refreshAll() {
    await this.renderProductsTable();
    await this.populateProductSelect();
    await this.renderMovements();
    await this.updateStats();
  }

  async updateStats() {
    const products = await this.service.getAllProducts();
    const lowStock = await this.service.getLowStockProducts();

    if (this.totalProductsSpan) {
      this.totalProductsSpan.innerText = String(products.length);
    }

    if (this.lowStockCountSpan) {
      this.lowStockCountSpan.innerText = String(lowStock.length);
    }
  }

  async handleStockOperation() {
    const productId = this.operationProductSelect?.value;
    const qty = parseInt(this.operationQty?.value || "0", 10);
    const operationType = this.operationTypeSelect?.value || "add";

    if (!productId) {
      this.showToast("Select a product");
      return;
    }

    if (Number.isNaN(qty) || qty <= 0) {
      this.showToast("Enter a valid quantity");
      return;
    }

    try {
      await this.service.performStockOperation(productId, operationType, qty);
      this.showToast("Stock operation applied");
      if (this.operationQty) {
        this.operationQty.value = "";
      }
      await this.refreshAll();
    } catch (err) {
      this.showToast(err.message);
    }
  }

  async populateProductSelect() {
    if (!this.operationProductSelect) {
      return;
    }

    const products = await this.service.getAllProducts();

    if (!products.length) {
      this.operationProductSelect.innerHTML =
        '<option value="">-- Select Product --</option>';
      return;
    }

    this.operationProductSelect.innerHTML =
      '<option value="">-- Select Product --</option>' +
      products
        .map(
          (product) =>
            `<option value="${product.id}">${product.name} (stock: ${product.quantity})</option>`,
        )
        .join("");
  }

  async renderProductsTable() {
    const products = await this.service.getAllProducts();

    if (!this.productsTableBody) {
      return;
    }

    if (!products.length) {
      this.productsTableBody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;">No products yet</td></tr>';
      return;
    }

    this.productsTableBody.innerHTML = products
      .map(
        (product) => `
                <tr>
                    <td>${product.id ?? "-"}</td>
                    <td>${product.name}</td>
                    <td>${product.quantity}</td>
                    <td>${product.minStock}</td>
                    <td><span class="${product.isLowStock() ? "badge-low" : "badge-ok"}">${product.isLowStock() ? "LOW" : "OK"}</span></td>
                    <td>
                      <button type="button" data-action="edit" data-id="${product.id}" data-name="${product.name}" data-qty="${product.quantity}" data-min="${product.minStock}">Edit</button>
                      <button type="button" data-action="delete" data-id="${product.id}">Delete</button>
                    </td>
                </tr>
            `,
      )
      .join("");

    this.productsTableBody
      .querySelectorAll('button[data-action="edit"]')
      .forEach((button) => {
        button.addEventListener("click", () => {
          this.setEditMode(
            button.dataset.id,
            button.dataset.name,
            button.dataset.qty,
            button.dataset.min,
          );
        });
      });

    this.productsTableBody
      .querySelectorAll('button[data-action="delete"]')
      .forEach((button) => {
        button.addEventListener("click", async () => {
          const productId = button.dataset.id;

          if (!productId) {
            return;
          }

          const confirmed = window.confirm("Delete this product?");
          if (!confirmed) {
            return;
          }

          try {
            await this.service.deleteProduct(productId);
            this.showToast("Product deleted");
            await this.refreshAll();
          } catch (err) {
            this.showToast(err.message);
          }
        });
      });
  }

  setEditMode(id, name, qty, min) {
    this.currentEditId = id;
    this.productName.value = name || "";
    if (this.productQuantity) {
      this.productQuantity.value = String(qty ?? 0);
    }
    if (this.minQuantity) {
      this.minQuantity.value = String(min ?? 0);
    }
    this.productName.focus();
  }

  resetForm() {
    this.currentEditId = null;
    if (this.productForm) {
      this.productForm.reset();
    }
    if (this.productQuantity) {
      this.productQuantity.value = "0";
    }
    if (this.minQuantity) {
      this.minQuantity.value = "5";
    }
  }

  async renderMovements() {
    if (!this.movementsContainer || !this.service.getAllMovements) {
      return;
    }

    const movements = await this.service.getAllMovements();

    if (!movements.length) {
      this.movementsContainer.innerHTML =
        '<div style="color:#8ba0aa; text-align:center;"><i class="fas fa-clock"></i> No movements yet</div>';
      return;
    }

    this.movementsContainer.innerHTML = movements
      .slice(0, 12)
      .map(
        (movement) => `
          <div class="movement-item">
            <span><strong>${movement.productName}</strong> ${movement.type === "add" ? "+" : "-"} ${movement.quantity}</span>
            <span style="font-size:0.7rem; color:#58859b; margin-left:auto;">${new Date(movement.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        `,
      )
      .join("");
  }

  showToast(message) {
    console.log(message);
  }
}
