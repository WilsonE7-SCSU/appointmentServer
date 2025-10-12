const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const availableTimes = {
    Monday: ["1:00", "1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "4:30"],
    Tuesday: ["1:00", "1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "4:30"],
    Wednesday: ["1:00", "1:30", "2:00", "2:30", "3:00", "4:00", "4:30"],
    Thursday: ["1:00", "1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "4:30"],
    Friday: ["1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "4:30"],
};
const appointments = [
    {name: "James", day: "Wednesday", time: "3:30" },
    {name: "Lillie", day: "Friday", time: "1:00" }];

const myServer = http.createServer(function (req, res) {
	// Parse and print url to console
	let urlObj = url.parse(req.url, true);
	console.log(urlObj);

	// Check pathname
	switch (urlObj.pathname) {
		case "/schedule":
			schedule(urlObj.query, res);
			break;
		case "/cancel":
			cancel(urlObj.query, res);
			break;
		case "/check":
			check(urlObj.query, res);
			break;
		case "/":
			sendFile("/index.html", res);
			break;
		default:
			sendFile(urlObj.pathname, res);
	}
});

// Schedule an appointment
function schedule(qObj, res) {
	// Check if time is available and send appropriate response
	if (availableTimes[qObj.day].some(time => time == qObj.time))
	{
		// Remove selected time from availableTimes object
		let pos = availableTimes[qObj.day].indexOf(qObj.time);
		availableTimes[qObj.day].splice(pos, 1);

		// Add name, day, time to appointments array
		let appt = {name: qObj.name, day: qObj.day, time: qObj.time};
		appointments.push(appt);

		// Print affected data to console for testing
		console.log(availableTimes[qObj.day]);
		console.log(appointments);

		// Send success message
		respond(res, 200, "Your appointment is scheduled.");
	}
	else {
		respond(res, 400, "Time not available");
	}
}

// Cancel an existing appointment
function cancel(qObj, res) {
	// Check if appointment exists
	objExists = false;
	for (appt of appointments) {
		if (JSON.stringify(appt) === JSON.stringify(qObj)) {
			objExists = true;
			break;
		}
	}
	if (objExists == true) {
		// Remove appointment from appointments array
		let pos = appointments.indexOf(qObj);
		appointments.splice(pos, 1);

		// Add time to availableTimes object
		availableTimes[qObj.day].push(qObj.time);

		// Send success message
		respond(res, 200, "Your appointment is cancelled.");
	} else {
		respond(res, 400, "Appointment not found.");
	}
	/*if (appointments.some(appt => appt === qObj)) {
			}
	// Else: Raise error
	else {
		respond(res, 400, "Appointment not found.");
	}*/
}

// Check if a given time is available
function check(qObj, res){
	// Check if given time is in availableTimes object
	if (availableTimes[qObj.day].some(time => time == qObj.time))
		// Respond "Time available"
		respond(res, 200, "Time available");

	// Else: Respond "Time not available"
	else
		respond(res, 400, "Time not available");
}
// Send response
function respond(res, status, message) {
	res.writeHead(status, {'content-type':'text/plain'});
	res.write(message);
	res.end();
}

function sendFile(fPath, res) {
	let fname = "./public_html" + fPath;
	fs.readFile(fname, function(err, data) {
		if (err) {
			respond(res, 404, "File not found");
		}
		else {
			let ext = getContentType(fPath, res);
			/*let ext;
			switch (path.extname(fPath)) {
				case ".html":
					ext = 'text/html';
					break;
				case ".css":
					ext = 'text/css';
					break;
				case ".js":
					ext = 'text/javascript';
					break;
				default:
					respond(res, 400, "Unsupported file type");
			}*/
			if (ext) {
				res.writeHead(200, {'Content-Type':ext});
				res.write(data);
				res.end();
			}
		}
	}
	);
}

function getContentType(pathname, res) {
	switch (path.extname(pathname)) {
		case ".html":
			return 'text/html';
			break;
		case ".css":
			return 'text/css';
			break;
		case ".js":
			return 'text/javascript';
			break;
		default:
			respond(res, 400, "Unsupported file type");
	}
}

myServer.listen(80, function(){console.log('listening on port 80')});


