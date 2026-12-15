(() => {
 const panel = document.querySelector('.pp-panel');
 if (!panel) return;
 const inputs = [...panel.querySelectorAll('input[name="checagem"]')];
 const result = panel.querySelector('.pp-result');
 const title = panel.querySelector('#pp-result-title');
 const detail = panel.querySelector('#pp-result-detail');
 const reset = panel.querySelector('.pp-reset');
 const states = {
  initial: ['Aguardando sua resposta', 'Selecione uma opção para ver como o painel registra a revisão.'],
  registrada: ['Checagem registrada · 1 de 1 respondida', 'Sua condição já está anotada. Mantenha-a à mão para consultar durante a sessão.'],
  pendente: ['Pendência registrada · 1 de 1 respondida', 'Escreva sua condição de ficar de fora antes de seguir. Responder à checagem não significa concluir a preparação.']
 };
 const show = (key) => {
  const [headline, copy] = states[key] ?? states.initial;
  result.dataset.state = key;
  panel.dataset.state = key;
  title.textContent = headline;
  detail.textContent = copy;
  reset.hidden = key === 'initial';
 };
 inputs.forEach(input => input.addEventListener('change', () => show(input.value)));
 reset.addEventListener('click', () => {
  inputs.forEach(input => { input.checked = false; });
  show('initial');
  inputs[0].focus();
 });
 show(inputs.find(input => input.checked)?.value ?? 'initial');
})();
