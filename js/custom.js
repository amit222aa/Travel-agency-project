

/*--------------------- Copyright (c) 2023
[Master Javascript]
Project: Travel Agency html
-------------------------------------------------------------------*/
(function ($) {
	"use strict";
	var TravelAgency = {
		initialised: false,
		version: 1.0,
		mobile: false,
		init: function () {
			if (!this.initialised) {
				this.initialised = true;
			}
			else {
				return;
			}
			/*-------------- Travel Agency Functions Calling ---------------------------------------------------
			------------------------------------------------------------------------------------------------*/
			this.banner_slider();
			this.package_slider();
			this.service_slider();
			this.bottom_top();
			this.loader();	
			this.toggle_menu();
			this.auth_features();
			this.navbar();
		},

		/*-------------- Travel Agency Functions Calling ---------------------------------------------------
		--------------------------------------------------------------------------------------------------*/
		// Banner Slider
		banner_slider: function () {
			var swiper = new Swiper(".tra_banner_slider", {
				effect: "fade",
      			loop: true,
				speed: 2000,
				grabCursor: true,
				navigation: {
			        nextEl: "#tra_bnr_next",
			        prevEl: "#tra_bnr_prev",
			    },
    		});
		},

		// Package Slider			
		package_slider: function () {
			var swiper = new Swiper('.tra_pack_slider', {
				loop: true,
				speed: 2000,
				slidesPerView: 4,
		      	spaceBetween: 30,
		      	centeredSlides: true,
		      	pagination: {
		      	  el: ".swiper-pagination",
		      	  clickable: true,
		      	},
				breakpoints: {
					1500: {
						slidesPerView: 4,
						spaceBetween: 30,
					},
					1400: {
						slidesPerView: 3,
						spaceBetween: 30,
					},
					1199: {
						slidesPerView: 3,
						spaceBetween: 30,
					},
					992: {
						slidesPerView: 2,
						spaceBetween: 30,
					},
					768: {
						slidesPerView: 2,
						spaceBetween: 30,
					},
					650: {
						slidesPerView: 2,
						spaceBetween: 15,
					},
					320: {
						slidesPerView: 1,
						spaceBetween: 15,
					}
					,
					0: {
						slidesPerView: 1,
						spaceBetween: 15,
					}
				}
			});
		},

		// Service Slider
		service_slider: function () {
			var swiper = new Swiper(".tra_service_slider", {
				slidesPerView: 3,
				spaceBetween: 30,
				loop: true,
				speed: 2000,
				navigation: {
        			nextEl: "#tra_service_next",
        			prevEl: "#tra_service_prev",
      			},
				breakpoints: {
					1199: {
						slidesPerView: 3,
						spaceBetween: 30,
					},
					992: {
						slidesPerView: 3,
						spaceBetween: 30,
					},
					768: {
						slidesPerView: 2,
						spaceBetween: 30,
					},
					575: {
						slidesPerView: 1,
						spaceBetween: 15,
					},
					320: {
						slidesPerView: 1,
						spaceBetween: 15,
					}
					,
					0: {
						slidesPerView: 1,
						spaceBetween: 15,
					}
				}
    		});
		},
		
		// Bottom To Top
		bottom_top: function () {
			if ($('#button').length > 0) {
				var btn = $('#button');
				var fixed = $('.pp-header-wrapper');
				$(window).scroll(function () {
					if ($(window).scrollTop() > 300) {
						btn.addClass('show');
						fixed.addClass('pp-header-fixed');
					} else {
						btn.removeClass('show');
						fixed.removeClass('pp-header-fixed');
					}
				});
				btn.on('click', function (e) {
					e.preventDefault();
					$('html, body').animate({ scrollTop: 0 }, '300');
				});
			}
		},
		
		// loader			
		loader: function () {
			jQuery(window).on('load', function () {
				$(".loader").fadeOut();
				$(".spinner").delay(500).fadeOut("slow");
			});
		},
		
		// toggle menu
		toggle_menu: function(){
			$('.tra_toggle_menu, .tra_body_overlay').on('click', function () {
				$('body').toggleClass('menu-open');
				$('.tra_menu').toggleClass('mt_bgtempconatainer');
			})
		},

		auth_features: function () {
			var authMessage = document.getElementById('auth-message');
			var bookingMessage = document.getElementById('booking-message');
			var bookingList = document.getElementById('booking-list');
			var loginForm = document.getElementById('login-form');
			var registerForm = document.getElementById('register-form');
			var bookingForm = document.getElementById('booking-form');
			var toggleButtons = document.querySelectorAll('.tra-auth-toggle button');
			var accountPanel = document.getElementById('account-panel');
			var logoutBtn = document.getElementById('logout-btn');
			var state = { user: null, bookings: [] };

			function showMessage(element, message, type) {
				if (!element) return;
				if (!message) {
					element.textContent = '';
					element.className = 'tra-status';
					return;
				}
				element.textContent = message;
				element.className = 'tra-status ' + type;
			}

			function saveSession(user) {
				localStorage.setItem('tra-user', JSON.stringify(user));
			}

			function clearSession() {
				localStorage.removeItem('tra-user');
				state.user = null;
				state.bookings = [];
			}

			function setFormMode(mode) {
				if (loginForm && registerForm) {
					loginForm.classList.toggle('tra-hidden', mode !== 'login');
					registerForm.classList.toggle('tra-hidden', mode !== 'register');
				}
				toggleButtons.forEach(function (btn) {
					btn.classList.toggle('active', btn.getAttribute('data-form') === mode);
				});
			}

function parseJsonResponse(response) {
					return response.text().then(function (text) {
						if (!text) {
							return {};
						}
						try {
							return JSON.parse(text);
						} catch (error) {
							return { message: 'Invalid server response.' };
						}
					});
				}

				function showFieldError(inputEl, message) {
					if (!inputEl) return;
					var group = inputEl.closest('.tra_form_group');
					if (group) {
						group.classList.add('tra-has-error');
						var err = group.querySelector('.tra-field-error');
						if (!err) {
							err = document.createElement('div');
							err.className = 'tra-field-error';
							err.style.color = '#dc3545';
							err.style.fontSize = '12px';
							group.appendChild(err);
						}
						err.textContent = message;
					}
					inputEl.focus();
				}

				function clearFieldErrors(formEl) {
					if (!formEl) return;
					var groups = formEl.querySelectorAll('.tra_form_group');
					groups.forEach(function (g) {
						g.classList.remove('tra-has-error');
						var err = g.querySelector('.tra-field-error');
						if (err) err.remove();
					});
				}

				function validateRegistration() {
					clearFieldErrors(registerForm);
					var nameEl = registerForm.querySelector('#register-name');
					var emailEl = registerForm.querySelector('#register-email');
					var passEl = registerForm.querySelector('#register-password');

					var name = (nameEl.value || '').trim();
					var email = (emailEl.value || '').trim();
					var password = passEl.value || '';

					if (!name) {
						showFieldError(nameEl, 'Full name is required.');
						return null;
					}
					if (!/^[A-Za-z ]{2,50}$/.test(name)) {
						showFieldError(nameEl, 'Name must be 2-50 characters (letters and spaces only).');
						return null;
					}

					if (!email) {
						showFieldError(emailEl, 'Email is required.');
						return null;
					}
					if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
						showFieldError(emailEl, 'Enter a valid email address.');
						return null;
					}

					if (!password) {
						showFieldError(passEl, 'Password is required.');
						return null;
					}
					if (password.length < 8) {
						showFieldError(passEl, 'Password must be at least 8 characters.');
						return null;
					}
					if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
						showFieldError(passEl, 'Password must contain at least 1 letter and 1 number.');
						return null;
					}

					return {
						name: name,
						email: email.toLowerCase(),
						password: password
					};
				}

				function validateLogin() {
					clearFieldErrors(loginForm);
					var emailEl = loginForm.querySelector('#login-email');
					var passEl = loginForm.querySelector('#login-password');

					var email = (emailEl.value || '').trim();
					var password = passEl.value || '';

					if (!email) {
						showFieldError(emailEl, 'Email is required.');
						return null;
					}
					if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
						showFieldError(emailEl, 'Enter a valid email address.');
						return null;
					}
					if (!password) {
						showFieldError(passEl, 'Password is required.');
						return null;
					}
					return {
						email: email.toLowerCase(),
						password: password
					};
				}
			function parseJsonResponse(response) {
				return response.text().then(function (text) {
					if (!text) {
						return {};
					}
					try {
						return JSON.parse(text);
					} catch (error) {
						return { message: 'Invalid server response.' };
					}
				});
			}

			function renderBookings(list) {
				if (!bookingList) return;
				if (!list.length) {
					bookingList.innerHTML = '<p class="tra-empty-state">No bookings yet.</p>';
					return;
				}
				bookingList.innerHTML = '<ul class="tra-booking-list">' + list.map(function (item) {
					var packageName = item.packageName || item.package_name || 'Trip package';
					var travelDate = item.travelDate || item.travel_date || 'TBD';
					return '<li class="tra-booking-item"><strong>' + (item.destination || 'Unknown destination') + '</strong><br>' + packageName + '<br>Travelers: ' + (item.travelers || 1) + '<br>Date: ' + travelDate + '</li>';
				}).join('') + '</ul>';
			}

			function updateUI() {
				var userName = document.getElementById('current-user-name');
				if (userName) {
					userName.textContent = state.user ? state.user.name : 'Guest';
				}
				if (accountPanel) {
					accountPanel.classList.toggle('tra-auth-logged-in', !!state.user);
				}
				if (bookingForm) {
					var fields = bookingForm.querySelectorAll('input, select, textarea');
					fields.forEach(function (field) {
						field.disabled = !state.user;
					});
					var submitButton = bookingForm.querySelector('button[type="submit"]');
					if (submitButton) {
						submitButton.disabled = !state.user;
					}
				}
				if (!state.user) {
					showMessage(bookingMessage, 'Please sign in to save a booking.', 'info');
					if (bookingList) {
						bookingList.innerHTML = '<p class="tra-empty-state">Login to see your bookings.</p>';
					}
					return;
				}
				showMessage(bookingMessage, '', '');
				loadBookings(state.user.email);
			}

			function loadBookings(email) {
				if (!email) return;
				fetch('/api/bookings/' + encodeURIComponent(email))
					.then(function (response) {
						return parseJsonResponse(response);
					})
					.then(function (data) {
						state.bookings = Array.isArray(data) ? data : [];
						renderBookings(state.bookings);
					})
					.catch(function () {
						showMessage(bookingMessage, 'Unable to load your bookings right now.', 'error');
					});
			}

			if (loginForm) {
				loginForm.addEventListener('submit', function (event) {
					event.preventDefault();
					var payload = {
						email: loginForm.querySelector('#login-email').value,
						password: loginForm.querySelector('#login-password').value
					};
					fetch('/api/login', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(payload)
					})
						.then(function (response) {
							return parseJsonResponse(response).then(function (data) {
								if (!response.ok) throw new Error(data.message || 'Login failed');
								return data;
							});
						})
						.then(function (data) {
							state.user = data.user;
							saveSession(state.user);
							showMessage(authMessage, 'Welcome back! Your account is ready.', 'success');
							updateUI();
						})
						.catch(function (error) {
							showMessage(authMessage, error.message, 'error');
						});
				});
			}

