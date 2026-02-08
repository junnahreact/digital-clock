let time = document.querySelector(".time")

 setInterval(() => {
    let now = new Date()
    let hour = now.getHours()
    let minute = now.getMinutes()
    let second = now.getSeconds()
    let ampm = hour >= 12 ? "PM" : "AM"

    hour = hour % 12
    hour = hour ? hour : 12

    time.innerHTML = `Time: <span class="text-red-500">${hour.toString().padStart(2,"0")}:${minute.toString().padStart(2,"0")}:${second.toString().padStart(2,"0")}</span> ${ampm}`
  
  }, 1000);
