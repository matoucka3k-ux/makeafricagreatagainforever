/* =============================================
   MAKE AFRICA GREAT AGAIN — app.js
   PayPal Business integration
   =============================================

   ⚠️  CONFIGURATION REQUISE :
   Remplace "YOUR_PAYPAL_CLIENT_ID" ci-dessous
   par ton vrai Client ID PayPal Business.
   (Compte PayPal → Développeur → My Apps → Live → Client ID)

   Pour les tests, utilise un client_id sandbox et ajoute
   &components=buttons&intent=capture sur l'URL du SDK.
   ============================================= */

const PAYPAL_CLIENT_ID = "AcqaY5iG5cAl5bsu5rtE8k2RvsiOcbzvmGlCKB5nSQ0eebouIOJVxo8veB-AzkRbOAe5xP837aIq738o"; // ← remplace ici

// ── État courant du checkout ──────────────────
let currentOrder = null;
let paypalLoaded  = false;

// ── Ouvrir la modale de checkout ─────────────
function openCheckout(productName, price, ref, size) {
  currentOrder = { productName, price, ref, size };

  // Résumé commande
  document.getElementById("modal-summary").innerHTML = `
    <strong>${productName}</strong><br>
    Référence : ${ref}<br>
    Taille : ${size}<br>
    <span class="price">${price} €</span>
  `;

  // Afficher la modale
  document.getElementById("modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";

  // Charger / re-rendre les boutons PayPal
  loadPayPalButtons(price);
}

// ── Fermer la modale ──────────────────────────
function closeCheckout(event, force) {
  if (force || (event && event.target === document.getElementById("modal-overlay"))) {
    document.getElementById("modal-overlay").classList.remove("active");
    document.body.style.overflow = "";
    // Reset container pour la prochaine ouverture
    document.getElementById("paypal-button-container").innerHTML = "";
    paypalLoaded = false;
  }
}

// ── Charger le SDK PayPal puis rendre les boutons ──
function loadPayPalButtons(amount) {
  const container = document.getElementById("paypal-button-container");
  container.innerHTML = '<p style="text-align:center;opacity:.4;font-size:.8rem;letter-spacing:.1em;">Chargement du paiement…</p>';

  // Charger le SDK si pas encore présent
  if (!document.getElementById("paypal-sdk")) {
    const script = document.createElement("script");
    script.id  = "paypal-sdk";
    script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=EUR`;
    script.onload  = () => renderPayPalButton(amount);
    script.onerror = () => {
      container.innerHTML = `<p style="color:#c84b2f;font-size:.8rem;text-align:center;">
        Impossible de charger PayPal.<br>Vérifie ton Client ID et ta connexion.
      </p>`;
    };
    document.head.appendChild(script);
  } else {
    // SDK déjà présent, juste re-rendre
    renderPayPalButton(amount);
  }
}

// ── Rendre le bouton PayPal ───────────────────
function renderPayPalButton(amount) {
  const container = document.getElementById("paypal-button-container");
  container.innerHTML = ""; // vider le loader

  if (typeof paypal === "undefined") {
    container.innerHTML = `<p style="color:#c84b2f;font-size:.8rem;text-align:center;">
      PayPal SDK non disponible. Vérifie le Client ID.
    </p>`;
    return;
  }

  paypal.Buttons({
    style: {
      layout:  "vertical",
      color:   "black",
      shape:   "rect",
      label:   "pay",
      height:  48
    },

    // Création de l'ordre PayPal
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{
          description: `${currentOrder.productName} — ${currentOrder.ref} (${currentOrder.size})`,
          amount: {
            currency_code: "EUR",
            value: String(currentOrder.price.toFixed(2))
          }
        }],
        application_context: {
          shipping_preference: "GET_FROM_FILE" // demande adresse à PayPal
        }
      });
    },

    // Paiement approuvé → capture
    onApprove: function(data, actions) {
      return actions.order.capture().then(function(details) {
        closeCheckout(null, true);
        showToast("✅ Paiement confirmé — Merci " + (details.payer.name.given_name || "") + " !");
        console.log("Paiement capturé :", details);
        // Ici tu peux envoyer details à ton back-end pour traiter la commande
      });
    },

    // Erreur
    onError: function(err) {
      console.error("Erreur PayPal :", err);
      document.getElementById("paypal-button-container").insertAdjacentHTML(
        "beforeend",
        `<p style="color:#c84b2f;font-size:.75rem;text-align:center;margin-top:.5rem;">
          Une erreur est survenue. Réessaie.
        </p>`
      );
    },

    // Annulation
    onCancel: function() {
      document.getElementById("paypal-button-container").insertAdjacentHTML(
        "beforeend",
        `<p style="opacity:.4;font-size:.75rem;text-align:center;margin-top:.5rem;">
          Paiement annulé.
        </p>`
      );
    }
  }).render("#paypal-button-container");
}

// ── Toast de confirmation ─────────────────────
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4500);
}

// ── Fermer avec Échap ─────────────────────────
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeCheckout(null, true);
});
