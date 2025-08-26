const form = document.getElementById('formFiel');
const msg = document.getElementById('msg');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if(nome === '' || email === '' || mensagem === '') {
    msg.textContent = '⚠️ Preencha todos os campos obrigatórios!';
    msg.style.color = 'orange';
    return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!regexEmail.test(email)) {
    msg.textContent = '⚠️ E-mail inválido!';
    msg.style.color = 'orange';
    return;
  }

  msg.textContent = '✔️ Mensagem enviada com sucesso! Vai Corinthians!';
  msg.style.color = 'lightgreen';

  form.reset();
});
