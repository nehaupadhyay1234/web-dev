const navbar=document.getElementaryById('navbar');
window.addEventListener('scroll' ,() => {
    if(window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else{
        navbar.classList.remove('scrolled');
    }
    
});
const menuItems=document.querySelectorAll('navbar u1 li a');
menuItems.forEach(item => {
    item.addEventListener('mouseover',() => {
        item.style.backgroundColor='#575757';
    });
    item.addEventListener('mouseout',() => {
        item.style.backgroundColor='';
    });
});