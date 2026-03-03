const form = document.getElementById("bookingForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // console.log(data);
    console.table(data);
});


// Payment
(function () {
    const creditRadio = document.getElementById('creditRadio');
    const walletRadio = document.getElementById('walletRadio');
    const cashRadio = document.getElementById('cashRadio');
    const creditCardSection = document.getElementById('creditCardDetails');
    const hiddenInput = document.getElementById('selectedPaymentMethod');

    function updatePaymentMethod(value) {
        hiddenInput.value = value;

        if (value === 'creditCard') {
            creditCardSection.style.display = 'block';
        } else {
            creditCardSection.style.display = 'none';
        }

        console.log('Payment method changed to:', value);
    }

    creditRadio.addEventListener('change', function () {
        if (this.checked) {
            updatePaymentMethod('creditCard');
        }
    });

    walletRadio.addEventListener('change', function () {
        if (this.checked) {
            updatePaymentMethod('wallet');
        }
    });

    cashRadio.addEventListener('change', function () {
        if (this.checked) {
            updatePaymentMethod('cash');
        }
    });

    if (creditRadio.checked) {
        updatePaymentMethod('creditCard');
    } else if (walletRadio.checked) {
        updatePaymentMethod('wallet');
    } else if (cashRadio.checked) {
        updatePaymentMethod('cash');
    }
})();

// redister
document.getElementById('password').addEventListener('input', function (e) {
    const password = e.target.value;
    const strengthBar = document.getElementById('strengthBar');

    strengthBar.className = 'password-strength-bar';

    if (password.length === 0) {
        strengthBar.style.width = '0%';
    } else if (password.length < 6) {
        strengthBar.classList.add('weak');
    } else if (password.length < 10) {
        strengthBar.classList.add('medium');
    } else {
        strengthBar.classList.add('strong');
    }
});