const container = document.getElementById('form-container');

container.addEventListener('click', (event) => {
	// Handle tab active switching
	const authTab = event.target.closest('.tab-btn');
	if (!authTab) return;

	const selectedTab = authTab.getAttribute('data-tab');

	document.querySelectorAll('.tab-btn').forEach((tab) => {
		tab.classList.remove('active');
	});
	authTab.classList.add('active');

	document.querySelectorAll('.form-view').forEach((view) => {
		const dataView = view.dataset.view;

		if (dataView === selectedTab) {
			view.classList.add('active');
		} else {
			view.classList.remove('active');
		}
	});
});
