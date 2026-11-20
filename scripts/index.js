let links = document.querySelectorAll('header nav li a');

links.forEach(link => {
    link.addEventListener('click', () => {
        const selecionado = document.querySelector('header nav li.selected a')
        if(link.closest('li') !== selecionado.closest('li')){
            sessionStorage.setItem('ultimoLink', selecionado.getAttribute('href'));
        }
    })
})

const ultimoLink = sessionStorage.getItem('ultimoLink');

if(ultimoLink){
    const links = document.querySelectorAll('header nav li a');
    links.forEach(link => {
        if(link.getAttribute('href') === ultimoLink){
            link.closest('li').classList.add('ultimoLink');
        }
    })
    sessionStorage.removeItem('ultimoLink');
}