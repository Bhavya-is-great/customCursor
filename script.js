var dogiCurssorChek = document.getElementById("dogiCursor");
var cursor = document.getElementById("cursor");
var selector = document.getElementById("selector");

dogiCurssorChek.addEventListener('change', (e) => {
    if(e.target.checked == true) {
        document.body.classList.add("dogy");
    }else {
        document.body.classList.remove("dogy");
    }
});

document.body.addEventListener("mousemove", (e) => {
    cursor.style.left = e.x + "px";
    cursor.style.top = e.y + "px";
});

selector.addEventListener("mouseenter", () => {
    cursor.classList.add("big");
});

selector.addEventListener("mouseleave", () => {
    cursor.classList.remove("big");
})