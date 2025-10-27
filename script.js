// Seleciona o campo de pesquisa e a tabela
const searchInput = document.getElementById('searchInput');
const table = document.getElementById('dataTable');
const rows = table.getElementsByTagName('tr');

// Adiciona um ouvinte de evento ao input (evento 'input' = digitação em tempo real)
searchInput.addEventListener('input', function() {
  const filtro = searchInput.value.toLowerCase();
  for (let i = 1; i < rows.length; i++) { // começa em 1 para ignorar o cabeçalho
    const rowText = rows[i].textContent.toLowerCase();
    rows[i].style.display = rowText.includes(filtro) ? '' : 'none';
  }
});

//  Versão com expressão regular (regex) — conteúdo da Aula 108:
searchInput.addEventListener('keyup', function() {
  const termo = this.value;
  const regex = new RegExp(termo, 'i'); // 'i' = case insensitive
  for (let i = 1; i < rows.length; i++) {
    const rowText = rows[i].textContent;
    rows[i].style.display = regex.test(rowText) ? '' : 'none';
  }
});
