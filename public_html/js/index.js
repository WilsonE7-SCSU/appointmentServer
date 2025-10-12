// Get button elements and assign event handlers
const scheduleBtn = document.getElementById("schedule");
const cancelBtn = document.getElementById("cancel");
const checkBtn = document.getElementById("check");
scheduleBtn.addEventListener("click", scheduleAppt);
cancelBtn.addEventListener("click", cancelAppt);
checkBtn.addEventListener("click", checkAppt);

// Send AJAX request to schedule an appointment
function scheduleAppt() {
	// Get values of input boxes
	const nameBox = document.getElementById("name");
	let name = nameBox.value;
	const dayBox = document.getElementById("day");
	let day = dayBox.value;
	const timeBox = document.getElementById("Time");
	let time = timeBox.value;

	// AJAX Request
	let xhttp = new XMLHttpRequest();
	xhttp.onload = loadResults;
	xhttp.onerror = function(){alert("Communication Error");};
	xhttp.open("GET", "http://34.9.162.78/schedule?name=" + name + "&day=" + day + "&time=" + time);
	xhttp.send();
}

// Send AJAX request to cancel appointment
function cancelAppt() {
	// Get values of input boxes
	const nameBox = document.getElementById("name");
	let name = nameBox.value;
	const dayBox = document.getElementById("day");
	let day = dayBox.value;
	const timeBox = document.getElementById("Time");
	let time = timeBox.value;

	// AJAX Request
	let xhttp = new XMLHttpRequest();
	xhttp.onload = loadResults;
	xhttp.onerror = function(){alert("Communication Error");};
	xhttp.open("GET", "http://34.9.162.78/cancel?name=" + name + "&day=" + day + "&time=" + time);
	xhttp.send();
}

// Send AJAX request to check appointment availability
function checkAppt() {
	// Get values of input boxes
	const nameBox = document.getElementById("name");
	let name = nameBox.value;
	const dayBox = document.getElementById("day");
	let day = dayBox.value;
	const timeBox = document.getElementById("Time");
	let time = timeBox.value;

	// AJAX Request
	let xhttp = new XMLHttpRequest();
	xhttp.onload = loadResults;
	xhttp.onerror = function(){alert("Communication Error");};
	xhttp.open("GET", "http://34.9.162.78/check?name=" + name + "&day=" + day + "&time=" + time);
	xhttp.send();
}

// General function to load server response
function loadResults() {
	if (this.status == 200) {
		document.getElementById("results").innerText = this.responseText;
	}
	else {
		alert(this.responseText);
	}
}
