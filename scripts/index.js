let links = document.querySelectorAll('header nav li a');

links.forEach(link => {
    link.addEventListener('click', () => {
        const selecionado = document.querySelector('header nav li.selected a')
        // Verifica se o link clicado é diferente do link selecionado (é definido no html com a classe "selected"). Se for diferente, armazena o href do link selecionado no sessionStorage.
        if(link.closest('li') !== selecionado.closest('li')){
            // guarda o href do link selecionado no sessionStorage, para que ele possa ser recuperado na próxima página carregada.
            sessionStorage.setItem('ultimoLink', selecionado.getAttribute('href'));
        }
    })
})

// A cada mudança de página, tenta recuperar o último link clicado do sessionStorage e adiciona a classe "ultimoLink" ao link correspondente no menu de navegação para o css aplicar a animação de transição.

const ultimoLink = sessionStorage.getItem('ultimoLink');

if(ultimoLink){
    const links = document.querySelectorAll('header nav li a');
    links.forEach(link => {
        if(link.getAttribute('href') === ultimoLink){
            link.closest('li').classList.add('ultimoLink');
        }
    })
    // remove o item do sessionStorage para que a animação só ocorra na primeira vez que a página é carregada após o clique no link.
    sessionStorage.removeItem('ultimoLink');
}

const temaAtual = localStorage.getItem('data-theme') || 'light';
document.documentElement.dataset.theme = temaAtual;

const botaoAlterarTema = document.getElementById('botaoAlterarTema');
botaoAlterarTema.addEventListener('click', alterarTema);

function alterarTema() {
    const temaAtual = localStorage.getItem('data-theme') || 'light';
    localStorage.setItem('data-theme', temaAtual === 'light' ? 'dark' : 'light');
    document.documentElement.dataset.theme = localStorage.getItem('data-theme');
}