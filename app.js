const alldiv = document.querySelectorAll("button");

for (let i = 0; i < alldiv.length; i++) {
	alldiv[i].addEventListener("contextmenu", (e) => {
		e.preventDefault();
		console.log("lol");
		alldiv[i].classlist.remove("green");
		alldiv[i].classlist.add("red");
	});

	alldiv[i].addEventListener("click", (e) => {
        e.preventDefault
		alldiv[i].classList.remove("red");
		alldiv[i].classList.add("green");
		console.log("ol");
	});
}