if (registerForm) {
				registerForm.addEventListener('submit', function (event) {
					event.preventDefault();

					var payload = validateRegistration();
					if (!payload) {
						showMessage(authMessage, 'Please fix the highlighted fields.', 'error');
						return;
					};
					fetch('/api/register', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(payload)
					})
						.then(function (response) {
							return parseJsonResponse(response).then(function (data) {
								if (!response.ok) throw new Error(data.message || 'Registration failed');
								return data;
							});
						})
						.then(function (data) {
							state.user = data;
							saveSession(state.user);
							showMessage(authMessage, 'Account created. You can now make bookings.', 'success');
							updateUI();
						})
						.catch(function (error) {
							showMessage(authMessage, error.message, 'error');
						});
				});
			}

			if (bookingForm) {
				bookingForm.addEventListener('submit', function (event) {
					event.preventDefault();
					if (!state.user) {
						showMessage(bookingMessage, 'Please log in before booking.', 'info');
						return;
					}
					var payload = {
						userEmail: state.user.email,
						destination: bookingForm.querySelector('#booking-destination').value,
						packageName: bookingForm.querySelector('#booking-package').value,
						travelers: Number(bookingForm.querySelector('#booking-travelers').value),
						travelDate: bookingForm.querySelector('#booking-date').value,
						notes: bookingForm.querySelector('#booking-notes').value
					};
					fetch('/api/bookings', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(payload)
					})
						.then(function (response) {
							return parseJsonResponse(response).then(function (data) {
								if (!response.ok) throw new Error(data.message || 'Booking failed');
								return data;
							});
						})
						.then(function () {
							showMessage(bookingMessage, 'Booking saved successfully.', 'success');
							bookingForm.reset();
							loadBookings(state.user.email);
						})
						.catch(function (error) {
							showMessage(bookingMessage, error.message, 'error');
						});
				});
			}

			if (logoutBtn) {
				logoutBtn.addEventListener('click', function () {
					clearSession();
					showMessage(authMessage, 'You have been logged out.', 'info');
					updateUI();
				});
			}

			toggleButtons.forEach(function (button) {
				button.addEventListener('click', function () {
					setFormMode(button.getAttribute('data-form'));
				});
			});

			if (localStorage.getItem('tra-user')) {
				try {
					state.user = JSON.parse(localStorage.getItem('tra-user'));
				} catch (error) {
					clearSession();
				}
			}
			setFormMode('login');
			updateUI();
		},

		navbar: function() {
			$('.as-CommonClass-navbar').on('click',function (e) {
				var th = $(this).attr('top-h');
				var target = this.hash,
					$target = $(target);
	
				$('html, body').stop().animate({
					'scrollTop': $target.offset().top-th
				}, 100, 'swing', function () {
					window.location.hash = target;
				});
			});
		},
		
	};
	TravelAgency.init();

}(jQuery));

