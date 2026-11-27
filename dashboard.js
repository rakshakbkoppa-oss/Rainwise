let tankCapacity = 5000;

let totalCollected = Number(
	localStorage.getItem("rainwaterCollected") || 4000
);

let waterUsed = Number(
	localStorage.getItem("waterUsed") || 0
);

function updateDashboard() {

	let availableWater = totalCollected - waterUsed;

	let percentage = (availableWater / tankCapacity) * 100;

	// Update statistics

	document.getElementById("totalCollected").innerText =
		totalCollected.toLocaleString() + " L";

	document.getElementById("tankCapacity").innerText =
		tankCapacity.toLocaleString() + " L";

	document.getElementById("availableWater").innerText =
		availableWater.toLocaleString() + " L";

	document.getElementById("waterUsed").innerText =
		waterUsed.toLocaleString() + " L";

	// Update tank visualization

	document.getElementById("tankWater").style.height =
		percentage + "%";

	document.getElementById("tankLabel").innerText =
		Math.round(percentage) + "%";

	document.getElementById("progressBar").style.width =
		percentage + "%";

	document.getElementById("remainingSpace").innerText =
		(tankCapacity - availableWater).toLocaleString()
		+ " litres space remaining";

	// Update tank status

	let status = document.getElementById("tankStatus");

	let description =
		document.getElementById("tankDescription");

	if (percentage >= 90) {

		status.innerText = "Tank Status: Almost Full";

		description.innerText =
			"Warning! Your tank is nearly full. Check overflow arrangements.";

	} else if (percentage >= 50) {

		status.innerText = "Tank Status: Good";

		description.innerText =
			"Good water storage. Continue monitoring your tank.";

	} else if (percentage > 0) {

		status.innerText = "Tank Status: Low";

		description.innerText =
			"Water level is low. Use water carefully.";

	} else {

		status.innerText = "Tank Status: Empty";

		description.innerText =
			"Your tank is empty. Collect rainwater when available.";

	}

	// Smart recommendation

	let recommendation =
		document.getElementById("recommendation");

	if (percentage >= 90) {

		recommendation.innerText =
			"Your tank is nearly full! Make sure your overflow pipe " +
			"and recharge system are working safely.";

	} else if (percentage < 30) {

		recommendation.innerText =
			"Water level is low. Prioritize essential uses and " +
			"avoid unnecessary water consumption.";

	} else {

		recommendation.innerText =
			"Your water storage is healthy. Use harvested water " +
			"for gardening, cleaning and other suitable purposes.";

	}

	// Save information

	localStorage.setItem(
		"rainwaterCollected",
		totalCollected
	);

	localStorage.setItem(
		"waterUsed",
		waterUsed
	);
}


// Record water consumption

function addWaterUsage() {

	let input = document.getElementById("usageInput");

	let usage = Number(input.value);

	let availableWater = totalCollected - waterUsed;

	let message = document.getElementById("usageMessage");

	if (input.value === "" || usage <= 0) {

		message.innerText =
			"Please enter a valid water quantity.";

		return;
	}

	if (usage > availableWater) {

		message.innerText =
			"Not enough water available in your tank!";

		return;
	}

	waterUsed = waterUsed + usage;

	message.innerText =
		usage + " litres usage recorded successfully!";

	input.value = "";

	updateDashboard();
}


// Reset dashboard

function resetDashboard() {

	waterUsed = 0;

	totalCollected = 4000;

	localStorage.setItem(
		"rainwaterCollected",
		totalCollected
	);

	localStorage.setItem(
		"waterUsed",
		waterUsed
	);

	document.getElementById("usageMessage").innerText =
		"Dashboard reset successfully.";

	updateDashboard();
}


// Run dashboard when page opens

updateDashboard();
