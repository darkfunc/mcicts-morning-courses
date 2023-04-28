//Course Details Array

const courses = {
	"fund": {
		courseName: "Fundementals Of ICT",
		courseLink: "",
		instructor: "Kalhara Gunawardhana",
		time: "Monday at 6.30 AM to 7.15 AM",
		description: ""
	},
	"web": {
		courseName: "Web Design",
		courseLink: "",
		instructor: "Sihilel Himsara",
		time: "Tuesday at 6.30 AM to 7.15 AM",
		description: ""
	},
	"video": {
		courseName: "Video Editing",
		courseLink: "",
		instructor: "Vihain Bodiyabadu",
		time: "Wednesday at 6.30 AM to 7.15 AM",
		description: ""
	},
	"office": {
		courseName: "Microsoft Office",
		courseLink: "",
		instructor: "Sasiru Himan",
		time: "Thursday at 6.30 AM to 7.15 AM",
		description: ""
	},
}


//Code returning function

function returnText(courseName, courseLink, time, instructor, description) {
	let icon = ""
	switch (courseName) {
		case "Fundementals Of ICT":
			icon = `<i class='bx bx-desktop'></i>`
			break;
		case "Web Design":
			icon = `<i class='bx bxl-wordpress'></i>`
			break;
		case "Video Editing":
			icon = `<i class='bx bx-camera-movie'></i>`
			break;
		case "Microsoft Office":
			icon = `<i class='bx bxs-file-doc'></i>`
			break;
	}
	return `<div class="content">
				<h2>${courseName}</h2>
				<div class="thumbnail">
					${icon}
					<span>${courseName}</span>
				</div>
				<div class="description">
					<p><i class='bx bx-time-five'></i><span>${time}</span></p>
					<p><i class='bx bx-user-voice'></i> Conducted By: ${instructor}</span></p>
				</div>
				<div class="text-content">
					<p>${description}</p>
					<button><a href="${courseLink}">Enroll "${courseName}" class now...</a></button>
				</div>

			</div>`

}

const buttons = document.querySelectorAll('.btn')
buttons.forEach(btn => {
	btn.addEventListener('click', (b) => {
		let wrapper = document.querySelector('.wrapper');
		let course = courses[b.currentTarget.id];
		wrapper.innerHTML = returnText(course.courseName, course.courseLink, course.time, course.instructor, course.description)
		wrapper.classList.remove('hidden')
		document.querySelector('.container').classList.add('hidden');
	})
})
