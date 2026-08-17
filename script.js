const btnEl = document.querySelector(".btn")

btnEl.addEventListener("mouseover", (e)=>{
    // console.log(e.pageX, e.pageY);
    // console.log(btnEl.offsetLeft)

    const x = (e.pageX -btnEl.offsetLeft)
    const y = (e.pageY -btnEl.offsetTop)

    btnEl.style.setProperty("--posX", x + "px")
    btnEl.style.setProperty("--posY", y + "px")
})











// const btn = document.querySelector(".btn")

// btn.addEventListener("mouseover", (e)=>{
//         const x = (e.pageX - btn.offsetLeft)
//         const y = (e.pageY - btn.offsetTop)

//         btn.style.setProperty("--posX", x + "px")
//     btn.style.setProperty("--posY", y + "px")
// })