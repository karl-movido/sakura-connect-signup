const container = document.getElementById('form-container');

container.addEventListener('click', (event) => {
	// Handle tab active switching
	const authTab = event.target.closest('.tab-btn');
	const viewLink = event.target.closest('[data-tab]');
	const control = authTab || viewLink;
	if (!control) return;

	event.preventDefault();
	const selectedTab = control.getAttribute('data-tab');

	document.querySelectorAll('.tab-btn').forEach((tab) => {
		tab.classList.remove('active');
	});

	if (authTab) {
		authTab.classList.add('active');
	} else {
		document.querySelector('.tab-btn[data-tab="register"]').classList.add('active');
	}

	document.querySelectorAll('.form-view').forEach((view) => {
		const dataView = view.dataset.view;

		if (dataView === selectedTab) {
			view.classList.add('active');
		} else {
			view.classList.remove('active');
		}
	});
});

// Handle form validation
const loginForm = document.getElementById('form-login');
const registerForm = document.getElementById('form-register');

loginForm.addEventListener('submit', (e) => {
	e.preventDefault();

	if (validateLoginForm(loginForm)) {
		alert('Login form is valid');
	}
});

registerForm.addEventListener('submit', (e) => {
	e.preventDefault();

	if (validateRegisterForm(registerForm)) {
		alert('Register form is valid');
	}
});

// Validate Login Form
function validateLoginForm(form) {
	let valid = true;

	const email = form.querySelector('[name="email"]');
	const password = form.querySelector('[name="password"]');

	if (!isRequired(email.value)) {
		setErrorFor(email, 'Email is required');
		valid = false;
	} else if (!isValidEmail(email.value)) {
		setErrorFor(email, 'Enter a valid email');
		valid = false;
	} else {
		setSuccessFor(email);
	}

	if (!isRequired(password.value)) {
		setErrorFor(password, 'Password is required');
		valid = false;
	} else {
		setSuccessFor(password);
	}

	return valid;
}

function validateRegisterForm(form) {
	let valid = true;

	const firstName = form.querySelector('[name="first-name"]');
	const lastName = form.querySelector('[name="last-name"]');
	const email = form.querySelector('[name="email"]');
	const phone = form.querySelector('[name="phone-number"]');
	const password = form.querySelector('[name="password"]');
	const confirmPassword = form.querySelector('[name="confirm-password"]');

	if (!isRequired(firstName.value)) {
		setErrorFor(firstName, 'First name is required');
		valid = false;
	} else {
		setSuccessFor(firstName);
	}

	if (!isRequired(lastName.value)) {
		setErrorFor(lastName, 'Last name is required');
		valid = false;
	} else {
		setSuccessFor(lastName);
	}

	if (!isRequired(email.value)) {
		setErrorFor(email, 'Email is required');
		valid = false;
	} else if (!isValidEmail(email.value)) {
		setErrorFor(email, 'Enter a valid email');
		valid = false;
	} else {
		setSuccessFor(email);
	}

	if (!isValidPhone(phone.value)) {
		setErrorFor(phone, 'Enter a valid phone number');
		valid = false;
	} else {
		setSuccessFor(phone);
	}

	if (!isRequired(password.value)) {
		setErrorFor(password, 'Password is required');
		valid = false;
	} else {
		setSuccessFor(password);
	}

	if (!isRequired(confirmPassword.value)) {
		setErrorFor(confirmPassword, 'Please confirm your password');
		valid = false;
	} else if (confirmPassword.value !== password.value) {
		setErrorFor(confirmPassword, 'Password does not match');
		valid = false;
	} else {
		setSuccessFor(confirmPassword);
	}

	return valid;
}

function isRequired(value) {
	return value.trim() !== '';
}

function isValidEmail(value) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(phone) {
	return /^09\d{9}$/.test(phone);
}

function hasMinLength(value, min) {
	return value.length >= min;
}

function setErrorFor(input, message) {
	const formField = input.parentElement;
	const errorMsg = formField.querySelector('.error-message');

	errorMsg.innerText = message;

	formField.classList.remove('success');
	formField.classList.add('error');
}

function setSuccessFor(input) {
	const formField = input.parentElement;
	const errorMsg = formField.querySelector('.error-message');

	errorMsg.innerText = '';

	formField.classList.remove('error');
	formField.classList.add('success');
}
