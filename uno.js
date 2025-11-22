document.querySelectorAll(".btn").forEach(function(btn){
    btn.addEventListener("click", function(e){
        e.preventDefault();
        window.open(this.href, "_blank");
    });
});
