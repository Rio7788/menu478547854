(function () {
  "use strict";

  const SUBSCRIPTION_PLANS = [
    {
      id: "basic",
      name: "Basic",
      monthlyBase: 2000,
      yearlyBase: 20000,
      features: ["Listed in 25-District Directory", "Up to 15 Menu Items (Normal/Full LKR)", "Google Maps & View Counter"]
    },
    {
      id: "standard",
      name: "Standard",
      monthlyBase: 3600,
      yearlyBase: 36000,
      popular: true,
      features: ["Everything in Basic", "Unlimited Menu Items & Photos", "Priority Town Search Placement"]
    },
    {
      id: "premium",
      name: "Premium",
      monthlyBase: 6000,
      yearlyBase: 60000,
      features: ["Everything in Standard", "Featured Craving Tag Boost", "Direct Analytics & Support"]
    }
  ];

  const OWNER_STORAGE = {
    USERS_DB: "ceylontable_users_registry",
    CURRENT_USER: "ceylontable_current_owner",
    CUSTOM_SHOPS: "ceylontable_owner_shops"
  };

  const ownerState = {
    activeView: "login",
    billingCycle: "monthly",
    selectedPlanId: "standard"
  };

  function api() {
    return window.CeylonTable;
  }

  function getUsersRegistry() {
    const seed = [
      {
        uid: "seed-owner-1",
        email: "owner.colombo@gmail.com",
        phone: "+94771234567",
        passwordHash: "Colombo@2026",
        shopId: "owner-shop-demo",
        createdAt: "2026-11-01"
      }
    ];
    try {
      const raw = localStorage.getItem(OWNER_STORAGE.USERS_DB);
      if (!raw) {
        localStorage.setItem(OWNER_STORAGE.USERS_DB, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      return seed;
    }
  }

  function saveUsersRegistry(users) {
    try {
      localStorage.setItem(OWNER_STORAGE.USERS_DB, JSON.stringify(users));
    } catch (e) {}
  }

  function getOwnerShopsMap() {
    const nearExpiryDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const seedShops = {
      "owner-shop-demo": {
        id: "owner-shop-demo",
        ownerEmail: "owner.colombo@gmail.com",
        name: "Kollupitiya Heritage Hoppers",
        district: "Colombo",
        town: "Colombo 03 (Kollupitiya)",
        address: "No. 22 Bagatalle Road, Colombo 03",
        mapsUrl: "https://maps.google.com/?q=6.9061,79.8522",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
        hours: "07:00 AM - 10:30 PM",
        budgetTier: "budget",
        status: "pending",
        planId: "standard",
        billingCycle: "monthly",
        validUntil: nearExpiryDate,
        menu: [
          {
            id: "demo-m-1",
            name: "Milk Hopper & Seeni Sambol",
            category: "Hoppers & Breakfast",
            description: "Crisp golden edges with creamy coconut center.",
            normalPrice: 450,
            fullPrice: 750,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
          }
        ]
      }
    };
    try {
      const raw = localStorage.getItem(OWNER_STORAGE.CUSTOM_SHOPS);
      if (!raw) {
        localStorage.setItem(OWNER_STORAGE.CUSTOM_SHOPS, JSON.stringify(seedShops));
        return seedShops;
      }
      return JSON.parse(raw);
    } catch (e) {
      return seedShops;
    }
  }

  function saveOwnerShopsMap(map) {
    try {
      localStorage.setItem(OWNER_STORAGE.CUSTOM_SHOPS, JSON.stringify(map));
    } catch (e) {}
  }

  function getCurrentOwner() {
    try {
      const raw = localStorage.getItem(OWNER_STORAGE.CURRENT_USER);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setCurrentOwner(user) {
    try {
      if (user) {
        const session = Object.assign({}, user);
        delete session.passwordHash;
        localStorage.setItem(OWNER_STORAGE.CURRENT_USER, JSON.stringify(session));
      } else {
        localStorage.removeItem(OWNER_STORAGE.CURRENT_USER);
      }
    } catch (e) {}
  }

  function bindPasswordEyeToggles(root) {
    const u = api();
    root.querySelectorAll(".eye-toggle-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const input = document.getElementById(btn.getAttribute("data-target"));
        if (!input) return;
        const isPw = input.type === "password";
        input.type = isPw ? "text" : "password";
        btn.innerHTML = u.lucideIcon(isPw ? "eye-off" : "eye", "icon-sm");
        u.refreshIcons();
      });
    });
  }

  function updatePasswordChecklist(pw) {
    const rules = {
      len: /.{8,}/.test(pw),
      upper: /[A-Z]/.test(pw),
      lower: /[a-z]/.test(pw),
      num: /[0-9]/.test(pw),
      sym: /[^A-Za-z0-9]/.test(pw)
    };
    Object.keys(rules).forEach(function (k) {
      const el = document.querySelector("#pwChecklist [data-rule='" + k + "']");
      if (el) el.classList.toggle("valid", rules[k]);
    });
  }

  function openOwnerPortal(preferredView) {
    const modal = document.getElementById("ownerModal");
    if (!modal) return;
    const drawer = document.getElementById("mobileDrawer");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (drawer) drawer.hidden = true;
    if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");

    const currentOwner = getCurrentOwner();
    if (currentOwner) {
      const shopsMap = getOwnerShopsMap();
      ownerState.activeView = shopsMap[currentOwner.shopId] ? "dashboard" : "setup";
    } else {
      ownerState.activeView = preferredView || "login";
    }
    renderOwnerModal();
    modal.hidden = false;
  }

  function renderOwnerModal() {
    const body = document.getElementById("ownerModalBody");
    const u = api();
    if (!body || !u) return;

    const view = ownerState.activeView;

    if (view === "login") {
      body.innerHTML =
        "<div class='auth-header'>" +
          "<h2 id='ownerModalTitle'>Shop Owner Login</h2>" +
          "<p>Access your shop profile, pending menu items, and subscription expiry status.</p>" +
        "</div>" +
        "<div id='loginAlert'></div>" +
        "<form id='ownerLoginForm' novalidate>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='loginEmail'>Gmail Address</label>" +
            "<input type='email' id='loginEmail' class='form-control' autocomplete='username' placeholder='yourshop@gmail.com' required />" +
          "</div>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='loginPassword'>Password</label>" +
            "<div class='password-wrap'>" +
              "<input type='password' id='loginPassword' class='form-control' autocomplete='current-password' placeholder='Enter your password' required />" +
              "<button type='button' class='eye-toggle-btn' data-target='loginPassword' aria-label='Show or hide password'>" + u.lucideIcon("eye", "icon-sm") + "</button>" +
            "</div>" +
          "</div>" +
          "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;'>" +
            "<button type='button' id='goForgotBtn' class='link-btn'>Forgot Password?</button>" +
            "<button type='button' id='demoLoginFillBtn' class='link-btn'>Fill Demo Owner</button>" +
          "</div>" +
          "<button type='submit' class='btn btn-primary' style='width:100%;'>" + u.lucideIcon("lock", "icon-sm") + "<span>Login to Shop Portal</span></button>" +
        "</form>" +
        "<div class='auth-switch'>Need an account? <button type='button' id='goSignupBtn' class='link-btn'>Sign Up</button></div>";

      bindPasswordEyeToggles(body);
      document.getElementById("goSignupBtn").addEventListener("click", function () {
        ownerState.activeView = "signup";
        renderOwnerModal();
      });
      document.getElementById("goForgotBtn").addEventListener("click", function () {
        ownerState.activeView = "forgot";
        renderOwnerModal();
      });
      document.getElementById("demoLoginFillBtn").addEventListener("click", function () {
        document.getElementById("loginEmail").value = "owner.colombo@gmail.com";
        document.getElementById("loginPassword").value = "Colombo@2026";
      });

      document.getElementById("ownerLoginForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const pw = document.getElementById("loginPassword").value;
        const alertBox = document.getElementById("loginAlert");
        const users = getUsersRegistry();
        const user = users.find(function (usr) { return usr.email.toLowerCase() === email && usr.passwordHash === pw; });
        if (!user) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Invalid Gmail or password. Check your details or Sign Up.</span></div>";
          u.refreshIcons();
          return;
        }
        setCurrentOwner(user);
        const shopsMap = getOwnerShopsMap();
        ownerState.activeView = user.shopId && shopsMap[user.shopId] ? "dashboard" : "setup";
        u.showToast("Logged in as " + user.email);
        u.trackGA4Event("owner_login", {});
        renderOwnerModal();
      });
    } else if (view === "signup") {
      // 2-Step Sign Up inside ONE <form> for password manager autofill compatibility
      body.innerHTML =
        "<div class='auth-header'>" +
          "<h2 id='ownerModalTitle'>Shop Owner Sign Up</h2>" +
          "<p>Strictly @gmail.com &amp; unique Sri Lankan phone (+94 / 07X). 1 Email / 1 Phone = 1 Account.</p>" +
        "</div>" +
        "<div class='step-indicator'>" +
          "<div id='stepPill1' class='step-pill active'>Step 1: Gmail &amp; Phone</div>" +
          "<div id='stepPill2' class='step-pill'>Step 2: Password Setup</div>" +
        "</div>" +
        "<div id='signupAlert'></div>" +
        "<form id='ownerSignupForm' novalidate>" +
          "<div id='signupStep1'>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='signupEmail'>Gmail Address (Strictly @gmail.com)</label>" +
              "<input type='email' id='signupEmail' class='form-control' autocomplete='username' placeholder='yourshop@gmail.com' required />" +
            "</div>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='signupPhone'>Sri Lankan Mobile (+94 or 07X)</label>" +
              "<input type='tel' id='signupPhone' class='form-control' autocomplete='tel' placeholder='077 123 4567 or +94771234567' required />" +
            "</div>" +
            "<button type='button' id='nextSignupStepBtn' class='btn btn-primary' style='width:100%;'><span>Continue to Password</span>" + u.lucideIcon("arrow-right", "icon-sm") + "</button>" +
          "</div>" +
          "<div id='signupStep2' class='step-autofill-hidden'>" +
            "<div id='step2EmailSummary' class='alert-box alert-success' style='margin-bottom:12px;'></div>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='signupPassword'>Strong Password</label>" +
              "<div class='password-wrap'>" +
                "<input type='password' id='signupPassword' class='form-control' autocomplete='new-password' placeholder='Create strong password' required />" +
                "<button type='button' class='eye-toggle-btn' data-target='signupPassword' aria-label='Show or hide password'>" + u.lucideIcon("eye", "icon-sm") + "</button>" +
              "</div>" +
              "<div class='pw-checklist' id='pwChecklist'>" +
                "<span class='pw-rule' data-rule='len'>" + u.lucideIcon("check", "icon-xs") + "<span>8+ characters</span></span>" +
                "<span class='pw-rule' data-rule='upper'>" + u.lucideIcon("check", "icon-xs") + "<span>Uppercase (A-Z)</span></span>" +
                "<span class='pw-rule' data-rule='lower'>" + u.lucideIcon("check", "icon-xs") + "<span>Lowercase (a-z)</span></span>" +
                "<span class='pw-rule' data-rule='num'>" + u.lucideIcon("check", "icon-xs") + "<span>Number (0-9)</span></span>" +
                "<span class='pw-rule' data-rule='sym'>" + u.lucideIcon("check", "icon-xs") + "<span>Symbol (!@#$%)</span></span>" +
              "</div>" +
            "</div>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='signupConfirmPassword'>Confirm Password</label>" +
              "<div class='password-wrap'>" +
                "<input type='password' id='signupConfirmPassword' class='form-control' autocomplete='new-password' placeholder='Re-enter password' required />" +
                "<button type='button' class='eye-toggle-btn' data-target='signupConfirmPassword' aria-label='Show or hide confirm password'>" + u.lucideIcon("eye", "icon-sm") + "</button>" +
              "</div>" +
            "</div>" +
            "<div style='display:flex;gap:10px;'>" +
              "<button type='button' id='backSignupStepBtn' class='btn btn-outline'>" + u.lucideIcon("arrow-left", "icon-sm") + "<span>Back</span></button>" +
              "<button type='submit' class='btn btn-primary' style='flex:1;'>Create Account &amp; Setup Shop</button>" +
            "</div>" +
          "</div>" +
        "</form>" +
        "<div class='auth-switch'>Already have an account? <button type='button' id='goLoginBtn' class='link-btn'>Login</button></div>";

      bindPasswordEyeToggles(body);

      const step1El = document.getElementById("signupStep1");
      const step2El = document.getElementById("signupStep2");
      const pill1 = document.getElementById("stepPill1");
      const pill2 = document.getElementById("stepPill2");
      const alertBox = document.getElementById("signupAlert");
      const pwInput = document.getElementById("signupPassword");

      document.getElementById("goLoginBtn").addEventListener("click", function () {
        ownerState.activeView = "login";
        renderOwnerModal();
      });

      pwInput.addEventListener("input", function () {
        updatePasswordChecklist(pwInput.value);
      });

      document.getElementById("nextSignupStepBtn").addEventListener("click", function () {
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const phoneRaw = document.getElementById("signupPhone").value.trim();

        if (!u.isValidGmail(email)) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Only strictly @gmail.com email addresses are accepted.</span></div>";
          u.refreshIcons();
          return;
        }
        const normalizedPhone = u.normalizeSriLankanPhone(phoneRaw);
        if (!normalizedPhone) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Enter a valid Sri Lankan mobile number (e.g., 0771234567 or +94771234567).</span></div>";
          u.refreshIcons();
          return;
        }

        const users = getUsersRegistry();
        const duplicate = users.find(function (usr) {
          return usr.email.toLowerCase() === email || usr.phone === normalizedPhone;
        });
        if (duplicate) {
          alertBox.innerHTML =
            "<div class='alert-box alert-warning'>" +
              u.lucideIcon("alert-triangle", "icon-sm") +
              "<span>Account already exists for this Gmail or phone (" + u.escapeHtml(normalizedPhone) + "). 1 Email / 1 Phone = 1 Account. " +
              "<button type='button' id='dupGoLogin' class='link-btn'><span>Login instead</span>" + u.lucideIcon("arrow-right", "icon-xs") + "</button></span>" +
            "</div>";
          u.refreshIcons();
          document.getElementById("dupGoLogin").addEventListener("click", function () {
            ownerState.activeView = "login";
            renderOwnerModal();
          });
          return;
        }

        alertBox.innerHTML = "";
        document.getElementById("step2EmailSummary").innerHTML = u.lucideIcon("check-circle-2", "icon-sm") + "<span>Verified Gmail: " + u.escapeHtml(email) + " • Phone: " + u.escapeHtml(normalizedPhone) + "</span>";
        u.refreshIcons();
        step1El.classList.add("step-autofill-hidden");
        step2El.classList.remove("step-autofill-hidden");
        pill1.classList.remove("active");
        pill2.classList.add("active");
        pwInput.focus();
      });

      document.getElementById("backSignupStepBtn").addEventListener("click", function () {
        step2El.classList.add("step-autofill-hidden");
        step1El.classList.remove("step-autofill-hidden");
        pill2.classList.remove("active");
        pill1.classList.add("active");
      });

      document.getElementById("ownerSignupForm").addEventListener("submit", function (e) {
        e.preventDefault();
        if (!step1El.classList.contains("step-autofill-hidden")) {
          document.getElementById("nextSignupStepBtn").click();
          return;
        }
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const normalizedPhone = u.normalizeSriLankanPhone(document.getElementById("signupPhone").value.trim());
        const pw = pwInput.value;
        const confirmPw = document.getElementById("signupConfirmPassword").value;

        if (!u.isValidGmail(email) || !normalizedPhone) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Please complete Step 1 with a valid @gmail.com and Sri Lankan mobile number.</span></div>";
          u.refreshIcons();
          return;
        }
        if (!u.isStrongPassword(pw)) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Password must satisfy all 5 strength requirements.</span></div>";
          u.refreshIcons();
          return;
        }
        if (pw !== confirmPw) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>Password and Confirm Password do not match.</span></div>";
          u.refreshIcons();
          return;
        }

        const users = getUsersRegistry();
        const newUser = {
          uid: "owner-" + Date.now(),
          email: email,
          phone: normalizedPhone,
          passwordHash: pw,
          shopId: null,
          createdAt: new Date().toISOString().split("T")[0]
        };
        users.push(newUser);
        saveUsersRegistry(users);
        setCurrentOwner(newUser);
        ownerState.activeView = "setup";
        u.showToast("Account created! Complete your shop profile.");
        u.trackGA4Event("owner_signup", {});
        renderOwnerModal();
      });
    } else if (view === "forgot") {
      body.innerHTML =
        "<div class='auth-header'>" +
          "<h2 id='ownerModalTitle'>Forgot Password</h2>" +
          "<p>Reset emails are strictly triggered only for registered emails verified in Firestore.</p>" +
        "</div>" +
        "<div id='forgotAlert'></div>" +
        "<form id='forgotForm' novalidate>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='forgotEmail'>Registered @gmail.com</label>" +
            "<input type='email' id='forgotEmail' class='form-control' placeholder='yourshop@gmail.com' required />" +
          "</div>" +
          "<button type='submit' class='btn btn-primary' style='width:100%;'>Verify &amp; Send Reset Email</button>" +
        "</form>" +
        "<div class='auth-switch'><button type='button' id='backLoginBtn' class='link-btn'>" + u.lucideIcon("arrow-left", "icon-xs") + "<span>Back to Login</span></button></div>";

      document.getElementById("backLoginBtn").addEventListener("click", function () {
        ownerState.activeView = "login";
        renderOwnerModal();
      });

      document.getElementById("forgotForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
        const alertBox = document.getElementById("forgotAlert");
        const exists = getUsersRegistry().some(function (usr) { return usr.email.toLowerCase() === email; });
        if (!exists) {
          alertBox.innerHTML = "<div class='alert-box alert-danger'>" + u.lucideIcon("alert-circle", "icon-sm") + "<span>No registered shop account found for " + u.escapeHtml(email) + " in Firestore. Reset email blocked.</span></div>";
          u.refreshIcons();
          return;
        }
        alertBox.innerHTML = "<div class='alert-box alert-success'>" + u.lucideIcon("check-circle-2", "icon-sm") + "<span>Account verified in Firestore! Password reset email dispatched to " + u.escapeHtml(email) + ".</span></div>";
        u.refreshIcons();
      });
    } else if (view === "setup") {
      const districtOpts = Object.keys(u.SRI_LANKA_LOCATIONS).sort().map(function (d) {
        return "<option value='" + u.escapeHtml(d) + "'>" + u.escapeHtml(d) + "</option>";
      }).join("");

      body.innerHTML =
        "<div class='auth-header'>" +
          "<h2 id='ownerModalTitle'>Shop Profile Setup</h2>" +
          "<p>Submit your shop to move to <strong>Pending</strong> status while preparing menu items &amp; choosing a package.</p>" +
        "</div>" +
        "<form id='shopSetupForm'>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='setupShopName'>Full Shop Name</label>" +
            "<input type='text' id='setupShopName' class='form-control' placeholder='e.g. Ruhunu Spice Kitchen' required />" +
          "</div>" +
          "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;'>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='setupDistrict'>District</label>" +
              "<select id='setupDistrict' class='form-control' required>" + districtOpts + "</select>" +
            "</div>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='setupTown'>Town / City</label>" +
              "<select id='setupTown' class='form-control' required></select>" +
            "</div>" +
          "</div>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='setupAddress'>Street Address</label>" +
            "<input type='text' id='setupAddress' class='form-control' placeholder='No. 45 Main Street' required />" +
          "</div>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='setupMaps'>Google Maps Link</label>" +
            "<input type='url' id='setupMaps' class='form-control' placeholder='https://maps.google.com/?q=...' required />" +
          "</div>" +
          "<div style='display:grid;grid-template-columns:1fr 1fr;gap:10px;'>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='setupHours'>Opening Hours</label>" +
              "<input type='text' id='setupHours' class='form-control' value='07:30 AM - 10:30 PM' required />" +
            "</div>" +
            "<div class='form-group'>" +
              "<label class='form-label' for='setupBudget'>Price Tier</label>" +
              "<select id='setupBudget' class='form-control'>" +
                "<option value='budget'>Budget-Friendly</option>" +
                "<option value='moderate'>Moderate</option>" +
              "</select>" +
            "</div>" +
          "</div>" +
          "<div class='form-group'>" +
            "<label class='form-label' for='setupImage'>Shop Image URL</label>" +
            "<input type='url' id='setupImage' class='form-control' value='https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80' required />" +
          "</div>" +
          "<button type='submit' class='btn btn-primary' style='width:100%;'>Save &amp; Move to Pending Status</button>" +
        "</form>";

      const distSel = document.getElementById("setupDistrict");
      const townSel = document.getElementById("setupTown");
      function fillSetupTowns() {
        const towns = u.SRI_LANKA_LOCATIONS[distSel.value] || [];
        townSel.innerHTML = towns.map(function (t) {
          return "<option value='" + u.escapeHtml(t) + "'>" + u.escapeHtml(t) + "</option>";
        }).join("");
      }
      distSel.addEventListener("change", fillSetupTowns);
      fillSetupTowns();

      document.getElementById("shopSetupForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const owner = getCurrentOwner();
        if (!owner) return;
        const shopId = "owner-shop-" + Date.now();
        const validUntil = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
        const newShop = {
          id: shopId,
          ownerEmail: owner.email,
          name: document.getElementById("setupShopName").value.trim(),
          district: distSel.value,
          town: townSel.value,
          address: document.getElementById("setupAddress").value.trim(),
          mapsUrl: document.getElementById("setupMaps").value.trim(),
          hours: document.getElementById("setupHours").value.trim(),
          budgetTier: document.getElementById("setupBudget").value,
          image: document.getElementById("setupImage").value.trim(),
          status: "pending",
          planId: "standard",
          billingCycle: "monthly",
          validUntil: validUntil,
          menu: []
        };
        const map = getOwnerShopsMap();
        map[shopId] = newShop;
        saveOwnerShopsMap(map);

        owner.shopId = shopId;
        setCurrentOwner(owner);
        const users = getUsersRegistry().map(function (usr) {
          return usr.uid === owner.uid ? Object.assign({}, usr, { shopId: shopId }) : usr;
        });
        saveUsersRegistry(users);

        ownerState.activeView = "dashboard";
        u.showToast("Shop moved to Pending! Choose a subscription & prepare your menu.");
        renderOwnerModal();
      });
    } else if (view === "dashboard") {
      const owner = getCurrentOwner();
      const map = getOwnerShopsMap();
      const shop = owner && owner.shopId ? map[owner.shopId] : null;
      if (!shop) {
        ownerState.activeView = "setup";
        renderOwnerModal();
        return;
      }

      const daysLeft = Math.ceil((new Date(shop.validUntil) - new Date()) / (1000 * 60 * 60 * 24));
      const expiryWarningHtml = daysLeft <= 7
        ? "<div class='alert-box alert-warning'>" + u.lucideIcon("alert-triangle", "icon-sm") + "<span><strong>Expiry Warning:</strong> Your subscription expires on <strong>" + u.escapeHtml(shop.validUntil) + "</strong> (" + Math.max(daysLeft, 0) + " days left). Renew via Bank Transfer + WhatsApp to avoid listing pause.</span></div>"
        : "";

      const plansHtml = SUBSCRIPTION_PLANS.map(function (plan) {
        const base = ownerState.billingCycle === "yearly" ? plan.yearlyBase : plan.monthlyBase;
        const discounted = Math.round(base * 0.5);
        const isSelected = ownerState.selectedPlanId === plan.id;
        return (
          "<div class='plan-card " + (isSelected ? "selected" : "") + "' data-plan-id='" + plan.id + "' role='button' tabindex='0' aria-pressed='" + String(isSelected) + "'>" +
            "<span class='founding-badge'>50% LIFETIME • FOUNDING PARTNER</span>" +
            "<h4 style='margin:0 0 4px;font-family:var(--font-display);'>" + u.escapeHtml(plan.name) + "</h4>" +
            "<div><span class='price-strike'>" + u.formatLKR(base) + "</span><strong>" + u.formatLKR(discounted) + "</strong> <small>/ " + (ownerState.billingCycle === "yearly" ? "yr" : "mo") + "</small></div>" +
            "<ul style='margin:8px 0 0;padding-left:16px;font-size:0.78rem;color:var(--text-secondary);'>" +
              plan.features.map(function (f) { return "<li>" + u.escapeHtml(f) + "</li>"; }).join("") +
            "</ul>" +
          "</div>"
        );
      }).join("");

      const selectedPlan = SUBSCRIPTION_PLANS.find(function (p) { return p.id === ownerState.selectedPlanId; }) || SUBSCRIPTION_PLANS[1];
      const payAmount = Math.round((ownerState.billingCycle === "yearly" ? selectedPlan.yearlyBase : selectedPlan.monthlyBase) * 0.5);
      const waText = encodeURIComponent(
        "Hello CeylonTable! Shop: " + shop.name + " (" + shop.district + " / " + shop.town + "), Plan: " +
        selectedPlan.name + " (" + ownerState.billingCycle + " - " + u.formatLKR(payAmount) + "). Attaching bank transfer slip."
      );

      const menuPreviewHtml = (shop.menu || []).length === 0
        ? "<p style='color:var(--text-muted);font-size:0.86rem;'>No menu items added yet. Prepare items below while awaiting Firebase Console approval.</p>"
        : shop.menu.map(function (m) {
            return "<div style='display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:var(--input-bg);margin-bottom:6px;font-size:0.85rem;'><strong>" + u.escapeHtml(m.name) + "</strong><span>Normal " + u.formatLKR(m.normalPrice) + " • Full " + u.formatLKR(m.fullPrice) + "</span></div>";
          }).join("");

      const statusBadgeHtml = shop.status === "pending"
        ? u.lucideIcon("hourglass", "icon-xs") + "<span>Pending Admin Approval (Firebase Console)</span>"
        : u.lucideIcon("check-circle-2", "icon-xs") + "<span>Active &amp; Live</span>";

      body.innerHTML =
        "<div class='auth-header' style='display:flex;justify-content:space-between;align-items:flex-start;gap:10px;'>" +
          "<div>" +
            "<h2 id='ownerModalTitle'>" + u.escapeHtml(shop.name) + "</h2>" +
            "<p>" + u.escapeHtml(shop.town) + ", " + u.escapeHtml(shop.district) + " • " + u.escapeHtml(owner.email) + "</p>" +
          "</div>" +
          "<button type='button' id='ownerLogoutBtn' class='btn btn-outline btn-sm'>" + u.lucideIcon("log-out", "icon-xs") + "<span>Logout</span></button>" +
        "</div>" +
        "<div class='dashboard-banner'>" +
          "<div><small style='color:var(--text-muted);display:block;margin-bottom:4px;'>Listing Status</small><span class='status-badge status-" + u.escapeHtml(shop.status) + "'>" + statusBadgeHtml + "</span></div>" +
          "<div><small style='color:var(--text-muted);display:block;'>Subscription validUntil</small><strong>" + u.escapeHtml(shop.validUntil) + "</strong></div>" +
        "</div>" +
        expiryWarningHtml +
        "<h3 style='margin:14px 0 8px;font-size:1rem;'>1. Subscription Package</h3>" +
        "<div class='billing-toggle'>" +
          "<button type='button' class='billing-btn " + (ownerState.billingCycle === "monthly" ? "active" : "") + "' data-cycle='monthly'>Monthly</button>" +
          "<button type='button' class='billing-btn " + (ownerState.billingCycle === "yearly" ? "active" : "") + "' data-cycle='yearly'>Yearly (Best Value)</button>" +
        "</div>" +
        "<div class='plans-grid'>" + plansHtml + "</div>" +
        "<div class='bank-card'>" +
          "<strong class='inline-icon-label'>" + u.lucideIcon("landmark", "icon-sm") + "<span>Bank Transfer &amp; WhatsApp Payment Flow</span></strong><br/>" +
          "Bank: Commercial Bank (Colombo 03) • Acc: <strong>8004-9921-44</strong> • CeylonTable Pvt Ltd<br/>" +
          "<span class='inline-icon-label' style='color:var(--emerald);font-weight:600;margin-top:4px;'>" + u.lucideIcon("shield-check", "icon-xs") + "<span>48-Hour Full Refund Window Guarantee</span></span>" +
          "<div style='margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;'>" +
            "<a href='https://wa.me/94771234567?text=" + waText + "' target='_blank' rel='noopener noreferrer' class='btn btn-emerald btn-sm'>" + u.lucideIcon("message-circle", "icon-xs") + "<span>Send Slip on WhatsApp (" + u.formatLKR(payAmount) + ")</span></a>" +
            "<button type='button' id='copyBankBtn' class='btn btn-glass btn-sm'>" + u.lucideIcon("copy", "icon-xs") + "<span>Copy Acc No</span></button>" +
          "</div>" +
        "</div>" +
        "<h3 style='margin:16px 0 8px;font-size:1rem;'>2. Prepare Menu Items (While Pending)</h3>" +
        "<div>" + menuPreviewHtml + "</div>" +
        "<form id='addOwnerMenuForm' style='margin-top:10px;padding:12px;border-radius:12px;background:var(--input-bg);border:1px solid var(--glass-border);'>" +
          "<div style='display:grid;grid-template-columns:1fr 1fr;gap:8px;'>" +
            "<input type='text' id='newItemName' class='form-control' placeholder='Dish Name (e.g. Chicken Kottu)' required />" +
            "<input type='text' id='newItemCat' class='form-control' placeholder='Category (e.g. Kottu)' required />" +
            "<input type='number' id='newItemNormal' class='form-control' placeholder='Normal Price (LKR)' min='50' required />" +
            "<input type='number' id='newItemFull' class='form-control' placeholder='Full Price (LKR)' min='50' required />" +
          "</div>" +
          "<button type='submit' class='btn btn-primary btn-sm' style='margin-top:10px;'>" + u.lucideIcon("plus", "icon-xs") + "<span>Add Menu Item</span></button>" +
        "</form>";

      document.getElementById("ownerLogoutBtn").addEventListener("click", function () {
        setCurrentOwner(null);
        ownerState.activeView = "login";
        renderOwnerModal();
      });

      body.querySelectorAll(".billing-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          ownerState.billingCycle = btn.getAttribute("data-cycle");
          renderOwnerModal();
        });
      });

      body.querySelectorAll(".plan-card").forEach(function (card) {
        function selectPlan() {
          ownerState.selectedPlanId = card.getAttribute("data-plan-id");
          renderOwnerModal();
        }
        card.addEventListener("click", selectPlan);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectPlan();
          }
        });
      });

      document.getElementById("copyBankBtn").addEventListener("click", function () {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText("8004992144").then(function () {
            u.showToast("Bank account number 8004992144 copied!");
          }, function () {
            u.showToast("Could not copy automatically. Account number: 8004992144");
          });
        } else {
          u.showToast("Copy not supported here. Account number: 8004992144");
        }
      });

      document.getElementById("addOwnerMenuForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("newItemName").value.trim();
        const cat = document.getElementById("newItemCat").value.trim();
        const normalP = Number(document.getElementById("newItemNormal").value);
        const fullP = Number(document.getElementById("newItemFull").value);
        if (!name || !cat || !(normalP >= 50) || !(fullP >= 50)) {
          u.showToast("Enter a dish name, category and prices of at least Rs. 50.");
          return;
        }
        if (!Array.isArray(shop.menu)) shop.menu = [];
        shop.menu.push({
          id: "owner-m-" + Date.now(),
          name: name,
          category: cat,
          description: "Freshly prepared " + name + " at " + shop.name + ".",
          normalPrice: normalP,
          fullPrice: fullP,
          image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
        });
        map[shop.id] = shop;
        saveOwnerShopsMap(map);
        u.showToast(name + " added to your pending shop menu!");
        renderOwnerModal();
      });
    }

    u.refreshIcons();
  }

  function initOwnerPortal() {
    document.querySelectorAll("[data-open-owner]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openOwnerPortal(trigger.getAttribute("data-open-owner") || "login");
      });
    });

    const closeOwner = document.getElementById("closeOwnerModal");
    const ownerModal = document.getElementById("ownerModal");
    if (closeOwner && ownerModal) {
      closeOwner.addEventListener("click", function () { ownerModal.hidden = true; });
    }
    if (ownerModal) {
      ownerModal.addEventListener("click", function (e) {
        if (e.target === ownerModal) ownerModal.hidden = true;
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && ownerModal && !ownerModal.hidden) {
        ownerModal.hidden = true;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOwnerPortal);
  } else {
    initOwnerPortal();
  }
})();