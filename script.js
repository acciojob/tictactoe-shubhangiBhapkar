//your JS code here. If required.
const form = document.getElemetById("my-form");
const secPage = document.getElementById("sec-page");

form.addEventListener("submit", ()=>{
	e.preventDefault();
	form.style="display:none";
	secPage.style="display:block";
});
