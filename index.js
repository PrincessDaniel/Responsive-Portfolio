const viewMoreBtn = document.getElementById("view-more")
const responsiveHeading = document.getElementById("responsive-heading")
const hiddenArticles = document.querySelectorAll(".reveal")
const navOpen = document.getElementById("nav-open")
const navClose = document.getElementById("nav-close")
const navMobile = document.getElementById("nav-mobile")

if(viewMoreBtn) {
    viewMoreBtn.addEventListener("click", function() {
        hiddenArticles.forEach(function(article) {
            article.classList.toggle("hidden")
        })
        
        const isRevealed = [...hiddenArticles].some(article => !article.classList.contains("hidden"))
        
    
        viewMoreBtn.textContent = isRevealed? "View Less" : "View More"
        responsiveHeading.textContent = isRevealed? "Blog six" : "Blog three"
    })
}

navClose.addEventListener("click", function() {
    navMobile.style.display = "none"
    navClose.style.display = "none"
    navOpen.style.display = "flex"
})

navOpen.addEventListener("click", function() {
    navMobile.style.display = "flex"
    navClose.style.display = "flex"
    navOpen.style.display = "none"
})