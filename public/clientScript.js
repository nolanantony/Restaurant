function show_res_details(){
    const name = document.getElementById("name").value
    const phno = document.getElementById("phno").value
    const email = document.getElementById("email").value
    const addMssg = document.getElementById("messagearea").value

    fetch('http://localhost:3000/reservation', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: name,
    email: email,
    phone: phno,
    additionalMsg: addMssg
  }),
})
.then(response => response.text())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));

    document.getElementById("details").style.display = "block";
    document.getElementById("rsv_btn").style.display = "none";

    document.getElementById("_name").innerText = name;
    document.getElementById("_phno").innerText = phno;
    document.getElementById("_email").innerText = email;
    document.getElementById("_addMsg").innerText = addMssg;

}