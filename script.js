const SHORTENER_URL = 'https://exemplo.com/seu-link';

function generateKey() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function verifyAccess() {
  const params = new URLSearchParams(window.location.search);
  return params.get('verified') === 'true';
}

function init() {
  if (!verifyAccess()) {
    console.log('Aguardando verificação...');
    return;
  }

  const generatedKey = generateKey();
  console.log('Chave gerada:', generatedKey);
  // Aqui você pode atualizar o elemento na tela—
const MASTER_KEY = 'aura67';

function checkAccess(chave) {
  return chave === MASTER_KEY;
}
