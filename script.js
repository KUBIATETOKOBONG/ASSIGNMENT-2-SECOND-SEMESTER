// Modal functionality
function openModal() {
  document.getElementById("modalOverlay").classList.add("show")
  document.body.style.overflow = "hidden"
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("show")
  document.body.style.overflow = "auto"
}

// Filter sidebar functionality
function openFilter() {
  document.getElementById("filterSidebar").classList.add("open")
}

function closeFilter() {
  document.getElementById("filterSidebar").classList.remove("open")
}

function toggleCartDialog() {
  const dialog = document.getElementById("cartDialog")
  dialog.classList.toggle("show")
}

function clearCart() {
  cartCount = 0
  updateCartIndicator()
  document.getElementById("cartDialog").classList.remove("show")
}

function updateCartIndicator() {
  const indicator = document.getElementById("cartIndicator")
  if (cartCount > 0) {
    indicator.textContent = cartCount
    indicator.style.display = "flex"
  } else {
    indicator.style.display = "none"
  }
}

function addToCart() {
  cartCount++
  updateCartIndicator()

  // Visual feedback on the button
  const btn = event.target
  const originalText = btn.textContent
  btn.textContent = "ADDED!"
  btn.style.background = "#28a745"

  setTimeout(() => {
    btn.textContent = originalText
    btn.style.background = "#000"
  }, 1000)
}

// Cart functionality - only cart icon opens dialog
document.getElementById("cartBtn").addEventListener("click", toggleCartDialog)

// Close cart dialog when clicking outside
document.addEventListener("click", (e) => {
  const dialog = document.getElementById("cartDialog")
  const cartBtn = document.getElementById("cartBtn")

  if (!dialog.contains(e.target) && !cartBtn.contains(e.target)) {
    dialog.classList.remove("show")
  }
})

let cartCount = 0

document.addEventListener("DOMContentLoaded", () => {
  // Add event listeners to all ADD TO CART buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      // Increment cart count
      cartCount++
      updateCartIndicator()

      // Add visual feedback
      const originalText = this.textContent
      this.textContent = "ADDED!"
      this.style.background = "#28a745"

      setTimeout(() => {
        this.textContent = originalText
        this.style.background = "#000"
      }, 1000)
    })
  })

  // Initialize cart count
  cartCount = 1 // Start with 1 item as shown in design
  updateCartIndicator()
  console.log("BEJAMAS store initialized")
})

// Filter functionality
document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    // Here you would typically filter the products
    console.log("Filter changed:", this.parentElement.textContent.trim(), this.checked)
  })
})

// Sort functionality
document.querySelectorAll(".section-controls span").forEach((control) => {
  control.addEventListener("click", function () {
    console.log("Sort by:", this.textContent)
  })
})

// Pagination functionality
document.querySelectorAll(".page-btn").forEach((button) => {
  button.addEventListener("click", function () {
    if (!this.classList.contains("active")) {
      document.querySelector(".page-btn.active").classList.remove("active")
      this.classList.add("active")
    }
  })
})

// Price range inputs
document.querySelectorAll(".price-input").forEach((input) => {
  input.addEventListener("input", function () {
    console.log("Price filter:", this.value)
  })
})

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal()
    closeFilter()
  }
})
