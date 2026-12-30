// An illustrative Java API flow. These are examples, not live endpoints.
const stages = [
  ['Client sends a request', 'The client asks the backend for a student record with ID 1.'],
  ['Controller receives it', 'The controller reads the ID from the request and calls the service.'],
  ['Service handles logic', 'The service runs the application logic and asks the repository for the record.'],
  ['Repository reads the database', 'The repository gets the stored record. The response travels back through the service and controller to the client.']
];
let selected = 0;
const nodes = Array.from(document.querySelectorAll('[data-stage]'));
function showStage(index) {
  selected = index;
  nodes.forEach((node, i) => {
    node.classList.toggle('active', i === index);
    node.setAttribute('aria-pressed', String(i === index));
  });
  document.getElementById('stage-title').textContent = stages[index][0];
  document.getElementById('stage-explanation').textContent = stages[index][1];
  document.getElementById('next-stage').textContent = index === stages.length - 1 ? 'Start again' : 'Next step';
}
nodes.forEach(node => node.addEventListener('click', () => showStage(Number(node.dataset.stage))));
document.getElementById('next-stage').addEventListener('click', () => showStage((selected + 1) % stages.length));
const linkedIn = 'https://www.linkedin.com/in/maniteja-kuruba-5b62522b0/';
document.getElementById('copy-link').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try { await navigator.clipboard.writeText(linkedIn); status.textContent = 'Link copied.'; }
  catch { status.textContent = 'Copy this link: ' + linkedIn; status.style.overflowWrap = 'anywhere'; }
});
