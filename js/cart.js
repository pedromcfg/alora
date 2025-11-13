// Sistema de Carrinho com localStorage

// Função para obter o carrinho do localStorage
function getCart() {
    var cart = localStorage.getItem('alora_cart');
    return cart ? JSON.parse(cart) : [];
}

// Função para salvar o carrinho no localStorage
function saveCart(cart) {
    localStorage.setItem('alora_cart', JSON.stringify(cart));
    updateCartCount();
}

// Função para adicionar produto ao carrinho
function addToCart(productId, size, price) {
    var cart = getCart();
    var product = productsData[productId];
    
    if (!product) {
        alert('Produto não encontrado!');
        return false;
    }
    
    // Verificar se o produto com o mesmo tamanho já existe
    var existingIndex = cart.findIndex(function(item) {
        return item.id === productId && item.size === size;
    });
    
    if (existingIndex > -1) {
        // Se já existe, aumentar a quantidade
        cart[existingIndex].quantity += 1;
    } else {
        // Se não existe, adicionar novo item
        cart.push({
            id: productId,
            description: product.description,
            items: product.items,
            size: size,
            price: parseFloat(price),
            quantity: 1,
            image: getProductImagePath(productId)
        });
    }
    
    saveCart(cart);
    return true;
}

// Função para remover produto do carrinho
function removeFromCart(productId, size) {
    var cart = getCart();
    cart = cart.filter(function(item) {
        return !(item.id === productId && item.size === size);
    });
    saveCart(cart);
}

// Função para atualizar quantidade
function updateQuantity(productId, size, quantity) {
    var cart = getCart();
    var item = cart.find(function(item) {
        return item.id === productId && item.size === size;
    });
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
    }
}

// Função para calcular total do carrinho
function getCartTotal() {
    var cart = getCart();
    var total = 0;
    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });
    return total.toFixed(2);
}

// Função para obter número de itens no carrinho
function getCartItemCount() {
    var cart = getCart();
    var count = 0;
    cart.forEach(function(item) {
        count += item.quantity;
    });
    return count;
}

// Função para atualizar contador do carrinho na navbar
function updateCartCount() {
    var count = getCartItemCount();
    var cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        if (count > 0) {
            cartCountElement.textContent = count;
            cartCountElement.style.display = 'inline-block';
        } else {
            cartCountElement.style.display = 'none';
        }
    }
}

// Limpar carrinho
function clearCart() {
    localStorage.removeItem('alora_cart');
    updateCartCount();
}

// Inicializar contador quando a página carregar
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        updateCartCount();
    });
}

