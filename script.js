const btn=document.querySelector("#bnt");

btn.addEventListener("click",(e)=>{
	e.preventDefault();
	const firstName=document.querySelector("#firstName").value;
    const lastName=document.querySelector("#lastName").value;
    const phoneNumber=document.querySelector("#phoneNumber").value;
    const emailId=document.querySelector("#emailId").value;
	alert(`First Name: ${firstName} Last Name: ${lastName} Phone Number: ${phoneNumber} Email ID: ${emailId}`);
})