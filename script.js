let i = 0
  let note = document.getElementById("note");
  let input1 = document.getElementById("name");
  let error = document.getElementById("error");
  let input2 = document.getElementById("gmail");
  let error2 = document.getElementById("error2");
  let input3 = document.getElementById("password");
  let error3 = document.getElementById("error3");
let error4 = document.getElementById("error4");
let error5 = document.getElementById("error5");
let error6 = document.getElementById("error6")
function datasaver(){
  let haserror = false
  if (input1.value == ""){
    input1.style.borderColor="red"
    error.innerHTML="Name is required!";
    error.style.color="red";
    haserror = true
  } else {
    input1.style.borderColor=""
    error.innerHTML=""
  }
  if (input2.value == ""){
    input2.style.borderColor="red"
    error2.innerHTML="Gmail is required!"
    error2.style.color="red"
    haserror = true
  } else {
    input2.style.borderColor=""
    error2.innerHTML=""
  }
  if (input3.value == ""){
    input3.style.borderColor="red"
    error3.innerHTML="Password is required"
    error3.style.color="red"
    haserror = true
  } else {
    input3.style.borderColor=""
    error3.innerHTML=""
  }
  if (!input2.value.endsWith("@gmail.com")){
    error4.innerHTML = "Gmail should end with : @gmail.com"
    error4.style.color = "red"
    input2.style.borderColor = "red"
    haserror = true
  } else {
    error4.innerHTML = ""
    input2.style.borderColor = ""
  }
  if (input3.value.length< 8){
    error5.innerHTML = "Password must contain at least 8 characters"
    error5.style.color = "red"
    input3.style.borderColor = "red"
    haserror = true
  } else {
    error5.innerHTML = ""
    input3.style.borderColor = ""
  }
  if (input1.value.length < 3){
    haserror = true
    error6.innerHTML = "Name must contain at least 3 characters"
    error6.style.color = "red"
    input1.style.borderColor = "red"
  } else {
    error6.innerHTML = ""
    error6.style.color = ""
    input1.style.borderColor = ""
  }
  if (haserror){
    return;
  }
  i++
  console.log("Account number " + i)
  console.log("Name: " + input1.value)
  console.log("Gmail: " + input2.value)
  console.log("Password: " + input3.value)
  if (note.value != ""){
    console.log("Note: " + note.value)
  }
    }
let checkpass = document.getElementById("checkbox");
checkpass.addEventListener("change",
function showpassword(){
  checkpass.checked == true ? input3.type = "text" : input3.type = "password"
})
