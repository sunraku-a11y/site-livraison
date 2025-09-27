document.getElementById('year').textContent = new Date().getFullYear();

function handleOrder(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const pickup = form.pickup.value.trim();
  const delivery = form.delivery.value.trim();
  if(!name || !phone || !pickup || !delivery){
    showMessage('Veuillez remplir les champs obligatoires.', true);
    return false;
  }
  showMessage('Commande enregistrée ! Vous recevrez un SMS.', false);
  const tracking = 'LE' + Math.floor(Math.random()*900000 + 100000);
  setTimeout(()=> showMessage('Numéro de suivi : ' + tracking, false), 700);
  return false;
}

function showMessage(msg, isError){
  const el = document.getElementById('orderMsg');
  el.textContent = msg;
  el.style.color = isError ? 'red' : 'var(--muted)';
}

function trackPackage(){
  const code = document.getElementById('track').value.trim();
  if(!code){alert('Entrez un numéro de suivi.'); return;}
  const states = ['En préparation','En transit','En livraison','Livré'];
  const idx = Math.floor(Math.random()*states.length);
  alert('Statut pour ' + code + ' : ' + states[idx]);
}
