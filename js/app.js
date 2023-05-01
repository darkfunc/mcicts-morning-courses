//Course Details Array

const courses = {
	"fund": {
		courseName: "Fundementals Of ICT",
		courseLink: "https://chat.whatsapp.com/FfcGf9C2Ict5c5kB9vXhH8",
		instructor: "Kalhara Gunawardhana",
		time: "Monday at 6.30 AM to 7.15 AM",
		description: "This course is recommended for students in grades 6 to 9 who are interested in learning the basics of ICT. Through this course, you will gain a fundamental understanding of ICT and how it is used in our daily lives. You will learn essential skills for using technology effectively and safely,. At the end of the course, you will receive a certificate that attests to your proficiency in ICT fundamentals. Join us and develop your ICT skills with hands-on experience and guidance from our experienced instructors."
	},
	"web": {
		courseName: "Web Designing",
		courseLink: "https://chat.whatsapp.com/FfcGf9C2Ict5c5kB9vXhH8",
		instructor: "Sihilel Himsara",
		time: "Tuesday at 6.30 AM to 7.15 AM",
		description: "This 3 month basic course is designed to give you a comprehensive introduction to the world of web design, with a focus on using WordPress as a content management system (CMS).This course is suitable for anyone who is interested in web design, regardless of their level of experience. Our experienced instructors will guide you through the process of creating stunning websites using WordPress, and you will have the opportunity to practice your skills through hands-on projects and exercises.At the end of this course, you will receive a certificate of completion, and you will also be given an assignment to create your own website using WordPress. This will allow you to put your skills into practice and create a website that showcases your creativity and technical abilities."
	},
	"video": {
		courseName: "Video Editing",
		courseLink: "https://chat.whatsapp.com/FfcGf9C2Ict5c5kB9vXhH8",
		instructor: "Vihain Bodiyabadu",
		time: "Wednesday at 6.30 AM to 7.15 AM",
		description: "This 3-month course will teach you how to use industry-leading software like Davinci Resolve and Adobe Premiere Pro to create professional-quality videos. You will learn the basic theories of video editing, as well as how to make a basic video, cut, edit, colour grade, and mix audio. The course includes practical assignments and upon completion of the final assignment, you will receive a certificate that attests to your proficiency in video editing. Join us and learn the art of video editing with hands-on experience using Davinci Resolve and Adobe Premiere Pro."
	},
	"office": {
		courseName: "Microsoft Office",
		courseLink: "https://chat.whatsapp.com/FfcGf9C2Ict5c5kB9vXhH8",
		instructor: "Sasiru Himan",
		time: "Thursday at 6.30 AM to 7.15 AM",
		description: "This 3-month course will teach you how to use Microsoft Excel, Word, and PowerPoint. Whether you're a beginner or have some experience with these software tools, this course is designed to be understandable for anyone. You will learn essential skills for data analysis and presentation, including how to create spreadsheets, documents, and presentations that are effective and visually appealing. At the end of the course, you will receive a certificate that attests to your proficiency in using Microsoft Office software. Join us and develop your skills in Microsoft Excel, Word, and PowerPoint with hands-on experience."
	},
}


//Code returning function

function returnText(courseName, courseLink, time, instructor, description) {
	let icon = ""
	switch (courseName) {
		case "Fundementals Of ICT":
			icon = `<i class='bx bx-desktop'></i>`
			break;
		case "Web Designing":
			icon = `<i class='bx bxl-wordpress'></i>`
			break;
		case "Video Editing":
			icon = `<i class='bx bx-camera-movie'></i>`
			break;
		case "Microsoft Office":
			icon = `<i><img src="./images/ms-office.svg"/></i>`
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
					<button><a href="${courseLink}">Enroll "${courseName}" class now</a></button>
				</div>
               <div class="text-content">
                 <a class="back" onclick="location.reload()">&lt; Back</a>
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
